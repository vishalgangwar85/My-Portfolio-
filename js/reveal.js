/* ═══════════════════════════════════════════
   reveal.js — Scroll Reveal Animation
   ═══════════════════════════════════════════ */

function initReveal() {
  const items = document.querySelectorAll(".reveal");

  // If IntersectionObserver not supported — show all immediately
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0,        // trigger as soon as 1px is visible
    rootMargin: "0px 0px -30px 0px"
  });

  items.forEach(el => observer.observe(el));

  // Safety net — after 2 seconds force-show anything still hidden
  setTimeout(() => {
    document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
      el.classList.add("visible");
    });
  }, 2000);
}
