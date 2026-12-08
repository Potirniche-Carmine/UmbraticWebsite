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

// What the page crosses out is crossed out as it comes into view.
const seen = document.querySelectorAll("[data-seen]");
if (seen.length && "IntersectionObserver" in window) {
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("seen"); watcher.unobserve(entry.target); }
  }, {threshold: 0.6});
  seen.forEach((element) => watcher.observe(element));
} else seen.forEach((element) => element.classList.add("seen"));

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
