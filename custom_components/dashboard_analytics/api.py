"""Authenticated ingestion, admin-only reporting and settings."""

import voluptuous as vol
from homeassistant.components import websocket_api as ws
from homeassistant.core import callback
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .stats import DAYS

SLUG = vol.All(str, vol.Match(r"^[a-zA-Z0-9_-]{1,64}\Z"))
CONTROL = vol.All(str, vol.Match(r"^[\w .-]{0,48}\Z"))
DASHBOARDS = vol.All([SLUG], vol.Length(max=20))


def _get(hass, connection, msg):
    usage = hass.data.get(DOMAIN)
    if usage is None:
        connection.send_error(msg["id"], "not_loaded", "Unavailable")
    return usage


@ws.websocket_command({vol.Required("type"): DOMAIN + "/status", vol.Required("dashboard"): SLUG})
@callback
def status(hass, connection, msg):
    if usage := _get(hass, connection, msg):
        connection.send_result(
            msg["id"], {"enabled": usage.accepts(msg["dashboard"]), "revision": usage.data["revision"]}
        )


@ws.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/count",
        vol.Required("dashboard"): SLUG,
        vol.Required("view"): SLUG,
        vol.Required("revision"): int,
        vol.Required("items"): vol.All(
            [{vol.Required("control"): CONTROL, vol.Required("count"): vol.All(int, vol.Range(min=1, max=25))}],
            vol.Length(min=1, max=16),
        ),
    }
)
@callback
def count(hass, connection, msg):
    if usage := _get(hass, connection, msg):
        connection.send_result(msg["id"], usage.add(msg, dt_util.now()))


@ws.require_admin
@ws.websocket_command({vol.Required("type"): DOMAIN + "/report", vol.Optional("period", default=7): vol.In(DAYS)})
@callback
def report(hass, connection, msg):
    if usage := _get(hass, connection, msg):
        connection.send_result(msg["id"], usage.report(dt_util.now(), msg["period"]))


@ws.require_admin
@ws.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/settings",
        vol.Required("enabled"): bool,
        vol.Required("days"): vol.In(DAYS),
        vol.Required("dashboards"): DASHBOARDS,
        vol.Required("tall"): bool,
        vol.Optional("hidden", default=False): bool,
    }
)
@ws.async_response
async def settings(hass, connection, msg):
    if usage := _get(hass, connection, msg):
        usage.configure({k: msg[k] for k in ("enabled", "days", "dashboards", "tall", "hidden")}, dt_util.now())
        await usage.store.async_save(usage.data)
        connection.send_result(msg["id"], True)


@ws.require_admin
@ws.websocket_command({vol.Required("type"): DOMAIN + "/clear"})
@ws.async_response
async def clear(hass, connection, msg):
    if usage := _get(hass, connection, msg):
        usage.data["buckets"].clear()
        usage.data["revision"] += 1
        await usage.store.async_save(usage.data)
        connection.send_result(msg["id"], True)
