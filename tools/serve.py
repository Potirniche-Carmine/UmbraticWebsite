"""Serve the site at http://127.0.0.1:4173 as Cloudflare Pages does: /why is why.html, with the page's policy."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent


class Pages(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".json": "application/speculationrules+json"}

    def translate_path(self, path):
        file = Path(super().translate_path(path))
        page = file.with_name(file.name + ".html")
        return str(page if not file.exists() and page.exists() else file)

    def end_headers(self):
        self.send_header("Content-Security-Policy", "script-src 'self'; connect-src 'none'")
        self.send_header("Speculation-Rules", '"/speculation.json"')
        super().end_headers()


ThreadingHTTPServer(("127.0.0.1", 4173), partial(Pages, directory=str(ROOT))).serve_forever()
