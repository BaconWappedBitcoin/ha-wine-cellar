"""Cork Dork integration for Home Assistant."""

from __future__ import annotations

import logging
from datetime import timedelta
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.components import persistent_notification
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from .const import (
    CONF_AI_API_KEY,
    CONF_AI_BASE_URL,
    CONF_AI_MODEL,
    CONF_AI_PROVIDER,
    CONF_GEMINI_API_KEY,
    CONF_GEMINI_MODEL,
    CONF_VIVINO_AUTO_SYNC,
    CONF_VIVINO_CELLAR_URL,
    CONF_VIVINO_SESSION_COOKIE,
    DEFAULT_AI_PROVIDER,
    DEFAULT_GEMINI_MODEL,
    RETIRED_DEFAULT_GEMINI_MODELS,
    DOMAIN,
    FRONTEND_VERSION,
    VIVINO_AUTO_SYNC_INTERVAL_HOURS,
)
from . import photos
from .vivino import VivinoClient
from .vivino_account import VivinoAccountClient, async_sync_from_vivino
from .websocket import async_register_websocket_commands
from .wine_storage import WineCellarStorage

_LOGGER = logging.getLogger(__name__)

PLATFORMS = ["sensor"]


def _build_ai_client(hass: HomeAssistant, entry: ConfigEntry) -> Any | None:
    """Build the configured AI client (Gemini direct, or OpenAI-compatible), if any."""
    options = entry.options
    provider = options.get(CONF_AI_PROVIDER, DEFAULT_AI_PROVIDER)

    if provider == "openai_compatible":
        base_url = options.get(CONF_AI_BASE_URL, "")
        api_key = options.get(CONF_AI_API_KEY, "")
        model = options.get(CONF_AI_MODEL, "")
        if base_url and api_key and model:
            from .gemini import OpenAICompatibleClient
            return OpenAICompatibleClient(hass, base_url, api_key, model)
        return None

    gemini_api_key = options.get(CONF_GEMINI_API_KEY, "")
    if gemini_api_key:
        from .gemini import GeminiVisionClient
        model = options.get(CONF_GEMINI_MODEL, DEFAULT_GEMINI_MODEL)
        if model.strip() in RETIRED_DEFAULT_GEMINI_MODELS:
            _LOGGER.warning(
                "Gemini model %s has been retired by Google; using %s instead. "
                "Pick a model in the integration options to silence this",
                model, DEFAULT_GEMINI_MODEL,
            )
            model = DEFAULT_GEMINI_MODEL
        return GeminiVisionClient(hass, gemini_api_key, model)
    return None

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


def _register_static_path(hass: HomeAssistant) -> None:
    """Register frontend static path, handling both old and new HA APIs."""
    frontend_dir = Path(__file__).parent / "frontend"
    frontend_path = str(frontend_dir / "wine-cellar-card.js")
    versioned_url = f"/wine_cellar/wine-cellar-card-{FRONTEND_VERSION}.js"
    legacy_url = "/wine_cellar/wine-cellar-card.js"

    # Bottle photos are served from disk rather than carried inside every wine
    # record. Cache headers are on here, unlike the card bundle: a photo file
    # is immutable, since replacing a photo writes a new name.
    photo_path = str(photos.photo_dir(hass))
    Path(photo_path).mkdir(parents=True, exist_ok=True)

    try:
        # Modern HA (2024.7+)
        from homeassistant.components.http import StaticPathConfig
        hass.async_create_task(
            hass.http.async_register_static_paths(
                [
                    StaticPathConfig(versioned_url, frontend_path, False),
                    StaticPathConfig(legacy_url, frontend_path, False),
                    StaticPathConfig(photos.PHOTO_URL_PREFIX, photo_path, True),
                ]
            )
        )
    except (ImportError, AttributeError, TypeError):
        try:
            # Legacy HA
            hass.http.register_static_path(versioned_url, frontend_path, cache_headers=False)
            hass.http.register_static_path(legacy_url, frontend_path, cache_headers=False)
            hass.http.register_static_path(photos.PHOTO_URL_PREFIX, photo_path, cache_headers=True)
        except Exception:
            _LOGGER.warning("Could not register frontend static path")


