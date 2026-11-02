# Umbratic website

The static website for [Umbratic](https://github.com/Potirniche-Carmine/Umbratic), an open-source AI harness for code, files, and documents.

HTML, CSS, and vanilla JavaScript. No build step, package manager, framework, analytics, or third-party form scripts. Existing hosting serves the repository as static files.

Cloudflare Pages reads `_headers` to prevent response transformations and restrict scripts to this site, with script-initiated network connections disabled. Keep these privacy headers when changing hosting.

## Preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`. Stop the server when finished.

## Check

```sh
python3 tools/check-site.py
```

The checker verifies local links and assets, anchor targets, duplicate IDs, image alt attributes, page headings, and JavaScript syntax. Check phone and desktop layouts, keyboard navigation, the mobile menu, and screenshot dialogs in a browser.

The home page uses three scripted examples in `assets/demo.js`; it makes no model requests and clears on reload. Check prompts, chat switching, stop/continue, replay, reset, review panels, and the phone chat drawer after interaction changes. Reduced motion displays responses immediately.

The product screenshots are real app captures with sample content. Their enlargement dialog supports keyboard focus and Escape. Save local review captures in `.local/review/`.

Regenerate the social preview with `python3 tools/generate-og-card.py` (requires Pillow). Downloads and source links point to the public GitHub repository and releases.

Enterprise setup, custom deployment, and optional paid support enquiries go to [potirnichecarmine@gmail.com](mailto:potirnichecarmine@gmail.com). The software remains free under the MIT License; scope and pricing are agreed directly.
