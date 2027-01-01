"""Check navigation, consent boundaries and actual pointer/keyboard activation without a live HA instance."""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path("custom_components/dashboard_analytics/frontend")
with sync_playwright() as pw:
    browser = getattr(pw, os.getenv("ENGINE", "chromium")).launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 360, "height": 600})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route(
        "https://demo.test/**", lambda r: r.fulfill(content_type="text/html", body="<home-assistant></home-assistant>")
    )
    page.goto("https://demo.test/lovelace/home?secret=hidden")
    page.add_script_tag(path="scripts/mock.js")
    page.evaluate("""()=>{
      window.queue=[];
      window.h=window.demo(false);
      h.language='en';
      h.connection={sendMessagePromise:async msg=>queue.push(msg)};
      h.panels={lovelace:{component_name:'lovelace'}};
      const read=h.callWS;
      h.callWS=async m=>m.type.endsWith('/status')?{enabled:true,revision:1}:read();
      document.querySelector('home-assistant').hass=h;
      window.loadCardHelpers=async()=>({createCardElement:()=>document.createElement('button')});
    }""")
    page.add_script_tag(path=str(root / "dashboard-analytics-card.js"))
    page.evaluate("""()=>{
      window.tracked=document.createElement('dashboard-analytics-tracked-card');
      tracked.setConfig({card:{type:'button'},label:'Lamp'});
      document.body.append(tracked);
      window.dispatchEvent(new Event('location-changed'));
    }""")
    target = page.locator("dashboard-analytics-tracked-card button")
    target.click()
    target.press("Enter")
    target.evaluate("(el)=>el.click()")
    page.evaluate("""()=>{
      history.pushState({},'','/lovelace/kitchen');
      window.dispatchEvent(new Event('location-changed'));
    }""")
    first = page.evaluate("window.queue[0]")
    assert first["view"] == "home"
    assert first["items"] == [{"control": "", "count": 1}, {"control": "Lamp", "count": 2}]
    assert "secret" not in str(first)
    page.evaluate("""()=>{
      const panel=document.createElement('dashboard-analytics-panel');
      document.body.replaceChildren(panel);panel.hass=window.h;
    }""")
    page.locator('[data-tab="4"]').click()
    page.locator("#boards").fill("dashboard-test")
    page.evaluate("document.querySelector('dashboard-analytics-panel').hass=window.h")
    assert page.locator("#boards").input_value() == "dashboard-test"
    page.locator('[data-op="settings"]').click()
    page.locator('[data-tab="3"]').click()
    assert page.locator(".heatline").count() == 7
    assert not errors, errors
    browser.close()
