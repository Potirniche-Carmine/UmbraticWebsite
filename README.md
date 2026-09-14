# Umbratic Website

A static marketing website built around one line: Your AI. Your Servers. Our Team.

The site uses HTML, CSS, and a small amount of vanilla JavaScript. There is no build step, package manager, or framework.

Run a local preview from this folder:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

The home page demo uses three fixed examples in `assets/demo.js`. A prompt opens one chat. Responses stream in the browser, and each chat keeps its own progress. Stop, continue, replay, copy, and reset work without a server or AI provider. A page reload clears the demo. Reduced motion shows the full response at once.

`assets/demo.css` uses the Umbratic desktop app's colours, sidebar width, header height, and prompt shape. `assets/home.css` contains the home page layout. The shared `--font-ui` token keeps the website and demo text in one font.

The document and code examples open a read-only review panel. Code shows the old and new lines with word highlights. The layout fits the panel width without extra controls. Closing a panel restores focus; Escape closes the panel. The demo uses larger text, standard font weights, and stable text nodes during streaming.

The two product images are captures of the real Umbratic renderer with sample content. CSS crops them to the review panels. Select an image to enlarge it in a keyboard-accessible dialog. The document capture shows a selected sentence and feedback; the code capture shows the original and updated file with a word highlight.

Run the static checks:

```sh
python tools/check-site.py
```

For interaction changes, also check all three prompts, switching during a response, stop and continue, replay, reset during a response, and the three-chat limit. Check review panels, screenshot enlargement, keyboard access, reduced motion, and the chat drawer at phone and desktop widths. Save local review images under `.local/review/`.
