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

const loadSkillContents = async (entry) => {
  const preview = entry.querySelector("[data-skill-preview]");
  const code = preview ? preview.querySelector("code") : null;

  if (!entry.dataset.skillUrl || !code) {
    return code ? code.textContent.trim() : "";
  }

  if (code.dataset.loaded === "true") {
    return code.textContent.trim();
  }

  code.textContent = "Loading...";

  try {
    const response = await fetch(entry.dataset.skillUrl);

    if (!response.ok) {
      throw new Error(`Unable to load ${entry.dataset.skillUrl}`);
    }

    const text = await response.text();
    code.textContent = text.trim();
    code.dataset.loaded = "true";
    return code.textContent;
  } catch (error) {
    code.textContent = "Unable to load this skill. Use Download to open the file directly.";
    throw error;
  }
};

document.querySelectorAll(".skill-entry[data-skill-url]").forEach((entry) => {
  entry.addEventListener("toggle", () => {
    if (entry.open) {
      loadSkillContents(entry).catch(() => {});
    }
  });
});

const skillFilterButtons = document.querySelectorAll("[data-skill-filter]");
const skillCategories = document.querySelectorAll("[data-skill-group]");

skillFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.skillFilter;

    skillFilterButtons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });

    skillCategories.forEach((category) => {
      category.hidden = filter !== "all" && category.dataset.skillGroup !== filter;
    });
  });
});

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    const entry = button.closest(".skill-entry");
    const originalLabel = button.textContent;

    if (!target || !navigator.clipboard) {
      button.textContent = "Copy failed";
      window.setTimeout(() => {
        button.textContent = originalLabel;
      }, 1800);
      return;
    }

    try {
      const text = entry ? await loadSkillContents(entry) : target.textContent.trim();
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch (error) {
      button.textContent = "Copy failed";
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 1800);
  });
});
