"""Vivino parsing and lookup, cellar import, and AI client setup.

Covers #37 (grapes/descriptions from the search page, by-id backfill), #39
(Inertia deferred props on the cellar page), #33/#35/#40 (currency and
language options) and #38/#41 (Gemini model defaults).
"""
from __future__ import annotations

import json

import pytest

from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.wine_cellar import _build_ai_client, const, gemini, vivino
from custom_components.wine_cellar import vivino_account as va


# ── Options and AI client ────────────────────────────────────────────

def test_currency_and_language_options():
    assert const.SUPPORTED_METADATA_CURRENCIES == ["USD", "EUR", "GBP", "CHF", "AUD", "DKK"]
    assert "da" in const.SUPPORTED_METADATA_LANGUAGES
    assert vivino.CURRENCY_COUNTRY_CODE["AUD"] == "AU"
    assert vivino.CURRENCY_COUNTRY_CODE["DKK"] == "DK"
    assert gemini.LANGUAGE_NAMES["da"] == "Danish"


def test_prompts_ask_for_the_configured_currency():
    for template in (gemini.LABEL_PROMPT, gemini.WINE_LIST_PROMPT):
        text = template.format(current_year=2026, next_year=2027, currency="AUD")
        assert "retail price in AUD" in text
        assert "US retail" not in text


def test_gemini_thinking_config():
    assert gemini.gemini_thinking_config("gemini-3.6-flash") == {"thinkingLevel": "low"}
    assert gemini.gemini_thinking_config("gemini-2.0-flash") is None
    assert gemini.gemini_thinking_config("gemini-flash-latest") is None


@pytest.mark.parametrize("stored, used", [
    ("gemini-2.5-flash", const.DEFAULT_GEMINI_MODEL),  # retired former default
    ("gemini-2.5-flash-lite", "gemini-2.5-flash-lite"),  # the user's own choice is kept
])
def test_retired_default_model_is_swapped(hass, stored, used):
    entry = MockConfigEntry(domain=const.DOMAIN, options={
        const.CONF_GEMINI_API_KEY: "key", const.CONF_GEMINI_MODEL: stored,
    })
    client = _build_ai_client(hass, entry)
    assert client._model == used


# ── Vivino search page parsing (#37) ─────────────────────────────────

LONG_DESC = "A rich, ripe style. " * 40  # ~800 characters, past the old 500 cap
SEARCH_PAGE = (
    '<script>{"seo_name":"primitivo-di-manduria","name":"Primitivo di Manduria 2024",'
    '"winery":{"id":5,"name":"La Masseria del Borgo"},'
    '"grapes":[{"id":92,"name":"Primitivo","seo_name":"primitivo","has_detailed_info":false},'
    '{"id":10,"name":"Negroamaro","seo_name":"negroamaro"},{"id":92,"name":"Primitivo"}],'
    f'"description":"{LONG_DESC}",'
    '"wine":{"id":123456}}'
    '{"seo_name":"other","name":"Other Wine 2020","grapes":[{"name":"Shiraz/Syrah","id":1}],'
    '"description":"short","wine":{"id":999}}</script>'
)


def test_html_grapes_and_descriptions():
    first, second = vivino._parse_vivino_html(SEARCH_PAGE)
    # Vivino writes {"id":..,"name":..}: id first. Every grape of a blend, once.
    assert first["grape_variety"] == "Primitivo, Negroamaro"
    assert first["description"] == LONG_DESC.strip()
    assert first["vivino_id"] == 123456
    # name-first still parses; a description under 10 characters is ignored.
    assert second["grape_variety"] == "Shiraz/Syrah"
    assert second["description"] == ""


class SearchStub(vivino.VivinoClient):
    """VivinoClient whose search page returns canned results."""

    def __init__(self, results):
        self._results = results
        self.queries: list[str] = []

    async def _search_vivino_html(self, query, language="en"):
        self.queries.append(query)
        return self._results


