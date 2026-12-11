"""Service-layer tests: get_wines, get_cabinets, move_wine, remove_wine (#6, #24)."""
from __future__ import annotations

from datetime import datetime

import pytest
import voluptuous as vol

from homeassistant.exceptions import HomeAssistantError, ServiceValidationError

from custom_components.wine_cellar import _async_register_services
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.wine_storage import WineCellarStorage


@pytest.fixture
async def cellar(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    # Start from a known layout, whatever the defaults are.
    storage.raw_data["cabinets"] = []
    storage.raw_data["wines"] = []
    storage.add_cabinet({
        "id": "rack-a", "name": "Rack A", "rows": 3, "cols": 2, "depth": 2,
        "storage_rows": [{"row": 2, "name": "Bin", "type": "bulk", "capacity": 3}],
        "order": 1,
    })
    storage.add_cabinet({"id": "rack-b", "name": "Rack B", "rows": 1, "cols": 1, "order": 0})
    w1 = storage.add_wine({"name": "Barolo", "cabinet_id": "rack-a", "row": 0, "col": 0})
    w2 = storage.add_wine({"name": "Chablis", "cabinet_id": "rack-a", "row": 0, "col": 1})
    w3 = storage.add_wine({"name": "Loose", "cabinet_id": ""})
    hass.data.setdefault(DOMAIN, {})
    await _async_register_services(hass, storage, vivino=None)
    return storage, w1["id"], w2["id"], w3["id"]


async def call(hass, service, data=None, response=True):
    return await hass.services.async_call(
        DOMAIN, service, data or {}, blocking=True, return_response=response
    )


async def test_get_wines(hass, cellar):
    storage, w1, w2, w3 = cellar
    every = await call(hass, "get_wines")
    assert every["count"] == 3 and {w["name"] for w in every["wines"]} == {"Barolo", "Chablis", "Loose"}
    rack = await call(hass, "get_wines", {"cabinet_id": "rack-a"})
    assert rack["count"] == 2
    loose = await call(hass, "get_wines", {"cabinet_id": ""})
    assert [w["id"] for w in loose["wines"]] == [w3]
    # A response is a copy: mutating it must not touch storage.
    rack["wines"][0]["name"] = "changed"
    assert storage.get_wine(rack["wines"][0]["id"])["name"] != "changed"


async def test_get_wines_requires_response(hass, cellar):
    with pytest.raises(ServiceValidationError):
        await call(hass, "get_wines", response=False)


async def test_get_cabinets(hass, cellar):
    res = await call(hass, "get_cabinets")
    assert [c["id"] for c in res["cabinets"]] == ["rack-b", "rack-a"]  # by order
    a = res["cabinets"][1]
    # 2 grid rows x 2 cols x depth 2 = 8, plus a 3-bottle bin
    assert a["capacity"] == 11 and a["bottle_count"] == 2
    assert res["unassigned_count"] == 1


async def test_move_to_slot_bin_and_unassigned(hass, cellar):
    storage, w1, w2, w3 = cellar
    res = await call(hass, "move_wine", {"wine_id": w3, "cabinet_id": "rack-a",
                                         "row": 1, "col": 1, "depth": 1})
    assert (res["wine"]["row"], res["wine"]["col"], res["wine"]["depth"]) == (1, 1, 1)
    res = await call(hass, "move_wine", {"wine_id": w3, "cabinet_id": "rack-a",
                                         "zone": "storage-2", "depth": 2})
    assert res["wine"]["zone"] == "storage-2" and res["wine"]["row"] is None
    # Unassign clears any position passed along with it.
    res = await call(hass, "move_wine", {"wine_id": w3, "cabinet_id": "", "row": 1, "col": 1})
    assert res["wine"]["cabinet_id"] == "" and res["wine"]["row"] is None
    # Without a response variable it still works.
    assert await call(hass, "move_wine", {"wine_id": w3, "cabinet_id": "rack-b",
                                          "row": 0, "col": 0}, response=False) is None
    assert storage.get_wine(w3)["cabinet_id"] == "rack-b"


@pytest.mark.parametrize("data, message", [
    ({"cabinet_id": "rack-a", "row": 0, "col": 1}, "already in that slot"),
    ({"cabinet_id": "nope", "row": 0, "col": 0}, "no rack with id 'nope'"),
    ({"cabinet_id": "rack-a", "row": 5, "col": 0}, "does not exist on Rack A"),
    ({"cabinet_id": "rack-a", "row": 2, "col": 0}, "does not exist on Rack A"),  # row is a bin
    ({"cabinet_id": "rack-a", "row": 0, "col": 0, "depth": 2}, "does not exist"),
    ({"cabinet_id": "rack-a", "zone": "storage-2", "depth": 3}, "does not exist"),
    ({"cabinet_id": "rack-a", "zone": "storage-9"}, "does not exist"),
    ({"cabinet_id": "rack-a", "row": 0}, "needs both row and col"),
    ({"cabinet_id": "rack-a", "zone": "storage-2", "row": 1, "col": 1}, "takes a zone"),
])
async def test_move_refusals(hass, cellar, data, message):
    storage, w1, w2, w3 = cellar
    before = dict(storage.get_wine(w1))
    with pytest.raises(HomeAssistantError, match=message):
        await call(hass, "move_wine", {"wine_id": w1, **data})
    assert storage.get_wine(w1) == before


async def test_move_same_slot_other_depth_ok(hass, cellar):
    storage, w1, w2, w3 = cellar
    res = await call(hass, "move_wine", {"wine_id": w2, "cabinet_id": "rack-a",
                                         "row": 0, "col": 0, "depth": 1})
    assert res["wine"]["depth"] == 1
    # Moving a bottle onto its own slot is not a collision with itself.
    await call(hass, "move_wine", {"wine_id": w1, "cabinet_id": "rack-a", "row": 0, "col": 0})


async def test_move_unknown_wine_and_bad_values(hass, cellar):
    with pytest.raises(HomeAssistantError, match="No wine with id 'ghost'"):
        await call(hass, "move_wine", {"wine_id": "ghost", "cabinet_id": "rack-a", "row": 0, "col": 0})
    with pytest.raises(vol.Invalid):
        await call(hass, "move_wine", {"wine_id": "x", "cabinet_id": "rack-a", "row": -1, "col": 0})


async def test_remove(hass, cellar):
    storage, w1, w2, w3 = cellar
    res = await call(hass, "remove_wine", {
        "wine_id": w1, "reason": "drank", "notes": "Birthday",
        "removed_at": "2026-12-10T19:30:00+01:00",
    })
    assert res == {"wine_id": w1, "reason": "drank", "removed_at": "2026-12-10T18:30:00+00:00"}
    entry = storage.wine_history[-1]
    assert entry["original_id"] == w1 and entry["notes"] == "Birthday"
    assert entry["removed_at"] == "2026-12-10T18:30:00+00:00"
    assert storage.get_wine(w1) is None
    # Default timestamp is now, notes empty, and no response requested.
    assert await call(hass, "remove_wine", {"wine_id": w2}, response=False) is None
    entry = storage.wine_history[-1]
    assert entry["reason"] == "other" and entry["notes"] == ""
    assert datetime.fromisoformat(entry["removed_at"]).tzinfo is not None


async def test_remove_naive_time_is_local(hass, cellar):
    storage, w1, w2, w3 = cellar
    await hass.config.async_set_time_zone("Europe/Copenhagen")
    res = await call(hass, "remove_wine", {"wine_id": w1, "removed_at": "2026-07-01 12:00:00"})
    assert res["removed_at"] == "2026-07-01T10:00:00+00:00"  # CEST is UTC+2


async def test_remove_unknown_raises(hass, cellar):
    with pytest.raises(HomeAssistantError, match="No wine with id 'ghost'"):
        await call(hass, "remove_wine", {"wine_id": "ghost"})


# ── next_free (#24 item 6) ──────────────────────────────────────────

async def move_next(hass, wine_id, **data):
    res = await call(hass, "move_wine", {"wine_id": wine_id, "next_free": True, **data})
    w = res["wine"]
    return (w["cabinet_id"], w["row"], w["col"], w["zone"], w["depth"])


async def test_next_free_rack_order(hass, cellar):
    storage, w1, w2, w3 = cellar
    # (0,0) front taken by w1 -> its back depth is next.
    assert await move_next(hass, w3, cabinet_id="rack-a") == ("rack-a", 0, 0, "", 1)
    extra = storage.add_wine({"name": "Extra", "cabinet_id": ""})["id"]
    # (0,0) is now full, (0,1) front is w2 -> (0,1) back.
    assert await move_next(hass, extra, cabinet_id="rack-a") == ("rack-a", 0, 1, "", 1)


async def test_next_free_start_slot_and_wrap(hass, cellar):
    storage, w1, w2, w3 = cellar
    assert await move_next(hass, w3, cabinet_id="rack-a", row=1, col=1) == ("rack-a", 1, 1, "", 0)
    # Fill the rest of row 1 so a search from (1,1) must wrap to row 0.
    for r, c, d in [(1, 1, 1), (1, 0, 0), (1, 0, 1)]:
        storage.add_wine({"name": "f", "cabinet_id": "rack-a", "row": r, "col": c, "depth": d})
    extra = storage.add_wine({"name": "Extra", "cabinet_id": ""})["id"]
    assert await move_next(hass, extra, cabinet_id="rack-a", row=1, col=1) == ("rack-a", 0, 0, "", 1)


async def test_next_free_own_slot_counts_as_free(hass, cellar):
    storage, w1, w2, w3 = cellar
    assert await move_next(hass, w1, cabinet_id="rack-a") == ("rack-a", 0, 0, "", 0)


async def test_next_free_bin_reuses_gaps(hass, cellar):
    storage, w1, w2, w3 = cellar
    storage.add_wine({"name": "b1", "cabinet_id": "rack-a", "zone": "storage-2", "depth": 0})
    storage.add_wine({"name": "b3", "cabinet_id": "rack-a", "zone": "storage-2", "depth": 2})
    assert await move_next(hass, w3, cabinet_id="rack-a", zone="storage-2") == ("rack-a", None, None, "storage-2", 1)
    extra = storage.add_wine({"name": "Extra", "cabinet_id": ""})["id"]
    with pytest.raises(HomeAssistantError, match="Bin on Rack A is full"):
        await move_next(hass, extra, cabinet_id="rack-a", zone="storage-2")


@pytest.mark.parametrize("data, message", [
    ({"cabinet_id": "rack-b"}, "every rack slot on Rack B is full"),
    ({"cabinet_id": ""}, "needs a cabinet_id"),
    ({"cabinet_id": "rack-a", "depth": 1}, "leave depth out"),
    ({"cabinet_id": "rack-a", "row": 1}, "both row and col"),
    ({"cabinet_id": "rack-a", "row": 2, "col": 0}, "does not exist on Rack A"),
    ({"cabinet_id": "rack-a", "zone": "storage-7"}, "has no bin 'storage-7'"),
    ({"cabinet_id": "nope"}, "no rack with id 'nope'"),
])
async def test_next_free_refusals(hass, cellar, data, message):
    storage, w1, w2, w3 = cellar
    storage.add_wine({"name": "fills rack-b", "cabinet_id": "rack-b", "row": 0, "col": 0})
    before = dict(storage.get_wine(w3))
    with pytest.raises(HomeAssistantError, match=message):
        await move_next(hass, w3, **data)
    assert storage.get_wine(w3) == before
