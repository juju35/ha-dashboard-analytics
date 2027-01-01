"""Aggregate lifecycle, opt-in and privacy boundaries."""

from datetime import UTC, datetime, timedelta
from unittest.mock import patch

from homeassistant.config_entries import SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType

from custom_components.dashboard_analytics.const import DOMAIN
from custom_components.dashboard_analytics.diagnostics import async_get_config_entry_diagnostics
from custom_components.dashboard_analytics.stats import Usage

NOW = datetime(2027, 1, 1, 10, tzinfo=UTC)
CONFIG = {"enabled": True, "days": 7, "dashboards": ["lovelace"], "tall": False}
EVENT = {
    "dashboard": "lovelace",
    "view": "home",
    "revision": 1,
    "items": [{"control": "", "count": 1}, {"control": "Light", "count": 2}],
}


async def test_storage(hass):
    stats = Usage(hass)
    assert not stats.add(EVENT, NOW)
    stats.configure(CONFIG, NOW)
    assert not stats.add(dict(EVENT, dashboard="other"), NOW)
    assert stats.add(EVENT, NOW)
    await stats.store.async_save(stats.data)
    restored = Usage(hass)
    await restored.load(NOW)
    result = restored.report(NOW, 7)
    assert result["visits"] == 1 and result["actions"] == 2
    assert sum(result["heat"]) == 2 and sum(result["series"]) == 1
    assert restored.report(NOW + timedelta(days=7), 7)["visits"] == 0
    assert not restored.data["buckets"]


async def test_api(hass, hass_ws_client, hass_read_only_access_token):
    with (
        patch(f"custom_components.{DOMAIN}.async_setup_frontend"),
        patch(f"custom_components.{DOMAIN}.async_register_resource"),
    ):
        flow = hass.config_entries.flow
        r = await flow.async_init(DOMAIN, context={"source": SOURCE_USER})
        r = await flow.async_configure(r["flow_id"], {})
        assert r["type"] is FlowResultType.CREATE_ENTRY
        await hass.async_block_till_done()
        client = await hass_ws_client(hass)
        reader = await hass_ws_client(hass, hass_read_only_access_token)

        async def send(who, method, **payload):
            await who.send_json_auto_id({"type": DOMAIN + "/" + method, **payload})
            return await who.receive_json()

        for method, args in [("report", {}), ("settings", CONFIG), ("clear", {})]:
            assert (await send(reader, method, **args))["error"]["code"] == "unauthorized"
        assert not (await send(reader, "count", **EVENT))["result"]
        assert (await send(client, "settings", **CONFIG))["success"]
        assert (await send(reader, "count", **EVENT))["result"]
        assert not (await send(reader, "count", **dict(EVENT, view="x?secret")))["success"]
        assert (await send(client, "report"))["result"]["actions"] == 2
        assert (await send(client, "clear"))["success"]
        assert not (await send(reader, "count", **EVENT))["result"]
        assert (await send(client, "report"))["result"]["actions"] == 0
        assert "Light" not in str(await async_get_config_entry_diagnostics(hass, r["result"]))
        assert await hass.config_entries.async_unload(r["result"].entry_id)
