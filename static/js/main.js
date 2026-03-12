// ── Toggle password visibility ──────────────────────────────────────────────
const toggleBtn  = document.getElementById('togglePassword');
const passwordEl = document.getElementById('password');
const eyeIcon    = document.getElementById('eyeIcon');

if (toggleBtn && passwordEl) {
  toggleBtn.addEventListener('click', () => {
    const isText = passwordEl.type === 'text';
    passwordEl.type = isText ? 'password' : 'text';
    eyeIcon.className = isText ? 'bi bi-eye' : 'bi bi-eye-slash';
  });
}

// ── Password strength checker ────────────────────────────────────────────────
function checkStrength(val) {
  const bar      = document.getElementById('strengthBar');
  const progress = document.getElementById('strengthProgress');
  const text     = document.getElementById('strengthText');
  if (!bar) return;

  bar.style.display = val.length ? 'block' : 'none';

  let score = 0;
  if (val.length >= 6)              score++;
  if (val.length >= 10)             score++;
  if (/[A-Z]/.test(val))            score++;
  if (/[0-9]/.test(val))            score++;
  if (/[^A-Za-z0-9]/.test(val))     score++;

  const levels = [
    { label: 'Very Weak',  color: 'bg-danger',  pct: 20 },
    { label: 'Weak',       color: 'bg-warning',  pct: 40 },
    { label: 'Fair',       color: 'bg-info',     pct: 60 },
    { label: 'Strong',     color: 'bg-primary',  pct: 80 },
    { label: 'Very Strong',color: 'bg-success',  pct: 100 },
  ];
  const lvl = levels[Math.min(score, levels.length) - 1] || levels[0];

  progress.style.width    = lvl.pct + '%';
  progress.className      = 'progress-bar ' + lvl.color;
  text.textContent        = 'Strength: ' + lvl.label;
}

// ── Confirm password match ───────────────────────────────────────────────────
const confirmEl = document.getElementById('confirm_password');
const matchErr  = document.getElementById('matchError');

if (confirmEl && passwordEl) {
  confirmEl.addEventListener('input', () => {
    if (confirmEl.value && confirmEl.value !== passwordEl.value) {
      confirmEl.classList.add('is-invalid');
    } else {
      confirmEl.classList.remove('is-invalid');
    }
  });
}

// ── Auto-dismiss alerts after 4 seconds ─────────────────────────────────────
document.querySelectorAll('.alert').forEach(alert => {
  setTimeout(() => {
    const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
    bsAlert.close();
  }, 4000);
});
