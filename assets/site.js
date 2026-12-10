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

// The demo runs only on a screen wide enough for its window, so a phone never downloads it.
const demo = document.querySelector("[data-umbratic-app]");
const wide = window.matchMedia("(min-width: 900px)");
const loadDemo = () => {
  if (!demo || !wide.matches) return;
  wide.removeEventListener("change", loadDemo);
  const script = document.createElement("script");
  script.src = demo.dataset.umbraticApp;
  document.head.append(script);
};
if (demo) { loadDemo(); wide.addEventListener("change", loadDemo); }

// Download buttons pick the installer here in the browser. Nothing about the device is stored or sent.
const installers = "https://github.com/Potirniche-Carmine/umbratic-releases/releases/latest/download/Umbratic-";
const selectInstaller = async () => {
  const ua = navigator.userAgent;
  const data = navigator.userAgentData;
  if (data?.mobile || /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
  const platform = data?.platform || navigator.platform || ua;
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
