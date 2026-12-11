"""#13: spirits as a wine type."""
from __future__ import annotations

from datetime import datetime

import pytest

from homeassistant.setup import async_setup_component

from custom_components.wine_cellar import gemini as gemini_mod
from custom_components.wine_cellar.const import DOMAIN, WINE_TYPES
from custom_components.wine_cellar.websocket import (
    _auto_enrich_wine,
    async_register_websocket_commands,
)
from custom_components.wine_cellar.wine_storage import WineCellarStorage


class ExplodingVivino:
    """Any Vivino call fails the test: spirits must never reach Vivino."""

    def __getattr__(self, name):
        async def boom(*a, **k):
            raise AssertionError(f"Vivino.{name} called for a spirit")
        return boom


def test_spirit_is_a_type():
    assert "spirit" in WINE_TYPES


def test_prompts_format_and_mention_spirits():
    lp = gemini_mod.LABEL_PROMPT.format(current_year=2026, next_year=2027, currency="EUR")
    assert '"spirit"' in lp and "not a wine or spirit label" in lp
    wp = gemini_mod.WINE_LIST_PROMPT.format(current_year=2026, next_year=2027, currency="EUR")
    assert '"spirit"' in wp


class FakeAI(gemini_mod.BaseAIClient):
    def __init__(self, hass, reply):
        super().__init__(hass)
        self.reply = reply

    async def _call_ai(self, *a, **k):
        return dict(self.reply)


async def test_label_recognition_keeps_spirit_type(hass):
    ai = FakeAI(hass, {
        "name": "12 Year Old", "winery": "Example Distillery", "type": "spirit",
        "grape_variety": "Single Malt Scotch Whisky", "vintage": None,
        "disposition": "D", "drink_by": None, "drink_window": None,
    })
    result = await ai.recognize_label("aGVsbG8=")
    assert result["type"] == "spirit"
    assert result["grape_variety"] == "Single Malt Scotch Whisky"


async def test_auto_enrich_skips_spirits(hass):
    hass.data[DOMAIN] = {"vivino": ExplodingVivino()}
    await _auto_enrich_wine(hass, {"id": "x", "name": "Lagavulin 16", "winery": "Lagavulin", "type": "spirit"})


async def test_refresh_spirit_does_not_ask_vivino(hass, hass_ws_client):
    assert await async_setup_component(hass, "websocket_api", {})
    storage = WineCellarStorage(hass)
    await storage.async_load()
    wine = storage.add_wine({"name": "Lagavulin 16", "winery": "Lagavulin", "type": "spirit", "vivino_id": 123})
    hass.data[DOMAIN] = {"storage": storage, "vivino": ExplodingVivino()}
    async_register_websocket_commands(hass)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "wine_cellar/refresh_wine", "wine_id": wine["id"]})
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"]["error"] == "Vivino does not list spirits."
    assert msg["result"]["no_vivino_match"] is True
    # Recorded as checked, so it isn't reported as never looked up.
    assert datetime.fromisoformat(storage.get_wine(wine["id"])["vivino_checked_at"])
