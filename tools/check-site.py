"""Check local page links, assets, duplicate IDs, and JavaScript syntax."""

from html.parser import HTMLParser
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent.parent


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.references = []
        self.headings = 0
        self.errors = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "h1":
            self.headings += 1
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.errors.append(f"Duplicate ID: {attrs['id']}")
            self.ids.add(attrs["id"])
        if tag == "img" and "alt" not in attrs:
            self.errors.append("An image has no alt attribute")
        for attribute in ("src", "href"):
            if attrs.get(attribute):
                self.references.append(attrs[attribute])


pages = {path: Page(path) for path in ROOT.glob("*.html")}
errors = []
for path, page in pages.items():
    if page.headings != 1:
        page.errors.append(f"Expected one h1; found {page.headings}")
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc:
            continue
        if not url.path:
            target = path
        elif url.path.startswith("/"):
            target = (ROOT / unquote(url.path).lstrip("/")).resolve()
        else:
            target = (path.parent / unquote(url.path)).resolve()
        if target.is_dir():
            target = target / "index.html"
        elif not target.exists() and target.with_name(target.name + ".html").exists():
            target = target.with_name(target.name + ".html")  # Cloudflare Pages serves /why from why.html.
        if not target.exists():
            page.errors.append(f"Missing local target: {reference}")
        elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            page.errors.append(f"Missing anchor: {reference}")
    errors.extend(f"{path.name}: {error}" for error in page.errors)

for script in (ROOT / "assets").glob("*.js"):
    result = subprocess.run(["node", "--check", str(script)], capture_output=True, text=True)
    if result.returncode:
        errors.append(result.stderr)

if errors:
    raise SystemExit("\n".join(errors))
print(f"PASS: {len(pages)} pages; local links, assets, IDs, image text, and JavaScript syntax.")
