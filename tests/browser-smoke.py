#!/usr/bin/env python3
"""Offline Chromium regression tests; never calls a real sharing endpoint.

Run: python3 tests/browser-smoke.py
Needs Python Playwright and Chromium (Playwright cache or /usr/bin/chromium).
The HTTP server is localhost-only and outbound requests are intercepted/blocked.
Results default to ../browser-results.json; override with --output.
"""
from __future__ import annotations

import argparse
import base64
import functools
import json
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = json.loads((ROOT / "tests/fixtures/compat-cards.json").read_text(encoding="utf-8"))
PUBLIC_BASE = "https://lolhtkorea-svg.github.io/dalgeul-share/"
PLAY_HREF = ("https://play.google.com/store/apps/details?id=kr.dalgeul.saju.next"
             "&utm_source=result_share&utm_campaign=dalgeul_share")


def encode(info):
    text = json.dumps(info, ensure_ascii=False, separators=(",", ":"))
    return base64.urlsafe_b64encode(text.encode()).decode().rstrip("=")


def daily():
    result = dict(next(x["info"] for x in FIXTURES["legacy"] if x["name"] == "full-week-0"))
    family = FIXTURES["publishedDays"][0]
    result.update(headline=family["scenes"][0][0], summary=family["scenes"][0][0],
                  today=family["scenes"][0][1], todayAdvice=family["advice"][0],
                  todayCaution=family["avoid"][0])
    return result


def couple():
    result = dict(next(x["info"] for x in FIXTURES["legacy"] if x["name"] == "couple-0"))
    result["summary"] = FIXTURES["publishedCoupleTitles"][0]
    result["score"] = 89
    return result


STUB = r"""
(() => {
  window.__test = {init: 0, scrap: 0, sends: [], copies: [], writes: [], failScrap: false};
  Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
    writeText: async value => {window.__test.copies.push(value);}
  }});
  const originalSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function(key, value) {
    window.__test.writes.push({key, value});
    return originalSetItem.call(this, key, value);
  };
  window.Kakao = {
    isInitialized: () => window.__test.init > 0,
    init: () => {window.__test.init++;},
    Share: {
      scrapImage: async () => {
        window.__test.scrap++;
        if (window.__test.failScrap) throw Error('Synthetic image failure');
        return {original: {url: 'https://k.kakaocdn.net/dn/offline-fixture.png'}};
      },
      sendDefault: template => {
        // A capture only. No SDK is imported and no network call is made.
        window.__test.sends.push(JSON.parse(JSON.stringify(template)));
      }
    }
  };
})();
"""


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