async def test_backfill_only_from_the_same_wine():
    other = {"vivino_id": 1, "grape_variety": "Merlot", "description": "x" * 20, "food_pairings": "Beef"}
    same = {"vivino_id": 7, "grape_variety": "Primitivo", "description": "", "food_pairings": "Pasta"}
    client = SearchStub([other, same])
    result = {"winery": "W", "name": "N", "vintage": 2024, "grape_variety": "",
              "description": "kept", "food_pairings": ""}
    await client._backfill_from_search(result, 7, "en")
    assert (result["grape_variety"], result["food_pairings"], result["description"]) == (
        "Primitivo", "Pasta", "kept")
    assert client.queries == ["W N 2024"]

    lone = SearchStub([other])
    result = {"winery": "W", "name": "N", "vintage": None, "grape_variety": "",
              "description": "", "food_pairings": ""}
    await lone._backfill_from_search(result, 7, "en")
    assert result["grape_variety"] == ""
    assert lone.queries == ["W N"]


# ── Vivino cellar page: Inertia deferred props (#39) ─────────────────

ENTRY = {"id": 1, "vintage": {"id": 555, "year": 2020, "wine": {"id": 9, "name": "Test",
         "winery": {"name": "W"}}}, "user_vintage": {"cellar_count": 2}}
DEFERRED_PAGE = {
    "component": "cellars/show_v2", "version": "v1",
    "props": {"auth": {"user": {}}, "errors": {}, "page": 1},
    "deferredProps": {"cellar": ["entries", "total_count"], "overview": ["overview"]},
}


def html_page(page_obj):
    blob = json.dumps(page_obj).replace('"', "&quot;")
    return f'<div id="app" data-page="{blob}"></div>'


class FakeResp:
    def __init__(self, status, body):
        self.status, self._body = status, body

    async def text(self):
        return self._body

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc):
        return False


class FakeSession:
    def __init__(self, responses):
        self.responses, self.calls = list(responses), []

    def get(self, url, headers=None, **kwargs):
        self.calls.append((url, dict(headers or {})))
        return FakeResp(*self.responses.pop(0))


def account_client(hass, responses):
    client = va.VivinoAccountClient(hass, "session=abc", "https://www.vivino.com/users/x/cellars/42")
    session = FakeSession(responses)
    client._get_session = lambda: session
    return client, session


def test_deferred_prop_names():
    assert va._deferred_prop_names(DEFERRED_PAGE) == ["entries", "total_count", "overview"]
    assert va._deferred_prop_names({"props": {}}) == []


async def test_page_one_loads_deferred_entries(hass):
    client, session = account_client(hass, [
        (200, html_page(DEFERRED_PAGE)),
        (200, json.dumps({"component": "cellars/show_v2",
                          "props": {"entries": [ENTRY], "total_count": 1}})),
    ])
    props = await client._get_props(1)
    assert props["entries"] == [ENTRY] and props["page"] == 1
    url, headers = session.calls[1]
    assert url.endswith("/cellars/42")
    assert headers["X-Inertia-Partial-Component"] == "cellars/show_v2"
    assert headers["X-Inertia-Partial-Data"] == "entries,total_count,overview"
    assert headers["X-Inertia"] == "true" and headers["X-Inertia-Version"] == "v1"


async def test_nothing_deferred_is_one_request(hass):
    plain = {"component": "cellars/show_v2", "version": "v1", "props": {"entries": [ENTRY]}}
    client, session = account_client(hass, [(200, html_page(plain))])
    assert (await client._get_props(1))["entries"] == [ENTRY]
    assert len(session.calls) == 1


async def test_later_pages_load_deferred_entries(hass):
    client, session = account_client(hass, [
        (200, json.dumps({**DEFERRED_PAGE, "props": {"page": 2}})),
        (200, json.dumps({"props": {"entries": [ENTRY]}})),
    ])
    assert (await client._get_props(2))["entries"] == [ENTRY]
    assert session.calls[1][0].endswith("?page=2")


async def test_redirect_on_deferred_request_is_an_auth_error(hass):
    client, _ = account_client(hass, [(200, html_page(DEFERRED_PAGE)), (302, "")])
    with pytest.raises(va.VivinoAuthError):
        await client._get_props(1)