def _lovelace_resources(hass: HomeAssistant) -> Any | None:
    """The Lovelace resource collection, wherever this HA version keeps it.

    This used to read hass.data["lovelace_resources"], a key Home Assistant
    has never defined. The lookup therefore always came back empty and
    auto-registration silently did nothing, which is what leaves people with
    "Custom element not found: wine-cellar-card" until they add the resource
    by hand.

    Two shapes exist in the wild: newer HA stores a LovelaceData dataclass
    under the LOVELACE_DATA key with a .resources attribute, older HA stored
    a plain dict under "lovelace" with a "resources" entry.
    """
    data = None
    try:
        from homeassistant.components.lovelace.const import LOVELACE_DATA

        data = hass.data.get(LOVELACE_DATA)
    except ImportError:
        pass
    if data is None:
        data = hass.data.get("lovelace")
    if data is None:
        return None
    if isinstance(data, dict):
        return data.get("resources")
    return getattr(data, "resources", None)


def _register_frontend_resource(hass: HomeAssistant) -> None:
    """Register the card JS as a Lovelace resource with cache-busted URL.

    Waits for HA to fully start so the resource collection exists.
    """
    url = f"/wine_cellar/wine-cellar-card-{FRONTEND_VERSION}.js"

    def _tell_user(reason: str, how: str) -> None:
        """Surface a failure the user would otherwise only meet as a broken card."""
        _LOGGER.warning("Cork Dork could not register its card automatically: %s", reason)
        persistent_notification.async_create(
            hass,
            f"{reason}\n\n{how}",
            title="Cork Dork: add the card resource manually",
            notification_id=f"{DOMAIN}_frontend_resource",
        )

    async def _async_add_resource(*_args) -> None:
        """Add or update Lovelace resource."""
        try:
            resources = _lovelace_resources(hass)
            if resources is None:
                _tell_user(
                    "Home Assistant did not expose its Lovelace resource list.",
                    f"Add it under Settings > Dashboards > ⋮ > Resources, as a "
                    f"JavaScript module with the URL: {url}",
                )
                return
            # YAML-mode Lovelace keeps its resources in configuration.yaml and
            # offers no way to add one at runtime — the collection has no
            # create method at all. Say so rather than throwing.
            if not hasattr(resources, "async_create_item"):
                _tell_user(
                    "Your dashboards are in YAML mode, so resources cannot be "
                    "added automatically.",
                    "Add this to your Lovelace configuration:\n\n"
                    f"resources:\n  - url: {url}\n    type: module",
                )
                return

            # async_items() does not load the store by itself; without this the
            # collection looks empty and we would add a duplicate resource on
            # every restart.
            ensure_loaded = getattr(resources, "_async_ensure_loaded", None)
            if ensure_loaded is not None:
                await ensure_loaded()
            elif not getattr(resources, "loaded", True):
                await resources.async_load()

            # Check existing resources
            existing = None
            for item in resources.async_items():
                if "/wine_cellar/" in item.get("url", ""):
                    existing = item
                    break

            if existing:
                # Update URL with new version
                if existing.get("url") != url:
                    await resources.async_update_item(
                        existing["id"], {"url": url}
                    )
                    _LOGGER.debug("Updated wine cellar frontend resource to %s", url)
            else:
                await resources.async_create_item({"res_type": "module", "url": url})
                _LOGGER.info("Registered wine cellar frontend resource: %s", url)

            persistent_notification.async_dismiss(
                hass, f"{DOMAIN}_frontend_resource"
            )
        except Exception as err:  # noqa: BLE001 - never break setup over the card
            _tell_user(
                f"Registering the card resource failed ({err}).",
                f"Add it under Settings > Dashboards > ⋮ > Resources, as a "
                f"JavaScript module with the URL: {url}",
            )

    # If HA is already running (e.g. integration reload), register immediately.
    # Otherwise wait for full startup so the resource collection exists.
    if hass.is_running:
        hass.async_create_task(_async_add_resource())
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _async_add_resource)


