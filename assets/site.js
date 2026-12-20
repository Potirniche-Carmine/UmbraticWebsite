const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");
const mobileNav = window.matchMedia("(max-width: 720px)");

const setNavOpen = (isOpen) => {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.textContent = isOpen ? "Close" : "Menu";
  siteNav.classList.toggle("is-open", isOpen);
  siteNav.inert = mobileNav.matches && !isOpen;
};

if (navToggle && siteNav) {
  setNavOpen(false);
  mobileNav.addEventListener("change", () => setNavOpen(false));
  navToggle.addEventListener("click", () => setNavOpen(navToggle.getAttribute("aria-expanded") !== "true"));
  siteNav.addEventListener("click", (event) => { if (event.target.closest("a")) setNavOpen(false); });
  document.addEventListener("pointerdown", (event) => { if (siteNav.classList.contains("is-open") && !event.target.closest(".header-inner")) setNavOpen(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && siteNav.classList.contains("is-open")) { setNavOpen(false); navToggle.focus(); } });
}

// The demo on the home page: the request is typed and sent, the lead splits it, both tasks finish, the reviewer
// passes them, and the lead reports back. Without the script, or with reduced motion, it shows the finished chat.
const chat = document.querySelector("[data-chat]");
if (chat && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const steps = [...chat.querySelectorAll("[data-step]")];
  const tasks = [...chat.querySelectorAll("[data-task]")];
  const input = chat.querySelector("[data-input]");
  const replay = chat.querySelector("[data-replay]");
  const placeholder = input.textContent;
  const request = steps[0].querySelector("p:last-child").textContent;
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  let run = 0;

  const reset = () => {
    chat.classList.add("is-playing");
    for (const step of steps) step.classList.remove("is-shown");
    for (const task of tasks) task.classList.remove("is-done");
    input.textContent = placeholder;
    input.classList.remove("is-typing");
    replay.hidden = true;
  };
  const play = async () => {
    const id = ++run;
    reset();
    const still = () => id === run;
    await wait(500);
    input.classList.add("is-typing");
    input.textContent = "";
    for (const letter of request) {
      if (!still()) return;
      input.textContent += letter;
      await wait(45);
    }
    await wait(350);
    if (!still()) return;
    input.textContent = placeholder;
    input.classList.remove("is-typing");
    const beats = [
      () => steps[0].classList.add("is-shown"), 700,
      () => steps[1].classList.add("is-shown"), 1600,
      () => tasks[0].classList.add("is-done"), 700,
      () => tasks[1].classList.add("is-done"), 800,
      () => steps[2].classList.add("is-shown"), 1000,
      () => steps[3].classList.add("is-shown"), 600,
      () => { replay.hidden = false; }, 0,
    ];
    for (let i = 0; i < beats.length; i += 2) {
      if (!still()) return;
      beats[i]();
      await wait(beats[i + 1]);
    }
  };

  reset();
  replay.addEventListener("click", play);
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    play();
  }, { threshold: 0.45 });
  seen.observe(chat);
}

// Download buttons pick the installer here in the browser. Nothing about the device is stored or sent.
const installers = "https://github.com/Potirniche-Carmine/Umbratic/releases/latest/download/Umbratic-";
const selectInstaller = async () => {
  const ua = navigator.userAgent;
  const data = navigator.userAgentData;
  if (data?.mobile || /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
  const platform = data?.platform || navigator.platform || ua;
  // Linux installs from a terminal: its download buttons become the install command to copy. A Chromebook says Linux too.
  if (/Linux/i.test(platform) && !/CrOS/.test(ua)) {
    for (const button of document.querySelectorAll("[data-download]")) {
      const command = document.createElement("div");
      command.className = "command";
      command.innerHTML = '<code>curl -fsSL https://umbratic.ai/install.sh | bash</code><button class="copy" type="button">Copy</button>';
      button.replaceWith(command);
    }
    return;
  }
  const os = /Win/i.test(platform) ? "windows" : /Mac/i.test(platform) ? "macos" : null;
  if (!os) return;

  let arch = null;
  try {
    const hints = await data?.getHighEntropyValues(["architecture", "bitness"]);
    if (hints?.bitness === "64") {
      if (hints.architecture === "arm") arch = "arm64";
      if (hints.architecture === "x86") arch = "x64";
    }
  } catch { /* The user agent or the choices on the Download page decide instead. */ }
  if (!arch && os === "windows") {
    if (/ARM64|aarch64/i.test(ua)) arch = "arm64";
    // A Chromium user agent can say x64 on ARM, so only other browsers are believed.
    else if (!data && !/Chrome|Chromium|Edg\//.test(ua) && /Win64|WOW64|x86_64/.test(ua)) arch = "x64";
  }
  // Safari and Firefox do not say which processor a Mac has: Apple silicon is the likely one.
  if (!arch && os === "macos") arch = "arm64";
  if (!arch) return;

  const name = os === "windows" ? "Windows" : "Mac";
  for (const button of document.querySelectorAll("[data-download]")) {
    button.textContent = `Download for ${name}`;
    button.href = `${installers}${os}-${arch}${os === "windows" ? "-setup.exe" : ".dmg"}`;
  }
  document.querySelector(`[data-installer="${os}-${arch}"]`)?.classList.remove("button-secondary");
};
selectInstaller();

// Copy beside each install command on the Download page.
for (const button of document.querySelectorAll(".command .copy")) {
  const code = button.previousElementSibling;
  let reset;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(code);
      button.textContent = "Selected";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { button.textContent = "Copy"; }, 1800);
  });
}
