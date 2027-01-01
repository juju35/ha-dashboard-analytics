"""Reproducible card screenshots with fictional entities only."""

import json
import os
from pathlib import Path

from gif import record_gif
from playwright.sync_api import sync_playwright

root = next(Path("custom_components").glob("*/manifest.json")).parent
slug = root.name.replace("_", "-")
Path("screenshots").mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = getattr(pw, os.getenv("ENGINE", "chromium")).launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 420, "height": 1200})
    if os.getenv("BUILD_ICON"):
        for size, file in [(256, "icon"), (512, "icon@2x"), (256, "logo"), (512, "logo@2x")]:
            page.set_content(
                f"<style>body{{margin:0}}svg{{width:{size}px;height:{size}px}}</style>"
                + (root / "brand/icon.svg").read_text()
            )
            page.locator("svg").screenshot(path=str(root / f"brand/{file}.png"), omit_background=True)
    page.route("https://demo.test/**", lambda route: route.fulfill(content_type="text/html", body="<main></main>"))
    page.goto("https://demo.test/")
    page.route("**/fr.json*", lambda route: route.fulfill(json=json.loads((root / "frontend/fr.json").read_text())))
    page.add_style_tag(content="body{margin:0}ha-card{border-radius:14px;background:var(--card-background-color)}")
    page.add_script_tag(path=str(root / "frontend" / f"{slug}-card.js"))
    page.add_script_tag(path="scripts/mock.js")
    for mode in ("card", "mini", "panel", "dashboards", "controls", "activity", "settings"):
        for dark in (False, True):
            page.set_viewport_size({"width": 420 if mode in ("card", "mini") else 840, "height": 650})
            page.evaluate(
                """([slug,mode,dark])=>{
              document.body.style.cssText=dark?
                'background:#111926;--card-background-color:#202834;--primary-text-color:white;--secondary-text-color:#cdd6e2':
                'background:#eff3f8;--card-background-color:white;--primary-text-color:#183432';
              const index=['panel','dashboards','controls','activity','settings'].indexOf(mode);
              const el=document.createElement(slug+(index>=0?'-panel':mode==='mini'?'-mini-card':'-card'));
              if(index>=0)el.tab=index;
              document.querySelector("main").replaceChildren(el);
              el.setConfig({entity:'sensor.demo'});
              el.hass=window.demo(dark,mode);
              window.card=el;
            }""",
                [slug, mode, dark],
            )
            page.wait_for_timeout(200)
            page.evaluate("window.check()")
            name = mode + ("-dark" if dark else "")
            page.locator("main").screenshot(path=f"screenshots/{name}.png", animations="disabled")
            if mode == "card":
                record_gif(page, f"{slug}-card", "drawing" + ("-dark" if dark else ""), 6000)
            if mode == "mini":
                page.locator("button.expand").click()
                assert page.locator("section").count()
    browser.close()
