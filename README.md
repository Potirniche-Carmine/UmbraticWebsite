# Umbratic website

The website at https://umbratic.ai for Umbratic, the desktop app that gives anyone their own team of AI agents in one chat, made by Carmine Potirniche. Its story: agent tools are built for developers, while in Umbratic you are the owner, the team does the work, and you just build. No pricing, analytics or form services.

HTML, CSS and vanilla JavaScript. Preview with `python3 tools/serve.py` at http://127.0.0.1:4173. Check with `python3 tools/check-site.py`.

Cloudflare Pages project `umbratic` tracks `main`. `python3 tools/build-site.py` stages only public files in `dist/`; use `dist` as the deployment output. `_headers` keeps the privacy headers and `_redirects` sends the old pages' addresses to the new ones. Keep the apex and www custom domains attached to this Pages project.

## The demo

The home page runs the Umbratic interface itself, with a scripted team in sample folders and no Settings: no AI runs and nothing leaves the page. `assets/app/umbratic-demo.js` is built from the app's repository with `npm run build:demo -- --out <this folder>/assets/app`, which also writes the licences of what it bundles to `umbratic-demo.notices.txt`. `assets/site.js` loads it only on a window at least 900 pixels wide, from the address in `data-umbratic-app`: give that address a new `?v=` with each build. Narrower windows see `assets/shots/demo-*.webp`.

## Pictures

`assets/shots` are captures of that demo at twice their size, light and dark. `assets/cli` are the CLIs' marks as the app draws them. `assets/og.png`, the sharing picture, is `tools/og-card.html` captured at 1200 by 630 pixels.

Check desktop and mobile, light and dark, the menu, the demo, local links and console errors before publishing.