def _setup_vivino_account(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Create/remove the Vivino account client and auto-sync timer from options."""
    domain_data = hass.data.setdefault(DOMAIN, {})

    # Cancel any previous auto-sync timer
    cancel = domain_data.pop("vivino_auto_sync_unsub", None)
    if cancel:
        cancel()

    cookie = entry.options.get(CONF_VIVINO_SESSION_COOKIE, "").strip()
    cellar_url = entry.options.get(CONF_VIVINO_CELLAR_URL, "").strip()
    if not cookie or not cellar_url:
        domain_data.pop("vivino_account", None)
        return

    domain_data["vivino_account"] = VivinoAccountClient(hass, cookie, cellar_url)

    if entry.options.get(CONF_VIVINO_AUTO_SYNC, False):
        async def _auto_sync(_now: Any) -> None:
            client = domain_data.get("vivino_account")
            storage = domain_data.get("storage")
            if not client or not storage:
                return
            try:
                await async_sync_from_vivino(hass, storage, client)
            except Exception as err:
                _LOGGER.warning("Scheduled Vivino sync failed: %s", err)

        domain_data["vivino_auto_sync_unsub"] = async_track_time_interval(
            hass, _auto_sync, timedelta(hours=VIVINO_AUTO_SYNC_INTERVAL_HOURS)
        )


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Cork Dork from a config entry."""
    domain_data = hass.data.setdefault(DOMAIN, {})

    # Register frontend static path (only once, persists across reloads)
    if not domain_data.get("frontend_registered"):
        _register_static_path(hass)
        # Auto-register as Lovelace resource so the card loads without manual config
        _register_frontend_resource(hass)
        domain_data["frontend_registered"] = True

    # Register WebSocket commands (only once, they persist globally in HA)
    if not domain_data.get("websocket_registered"):
        async_register_websocket_commands(hass)
        domain_data["websocket_registered"] = True

    # Initialize storage
    storage = WineCellarStorage(hass)
    await storage.async_load()

    # Two one-off repairs on the way in, both from older versions, both
    # touching the stored records — so they share a single save.
    dirty = False

    # Bottles left pointing at a slot their rack no longer has count towards
    # the cellar total while being undrawable on the rack. Put them back
    # under Unassigned, and say which, rather than rearranging in silence.
    displaced = storage.reconcile_placements()
    if displaced:
        dirty = True
        lines = "\n".join(f"- {item['name']} — {item['reason']}" for item in displaced[:20])
        more = f"\n…and {len(displaced) - 20} more." if len(displaced) > 20 else ""
        _LOGGER.warning("Moved %d bottle(s) to Unassigned: their slot no longer exists", len(displaced))
        persistent_notification.async_create(
            hass,
            f"{len(displaced)} bottle(s) were in racks that have since been resized or "
            f"had bins removed, so their recorded slot no longer exists. Nothing was "
            f"deleted — they are now under **Unassigned**, ready to be put back:\n\n"
            f"{lines}{more}",
            title="Cork Dork: bottles moved to Unassigned",
            notification_id=f"{DOMAIN}_displaced_bottles",
        )

    # Photos used to be stored inline in each wine record, which meant every
    # page load carried them. Move any that are still inline out to disk once,
    # then drop files nothing refers to any more.
    moved = await photos.externalise_all(hass, storage.wines)
    moved += await photos.externalise_all(hass, storage.wine_history)
    if moved:
        dirty = True
        _LOGGER.info("Moved photos for %d bottle(s) out of the wine records", moved)

    if dirty:
        await storage.async_save()

    # Pruning deletes every photo file nothing refers to. If the store did not
    # actually load — missing on a first run, or unreadable — the cellar looks
    # empty, and pruning against it would delete every photo the user has. The
    # photos are now separate files that could otherwise have survived a
    # damaged store, so this stays behind the one check that tells the two
    # apart.
    if storage.loaded_from_disk:
        await photos.prune(hass, storage.wines, storage.wine_history)
    else:
        _LOGGER.debug("Skipping photo prune: nothing was loaded from storage")

    # Initialize Vivino client
    vivino = VivinoClient(hass)

    # Initialize the configured AI client, if any
    ai_client = _build_ai_client(hass, entry)
    if ai_client:
        domain_data["gemini"] = ai_client
    else:
        domain_data.pop("gemini", None)

    # Store entry-specific data
    domain_data["storage"] = storage
    domain_data["vivino"] = vivino
    domain_data["entry"] = entry

    # Initialize Vivino account connection if credentials are configured
    _setup_vivino_account(hass, entry)

    # Register services
    await _async_register_services(hass, storage, vivino)

    # Listen for options changes
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    # Forward to sensor platform
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Handle options update."""
    domain_data = hass.data.get(DOMAIN, {})
    ai_client = _build_ai_client(hass, entry)
    if ai_client:
        domain_data["gemini"] = ai_client
    else:
        domain_data.pop("gemini", None)

    _setup_vivino_account(hass, entry)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        domain_data = hass.data.get(DOMAIN, {})
        # Remove entry-specific data but keep registration flags
        cancel = domain_data.pop("vivino_auto_sync_unsub", None)
        if cancel:
            cancel()
        domain_data.pop("vivino_account", None)
        domain_data.pop("storage", None)
        domain_data.pop("vivino", None)
        domain_data.pop("entry", None)
    return unload_ok


async def _async_register_services(
    hass: HomeAssistant, storage: WineCellarStorage, vivino: VivinoClient
) -> None:
    """Register wine cellar services."""

    async def handle_add_wine(call: ServiceCall) -> None:
        """Handle add wine service call."""
        wine_data = {
            "name": call.data.get("name", "Unknown"),
            "winery": call.data.get("winery", ""),
            "type": call.data.get("type", "red"),
            "vintage": call.data.get("vintage"),
            "cabinet_id": call.data.get("cabinet_id", ""),
            "row": call.data.get("row"),
            "col": call.data.get("col"),
            "barcode": call.data.get("barcode", ""),
        }
        storage.add_wine(wine_data)
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")

    async def handle_remove_wine(call: ServiceCall) -> ServiceResponse:
        """Remove a bottle (archived to history). Fails if the id is unknown."""
        wine_id = call.data["wine_id"]
        reason = call.data["reason"]
        when = call.data.get("removed_at")
        # A naive time is taken as Home Assistant's local time zone.
        removed_at = (dt_util.as_utc(when) if when else dt_util.utcnow()).isoformat()
        if not storage.remove_wine(
            wine_id, reason=reason, removed_at=removed_at, notes=call.data["notes"]
        ):
            raise HomeAssistantError(f"No wine with id '{wine_id}' in the cellar")
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
        if call.return_response:
            return {"wine_id": wine_id, "reason": reason, "removed_at": removed_at}
        return None

    async def handle_move_wine(call: ServiceCall) -> ServiceResponse:
        """Move a bottle to a rack slot, a bin, or unassigned.

        Refuses (rather than silently stacking two bottles in one slot) when
        the wine is unknown, the slot does not exist, or it is taken. With
        `next_free`, the slot is chosen here instead: the first free place in
        the named bin, or in the rack starting from the given slot (or slot
        1). Choosing and moving happen in one step on the event loop, so two
        calls can never pick the same slot.
        """
        wine_id = call.data["wine_id"]
        if storage.get_wine(wine_id) is None:
            raise HomeAssistantError(f"No wine with id '{wine_id}' in the cellar")
        cabinet_id = call.data["cabinet_id"]
        row, col = call.data.get("row"), call.data.get("col")
        zone = call.data["zone"]
        # Optional field; 0 (the front) when not given.
        depth = call.data.get("depth", 0)
        if call.data["next_free"]:
            if not cabinet_id:
                raise HomeAssistantError("next_free needs a cabinet_id to look in")
            if "depth" in call.data:
                raise HomeAssistantError(
                    "next_free picks the depth itself; leave depth out"
                )
            try:
                spot = storage.next_free_location(wine_id, cabinet_id, zone, row, col)
            except ValueError as err:
                raise HomeAssistantError(f"Cannot move wine '{wine_id}': {err}") from err
            row, col, zone, depth = spot["row"], spot["col"], spot["zone"], spot["depth"]
        elif not cabinet_id:
            # Unassigned: no position at all.
            row = col = None
            zone, depth = "", 0
        problem = storage.placement_problem(wine_id, cabinet_id, row, col, zone, depth)
        if problem:
            raise HomeAssistantError(f"Cannot move wine '{wine_id}': {problem}")
        wine = storage.move_wine(wine_id, cabinet_id, row, col, zone, depth)
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
        if call.return_response:
            return {"wine": dict(wine)}
        return None

    async def handle_get_wines(call: ServiceCall) -> ServiceResponse:
        """Return the bottles in the cellar, optionally for one rack.

        `cabinet_id` "" selects unassigned bottles. Each wine is the stored
        record as-is (see the README's integration API section).
        """
        wines = storage.wines
        if "cabinet_id" in call.data:
            wanted = call.data["cabinet_id"]
            wines = [w for w in wines if (w.get("cabinet_id") or "") == wanted]
        return {"wines": [dict(w) for w in wines], "count": len(wines)}

    async def handle_get_cabinets(call: ServiceCall) -> ServiceResponse:
        """Return every rack with its capacity and current bottle count."""
        counts: dict[str, int] = {}
        for wine in storage.wines:
            key = wine.get("cabinet_id") or ""
            counts[key] = counts.get(key, 0) + 1
        cabinets = [
            {
                **cabinet,
                "capacity": storage.cabinet_capacity(cabinet),
                "bottle_count": counts.get(cabinet["id"], 0),
            }
            for cabinet in sorted(storage.cabinets, key=lambda c: c.get("order", 0))
        ]
        return {"cabinets": cabinets, "unassigned_count": counts.get("", 0)}

    async def handle_scan_barcode(call: ServiceCall) -> None:
        """Handle barcode scan service call."""
        barcode = call.data["barcode"]

        cached = storage.get_cached_barcode(barcode)
        if cached:
            hass.bus.async_fire(f"{DOMAIN}_barcode_result", {
                "barcode": barcode,
                "result": cached,
                "cached": True,
            })
            return

        result = await vivino.lookup_barcode(barcode)
        if result:
            storage.cache_barcode(barcode, result)
            await storage.async_save()

        hass.bus.async_fire(f"{DOMAIN}_barcode_result", {
            "barcode": barcode,
            "result": result,
            "cached": False,
        })

    hass.services.async_register(
        DOMAIN,
        "add_wine",
        handle_add_wine,
        schema=vol.Schema({
            vol.Required("name"): cv.string,
            vol.Optional("winery", default=""): cv.string,
            vol.Optional("type", default="red"): cv.string,
            vol.Optional("vintage"): vol.Coerce(int),
            vol.Optional("cabinet_id", default=""): cv.string,
            vol.Optional("row"): vol.Coerce(int),
            vol.Optional("col"): vol.Coerce(int),
            vol.Optional("barcode", default=""): cv.string,
        }),
    )

    hass.services.async_register(
        DOMAIN,
        "remove_wine",
        handle_remove_wine,
        schema=vol.Schema({
            vol.Required("wine_id"): cv.string,
            vol.Optional("reason", default="other"): cv.string,
            vol.Optional("removed_at"): cv.datetime,
            vol.Optional("notes", default=""): cv.string,
        }),
        supports_response=SupportsResponse.OPTIONAL,
    )

    hass.services.async_register(
        DOMAIN,
        "move_wine",
        handle_move_wine,
        schema=vol.Schema({
            vol.Required("wine_id"): cv.string,
            # "" moves the bottle to Unassigned.
            vol.Required("cabinet_id"): vol.Any("", cv.string),
            vol.Optional("row"): vol.All(vol.Coerce(int), vol.Range(min=0)),
            vol.Optional("col"): vol.All(vol.Coerce(int), vol.Range(min=0)),
            vol.Optional("zone", default=""): cv.string,
            vol.Optional("depth"): vol.All(vol.Coerce(int), vol.Range(min=0)),
            vol.Optional("next_free", default=False): cv.boolean,
        }),
        supports_response=SupportsResponse.OPTIONAL,
    )

    hass.services.async_register(
        DOMAIN,
        "get_wines",
        handle_get_wines,
        schema=vol.Schema({vol.Optional("cabinet_id"): vol.Any("", cv.string)}),
        supports_response=SupportsResponse.ONLY,
    )

    hass.services.async_register(
        DOMAIN,
        "get_cabinets",
        handle_get_cabinets,
        schema=vol.Schema({}),
        supports_response=SupportsResponse.ONLY,
    )

    async def handle_sync_vivino(call: ServiceCall) -> ServiceResponse:
        """Handle Vivino account sync service call."""
        client = hass.data[DOMAIN].get("vivino_account")
        if not client:
            # Raise so the service call fails visibly instead of silently no-oping
            raise HomeAssistantError(
                "No Vivino account is configured. Add your Vivino email and "
                "password via Settings > Devices & Services > Cork Dork > Configure."
            )

        target = call.data.get("target", "all")
        result = await async_sync_from_vivino(
            hass,
            storage,
            client,
            sync_cellar=target in ("all", "cellar"),
            sync_wishlist=target in ("all", "wishlist"),
            sync_my_wines=target in ("all", "my_wines"),
        )
        hass.bus.async_fire(f"{DOMAIN}_vivino_sync_result", result)

        # If every section failed and nothing came back, surface the failure
        # in the service call itself instead of burying it in attributes.
        nothing_synced = not (
            result["cellar_total"] or result["wishlist_total"]
            or result["my_wines_total"]
            or result["cellar_imported"] or result["wishlist_imported"]
            or result["my_wines_imported"]
        )
        if result["errors"] and nothing_synced:
            raise HomeAssistantError(
                "Vivino sync failed: " + "; ".join(result["errors"])
            )

        if call.return_response:
            return result
        return None

    hass.services.async_register(
        DOMAIN,
        "scan_barcode",
        handle_scan_barcode,
        schema=vol.Schema({vol.Required("barcode"): cv.string}),
    )

    hass.services.async_register(
        DOMAIN,
        "sync_vivino",
        handle_sync_vivino,
        schema=vol.Schema({
            vol.Optional("target", default="all"): vol.In(
                ["all", "cellar", "wishlist", "my_wines"]
            ),
        }),
        supports_response=SupportsResponse.OPTIONAL,
    )
