"""Shared pytest setup: a test Home Assistant with custom integrations enabled.

Run from the repository root:  uv run --group test pytest
(Home Assistant does not install on Windows: use Linux, macOS, WSL or Docker.)
"""
from __future__ import annotations

import pytest

pytest_plugins = ["pytest_homeassistant_custom_component"]


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    yield
