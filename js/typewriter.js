/* ═══════════════════════════════════════════
   typewriter.js — Typewriter Effect
   ═══════════════════════════════════════════ */

const roles = [
  "Full Stack Developer",
  "React & Node.js Developer",
  "AI / ML Enthusiast",
  "PHP & MySQL Developer",
  "MCA Student @ Invertis"
];

let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeWrite() {
  const el = document.getElementById("typeText");
  if (!el) return;
  const role = roles[roleIndex];
  el.textContent = isDeleting ? role.slice(0, --charIndex) : role.slice(0, ++charIndex);
  let delay = isDeleting ? 55 : 95;
  if (!isDeleting && charIndex === role.length)  { delay = 1800; isDeleting = true; }
  if ( isDeleting && charIndex === 0)            { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 280; }
  setTimeout(typeWrite, delay);
}
