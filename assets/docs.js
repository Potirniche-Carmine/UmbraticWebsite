// Copy as Markdown: each Docs page carries its own Markdown, so copying it asks the network for nothing.
const copyMarkdown = document.querySelector("[data-copy-markdown]");
const pageMarkdown = document.getElementById("markdown");

if (copyMarkdown && pageMarkdown) {
  const label = copyMarkdown.textContent;
  let reset;
  copyMarkdown.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pageMarkdown.textContent);
      copyMarkdown.textContent = "Copied";
    } catch {
      // No clipboard here: the Markdown itself is one link away.
      copyMarkdown.textContent = "Use View as Markdown";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { copyMarkdown.textContent = label; }, 1800);
  });
}
