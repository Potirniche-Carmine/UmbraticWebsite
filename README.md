# Umbratic website

The website at https://umbratic.ai for Umbratic, the desktop app that puts your AI team in one chat, made by Carmine Potirniche. One lead, parallel workers, and blind cross-AI review across Claude Code, Codex, Antigravity, Grok Build, and OpenCode. No pricing, analytics, or form services.

HTML, CSS, and vanilla JavaScript. Preview with `python3 tools/serve.py` at http://127.0.0.1:4173. Check with `python3 tools/check-site.py`.

Cloudflare Pages project `umbratic` tracks `main`. `python3 tools/build-site.py` stages only public files in `dist/`; use `dist` as the deployment output. `_headers` keeps the privacy headers and `_redirects` sends removed routes (`/why`, `/solutions`, `/principles`, `/how-it-works`) to `/`. `404.html` answers every other unknown address, so its links start at the root. Keep the apex and www custom domains attached to this Pages project.

## Search

`sitemap.xml` lists every page but `404.html`, and `llms.txt` describes the site for AI assistants: add a new page to both and give `sitemap.xml` the day's date when a page changes. The home page carries the organization, site, and app as structured data. `tools/check-site.py` checks the sitemap against the pages.

## Docs

The Docs at `/docs/` are written in Markdown, one file a page in `docs/`, and `python3 tools/build-docs.py` makes each page's HTML beside it, with `llms-full.txt`, all of them in one file. Both are committed: run it after changing a page, and `tools/check-site.py` fails if a page is not what its Markdown makes. Each page is also served as its Markdown, at its address with `.md`, and carries it for **Copy as Markdown**. To add a page, write `docs/<name>.md`, beginning with `# Title` and a line saying what the page is, add it to `PAGES` in `tools/build-docs.py`, to `sitemap.xml` and to `llms.txt`. The script reads a small part of Markdown, listed at its top.


Installers come straight from the latest release of the public `Potirniche-Carmine/Umbratic` repository, so no link changes with a version. `assets/site.js` picks the one for the visitor's system and processor in the browser and points every `data-download` button at it; a visitor it cannot place goes to the Download page, which lists all four. Releases on the Download page lists each release published there: the version, one line on what is new, and a link to that release on GitHub for the full changelog. The List new releases workflow (`tools/sync-releases.py`) adds a newly published release when GitHub next runs its schedule, often hours later (`gh workflow run sync-releases.yml` does it at once), with the first sentence of its notes as the line, and pushes it to `main`; a line rewritten by hand stays.

## The demo

The home page runs the app's own interface with a sample team: no AI runs and nothing leaves the page. `assets/app/umbratic-demo.js` is built in the app's repository with `npm run build:demo -- --out <this folder>/assets/app`, which also writes the licences of what it bundles to `umbratic-demo.notices.txt`. Build it again when the app's look changes, and give its address in `data-umbratic-app` on the home page a new `?v=`. `assets/site.js` loads it after the page, near the screen, in a window at least 900 pixels wide. Until then, and in narrower windows, `assets/shots/demo-*.webp` stands in its place.

## Pictures

`assets/shots` are captures of that demo at twice their size, light and dark. `assets/cli` are the CLIs' marks as the app draws them. `assets/og.png`, the sharing picture, is `tools/og-card.html` captured at 1200 by 630 pixels.

Check desktop and mobile, light and dark, the menu, the demo, local links, and console errors before publishing.
