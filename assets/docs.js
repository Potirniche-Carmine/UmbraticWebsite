// The Docs: copying a page's Markdown or a block of code, the menu on a phone, and the heading being read.
// Everything here asks the network for nothing.

function copier(button, text, fallback) {
  const label = button.textContent;
  let reset;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text());
      button.textContent = "Copied";
    } catch {
      button.textContent = fallback;
    }
    clearTimeout(reset);
    reset = setTimeout(() => { button.textContent = label; }, 1800);
  });
}

// Copy as Markdown: each Docs page carries its own Markdown.
const copyMarkdown = document.querySelector("[data-copy-markdown]");
const pageMarkdown = document.getElementById("markdown");
if (copyMarkdown && pageMarkdown) copier(copyMarkdown, () => pageMarkdown.textContent, "Use View as Markdown");

// A Copy button on every block of code.
for (const pre of document.querySelectorAll(".doc pre")) {
  const frame = document.createElement("div");
  frame.className = "code";
  pre.replaceWith(frame);
  frame.append(pre);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "code-copy";
  button.textContent = "Copy";
  frame.append(button);
  copier(button, () => pre.textContent, "Select to copy");
}

// The Docs menu folds behind a button on a narrow window.
const docsToggle = document.querySelector(".docs-nav-toggle");
const docsNav = document.getElementById("docs-nav");
if (docsToggle && docsNav) {
  const setOpen = (open) => {
    docsToggle.setAttribute("aria-expanded", String(open));
    docsNav.classList.toggle("is-open", open);
  };
  docsToggle.addEventListener("click", () => setOpen(!docsNav.classList.contains("is-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && docsNav.classList.contains("is-open")) { setOpen(false); docsToggle.focus(); }
  });
}

// On this page marks the heading being read: the last one above a line near the top of the window.
const tocLinks = [...document.querySelectorAll(".doc-toc a")];
if (tocLinks.length) {
  const headings = tocLinks.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  let frame = 0;
  const mark = () => {
    frame = 0;
    const line = Math.min(innerHeight * 0.3, 240);
    let current = 0;
    headings.forEach((heading, index) => { if (heading && heading.getBoundingClientRect().top <= line) current = index; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = headings.length - 1;
    tocLinks.forEach((link, index) => {
      link.classList.toggle("is-current", index === current);
      if (index === current) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(mark); }, { passive: true });
  mark();
}
