/* home-script.js - improved, robust modal + gentle mouse parallax for background.
   Works without external libs. */

(function () {
  // modal controls
  const modal = document.getElementById('login-form');
  const openBtn = document.getElementById('open-login');
  const closeBtn = document.getElementById('close-login');
  const loginForm = document.getElementById('login');
  const registerForm = document.getElementById('register');
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const indicator = document.getElementById('btn-indicator');

  function showModal(show = true) {
    modal.setAttribute('aria-hidden', show ? 'false' : 'true');
  }
  openBtn?.addEventListener('click', () => showModal(true));
  closeBtn?.addEventListener('click', () => showModal(false));
  // close if clicking outside form-box
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) showModal(false);
  });

  // toggle login/register
  function switchTo(which) {
    if (which === 'login') {
      loginForm.style.display = 'block';
      registerForm.style.display = 'none';
      indicator.style.setProperty('--btn-x', '0px');
    } else {
      loginForm.style.display = 'none';
      registerForm.style.display = 'block';
      indicator.style.setProperty('--btn-x', '130px');
    }
  }
  btnLogin?.addEventListener('click', () => switchTo('login'));
  btnRegister?.addEventListener('click', () => switchTo('register'));
  // default
  switchTo('login');

  // small login/register submit handlers (stub - replace with API calls)
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(loginForm);
    const payload = {
      email: data.get('email'),
      password: data.get('password'),
    };
    // TODO: POST to /api/login
    console.log('login payload', payload);
    alert('Login submitted (stub). Replace with API call.');
    showModal(false);
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(registerForm);
    const payload = {
      firstName: data.get('firstName'),
      lastName: data.get('lastName'),
      email: data.get('email'),
      password: data.get('password'),
    };
    // TODO: POST to /api/register
    console.log('register payload', payload);
    alert('Register submitted (stub). Replace with API call.');
    showModal(false);
  });

  // gentle parallax on mousemove for bg floating elements
  const bgLayer = document.getElementById('bgLayer');
  window.addEventListener('mousemove', (ev) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const nx = (ev.clientX / w - 0.5) * 8; // small angle
    const ny = (ev.clientY / h - 0.5) * 8;
    // move floating items slightly
    document.querySelectorAll('.floating').forEach((el, i) => {
      const r = (i - 2) * 6;
      el.style.transform = `translate3d(${nx * (6 + i)}px, ${-ny * (8 + i) + r}px, 0)`;
    });
  });

  // reduce motion preference respect
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (media.matches) {
    document.querySelectorAll('.floating').forEach((el) => (el.style.animation = 'none'));
  } else {
    // add floating animation class
    document.querySelectorAll('.floating').forEach((el) => el.classList.add('float'));
  }
})();
/* CSS changes for responsiveness */