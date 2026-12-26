"""Build the Docs from their Markdown: docs/<page>.md becomes docs/<page>.html, and llms-full.txt is all of them.

Each page is written once, in Markdown, and served twice: as a page of the site, and as the Markdown itself at the same
address with .md, which a person can copy and give to an AI. The page carries its Markdown too, for its Copy button.

    python3 tools/build-docs.py           writes the pages
    python3 tools/build-docs.py --check   fails if a page is not what its Markdown makes

Only Python's own library is used, so the Markdown it reads is a small part of the language: headings (#, ##, ###),
paragraphs, lists (- and 1.) with indented lines continuing an item, tables, fenced code, notes (> lines), `code`,
**bold** and [links](address).
"""

from html import escape
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
SITE = "https://umbratic.ai"
# The sidebar, in order: each section's name and its pages, as the file's name without .md and its name in the sidebar.
# Previous and next follow this order too.
SECTIONS = [
    ("Getting started", [
        ("index", "Introduction"),
        ("install", "Install"),
    ]),
    ("Using Umbratic", [
        ("projects", "Projects"),
        ("chats", "Chats"),
        ("direct-messages", "Direct messages"),
        ("agents", "Your AI CLIs"),
        ("board", "Board and automations"),
        ("local-models", "Local models"),
        ("keyboard", "Keyboard shortcuts"),
    ]),
    ("Remote control", [
        ("remote-control", "Overview"),
        ("remote-tailscale", "Tailscale"),
        ("remote-cloudflare", "Cloudflare"),
        ("remote-server", "Your own server"),
        ("remote-ssh", "Servers over SSH"),
    ]),
    ("Reference", [
        ("settings", "Settings"),
        ("data", "Data and privacy"),
    ]),
]
PAGES = [page for _, pages in SECTIONS for page in pages]
SECTION_OF = {name: section for section, pages in SECTIONS for name, _ in pages}

def address(name):
    return "/docs/" if name == "index" else f"/docs/{name}"


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"[`*]", "", text).lower()).strip("-")


