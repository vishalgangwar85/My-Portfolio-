// ═══════════════════════════════════════════════
//  main.js — Entry Point
// ═══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  typeWrite();      // typewriter.js
  initReveal();     // reveal.js
  initNavbar();     // navbar.js
  initHamburger();  // navbar.js
  trackVisit();     // track visitor in MongoDB

  // Smooth scroll to top on logo click
  document.querySelector('.nav-logo')?.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// ── TRACK VISITOR ──────────────────────────────
async function trackVisit() {
  try {
    const res  = await fetch('/api/stats/visit', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      const el = document.getElementById('visitorCount');
      if (el) el.textContent = data.count.toLocaleString();
    }
  } catch (e) {
    // Silently fail — doesn't affect UX
  }
}
