const setScrollState = () => document.body.classList.toggle("is-scrolled", window.scrollY > 8);
setScrollState();
window.addEventListener("scroll", setScrollState, { passive: true });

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

const contactForm = document.getElementById("contact-form");
const captchaError = document.getElementById("captcha-error");
if (contactForm && captchaError) {
  contactForm.addEventListener("submit", (event) => {
    const captchaResponse = contactForm.querySelector('textarea[name="h-captcha-response"]');
    const isComplete = Boolean(captchaResponse && captchaResponse.value.trim());
    captchaError.setAttribute("aria-hidden", String(isComplete));
    if (!isComplete) event.preventDefault();
  });
}