class Suite:
    def __init__(self, browser, base):
        self.browser = browser
        self.base = base
        self.results = []

    def run(self, name, test, *, no_sdk=False, expect_sdk_abort=False):
        context = self.browser.new_context(viewport={"width": 360, "height": 800})
        context.add_init_script(STUB + ("delete window.Kakao;" if no_sdk else ""))
        requests, blocked, errors, console_errors = [], [], [], []

        def route_request(route):
            request = route.request
            url = request.url
            headers = request.all_headers()
            requests.append({"url": url, "referer": headers.get("referer"), "method": request.method})
            if url.startswith(self.base):
                if urlsplit(url).path == "/favicon.ico":
                    route.fulfill(status=204, body="")
                else:
                    route.continue_()
            else:
                blocked.append(url)
                route.abort("blockedbyclient")

        context.route("**/*", route_request)
        page = context.new_page()
        page.set_default_timeout(7000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        started = time.monotonic()
        details = {}
        try:
            details = test(page) or {}
            assert not errors, f"Unhandled page errors: {errors}"
            assert all("#" not in req["url"] for req in requests), "Fragment appeared in HTTP request"
            assert all(not req["referer"] for req in requests), "A Referer header was sent"
            assert page.evaluate("({local: localStorage.length, session: sessionStorage.length})") == {"local": 0, "session": 0}
            assert page.evaluate("window.__test.writes") == [], "Application wrote persistent storage"
            assert context.cookies() == [], "Unexpected cookies"
            if expect_sdk_abort:
                assert blocked and all(urlsplit(u).hostname == "t1.kakaocdn.net" for u in blocked)
            else:
                assert blocked == [], f"Unexpected outbound request attempted: {blocked}"
            details["http_request_count"] = len(requests)
            details["blocked_external_requests"] = len(blocked)
            details["requests_have_no_fragment_or_referer"] = True
            details["persistent_storage_writes"] = 0
            self.results.append({"name": name, "status": "passed", "details": details})
        except Exception as error:
            self.results.append({"name": name, "status": "failed", "error": str(error),
                                 "page_errors": errors, "blocked": blocked})
        finally:
            self.results[-1]["console_errors"] = console_errors
            self.results[-1]["duration_ms"] = round((time.monotonic() - started) * 1000)
            context.close()

    def goto(self, page, path, token):
        page.goto(self.base + path + "#" + token, wait_until="networkidle")

    @staticmethod
    def ready(page):
        page.wait_for_function("!document.getElementById('prepare-share').disabled")
        assert page.locator("#prepare-share").is_visible()
        assert page.locator("#prepare-share").inner_text() == "카카오톡 연결 준비"
        assert page.evaluate("({init:__test.init,scrap:__test.scrap,sends:__test.sends.length})") == {"init": 0, "scrap": 0, "sends": 0}

    @staticmethod
    def assert_width(page):
        width = page.viewport_size["width"]
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Horizontal overflow at {width}px"

    def assert_install(self, page, kind):
        self.assert_width(page)
        install = page.locator("a#install")
        assert install.get_attribute("href") == PLAY_HREF, "Play URL must be independent of the result"
        assert "google play" in " ".join(install.inner_text().lower().split())
        title = install.locator("#install-title")
        assert title.is_visible()
        text = title.inner_text().strip()
        if kind:
            assert ("궁합" if kind == "couple" else "운세") in text
        else:
            assert text and "궁합" not in text and "운세" not in text
        assert page.locator("a[href]").evaluate_all(
            "links => links.every(link => !link.pathname.split('/').includes('testers'))"
        ), "Tester guide should not be linked from shared results"
        install.click(trial=True)  # Verify hit testing without opening the store.
        box = install.bounding_box()
        assert box and box["height"] >= 44, "Play link needs a mobile tap target"

    def two_click_share(self, page):
        info = daily()
        self.goto(page, "compose.html", encode(info))
        self.ready(page)
        self.assert_width(page)
        assert page.locator("#excerpt").inner_text() == info["headline"]
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent === '카카오톡 친구 선택'")
        assert page.evaluate("({init:__test.init,scrap:__test.scrap,sends:__test.sends.length})") == {"init": 1, "scrap": 1, "sends": 0}
        page.locator("#prepare-share").click()
        assert page.evaluate("__test.sends.length") == 1
        template = page.evaluate("__test.sends[0]")
        assert template["objectType"] == "feed"
        assert template["content"]["description"] == info["headline"]
        link = template["content"]["link"]
        assert link["webUrl"] == link["mobileWebUrl"]
        assert link["webUrl"].startswith(PUBLIC_BASE + "#")
        assert page.evaluate("async token => (await DalgeulFortuneCard.read(token)).info", urlsplit(link["webUrl"]).fragment) == info
        assert not any(key in json.dumps(template) for key in ("birthDate", "phone", "TEST_PRIVATE"))
        return {"share_calls_initial": 0, "share_calls_after_prepare": 0,
                "share_calls_after_second_click_mocked": 1, "link_token_length": len(urlsplit(link["webUrl"]).fragment)}

    def legacy_rendering(self, page):
        count = 0
        for name, fmt in [("summary-only-0", "raw"), ("truncated-week-4", "r1"),
                          ("full-week-0", "f1"), ("couple-0", "r1")]:
            fixture = next(x for x in FIXTURES["legacy"] if x["name"] == name)
            self.goto(page, "index.html", fixture["tokens"][fmt])
            page.wait_for_function("!document.getElementById('open').disabled")
            assert page.locator("button#open").is_visible()
            assert fixture["info"]["summary"] in page.locator("body").inner_text()
            self.assert_install(page, fixture["info"]["kind"])
            assert page.evaluate("__test.init + __test.scrap + __test.sends.length") == 0
            count += 1
        return {"legacy_link_examples": count, "formats": ["raw", "r1", "f1"]}

    def new_couple_rendering(self, page):
        info = couple()
        self.goto(page, "index.html", encode(info))
        page.wait_for_function("!document.getElementById('open').disabled")
        assert "89%" in page.locator("h1").inner_text()
        assert info["summary"] in page.locator("body").inner_text()
        self.assert_install(page, info["kind"])
        assert page.evaluate("__test.init + __test.scrap + __test.sends.length") == 0

    def web_fallback(self, page):
        page.set_viewport_size({"width": 320, "height": 640})
        for info in (daily(), couple()):
            self.goto(page, "index.html?view=web", encode(info))
            lead = info["summary"] if info["kind"] == "couple" else info["headline"]
            page.wait_for_function("text => document.querySelector('#lead')?.textContent === text", arg=lead)
            assert page.locator("button#open").count() == 1
            assert page.locator("#open").is_hidden()
            self.assert_install(page, info["kind"])
        return {"viewport_width": 320, "result_types": ["personal", "couple"], "app_retry_hidden": True}

    def f2_roundtrip(self, page):
        fixture = FIXTURES.get("longBoundaryCase")
        assert fixture, "Missing longBoundaryCase fixture"
        info = fixture["info"]
        self.goto(page, "compose.html", encode(info))
        self.ready(page)
        token = page.evaluate("info => DalgeulFortuneCard.webToken(info, DalgeulResultLink.pack(info))", info)
        assert token.startswith("f2."), f"Expected compact fallback, got {token[:3]}"
        assert len(token) <= 1100
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent === '카카오톡 친구 선택'")
        page.locator("#prepare-share").click()
        sent = page.evaluate("__test.sends[0].content.link.webUrl")
        assert urlsplit(sent).fragment == token
        self.goto(page, "index.html", token)
        page.wait_for_function("!document.getElementById('open').disabled")
        decoded = page.evaluate("async token => await DalgeulFortuneCard.read(token)", token)
        assert decoded["info"] == info
        assert "." not in decoded["token"]
        assert base64.urlsafe_b64decode(decoded["token"] + "=" * (-len(decoded["token"]) % 4))
        assert info["today"] in page.locator("body").inner_text()
        self.assert_install(page, info["kind"])
        return {"compact_prefix": "f2", "compact_token_length": len(token), "roundtrip_exact": True}

    def image_failure_retry(self, page):
        self.goto(page, "compose.html", encode(daily()))
        self.ready(page)
        page.evaluate("__test.failScrap = true")
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent.includes('다시 시도')")
        assert page.locator("#copy-result").is_visible()
        assert page.locator("#view-result").is_visible()
        page.locator("#copy-result").click()
        assert page.evaluate("__test.copies.length") == 1
        assert page.evaluate("__test.sends.length") == 0
        page.evaluate("__test.failScrap = false")
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent === '카카오톡 친구 선택'")
        assert page.evaluate("__test.sends.length") == 0
        return {"copy_and_preview_survive_failure": True, "retry_recovers": True}

    def sdk_load_failure(self, page):
        self.goto(page, "compose.html", encode(daily()))
        self.ready(page)
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent.includes('다시 시도')")
        assert page.locator("#copy-result").is_visible()
        assert page.locator("#view-result").is_visible()
        assert page.evaluate("__test.sends.length") == 0

    def invalid_links(self, page):
        sensitive = dict(daily(), birthDate="1985-01-01", name="TEST_PRIVATE")
        injection = dict(daily(), headline='<img src=x onerror="window.__injected=true">')
        for token in ["f1.invalid!", encode(sensitive), encode(injection)]:
            self.goto(page, "compose.html", token)
            page.locator("#error").wait_for(state="visible")
            assert page.locator("#prepare-share").is_hidden()
            assert page.locator("#view-result").is_hidden()
            assert page.locator("#copy-result").is_hidden()
            assert "TEST_PRIVATE" not in page.locator("body").inner_text()
            assert page.evaluate("window.__injected === undefined")
            assert page.evaluate("__test.init + __test.scrap + __test.sends.length") == 0
            self.goto(page, "index.html", token)
            page.locator("#error").wait_for(state="visible")
            assert page.locator("button#open").is_disabled()
            self.assert_install(page, None)
            assert "TEST_PRIVATE" not in page.locator("body").inner_text()
            assert page.evaluate("window.__injected === undefined")
            assert page.evaluate("__test.init + __test.scrap + __test.sends.length") == 0
        return {"rejected_examples": 3, "automatic_external_calls": 0}

    def changed_hash(self, page):
        self.goto(page, "compose.html", encode(daily()))
        self.ready(page)
        page.locator("#prepare-share").click()
        page.wait_for_function("document.getElementById('prepare-share').textContent === '카카오톡 친구 선택'")
        # Hash-only navigation must invalidate the old ready-to-send handler.
        page.evaluate("location.hash = 'f1.invalid!'")
        page.locator("#error").wait_for(state="visible")
        assert page.locator("#prepare-share").is_hidden()
        assert page.evaluate("__test.sends.length") == 0
        return {"stale_share_handler_unavailable": True}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT.parent / "browser-results.json")
    parser.add_argument("--chromium", help="Optional absolute Chromium executable path")
    options = parser.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        with sync_playwright() as p:
            chromium = options.chromium or (p.chromium.executable_path
                       if Path(p.chromium.executable_path).is_file() else "/usr/bin/chromium")
            try:
                browser = p.chromium.launch(executable_path=chromium, args=["--no-sandbox"], headless=True)
            except Exception as error:
                report = {"runtime": "Chromium via Python Playwright", "status": "blocked",
                          "external_network_allowed": False, "real_messages_sent": 0,
                          "passed": 0, "failed": 0, "blocked": 9,
                          "reason": "Chromium could not start; no browser test was executed.",
                          "launch_error": str(error), "tests": []}
                options.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                print(json.dumps({k: v for k, v in report.items() if k != "launch_error"}, ensure_ascii=False, indent=2))
                return 2
            suite = Suite(browser, f"http://127.0.0.1:{server.server_port}/")
            suite.run("new daily card uses explicit two-click mocked sharing", suite.two_click_share)
            suite.run("legacy raw/r1/f1 results render on 360px screen", suite.legacy_rendering)
            suite.run("new weekly couple card renders", suite.new_couple_rendering)
            suite.run("web fallback keeps a tappable Play link on 320px screens", suite.web_fallback)
            suite.run("long valid card f2 browser roundtrip and mocked sharing", suite.f2_roundtrip)
            suite.run("image preparation failure preserves alternatives and retries", suite.image_failure_retry)
            suite.run("SDK network failure preserves alternatives", suite.sdk_load_failure,
                      no_sdk=True, expect_sdk_abort=True)
            suite.run("malformed/private/injected input rejected before external work", suite.invalid_links)
            suite.run("same-page hash change removes stale sharing state", suite.changed_hash)
            report = {"runtime": "Chromium via Python Playwright", "status": "completed", "browser_version": browser.version,
                      "external_network_allowed": False, "real_messages_sent": 0,
                      "passed": sum(r["status"] == "passed" for r in suite.results),
                      "failed": sum(r["status"] == "failed" for r in suite.results), "tests": suite.results}
            options.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            browser.close()
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return int(report["failed"] > 0)
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    raise SystemExit(main())
