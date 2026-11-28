// NusaStat — mulai situs.
// Satu pekerjaan: saat dokumen siap, hidupkan perute dan tombol menu ponsel.
// Tidak ada logika halaman di sini; semua halaman ada di views.js.

(function () {
  function boot() {
    const app = document.getElementById('app');
    const nav = document.getElementById('main-nav');
    NusaRouter.start(app, nav);
    const toggle = document.getElementById('nav-toggle');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.addEventListener('click', function (ev) {
        if (ev.target.closest('a')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }
    const yearEl = document.getElementById('foot-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
