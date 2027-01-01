"""Local dashboard usage. The browser module is inert until configured."""

from datetime import timedelta

from homeassistant.components import panel_custom, websocket_api
from homeassistant.components.frontend import async_remove_panel
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from . import api
from .const import CARD_URL, DOMAIN, VERSION
from .frontend import async_register_resource, async_remove_resource, async_setup_frontend
from .stats import Usage

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PANEL = "dashboard-analytics"


async def async_setup(hass, config):
    await async_setup_frontend(hass)
    for command in (api.status, api.count, api.report, api.settings, api.clear):
        websocket_api.async_register_command(hass, command)
    return True


async def async_setup_entry(hass, entry):
    usage = Usage(hass)
    await usage.load(dt_util.now())
    hass.data[DOMAIN] = usage
    await async_register_resource(hass)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL,
        webcomponent_name=PANEL + "-panel",
        sidebar_title="Dashboard Analytics",
        sidebar_icon="mdi:chart-box-outline",
        module_url=f"{CARD_URL}?v={VERSION}",
        require_admin=True,
    )

    async def cleanup(_now):
        usage.prune(dt_util.now())
        await usage.store.async_save(usage.data)

    entry.async_on_unload(async_track_time_interval(hass, cleanup, timedelta(hours=1)))
    return True


async def async_unload_entry(hass, entry):
    usage = hass.data.pop(DOMAIN)
    async_remove_panel(hass, PANEL)
    await usage.store.async_save(usage.data)
    return True


async def async_remove_entry(hass, entry):
    await Usage(hass).store.async_remove()
    await async_remove_resource(hass)
