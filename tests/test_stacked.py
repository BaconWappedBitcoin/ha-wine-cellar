"""#4: stacked shelves (per-row slot counts)."""
from __future__ import annotations

import pytest

from homeassistant.exceptions import HomeAssistantError

from custom_components.wine_cellar import _async_register_services
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.websocket import _cabinet_shape_error
from custom_components.wine_cellar.wine_storage import WineCellarStorage

# The issue's own shape: 4 on top, 5 in the middle, 6 at the bottom.
STACK = {"id": "stack", "name": "Stack", "rows": 3, "cols": 6, "depth": 1,
         "storage_rows": [], "row_cols": [4, 5, None]}


@pytest.fixture
async def storage(hass):
    s = WineCellarStorage(hass)
    await s.async_load()
    s.raw_data["cabinets"] = []
    s.raw_data["wines"] = []
    s.add_cabinet(dict(STACK))
    hass.data.setdefault(DOMAIN, {})
    await _async_register_services(hass, s, vivino=None)
    return s


def test_row_width_and_capacity():
    W = WineCellarStorage
    assert [W.row_width(STACK, r) for r in range(3)] == [4, 5, 6]
    assert W.cabinet_capacity({**STACK, "type": "grid"}) == 15
    # Entries never exceed cols; missing entries are full rows.
    assert W.row_width({"cols": 3, "row_cols": [9]}, 0) == 3
    assert W.row_width({"cols": 3, "row_cols": [2]}, 1) == 3
    assert W.cabinet_capacity({"type": "grid", "rows": 2, "cols": 3, "depth": 2,
                               "row_cols": [2], "storage_rows": []}) == (2 + 3) * 2


def test_rack_slots_follow_widths():
    slots = WineCellarStorage.rack_slots(STACK)
    assert len(slots) == 15
    assert (0, 3) in slots and (0, 4) not in slots and (2, 5) in slots


async def test_lost_slot_after_shortening(storage):
    w = storage.add_wine({"name": "edge", "cabinet_id": "stack", "row": 1, "col": 4})
    assert storage.reconcile_placements() == []
    storage.update_cabinet("stack", {"row_cols": [4, 4, None]})
    fixed = storage.reconcile_placements()
    assert fixed == [{"name": "edge", "reason": "the rack was shrunk past its slot"}]
    assert storage.get_wine(w["id"])["cabinet_id"] == ""


async def test_import_location_respects_row_width(storage):
    # CSV rows/cols are 1-based.
    assert storage.resolve_import_location({"cabinet": "Stack", "row": 1, "col": 4})["col"] == 3
    assert storage.resolve_import_location({"cabinet": "Stack", "row": 1, "col": 5}) is None
    assert storage.resolve_import_location({"cabinet": "Stack", "row": 3, "col": 6})["col"] == 5


async def test_next_free_and_move_respect_row_width(hass, storage):
    for c in range(4):
        storage.add_wine({"name": f"top{c}", "cabinet_id": "stack", "row": 0, "col": c})
    w = storage.add_wine({"name": "new", "cabinet_id": ""})
    res = await hass.services.async_call(DOMAIN, "move_wine", {
        "wine_id": w["id"], "cabinet_id": "stack", "next_free": True}, blocking=True, return_response=True)
    # Top row (4 wide) is full, so the next free slot is the start of row 1.
    assert (res["wine"]["row"], res["wine"]["col"]) == (1, 0)
    with pytest.raises(HomeAssistantError, match="does not exist on Stack"):
        await hass.services.async_call(DOMAIN, "move_wine", {
            "wine_id": w["id"], "cabinet_id": "stack", "row": 0, "col": 4}, blocking=True)


@pytest.mark.parametrize("row_cols, error", [
    ([4, 5, None], None),
    ([], None),
    ([0], "each row_cols entry must be empty or a whole number from 1 to 50"),
    (["4"], "each row_cols entry must be empty or a whole number from 1 to 50"),
    ("4,5", "row_cols must be a list with one entry per row"),
])
def test_row_cols_validation(row_cols, error):
    assert _cabinet_shape_error({"row_cols": row_cols}) == error


async def test_add_cabinet_stores_row_cols(storage):
    assert storage.add_cabinet({"name": "plain"})["row_cols"] == []
