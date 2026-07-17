const setScrollState = () => {
  document.body.classList.toggle("is-scrolled", window.scrollY > 8);
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    if (siteNav.classList.contains("is-open") && !event.target.closest(".header-inner")) {
      setNavOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setNavOpen(false);
      navToggle.focus();
    }
  });
}

const loadSkillContents = async (entry) => {
  const preview = entry.querySelector(".skill-preview code");
  if (!preview) return "";
  if (entry.dataset.skillLoaded === "true") return preview.textContent;

  preview.textContent = "Loading…";

  try {
    const response = await fetch(entry.dataset.skillUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`Skill request failed with ${response.status}`);

    const contents = await response.text();
    preview.textContent = contents;
    entry.dataset.skillLoaded = "true";
    entry.dispatchEvent(new CustomEvent("skillcontentchange"));
    return contents;
  } catch (error) {
    preview.textContent = "This skill could not be loaded. Use Download to open the file directly.";
    entry.dispatchEvent(new CustomEvent("skillcontentchange"));
    throw error;
  }
};

const skillMotionStates = new WeakMap();

const clearSkillMotionStyles = (entry, detail) => {
  entry.classList.remove("is-animating");
  detail.style.removeProperty("height");
  detail.style.removeProperty("opacity");
  detail.style.removeProperty("overflow");
  detail.style.removeProperty("transform");
  detail.style.removeProperty("will-change");
};

const animateSkillEntry = (entry, shouldOpen) => {
  const detail = entry.querySelector(".skill-detail");
  const state = skillMotionStates.get(entry);
  if (!detail || !state) return;

  state.expanded = shouldOpen;
  entry.dataset.expanded = String(shouldOpen);

  let startHeight = entry.open ? detail.getBoundingClientRect().height : 0;
  let startOpacity = entry.open ? Number.parseFloat(getComputedStyle(detail).opacity) : 0;
  let startTransform = entry.open ? getComputedStyle(detail).transform : "matrix(1, 0, 0, 1, 0, -6)";

  if (state.animation) {
    startHeight = detail.getBoundingClientRect().height;
    startOpacity = Number.parseFloat(getComputedStyle(detail).opacity);
    startTransform = getComputedStyle(detail).transform;
    detail.style.height = `${startHeight}px`;
    detail.style.opacity = String(startOpacity);
    detail.style.transform = startTransform;
    state.animation.cancel();
    state.animation = null;
  }

  if (shouldOpen && !entry.open) entry.open = true;

  if (typeof detail.animate !== "function") {
    entry.open = shouldOpen;
    clearSkillMotionStyles(entry, detail);
    return;
  }

  const targetHeight = shouldOpen ? detail.scrollHeight : 0;
  const targetOpacity = shouldOpen ? 1 : 0;
  const targetTransform = reducedMotion.matches || shouldOpen ? "translateY(0)" : "translateY(-6px)";
  const initialTransform = reducedMotion.matches ? "translateY(0)" : startTransform;
  const duration = reducedMotion.matches ? 100 : shouldOpen ? 180 : 140;
  const easing = shouldOpen
    ? "cubic-bezier(0.22, 1, 0.36, 1)"
    : "cubic-bezier(0.64, 0, 0.78, 0)";

  entry.classList.add("is-animating");
  detail.style.height = `${startHeight}px`;
  detail.style.opacity = String(startOpacity);
  detail.style.overflow = "hidden";
  detail.style.transform = initialTransform;
  detail.style.willChange = "height, opacity, transform";

  const animation = detail.animate(
    [
      {
        height: `${startHeight}px`,
        opacity: startOpacity,
        transform: initialTransform,
      },
      {
        height: `${targetHeight}px`,
        opacity: targetOpacity,
        transform: targetTransform,
      },
    ],
    { duration, easing, fill: "forwards" },
  );

  state.animation = animation;

  animation.finished.then(() => {
    if (state.animation !== animation) return;
    state.animation = null;

    if (shouldOpen) {
      detail.style.height = `${targetHeight}px`;
      detail.style.opacity = "1";
      detail.style.transform = "translateY(0)";
    } else {
      entry.open = false;
    }

    animation.cancel();
    clearSkillMotionStyles(entry, detail);
  }).catch(() => {});
};

document.querySelectorAll(".skill-entry[data-skill-url]").forEach((entry) => {
  const summary = entry.querySelector(".skill-summary");
  const state = { expanded: entry.open, animation: null };
  skillMotionStates.set(entry, state);
  entry.dataset.expanded = String(entry.open);

  entry.addEventListener("toggle", () => {
    if (entry.open && entry.dataset.skillLoaded !== "true") {
      loadSkillContents(entry).catch(() => {});
    }
  });

  entry.addEventListener("skillcontentchange", () => {
    if (state.expanded && state.animation) animateSkillEntry(entry, true);
  });

  if (summary) {
    summary.addEventListener("click", (event) => {
      event.preventDefault();
      animateSkillEntry(entry, !state.expanded);
    });
  }
});

const copyText = async (contents) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(contents);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = contents;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Copy was not available");
};

const copyLabelMotionStates = new WeakMap();

const transitionCopyLabel = async (button, label) => {
  const state = copyLabelMotionStates.get(button);
  const current = button.querySelector(".skill-action-label");
  if (!state || !current || current.textContent === label) return;

  state.animations.forEach((animation) => animation.cancel());
  state.animations = [];

  const next = document.createElement("span");
  next.className = "skill-action-label";
  next.textContent = label;
  button.appendChild(next);

  if (typeof current.animate !== "function") {
    current.remove();
    return;
  }

  const useReducedMotion = reducedMotion.matches;
  const outgoing = current.animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: useReducedMotion ? "translateY(0)" : "translateY(-2px)" },
    ],
    { duration: 80, easing: "ease-out", fill: "forwards" },
  );
  const incoming = next.animate(
    [
      { opacity: 0, transform: useReducedMotion ? "translateY(0)" : "translateY(2px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    {
      duration: useReducedMotion ? 80 : 120,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    },
  );

  state.animations = [outgoing, incoming];

  try {
    await incoming.finished;
  } catch (error) {
    return;
  }

  if (state.animations[1] !== incoming) return;
  outgoing.cancel();
  incoming.cancel();
  current.remove();
  state.animations = [];
};

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  const originalLabel = button.textContent.trim();
  const label = document.createElement("span");
  label.className = "skill-action-label";
  label.textContent = originalLabel;
  button.replaceChildren(label);
  button.setAttribute("aria-live", "polite");
  copyLabelMotionStates.set(button, { animations: [] });

  button.addEventListener("click", async () => {
    const entry = button.closest(".skill-entry");
    if (!entry) return;

    button.disabled = true;

    try {
      const contents = await loadSkillContents(entry);
      await copyText(contents);
      await transitionCopyLabel(button, "Copied");
    } catch (error) {
      await transitionCopyLabel(button, "Copy failed");
    }

    window.setTimeout(async () => {
      await transitionCopyLabel(button, originalLabel);
      button.disabled = false;
    }, 1600);
  });
});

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
