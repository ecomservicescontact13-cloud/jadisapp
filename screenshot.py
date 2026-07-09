import http.server
import socketserver
import threading
import time
import os
import json
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

PORT = 8765
BASE_DIR = os.path.join(os.path.dirname(__file__), "dist")

ROUTES = {
    "/aujourdhui": "aujourdhui.html",
    "/reflet": "reflet.html",
    "/jardin": "jardin.html",
    "/miftah": os.path.join("miftah", "index.html"),
}

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        if path in ROUTES:
            self.path = "/" + ROUTES[path].replace("\\", "/")
        return super().do_GET()

    def log_message(self, format, *args):
        pass

server = socketserver.TCPServer(("127.0.0.1", PORT), Handler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
time.sleep(1)

try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context()

        pages = [
            ("aujourdhui", "Aujourd'hui"),
            ("reflet", "Reflet"),
            ("miftah", "Miftah"),
            ("jardin", "Jardin"),
        ]

        for route, name in pages:
            page = context.new_page()
            page.set_viewport_size({"width": 390, "height": 844})

            if route == "reflet":
                reflet_state = json.dumps({
                    "state": {
                        "hasCompletedOnboarding": True,
                        "answers": [],
                        "profile": {
                            "scores": {"priere": 7, "dhikr": 5, "caractere": 6, "relations": 8, "sante": 4, "intention": 7},
                            "dominant": "relations",
                            "weaknesses": ["sante"],
                            "archetype": "L'Équilibré",
                            "advice": ["Prenez soin de votre corps."],
                        },
                        "lastRecalibratedAt": None,
                    }
                })
                page.goto(f"http://127.0.0.1:{PORT}/")
                page.evaluate("(state) => localStorage.setItem('jadis-reflet', state)", reflet_state)

            url = f"http://127.0.0.1:{PORT}/{route}"
            print(f"Navigating to {url}")
            response = page.goto(url, wait_until="networkidle")
            print(f"Status: {response.status if response else 'None'}")
            page.wait_for_timeout(3000)
            path = os.path.join(os.path.dirname(__file__), f".tmp-screenshot/{route}.png")
            page.screenshot(path=path, full_page=False)
            page.close()
            print(f"Screenshot saved: {path}")

        browser.close()
finally:
    server.shutdown()
