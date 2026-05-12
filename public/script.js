const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showMessage(form, text, type) {
  const el = form.querySelector('.form-message');
  el.textContent = text;
  el.className = `form-message ${type}`;
}

function setLoading(form, on) {
  const btn     = form.querySelector('button[type="submit"]');
  const label   = btn.querySelector('.btn-text');
  const spinner = btn.querySelector('.btn-loading');
  btn.disabled   = on;
  label.hidden   = on;
  spinner.hidden = !on;
}

async function handleSubscribe(e) {
  e.preventDefault();
  const form  = e.currentTarget;
  const input = form.querySelector('input[type="email"]');
  const email = input.value.trim();

  showMessage(form, '', '');

  if (!EMAIL_RE.test(email)) {
    showMessage(form, 'Please enter a valid email address.', 'error');
    input.focus();
    return;
  }

  setLoading(form, true);

  try {
    const res  = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      showMessage(form, "You're in! Check your inbox this Thursday 🌿", 'success');
      input.value    = '';
      input.disabled = true;
      form.querySelector('button[type="submit"]').disabled = true;
    } else {
      showMessage(form, data.error || 'Something went wrong. Please try again.', 'error');
    }
  } catch {
    showMessage(form, 'Connection error. Please check your internet and try again.', 'error');
  } finally {
    setLoading(form, false);
  }
}

document.querySelectorAll('.subscribe-form').forEach(f => {
  f.addEventListener('submit', handleSubscribe);
});

// Render Lucide icons (both scripts are defer, so Lucide loads first)
if (typeof lucide !== 'undefined') lucide.createIcons();
