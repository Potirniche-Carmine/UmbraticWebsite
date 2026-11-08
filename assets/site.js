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

const imageDialog = document.querySelector('.product-image-dialog');
let imageOpener;
for (const trigger of document.querySelectorAll('[data-screenshot]')) {
  trigger.addEventListener('click', () => {
    imageOpener = trigger;
    const image = trigger.querySelector('img').cloneNode();
    image.removeAttribute('loading');
    document.getElementById('product-image-content').replaceChildren(image);
    imageDialog.showModal();
  });
}
imageDialog?.querySelector('.product-image-close').addEventListener('click', () => imageDialog.close());
imageDialog?.addEventListener('close', () => imageOpener?.focus());
