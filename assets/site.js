const setScrollState = () => {
  document.body.classList.toggle("is-scrolled", window.scrollY > 8);
};

setScrollState();
window.addEventListener("scroll", setScrollState, { passive: true });

const contactForm = document.getElementById("contact-form");
const captchaError = document.getElementById("captcha-error");

if (contactForm && captchaError) {
  contactForm.addEventListener("submit", (event) => {
    const captchaResponse = contactForm.querySelector('textarea[name="h-captcha-response"]');
    const hasCaptchaResponse = Boolean(captchaResponse && captchaResponse.value.trim());

    captchaError.setAttribute("aria-hidden", String(hasCaptchaResponse));

    if (!hasCaptchaResponse) {
      event.preventDefault();
    }
  });
}
