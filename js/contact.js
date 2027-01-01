// ═══════════════════════════════════════════════
//  contact.js — Contact Form → MongoDB via API
// ═══════════════════════════════════════════════

async function handleFormSubmit(e) {
  e.preventDefault();

  const btn  = document.getElementById('submitBtn');
  const form = e.target;

  const name    = form.querySelector('input[name="name"]').value.trim();
  const email   = form.querySelector('input[name="email"]').value.trim();
  const subject = form.querySelector('input[name="subject"]').value.trim();
  const message = form.querySelector('textarea[name="message"]').value.trim();

  // Basic validation
  if (!name || !email || !subject || !message) {
    showToast('Please fill all fields.', 'error');
    return;
  }

  // Loading state
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending…';
  btn.disabled  = true;

  try {
    const res  = await fetch('/api/contact', {
      method  : 'POST',
      headers : { 'Content-Type': 'application/json' },
      body    : JSON.stringify({ name, email, subject, message })
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok && data.success) {
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent!';
      btn.classList.add('success');
      form.reset();
      showToast('✅ Message saved to database! I\'ll reply soon.', 'success');

      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        btn.classList.remove('success');
        btn.disabled  = false;
      }, 3500);

    } else {
      throw new Error(data.message || 'Something went wrong.');
    }

  } catch (err) {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    btn.disabled  = false;
    showToast('❌ ' + err.message, 'error');
  }
}

// ── TOAST NOTIFICATION ─────────────────────────
function showToast(msg, type = 'success') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem;
    background: ${type === 'success' ? '#059669' : '#dc2626'};
    color: #fff; padding: 0.9rem 1.5rem;
    border-radius: 10px; font-size: 0.88rem;
    font-family: 'Outfit', sans-serif;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    z-index: 9999; animation: toastIn 0.4s ease;
    max-width: 320px; line-height: 1.4;
  `;

  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes toastIn {
        from { opacity:0; transform: translateY(20px); }
        to   { opacity:1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
