"""#12: rack layout field and limits."""
from __future__ import annotations

import pytest

from custom_components.wine_cellar.websocket import _cabinet_shape_error
from custom_components.wine_cellar.wine_storage import WineCellarStorage


@pytest.mark.parametrize("fields, error", [
    ({"layout": "auto"}, None),
    ({"layout": "new_line"}, None),
    ({"layout": "full_width"}, None),
    ({"layout": "sideways"}, "layout must be one of auto, new_line, full_width"),
    ({"rows": 50, "cols": 50}, None),
    ({"rows": 51}, "rows must be between 1 and 50"),
])
def test_shape_error(fields, error):
    assert _cabinet_shape_error(fields) == error


async def test_add_cabinet_defaults_layout(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    assert storage.add_cabinet({"name": "A"})["layout"] == "auto"
    assert storage.add_cabinet({"name": "B", "layout": "full_width"})["layout"] == "full_width"
