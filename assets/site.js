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

// The film plays by itself, without sound, while it is on the screen. Its picture stands in until it moves, and stays
// where the browser will not start it or the visitor asked for less motion: the button plays it then.
const film = document.querySelector("[data-film]");
if (film) {
  const video = film.querySelector("video");
  const toggle = film.querySelector("button");
  const narrow = window.matchMedia("(max-width: 720px)");
  let wanted = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  const update = () => {
    if (!wanted || !seen) return video.pause();
    const cut = narrow.matches ? video.dataset.tall : video.dataset.wide;
    if (video.getAttribute("src") !== cut) {
      film.classList.remove("is-started");
      video.src = cut;
    }
    video.play().catch((error) => {
      // Leaving the screen before it began is not a refusal.
      if (error.name === "NotAllowedError") { wanted = false; show(); }
      if (error.name === "NotSupportedError") toggle.hidden = true;
    });
  };
  const show = () => {
    toggle.classList.toggle("is-playing", wanted);
    toggle.setAttribute("aria-label", wanted ? "Pause the film" : "Play the film");
  };
  video.addEventListener("playing", () => film.classList.add("is-started"));
  toggle.addEventListener("click", () => { wanted = !wanted; show(); update(); });
  narrow.addEventListener("change", update);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update(); }, { threshold: 0.2 }).observe(film);
  show();
  toggle.hidden = false;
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
