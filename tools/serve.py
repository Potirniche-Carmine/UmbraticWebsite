"""Serve the site at http://127.0.0.1:4173 as Cloudflare Pages does: /why is why.html, an unknown address is 404.html, with the page's policy."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent


def every_page():
    """The headers `_headers` gives every address (`/*`), so the preview has the same policy as the site."""
    found, inside = [], False
    for line in (ROOT / "_headers").read_text(encoding="utf-8").splitlines():
        if line.startswith("#") or not line.strip():
            continue
        if not line.startswith(" "):
            inside = line.strip() == "/*"
        elif inside:
            name, _, value = line.strip().partition(":")
            # A preview on http://127.0.0.1 has no use for HTTPS-only.
            if name != "Strict-Transport-Security":
                found.append((name, value.strip()))
    return found


EVERY_PAGE = every_page()


class Pages(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".json": "application/speculationrules+json", ".md": "text/markdown; charset=utf-8"}

    def translate_path(self, path):
        file = Path(super().translate_path(path))
        page = file.with_name(file.name + ".html")
        return str(page if not file.exists() and page.exists() else file)

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        body = (ROOT / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def end_headers(self):
        for name, value in EVERY_PAGE:
            self.send_header(name, value)
        super().end_headers()


ThreadingHTTPServer(("127.0.0.1", 4173), partial(Pages, directory=str(ROOT))).serve_forever()
