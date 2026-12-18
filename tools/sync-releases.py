"""Add each published Umbratic release that the Download page does not list yet to the top of its Releases.

Each one gets its version, the first sentence of its release notes, and a link to the release on GitHub. A listed
version is left as it is, so a line written by hand stays. When the page changes, the sitemap gets today's date.
"""

from datetime import date
import html
import json
import os
from pathlib import Path
import re
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent.parent
REPOSITORY = "Potirniche-Carmine/Umbratic"
HEADING = '<h2 id="releases-title">Releases</h2>\n'


def releases():
    request = Request(f"https://api.github.com/repos/{REPOSITORY}/releases?per_page=100",
                      headers={"Accept": "application/vnd.github+json"})
    if os.environ.get("GITHUB_TOKEN"):
        request.add_header("Authorization", f"Bearer {os.environ['GITHUB_TOKEN']}")
    with urlopen(request, timeout=30) as response:
        found = json.load(response)
    # Only a tag that is a plain version, and only a link to that release: both go into the page as they are.
    published = [r for r in found if not r["draft"] and not r["prerelease"] and re.fullmatch(r"v\d+(\.\d+){1,3}", r["tag_name"])
                 and r["html_url"].startswith(f"https://github.com/{REPOSITORY}/releases/")]
    return sorted(published, key=lambda r: [int(part) for part in re.findall(r"\d+", r["tag_name"])])


def first_sentence(notes):
    paragraph = (notes or "").strip().split("\n\n")[0].replace("\n", " ")
    plain = re.sub(r"[*_`]", "", re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", paragraph)).strip()
    sentence = re.split(r"(?<=[.!?])\s", plain, maxsplit=1)[0]
    return sentence.rstrip(".")


def main():
    page_path = ROOT / "download.html"
    page = page_path.read_text(encoding="utf-8")
    if HEADING not in page:
        raise SystemExit("download.html has no Releases heading to add releases under.")
    added = []
    for release in releases():
        version = release["tag_name"][1:]
        if f"<h3>{version}</h3>" in page:
            continue
        article = (f'  <article><h3>{version}</h3><div><p>{html.escape(first_sentence(release["body"]), quote=False)}</p>'
                   f'<a class="text-link" href="{html.escape(release["html_url"])}">Full changelog</a></div></article>\n')
        page = page.replace(HEADING, HEADING + article)
        added.append(version)
    if not added:
        print("The Download page lists every published release.")
        return
    page_path.write_text(page, encoding="utf-8")
    sitemap_path = ROOT / "sitemap.xml"
    sitemap = re.sub(r"(<loc>https://umbratic\.ai/download</loc><lastmod>)[^<]*", rf"\g<1>{date.today().isoformat()}",
                     sitemap_path.read_text(encoding="utf-8"))
    sitemap_path.write_text(sitemap, encoding="utf-8")
    print("Added " + ", ".join(added) + " to the Download page.")


if __name__ == "__main__":
    main()
