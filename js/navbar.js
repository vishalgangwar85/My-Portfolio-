/* ═══════════════════════════════════════════
   navbar.js — Navbar Scroll + Active + Hamburger
   ═══════════════════════════════════════════ */

function initNavbar() {
  const navbar   = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!navbar) return;

  /* Scrolled class + active highlight */
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);

    const scrollPos = window.scrollY + 130;
    document.querySelectorAll("section[id]").forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(a => a.classList.remove("active"));
        const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (active) active.classList.add("active");
      }
    });
  });
}

function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navList   = document.getElementById("navLinks");
  if (!hamburger || !navList) return;

  hamburger.setAttribute("aria-expanded", "false");
  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    navList.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  /* Close on link click */
  navList.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navList.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}
