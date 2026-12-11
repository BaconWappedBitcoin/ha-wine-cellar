"""#54: Vivino import purchase dates, and refresh keeping imported ids."""
from __future__ import annotations

from homeassistant.setup import async_setup_component

from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.vivino import VivinoClient
from custom_components.wine_cellar.vivino_account import _parse_user_wine
from custom_components.wine_cellar.websocket import (
    _vivino_id_update,
    async_register_websocket_commands,
)
from custom_components.wine_cellar.wine_storage import WineCellarStorage

RECORD = {
    "vintage": {"id": 555, "year": 2019, "wine": {"id": 42, "name": "Primitivo", "type_id": 1,
                                                  "winery": {"name": "Example"}}},
    "extras": {"bottles": [
        {"id": 1, "bottle_size_id": 1, "purchase_date": "2026-09-25T00:00:00Z", "purchase_price": 18.5},
        {"id": 2, "bottle_size_id": 1, "purchase_date": "2026-01-02T00:00:00Z", "deleted_at": "2026-10-01"},
        {"id": 3, "bottle_size_id": 1, "purchase_date": "2026-09-25T00:00:00Z"},
    ]},
}


def test_parse_reads_extras_bottles():
    w = _parse_user_wine(RECORD)
    assert w["owned_count"] == 2  # one is deleted (drunk)
    assert w["purchase_date"] == "2026-09-25"
    assert w["price"] == 18.5
    assert w["vivino_id"] == "555"


def test_parse_still_reads_cellar_bottles():
    rec = {**RECORD, "extras": {"cellar_bottles": [{"purchase_date": "2025-05-05T00:00:00Z"}]}}
    w = _parse_user_wine(rec)
    assert (w["owned_count"], w["purchase_date"]) == (1, "2025-05-05")


def test_parse_without_bottles_has_empty_date():
    rec = {**RECORD, "extras": {}, "user_vintage": {"cellar_count": 3}}
    w = _parse_user_wine(rec)
    assert (w["owned_count"], w["purchase_date"], w["price"]) == (3, "", None)


def test_vivino_id_update_rules():
    lookup = {"vivino_id": 42}
    # Imported/reconciled bottles keep the id they have...
    assert _vivino_id_update({"vivino_id": "555", "source": "vivino_cellar"}, lookup) == {}
    assert _vivino_id_update({"vivino_id": "555", "source": "vivino_account"}, lookup) == {}
    # ...but get one if they have none, and other wines take the lookup's.
    assert _vivino_id_update({"vivino_id": "", "source": "vivino_cellar"}, lookup) == {"vivino_id": 42}
    assert _vivino_id_update({"vivino_id": "7", "source": "manual"}, lookup) == {"vivino_id": 42}
    assert _vivino_id_update({"vivino_id": "7", "source": ""}, {}) == {}


class StubMobile(VivinoClient):
    """VivinoClient with the network replaced by canned mobile-API answers."""

    def __init__(self, hass, answers):
        super().__init__(hass)
        self.answers, self.calls, self.detail_ids = answers, [], []

    async def _mobile_get(self, path):
        self.calls.append(path)
        return self.answers.get(path, (404, None))

    async def _get_vintage_details(self, vintage_id):
        self.detail_ids.append(vintage_id)
        return {"grape_variety": "Primitivo"}

    async def get_vintage_price(self, vivino_id, vintage=None):
        return None

    async def _backfill_from_search(self, result, vivino_id, language):
        return None


async def test_get_wine_by_id_resolves_a_vintage_id(hass):
    client = StubMobile(hass, {
        "/vintages/555": (200, {"id": 555, "year": 2019, "wine": {"id": 42}}),
        "/wines/42": (200, {"name": "Primitivo", "winery": {"name": "Example"}, "type_id": 1,
                            "vintages": [{"id": 999, "year": 2019}]}),
    })
    res = await client.get_wine_by_id(555)
    assert client.calls == ["/wines/555", "/vintages/555", "/wines/42"]
    assert res["vivino_id"] == 42 and res["vintage"] == 2019
    # The vintage is known exactly: details come from 555, not a year search.
    assert client.detail_ids == [555]


async def test_get_wine_by_id_unknown_id_is_none(hass):
    client = StubMobile(hass, {})
    assert await client.get_wine_by_id(1) is None
    assert client.calls == ["/wines/1", "/vintages/1"]


async def test_refresh_keeps_imported_bottles_vintage_id(hass, hass_ws_client):
    assert await async_setup_component(hass, "websocket_api", {})
    storage = WineCellarStorage(hass)
    await storage.async_load()
    wine = storage.add_wine({"name": "Primitivo", "winery": "Example", "vintage": 2019,
                             "source": "vivino_cellar", "vivino_id": "555",
                             "cabinet_id": "cabinet-1", "row": 0, "col": 0})
    client = StubMobile(hass, {
        "/vintages/555": (200, {"id": 555, "year": 2019, "wine": {"id": 42}}),
        "/wines/42": (200, {"name": "Primitivo", "winery": {"name": "Example"}, "type_id": 1,
                            "statistics": {"ratings_average": 4.1, "ratings_count": 10}, "vintages": []}),
    })
    hass.data[DOMAIN] = {"storage": storage, "vivino": client}
    async_register_websocket_commands(hass)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "wine_cellar/refresh_wine", "wine_id": wine["id"]})
    msg = await ws.receive_json()
    assert msg["success"], msg
    after = storage.get_wine(wine["id"])
    assert after["vivino_id"] == "555"  # not overwritten with the wine id 42
    assert after["rating"] == 4.1 and after["grape_variety"] == "Primitivo"
    assert (after["cabinet_id"], after["row"], after["col"]) == ("cabinet-1", 0, 0)
