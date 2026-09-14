(() => {
  const app = document.getElementById("app-demo");
  if (!app) return;
  app.querySelectorAll("svg").forEach((icon) => { icon.setAttribute("aria-hidden", "true"); icon.setAttribute("focusable", "false"); });

  // These examples are public sample content. No model, API, or storage is used.
  const examples = {
    report: {
      title: "Quarterly report summary",
      prompt: "Summarize this quarterly report. What went well, and what needs our attention?",
      file: "Quarterly report.pdf",
      context: "Company documents",
      parts: [
        ["h3", "A strong quarter. Two clear priorities."],
        ["p", "Revenue grew 12% from the previous quarter. Most of the growth came from existing customers."],
        ["li", "Customer renewals reached 94%, up from 90%."],
        ["li", "Support response time fell from 6 hours to 2 hours."],
        ["li", "Two product launches moved to next quarter."],
        ["p", "Next: confirm the launch dates and assign an owner to each open task. Keep the support process that helped response times improve."],
        ["p", "Source: Quarterly report.pdf · pages 2–4", "demo-source"],
      ],
    },
    document: {
      title: "Customer portal brief",
      prompt: "Draft a project brief for the customer portal. Keep the first release simple.",
      context: "Company documents",
      reviewFile: "customer-portal-brief.docx",
      parts: [
        ["h3", "Your project brief is ready."],
        ["p", "The brief covers the purpose of the customer portal and three features for the first release: sign-in, support requests, and a way to get help."],
        ["p", "Open the document below to read the first draft."],
      ],
    },
    code: {
      title: "Order total code review",
      prompt: "Review the order total function. It adds item prices but ignores quantity. Show me the fix.",
      file: "orders.ts",
      context: "Customer portal",
      reviewFile: "src/orders.ts",
      parts: [
        ["h3", "The total now includes quantity."],
        ["p", "Each item’s price is now multiplied by its quantity."],
        ["p", "Three items at $20 each now give a total of $60. An empty order still returns $0."],
      ],
    },
  };
  const byId = (id) => document.getElementById(`demo-${id}`);
  const scroll = byId("scroll");
  const answer = byId("answer");
  const sidebar = byId("sidebar");
  const workspace = byId("workspace");
  const sidebarToggle = app.querySelector(".demo-sidebar-toggle");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 720px)");
  const chats = new Map();
  const chatButtons = new Map();
  let activeId = null;
  let streamFrame = 0;
  let lastTime = 0;
  let answerNodes = [];
  let lastRendered = -1;
  let copyAttempt = 0;

  const announce = (text) => { byId("announcement").textContent = text; };
  const textLength = (example) => example.parts.reduce((sum, part) => sum + part[1].length, 0);

  function syncSidebar() {
    byId("chat-count").textContent = `${chats.size} / 3`;
    byId("empty-list").hidden = chats.size > 0;
    byId("limit").hidden = chats.size < 3;
    app.querySelectorAll("[data-new-chat]").forEach((button) => {
      button.disabled = chats.size === 3;
      button.title = chats.size === 3 ? "Three sample chats are open. Reset the demo to start again." : "New chat";
    });
    for (const [id, chat] of chats) {
      let button = chatButtons.get(id);
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "demo-chat";
        const label = document.createElement("span");
        label.textContent = examples[id].title;
        const indicator = document.createElement("span");
        indicator.className = "demo-chat-indicator";
        indicator.setAttribute("aria-hidden", "true");
        button.append(label, indicator);
        button.addEventListener("click", () => showChat(id));
        byId("chat-list").append(button);
        chatButtons.set(id, button);
      }
      button.setAttribute("aria-current", String(id === activeId));
      button.lastElementChild.hidden = chat.status !== "running";
    }
    app.querySelectorAll("[data-prompt]").forEach((button) => {
      button.classList.toggle("is-used", chats.has(button.dataset.prompt));
    });
  }

  function buildAnswer(example) {
    answer.replaceChildren();
    answerNodes = [];
    let list = null;
    for (const [tag, text, className] of example.parts) {
      if (tag === "li" && !list) {
        list = document.createElement("ul");
        answer.append(list);
      } else if (tag !== "li") {
        list = null;
      }
      const node = document.createElement(tag);
      const textNode = document.createTextNode("");
      node.append(textNode);
      if (className) node.className = className;
      node.hidden = true;
      (list || answer).append(node);
      answerNodes.push({ node, text, textNode, shown: 0 });
    }
    lastRendered = -1;
  }

  function renderProgress() {
    const chat = chats.get(activeId);
    if (!chat) return;
    const count = Math.floor(chat.progress);
    if (count !== lastRendered) {
      let remaining = count;
      for (const entry of answerNodes) {
        const { node, text, textNode, shown } = entry;
        const visible = Math.max(0, Math.min(text.length, remaining));
        node.hidden = visible === 0;
        if (visible > shown) textNode.appendData(text.slice(shown, visible));
        else if (visible < shown) textNode.data = text.slice(0, visible);
        entry.shown = visible;
        node.classList.toggle("is-writing", chat.status === "running" && visible > 0 && remaining <= text.length);
        remaining -= text.length;
      }
      answer.querySelectorAll("ul").forEach((list) => { list.hidden = !Array.from(list.children).some((node) => !node.hidden); });
      lastRendered = count;
      if (chat.follow) scroll.scrollTop = scroll.scrollHeight;
    }
  }

  function renderStatus() {
    const chat = chats.get(activeId);
    const running = chat?.status === "running";
    const paused = chat?.status === "paused";
    byId("work-status").textContent = running ? "Writing a sample response…" : paused ? "Response paused" : "Response complete";
    answer.setAttribute("aria-busy", String(Boolean(running)));
    byId("answer-actions").hidden = !chat || chat.status !== "complete";
    const hasReview = Boolean(examples[activeId]?.reviewFile && chat?.status === "complete");
    byId("review-toggle").hidden = !hasReview;
    byId("artifact").hidden = !hasReview;
    if (hasReview) {
      byId("artifact-name").textContent = examples[activeId].reviewFile.split("/").pop();
      byId("artifact-detail").textContent = activeId === "code" ? "1 file changed · +1 −1" : "Document ready for review";
    }
    const send = byId("send");
    send.disabled = !chat;
    send.classList.toggle("is-running", running);
    send.setAttribute("aria-label", !chat ? "Choose a prompt first" : running ? "Stop response" : paused ? "Continue response" : "Replay response");
    send.title = send.getAttribute("aria-label");
    send.querySelector("use").setAttribute("href", chat?.status === "complete" ? "#icon-replay" : "#icon-send");
    byId("composer-hint").textContent = !chat ? "Choose a sample prompt above" : running ? "You can stop the response at any time" : paused ? "Continue when you’re ready" : chats.size < 3 ? "Start a new chat to try another prompt" : "Explore your chats, or reset the demo";
    byId("copy").querySelector("span").textContent = "Copy";
    if (!running) answer.querySelectorAll(".is-writing").forEach((node) => node.classList.remove("is-writing"));
  }

  function saveScroll() {
    const chat = chats.get(activeId);
    if (chat) chat.scrollTop = scroll.scrollTop;
  }

  function showChat(id) {
    setReview(false, false);
    saveScroll();
    activeId = id;
    copyAttempt++;
    const chat = chats.get(id);
    const example = examples[id];
    byId("welcome").hidden = Boolean(chat);
    byId("conversation").hidden = !chat;
    byId("chat-title").textContent = example?.title || "New chat";
    byId("context").textContent = example?.context || "Your workspace";
    if (chat) {
      byId("user-prompt").textContent = example.prompt;
      byId("attachment").hidden = !example.file;
      byId("attachment").querySelector("span").textContent = example.file || "";
      buildAnswer(example);
      renderProgress();
      scroll.scrollTop = chat.follow ? scroll.scrollHeight : chat.scrollTop;
    } else {
      scroll.scrollTop = 0;
    }
    syncSidebar();
    renderStatus();
    setSidebar(false);
    if (chat) scroll.focus({ preventScroll: true });
    else app.querySelector("[data-prompt]").focus({ preventScroll: true });
  }

  function beginExample(id) {
    if (!examples[id]) return;
    if (!chats.has(id)) {
      if (chats.size === 3) return;
      const total = textLength(examples[id]);
      chats.set(id, { progress: reducedMotion.matches ? total : 1, total, status: reducedMotion.matches ? "complete" : "running", scrollTop: 0, follow: true });
    }
    showChat(id);
    announce(reducedMotion.matches ? `Sample response ready. ${examples[id].parts.map((part) => part[1]).join(" ")}` : `Opened ${examples[id].title}. Sample response started.`);
    startStream();
  }

  function stream(now) {
    streamFrame = 0;
    const elapsed = lastTime ? Math.min(now - lastTime, 64) : 0;
    lastTime = now;
    let completed = false;
    for (const [id, chat] of chats) {
      if (chat.status !== "running") continue;
      chat.progress = Math.min(chat.total, chat.progress + elapsed * .115);
      if (chat.progress === chat.total) {
        chat.status = "complete";
        completed = true;
        if (id === activeId) announce(`Sample response complete. ${examples[id].parts.map((part) => part[1]).join(" ")}`);
      }
    }
    renderProgress();
    if (completed) { syncSidebar(); renderStatus(); }
    if (Array.from(chats.values()).some((chat) => chat.status === "running")) streamFrame = requestAnimationFrame(stream);
    else lastTime = 0;
  }

  function startStream() {
    if (streamFrame || !Array.from(chats.values()).some((chat) => chat.status === "running")) return;
    lastTime = 0;
    streamFrame = requestAnimationFrame(stream);
  }

  function replay() {
    setReview(false, false);
    const chat = chats.get(activeId);
    if (!chat) return;
    chat.progress = reducedMotion.matches ? chat.total : 1;
    chat.status = reducedMotion.matches ? "complete" : "running";
    chat.follow = true;
    chat.scrollTop = 0;
    copyAttempt++;
    lastRendered = -1;
    renderProgress();
    renderStatus();
    syncSidebar();
    scroll.scrollTop = 0;
    scroll.focus({ preventScroll: true });
    announce(reducedMotion.matches ? "Sample response ready." : "Replaying the sample response.");
    startStream();
  }

  app.querySelectorAll("[data-prompt]").forEach((button) => button.addEventListener("click", () => beginExample(button.dataset.prompt)));
  app.querySelectorAll("[data-new-chat]").forEach((button) => button.addEventListener("click", () => { if (chats.size < 3) showChat(null); }));
  byId("replay").addEventListener("click", replay);
  byId("send").addEventListener("click", () => {
    const chat = chats.get(activeId);
    if (!chat) return;
    if (chat.status === "complete") { replay(); return; }
    chat.status = chat.status === "running" ? "paused" : "running";
    renderStatus();
    syncSidebar();
    announce(chat.status === "paused" ? "Response paused. Use Continue response to resume." : "Response continued.");
    startStream();
  });
  byId("copy").addEventListener("click", async () => {
    if (!activeId) return;
    const attempt = ++copyAttempt;
    const text = examples[activeId].parts.map((part) => part[1]).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      if (attempt !== copyAttempt) return;
      byId("copy").querySelector("span").textContent = "Copied";
      announce("Response copied.");
    } catch {
      if (attempt === copyAttempt) announce("Copy is unavailable. You can select the response text to copy it.");
    }
  });
  byId("reset").addEventListener("click", () => {
    cancelAnimationFrame(streamFrame);
    streamFrame = 0;
    lastTime = 0;
    chats.clear();
    chatButtons.clear();
    byId("chat-list").replaceChildren();
    answer.replaceChildren();
    showChat(null);
    announce("Demo reset. Choose one of the three sample prompts.");
  });
  scroll.addEventListener("scroll", () => {
    const chat = chats.get(activeId);
    if (!chat) return;
    chat.follow = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop < 36;
    chat.scrollTop = scroll.scrollTop;
  }, { passive: true });

  // Read-only sample output. Layout follows the panel width without extra controls.
  const review = byId("review");
  const reviewContent = byId("review-scroll");
  let reviewOpen = false;
  let reviewOrigin = null;
  let reviewFrame = 0;
  let reviewPosition = 0;
  let reviewVelocity = 0;
  let reviewTime = 0;
  let splitAvailable = false;
  const originalCode = ["export function orderTotal(items: OrderItem[]) {", "  return items.reduce(", "    (total, item) =>", "      total + item.price,", "    0,", "  );", "}"];
  const documentParts = [
    ["h3", "Customer portal"],
    ["p", "Project brief · First release", "subtitle"],
    ["h4", "A simpler customer experience"],
    ["p", "Give customers one place to manage their account, track requests, and get help."],
    ["p", "Keep the first release focused on the tasks they use most."],
    ["h4", "What we will build"],
    ["p", "Secure sign-in and account management.", "bullet"],
    ["p", "A clear view of open support requests.", "bullet"],
    ["p", "A simple way to contact the support team.", "bullet"],
  ];

  function reviewStep(now) {
    const dt = Math.min((now - reviewTime) / 1000 || .016, .032);
    reviewTime = now;
    const target = reviewOpen ? 1 : 0;
    reviewVelocity += ((target - reviewPosition) * 460 - reviewVelocity * 43) * dt;
    reviewPosition += reviewVelocity * dt;
    review.style.transform = `translateX(${(1 - reviewPosition) * 102}%)`;
    if (Math.abs(target - reviewPosition) < .001 && Math.abs(reviewVelocity) < .01) {
      reviewPosition = target;
      reviewVelocity = 0;
      reviewFrame = 0;
      review.style.transform = target ? "none" : "translateX(102%)";
      review.hidden = !reviewOpen;
    } else reviewFrame = requestAnimationFrame(reviewStep);
  }

  function setReview(open, restoreFocus = true) {
    if (open && (!examples[activeId]?.reviewFile || chats.get(activeId)?.status !== "complete")) return;
    if (!open && !reviewOpen && !reviewFrame) return;
    const wasOpen = reviewOpen;
    reviewOpen = open;
    review.inert = !open;
    workspace.inert = sidebarOpen || reviewOpen;
    byId("review-toggle").setAttribute("aria-expanded", String(open));
    byId("artifact").setAttribute("aria-expanded", String(open));
    if (open) {
      if (!wasOpen) reviewOrigin = document.activeElement;
      setSidebar(false);
      review.hidden = false;
      byId("review-file").textContent = examples[activeId].reviewFile;
      review.setAttribute("aria-label", activeId === "code" ? "Code review" : "Document review");
      if (!wasOpen) {
        renderReview();
        byId("review-close").focus({ preventScroll: true });
      }
    } else {
      if (restoreFocus && review.contains(document.activeElement)) {
        (reviewOrigin?.isConnected && !reviewOrigin.hidden ? reviewOrigin : byId("review-toggle")).focus({ preventScroll: true });
      }
    }
    workspace.inert = sidebarOpen || reviewOpen;
    if (reducedMotion.matches) {
      cancelAnimationFrame(reviewFrame);
      reviewFrame = 0;
      reviewPosition = open ? 1 : 0;
      reviewVelocity = 0;
      review.hidden = !open;
      review.style.transform = open ? "none" : "translateX(102%)";
    } else if (!reviewFrame) {
      reviewTime = performance.now();
      reviewFrame = requestAnimationFrame(reviewStep);
    }
  }

  function codeCell(index, side, changed) {
    const cell = document.createElement("div");
    cell.className = `demo-diff-cell${changed ? side === "old" ? " is-removed" : " is-added" : ""}`;
    const line = document.createElement("span");
    line.className = "demo-line-number";
    line.textContent = `${changed ? side === "old" ? "−" : "+" : ""} ${index + 1}`;
    line.setAttribute("aria-hidden", "true");
    const text = side === "new" && changed ? originalCode[index].replace("item.price,", "item.price * item.quantity,") : originalCode[index];
    const content = document.createElement("span");
    content.className = "demo-review-text";
    content.textContent = text;
    if (side === "new" && changed) {
      content.replaceChildren(document.createTextNode("      total + item.price"));
      const word = document.createElement("ins");
      word.textContent = " * item.quantity";
      content.append(word, document.createTextNode(","));
    }
    cell.append(line, content);
    return cell;
  }

  function renderReview() {
    const isCode = activeId === "code";
    byId("change-count").hidden = !isCode;
    splitAvailable = review.clientWidth >= 700;
    const top = reviewContent.scrollTop;
    reviewContent.replaceChildren();
    if (isCode) {
      const diff = document.createElement("div");
      diff.className = `demo-diff ${splitAvailable ? "split" : "compact"}`;
      const heading = document.createElement("div");
      heading.className = "demo-diff-headings";
      heading.innerHTML = splitAvailable ? "<span>Before</span><span>After</span>" : "<span>Changes</span>";
      diff.append(heading);
      originalCode.forEach((_, index) => {
        if (splitAvailable) {
          const row = document.createElement("div");
          row.className = "demo-diff-row";
          row.append(codeCell(index, "old", index === 3), codeCell(index, "new", index === 3));
          diff.append(row);
        } else {
          if (index === 3) diff.append(codeCell(index, "old", true));
          diff.append(codeCell(index, "new", index === 3));
        }
      });
      reviewContent.append(diff);
    } else {
      const paper = document.createElement("article");
      paper.className = "demo-document-paper";
      for (const [tag, text, className] of documentParts) {
        const block = document.createElement(tag);
        if (className) block.className = className;
        block.textContent = text;
        paper.append(block);
      }
      reviewContent.append(paper);
    }
    reviewContent.scrollTop = top;
  }

  byId("artifact").addEventListener("click", () => setReview(true));
  byId("review-toggle").addEventListener("click", () => setReview(!reviewOpen));
  byId("review-close").addEventListener("click", () => setReview(false));
  new ResizeObserver(() => {
    if (reviewOpen && splitAvailable !== (review.clientWidth >= 700)) renderReview();
  }).observe(review);
  review.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    setReview(false);
  });

  // Native dialog supplies focus containment and Escape for enlarged captures.
  const imageDialog = document.getElementById("product-image-dialog");
  document.querySelectorAll("[data-screenshot]").forEach((button) => button.addEventListener("click", () => {
    document.getElementById("product-image-content").replaceChildren(button.querySelector(".product-screenshot-crop").cloneNode(true));
    imageDialog.setAttribute("aria-label", button.getAttribute("aria-label").replace("Enlarge ", ""));
    imageDialog.showModal();
  }));
  imageDialog.querySelector("button").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("click", (event) => { if (event.target === imageDialog) imageDialog.close(); });

  // A critically damped spring preserves position and velocity on reversal.
  let sidebarOpen = false;
  let drawerFrame = 0;
  let drawerPosition = 0;
  let drawerVelocity = 0;
  let drawerTime = 0;
  function drawerStep(now) {
    const dt = Math.min((now - drawerTime) / 1000 || .016, .032);
    drawerTime = now;
    const target = sidebarOpen ? 1 : 0;
    drawerVelocity += ((target - drawerPosition) * 460 - drawerVelocity * 43) * dt;
    drawerPosition += drawerVelocity * dt;
    sidebar.style.transform = `translateX(${(1 - drawerPosition) * -105}%)`;
    if (Math.abs(target - drawerPosition) < .001 && Math.abs(drawerVelocity) < .01) {
      drawerPosition = target;
      drawerVelocity = 0;
      drawerFrame = 0;
      sidebar.style.transform = `translateX(${(1 - target) * -105}%)`;
      if (!sidebarOpen) sidebar.classList.remove("is-open");
    } else drawerFrame = requestAnimationFrame(drawerStep);
  }
  function setSidebar(open) {
    sidebarOpen = mobile.matches && open;
    sidebarToggle.setAttribute("aria-expanded", String(sidebarOpen));
    sidebarToggle.setAttribute("aria-label", sidebarOpen ? "Hide chats" : "Show chats");
    sidebar.inert = mobile.matches && !sidebarOpen;
    workspace.inert = sidebarOpen || reviewOpen;
    if (!sidebarOpen && mobile.matches && sidebar.contains(document.activeElement)) sidebarToggle.focus({ preventScroll: true });
    if (!mobile.matches || reducedMotion.matches) {
      cancelAnimationFrame(drawerFrame);
      drawerFrame = 0;
      drawerPosition = sidebarOpen ? 1 : 0;
      drawerVelocity = 0;
      sidebar.classList.toggle("is-open", sidebarOpen);
      sidebar.style.transform = mobile.matches ? `translateX(${(1 - drawerPosition) * -105}%)` : "";
    } else {
      if (sidebarOpen) sidebar.classList.add("is-open");
      if (!drawerFrame) { drawerTime = performance.now(); drawerFrame = requestAnimationFrame(drawerStep); }
    }
  }
  sidebarToggle.addEventListener("click", () => {
    setReview(false, false);
    setSidebar(!sidebarOpen);
    if (sidebarOpen) (sidebar.querySelector("button:not(:disabled)") || sidebarToggle).focus({ preventScroll: true });
  });
  app.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebarOpen) { setSidebar(false); sidebarToggle.focus({ preventScroll: true }); }
  });
  document.addEventListener("pointerdown", (event) => {
    if (sidebarOpen && !sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) setSidebar(false);
  });
  document.addEventListener("focusin", (event) => {
    if (reviewOpen && !review.contains(event.target) && !byId("review-toggle").contains(event.target) && !byId("artifact").contains(event.target)) setReview(false, false);
    if (sidebarOpen && !sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) setSidebar(false);
  });
  mobile.addEventListener("change", () => setSidebar(false));
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      for (const chat of chats.values()) if (chat.status === "running") { chat.progress = chat.total; chat.status = "complete"; }
      cancelAnimationFrame(streamFrame);
      streamFrame = 0;
      renderProgress();
      renderStatus();
      syncSidebar();
    }
    setSidebar(sidebarOpen);
    if (reviewOpen) setReview(true, false);
  });
  window.addEventListener("pagehide", () => { cancelAnimationFrame(streamFrame); streamFrame = 0; cancelAnimationFrame(drawerFrame); drawerFrame = 0; cancelAnimationFrame(reviewFrame); reviewFrame = 0; });
  window.addEventListener("pageshow", () => { setSidebar(sidebarOpen); if (reviewOpen) setReview(true, false); startStream(); });
  setSidebar(false);
})();
