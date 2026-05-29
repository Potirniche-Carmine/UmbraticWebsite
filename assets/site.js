const setScrollState = () => {
  document.body.classList.toggle("is-scrolled", window.scrollY > 8);
};

setScrollState();
window.addEventListener("scroll", setScrollState, { passive: true });
