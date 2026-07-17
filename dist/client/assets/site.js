const setScrollState = () => {
  document.body.classList.toggle("is-scrolled", window.scrollY > 8);
};

setScrollState();
window.addEventListener("scroll", setScrollState, { passive: true });

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

const setNavOpen = (isOpen) => {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.textContent = isOpen ? "Close" : "Menu";
  siteNav.classList.toggle("is-open", isOpen);
};

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavOpen(false);
  });

  document.addEventListener("pointerdown", (event) => {
    if (!siteNav.classList.contains("is-open")) return;
    if (!event.target.closest(".header-inner")) setNavOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
    if (event.matches) setNavOpen(false);
  });
}

const contactForm = document.getElementById("contact-form");
const captchaError = document.getElementById("captcha-error");

if (contactForm && captchaError) {
  contactForm.addEventListener("submit", (event) => {
    const captchaResponse = contactForm.querySelector('textarea[name="h-captcha-response"]');
    const hasCaptchaResponse = Boolean(captchaResponse && captchaResponse.value.trim());

    captchaError.setAttribute("aria-hidden", String(hasCaptchaResponse));

    if (!hasCaptchaResponse) {
      event.preventDefault();
      captchaError.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

const workflowFilterButtons = document.querySelectorAll("[data-skill-filter]");
const workflowCards = document.querySelectorAll("[data-skill-group]");

workflowFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.skillFilter;

    workflowFilterButtons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });

    workflowCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.skillGroup !== filter;
    });
  });
});
