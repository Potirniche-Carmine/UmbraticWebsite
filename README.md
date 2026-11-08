# Umbratic website

The public project website at https://umbratic.ai for the personal, open-source AI workspace built and used by Carmine Potirniche. No pricing, service packages, analytics, or external form services.

HTML, CSS, and vanilla JavaScript. Preview with `python3 -m http.server 4173 --bind 127.0.0.1`. Check with `python3 tools/check-site.py`.

Cloudflare Pages project `umbratic` tracks `main`. `python3 tools/build-site.py` stages only public assets in `dist/`; use `dist` as the deployment output. `_headers` preserves privacy headers. Keep the apex and www custom domains attached to this Pages project.

The current screenshots are unedited captures of Umbratic’s real renderer with sample content, captured November 8, 2026 at `/preview.html?theme=dark&showcase=1`. The workspace and review images reflect development source, which may be ahead of packaged releases. Click review images to enlarge, use Escape to close. Navigation and image viewing support keyboard use.

Check desktop and mobile layouts, menu operation, screenshot dialogs, local links, and console errors before publishing. Glass navigation has reduced-transparency and increased-contrast fallbacks, and respects reduced motion.
