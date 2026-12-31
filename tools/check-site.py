"""Check local page links, assets, duplicate IDs, the sitemap, structured data, JavaScript syntax, and that the Docs are what their Markdown makes."""

from html.parser import HTMLParser
import json
from pathlib import Path
import re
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
        self.canonical = None
        self.data = None
        self.errors = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "h1":
            self.headings += 1
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        self.data = "" if tag == "script" and attrs.get("type") == "application/ld+json" else None
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.errors.append(f"Duplicate ID: {attrs['id']}")
            self.ids.add(attrs["id"])
        if tag == "img" and "alt" not in attrs:
            self.errors.append("An image has no alt attribute")
        for attribute in ("src", "href"):
            if attrs.get(attribute):
                self.references.append(attrs[attribute])

    def handle_data(self, data):
        if self.data is not None:
            self.data += data

    def handle_endtag(self, tag):
        if tag == "script" and self.data is not None:
            try:
                json.loads(self.data)
            except ValueError as error:
                self.errors.append(f"Structured data is not JSON: {error}")
            self.data = None


errors = []
# The Docs pages are built from docs/*.md (tools/build-docs.py): each must be what its Markdown makes now.
docs = subprocess.run(["python3", str(ROOT / "tools" / "build-docs.py"), "--check"], capture_output=True, text=True)
if docs.returncode:
    errors.append((docs.stderr or docs.stdout).strip())
pages = {path: Page(path) for path in [*ROOT.glob("*.html"), *(ROOT / "docs").glob("*.html")]}


def served(target):
    """The file the site answers a path with: a folder's index.html, and why.html for /why, as Cloudflare Pages does."""
    if target.is_dir():
        target = target / "index.html"
    elif not target.exists():
        target = target.with_name(target.name + ".html")
    return target if target.exists() else None


def address_of(path):
    """The address a page is served at."""
    name = "" if path.stem == "index" else path.stem
    return "https://umbratic.ai/" + (f"docs/{name}" if path.parent.name == "docs" else name)


# Every page but 404.html names its own address, and the sitemap lists exactly those.
canonicals = {page.canonical for path, page in pages.items() if path.name != "404.html"}
for path, page in pages.items():
    address = address_of(path)
    if path.name != "404.html" and page.canonical != address:
        page.errors.append(f"Canonical should be {address}")
listed = set(re.findall(r"<loc>(.*?)</loc>", (ROOT / "sitemap.xml").read_text(encoding="utf-8")))
if listed != canonicals:
    errors.append(f"sitemap.xml and the pages differ: {sorted(listed ^ canonicals)}")
redirects = {line.split()[0] for line in (ROOT / "_redirects").read_text(encoding="utf-8").splitlines() if line.strip()}
errors.extend(f"_redirects sends {path.name} away" for path in pages if path.parent == ROOT and redirects & {f"/{path.stem}", f"/{path.name}"})
for path, page in pages.items():
    if page.headings != 1:
        page.errors.append(f"Expected one h1; found {page.headings}")
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc:
            continue
        folder = ROOT if url.path.startswith("/") else path.parent
        target = served((folder / unquote(url.path).lstrip("/")).resolve()) if url.path else path
        if not target:
            page.errors.append(f"Missing local target: {reference}")
        elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            page.errors.append(f"Missing anchor: {reference}")
    errors.extend(f"{path.relative_to(ROOT)}: {error}" for error in page.errors)

# Each redirect leads to a page.
for line in (ROOT / "_redirects").read_text(encoding="utf-8").splitlines():
    if not line.strip():
        continue
    source, target = line.split()[:2]
    # Another site's address, such as /install.sh on to the install script on GitHub, is not looked up.
    if not target.startswith("https://") and not served(ROOT / target.lstrip("/")):
        errors.append(f"_redirects sends {source} to {target}, which is not a page")
    if (ROOT / source.lstrip("/")).exists() or (ROOT / (source.lstrip("/") + ".html")).exists():
        errors.append(f"_redirects sends {source} away, but it is still a page")

for script in (ROOT / "assets").glob("*.js"):
    result = subprocess.run(["node", "--check", str(script)], capture_output=True, text=True)
    if result.returncode:
        errors.append(result.stderr)

if errors:
    raise SystemExit("\n".join(errors))
print(f"PASS: {len(pages)} pages; local links, assets, IDs, image text, sitemap, redirects, structured data, and JavaScript syntax.")