def plain(text):
    """Markdown's marks taken off, for a description."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    return re.sub(r"[`*]", "", text)


def inline(text):
    """One line's `code`, **bold** and [links](address)."""
    parts = text.split("`")
    if len(parts) % 2 == 0:
        raise SystemExit(f"A ` is not closed in: {text}")
    out = []
    for index, part in enumerate(parts):
        if index % 2:
            out.append(f"<code>{escape(part, quote=False)}</code>")
            continue
        part = escape(part, quote=False)

        def link(match):
            label, target = match.group(1), match.group(2)
            if not re.match(r"(https://|/|#|mailto:)", target):
                raise SystemExit(f"A link must begin with https://, /, # or mailto: — {target}")
            return f'<a href="{escape(target)}">{label}</a>'

        part = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, part)
        out.append(re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", part))
    return "".join(out)


def render(lines):
    """The body's blocks as HTML, and the ## and ### headings as (level, id, text) for On this page."""
    html, headings, used = [], [], set()
    index = 0

    def item_lines(first):
        """A list item's text: its first line and the indented lines after it."""
        nonlocal index
        text = [first]
        while index < len(lines) and lines[index].startswith("  ") and lines[index].strip():
            text.append(lines[index].strip())
            index += 1
        return " ".join(text)

    while index < len(lines):
        line = lines[index]
        if not line.strip():
            index += 1
        elif line.startswith("```"):
            language = line[3:].strip()
            index += 1
            code = []
            while index < len(lines) and not lines[index].startswith("```"):
                code.append(lines[index])
                index += 1
            index += 1
            kind = f' data-language="{escape(language)}"' if language else ""
            html.append(f"<pre{kind}><code>" + escape("\n".join(code), quote=False) + "</code></pre>")
        elif line.startswith(">"):
            note = []
            while index < len(lines) and lines[index].startswith(">"):
                note.append(lines[index][1:].strip())
                index += 1
            html.append(f'<div class="note"><p>{inline(" ".join(note))}</p></div>')
        elif match := re.match(r"(#{2,3}) (.+)", line):
            level, text = len(match.group(1)), match.group(2).strip()
            mark = slug(text)
            if mark in used:
                raise SystemExit(f"Two headings would share the id {mark}")
            used.add(mark)
            headings.append((level, mark, plain(text)))
            html.append(f'<h{level} id="{mark}"><a class="anchor" href="#{mark}">{inline(text)}</a></h{level}>')
            index += 1
        elif line.startswith("#"):
            raise SystemExit(f"Only the first line is a # heading; use ## or ###: {line}")
        elif line.startswith("|"):
            rows = []
            while index < len(lines) and lines[index].startswith("|"):
                rows.append([cell.strip() for cell in lines[index].strip().strip("|").split("|")])
                index += 1
            if len(rows) < 2 or not all(re.fullmatch(r":?-+:?", cell) for cell in rows[1]):
                raise SystemExit(f"A table needs a line of dashes under its first: {rows[0]}")
            head = "".join(f'<th scope="col">{inline(cell)}</th>' for cell in rows[0])
            body = "".join("<tr>" + "".join(f"<td>{inline(cell)}</td>" for cell in row) + "</tr>" for row in rows[2:])
            html.append(f'<div class="table"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
        elif re.match(r"(\d+\.|-) ", line):
            ordered = line[0].isdigit()
            marker = r"\d+\. " if ordered else r"- "
            start = int(line.split(".")[0]) if ordered else 1
            items = []
            while index < len(lines) and re.match(marker, lines[index]):
                first = re.sub(f"^{marker}", "", lines[index])
                index += 1
                items.append(f"<li>{inline(item_lines(first))}</li>")
            tag = "ol" if ordered else "ul"
            begin = f' start="{start}"' if start != 1 else ""
            html.append(f"<{tag}{begin}>" + "".join(items) + f"</{tag}>")
        else:
            text = []
            while index < len(lines) and lines[index].strip() and not re.match(r"(#|\||```|>|\d+\. |- )", lines[index]):
                text.append(lines[index].strip())
                index += 1
            html.append(f"<p>{inline(' '.join(text))}</p>")
    return "\n".join(html), headings


def read(name):
    """A page's Markdown: its title (the # line), its lead (the paragraph under it) and the rest."""
    source = (DOCS / f"{name}.md").read_text(encoding="utf-8")
    if "</script" in source.lower():
        raise SystemExit(f"docs/{name}.md cannot hold </script: the page carries its Markdown in one")
    lines = source.rstrip("\n").split("\n")
    if not lines[0].startswith("# "):
        raise SystemExit(f"docs/{name}.md must begin with its title: # Title")
    title = lines[0][2:].strip()
    rest = lines[1:]
    while rest and not rest[0].strip():
        rest = rest[1:]
    lead = []
    while rest and rest[0].strip() and not re.match(r"(#|\||```|>|\d+\. |- )", rest[0]):
        lead.append(rest[0].strip())
        rest = rest[1:]
    if not lead:
        raise SystemExit(f"docs/{name}.md needs a line under its title saying what the page is")
    return source, title, " ".join(lead), rest


def page(name, label):
    source, title, lead, rest = read(name)
    body, headings = render(rest)
    names = [each for each, _ in PAGES]
    at = names.index(name)

    def entry(each, text):
        current = ' aria-current="page"' if each == name else ""
        return f'<a href="{address(each)}"{current}>{escape(text)}</a>'

    menu = "".join(
        f'<div class="docs-group"><p>{escape(section)}</p>' + "".join(entry(each, text) for each, text in pages) + "</div>"
        for section, pages in SECTIONS
    )
    contents = ""
    if len(headings) > 1:
        contents = (
            '<aside class="doc-toc"><nav aria-label="On this page"><p>On this page</p>'
            + "".join(f'<a class="toc-{level}" href="#{mark}">{escape(text)}</a>' for level, mark, text in headings)
            + "</nav></aside>"
        )

    def neighbour(each, kind):
        return f'<a class="doc-{kind}" href="{address(each)}"><span>{escape(plain(read(each)[1]))}</span></a>'

    turn = ""
    if at > 0:
        turn += neighbour(names[at - 1], "previous")
    if at + 1 < len(PAGES):
        turn += neighbour(names[at + 1], "next")
    described = escape(plain(lead).rstrip("."))
    heading = escape(plain(title))
    full = f"{heading} | Umbratic Docs" if name != "index" else "Docs | Umbratic"
    link = SITE + address(name)
    markdown = f"/docs/{name}.md"
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{full}</title>
  <meta name="description" content="{described}">
  <meta name="robots" content="max-image-preview:large">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f7f7f5">
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#161618">
  <link rel="canonical" href="{link}">
  <link rel="alternate" type="text/markdown" href="{markdown}">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Umbratic">
  <meta property="og:title" content="{full}">
  <meta property="og:description" content="{described}">
  <meta property="og:url" content="{link}">
  <meta property="og:image" content="https://umbratic.ai/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Umbratic — Your AI team, in one chat">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{full}">
  <meta name="twitter:description" content="{described}">
  <meta name="twitter:image" content="https://umbratic.ai/assets/og.png">
  <link rel="icon" href="/brand/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32x32.png">
  <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
  <link rel="stylesheet" href="/assets/site.css?v={STYLE}">
  <script src="/assets/site.js?v={SCRIPT}" defer></script>
  <script src="/assets/docs.js?v=3" defer></script>
</head>
<body class="docs-page">
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="header-inner shell">
  <a class="brand" href="/" aria-label="Umbratic home"><img class="mark" src="/brand/umbratic-mark.svg" alt="" width="26" height="32"><span>Umbratic</span></a>
  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav class="nav" id="site-nav" aria-label="Primary navigation"><a href="/how-it-works">How it works</a><a href="/docs/" aria-current="page">Docs</a><a href="https://github.com/Potirniche-Carmine/Umbratic">GitHub</a><a class="nav-cta" href="/download">Download</a></nav>
</div></header>
<div class="docs shell">
<aside class="docs-side">
  <button class="docs-nav-toggle" type="button" aria-expanded="false" aria-controls="docs-nav">{escape(SECTION_OF[name])}<span aria-hidden="true">›</span><strong>{escape(label)}</strong></button>
  <nav class="docs-nav" id="docs-nav" aria-label="Docs">{menu}</nav>
</aside>
<main id="main" class="doc">
<div class="doc-head">
  <h1>{inline(title)}</h1>
  <p class="lead">{inline(lead)}</p>
  <div class="doc-tools"><button type="button" class="doc-copy" data-copy-markdown>Copy as Markdown</button><a href="{markdown}">View as Markdown</a></div>
</div>
{body}
<nav class="doc-turn" aria-label="Previous and next">{turn}</nav>
</main>
{contents}
</div>
<footer class="shell">
  <a class="footer-brand" href="/"><img class="mark" src="/brand/umbratic-mark.svg" alt="" width="22" height="28">Umbratic<span class="footer-tagline">Run your team</span></a>
  <nav aria-label="Footer navigation"><a href="/download">Download</a><a href="/how-it-works">How it works</a><a href="/docs/">Docs</a><a href="https://github.com/Potirniche-Carmine/Umbratic">GitHub</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a><span>© 2026 Umbratic</span></nav>
</footer>
<script type="text/markdown" id="markdown">{source}</script>
</body>
</html>
"""


def versions():
    """The numbers the other pages load the styles and the script with, so the Docs load the same."""
    home = (ROOT / "index.html").read_text(encoding="utf-8")
    return re.search(r"site\.css\?v=(\d+)", home).group(1), re.search(r"site\.js\?v=(\d+)", home).group(1)


STYLE, SCRIPT = versions()


def built():
    """Every file the Docs are made of, by its path from the site's root."""
    files = {f"docs/{'index' if name == 'index' else name}.html": page(name, label) for name, label in PAGES}
    whole = ["# Umbratic Docs", "", f"Every page of {SITE}/docs/ as Markdown, one after another.", ""]
    for name, _ in PAGES:
        whole += [f"<!-- {SITE}{address(name)} -->", "", (DOCS / f"{name}.md").read_text(encoding="utf-8").rstrip("\n"), ""]
    files["llms-full.txt"] = "\n".join(whole)
    return files


def main():
    check = "--check" in sys.argv
    stale = []
    for path, text in built().items():
        target = ROOT / path
        if check:
            if not target.exists() or target.read_text(encoding="utf-8") != text:
                stale.append(path)
        else:
            target.write_text(text, encoding="utf-8")
    made = {f"{name}.html" for name, _ in PAGES}
    for left in sorted(path for path in DOCS.glob("*.html") if path.name not in made):
        if check:
            stale.append(f"docs/{left.name} (no page makes it now)")
        else:
            left.unlink()
    listed = {f"{name}.md" for name, _ in PAGES}
    extra = sorted(path.name for path in DOCS.glob("*.md") if path.name not in listed)
    if extra:
        raise SystemExit(f"docs/ has Markdown the menu does not list (tools/build-docs.py SECTIONS): {', '.join(extra)}")
    if stale:
        raise SystemExit("Run python3 tools/build-docs.py: these are not what their Markdown makes: " + ", ".join(stale))
    print(f"{'Checked' if check else 'Built'} {len(PAGES)} Docs pages and llms-full.txt.")


if __name__ == "__main__":
    main()
