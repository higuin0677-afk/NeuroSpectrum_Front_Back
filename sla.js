// ===== TOGGLE PASSWORD VISIBILITY =====
const togglePw = document.getElementById('togglePw');
const passwordInput = document.getElementById('password');

togglePw.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';

  // Swap eye icon
  togglePw.innerHTML = isHidden
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
});

// ===== LOGIN BUTTON =====
const btnEntrar = document.getElementById('btnEntrar');
const emailInput = document.getElementById('email');

btnEntrar.addEventListener('click', () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  let valid = true;

  // Clear previous errors
  emailInput.classList.remove('field-error');
  passwordInput.classList.remove('field-error');

  if (!email || !isValidEmail(email)) {
    emailInput.classList.add('field-error');
    shakeElement(emailInput);
    valid = false;
  }

  if (!password) {
    passwordInput.classList.add('field-error');
    shakeElement(passwordInput);
    valid = false;
  }

  if (valid) {
    // Simulate login feedback
    btnEntrar.textContent = 'Entrando…';
    btnEntrar.disabled = true;

    setTimeout(() => {
      btnEntrar.textContent = 'Entrar';
      btnEntrar.disabled = false;
      // TODO: replace with real auth call
      alert('Login enviado! Integre com seu back-end.');
    }, 1500);
  }
});

// ===== CADASTRO BUTTON =====
const btnCadastro = document.getElementById('btnCadastro');

btnCadastro.addEventListener('click', () => {
  alert('Redirecionar para o cadastro de clínica.');
});

// ===== CLEAR FIELD ERROR ON INPUT =====
emailInput.addEventListener('input', () => emailInput.classList.remove('field-error'));
passwordInput.addEventListener('input', () => passwordInput.classList.remove('field-error'));

// ===== ENTER KEY SUPPORT =====
[emailInput, passwordInput].forEach(el => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnEntrar.click();
  });
});

// ===== HELPERS =====
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function shakeElement(el) {
  el.classList.remove('shake');
  // Force reflow so re-adding the class triggers animation
  void el.offsetWidth;
  el.classList.add('shake');
  el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
}