"""Browser regression checks against a running production or development server.

    python -m pip install playwright
    python -m playwright install chromium firefox webkit
    python scripts/check-motion.py http://localhost:3000
"""
import json
import os
from pathlib import Path
import sys
from playwright.sync_api import expect, sync_playwright

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]
PROJECTS = json.loads((Path(__file__).resolve().parents[1] / "src/data/projects.json").read_text(encoding="utf8"))


def scroll(page, selector, offset=0):
    page.locator(selector).evaluate(
        "(el, offset) => scrollBy({top:el.getBoundingClientRect().top + offset, behavior:'instant'})", offset
    )


def check(engine):
    executable = os.environ.get(f"PLAYWRIGHT_{engine.name.upper()}_EXECUTABLE")
    browser = engine.launch(executable_path=executable)
    context = browser.new_context(viewport={"width": 1440, "height": 900}, permissions=[])
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    try:
        page.goto(BASE + "/#home")
        expect(page.locator("main > section")).to_have_count(9)
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        page.set_viewport_size({"width": 1440, "height": 900})
        stage = page.locator(".product-stage").first
        for offset, label in [(350, "My contribution"), (0, "Problem")]:
            scroll(page, ".product-stage >> nth=0", offset)
            expect(stage.get_by_role("button", name=label, exact=True)).to_have_attribute("aria-pressed", "true")
        for project in [p for p in PROJECTS if p["featured"]]:
            stage = page.locator(f"#project-{project['id']}")
            for name in ["Problem", "Solution", "Workflow", "Engineering", "My contribution", "Result"]:
                button = stage.get_by_role("button", name=name, exact=True)
                button.focus()
                button.press("Enter")
                expect(button).to_have_attribute("aria-pressed", "true")
                expect(stage.locator(".scene-copy[data-current=true]")).to_be_visible()
        page.emulate_media(reduced_motion="reduce")
        expect(page.locator(".product-spread").first).to_have_css("position", "static")
        expect(page.locator(".earth")).to_have_css("animation-name", "none")
        page.goto(BASE + "/#engineering")
        page.locator("#engineering").get_by_role("button", name="CapstoneX").click()
        page.get_by_role("button", name="Human review").click()
        expect(page.locator(".flow-note")).to_contain_text("reviewer")
        page.locator("#skills").get_by_role("button", name="AI / ML").click()
        page.get_by_role("button", name="XGBoost").click()
        expect(page.locator(".evidence a").first).to_have_attribute("href", "/projects/carbon-footprint-ai")
        page.locator(".credentials summary").click()
        trigger = page.get_by_role("button", name="Preview Visual Elements of User Interface Design")
        trigger.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(trigger).to_be_focused()
        page.set_viewport_size({"width": 390, "height": 844})
        page.get_by_role("button", name="Open navigation menu").click()
        page.get_by_role("dialog").get_by_role("link", name="Selected work").click()
        expect(page).to_have_url(BASE + "/#projects")
        page.go_back()
        expect(page).to_have_url(BASE + "/#engineering")
        page.go_forward()
        expect(page).to_have_url(BASE + "/#projects")
        page.set_viewport_size({"width": 1024, "height": 580})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.emulate_media(reduced_motion="no-preference")
        expect(page.locator(".product-spread").first).to_have_css("position", "static")
        for project in PROJECTS:
            page.goto(BASE + "/projects/" + project["slug"])
            expect(page.locator("main h1")).to_have_text(project["title"])
        page.goto(BASE + "/recruiter")
        expect(page.locator(".recruiter h1")).to_have_text("Kunal Khaire")
        with page.expect_download() as download:
            page.locator(".recruiter a[download]").click()
        assert Path(download.value.path()).read_bytes().startswith(b"%PDF")
        page.goto(BASE + "/#contact")
        expect(page.locator(".contact-cta")).to_have_attribute("href", "mailto:kunalkhaire302@gmail.com")
        assert not errors, errors
        print(f"{engine.name}: passed", flush=True)
    finally:
        browser.close()


with sync_playwright() as playwright:
    for engine in (playwright.chromium, playwright.firefox, playwright.webkit):
        check(engine)
