// NusaStat — perute hash (#/...).
// Satu pekerjaan: membaca hash di alamat, memilih halaman, menampilkannya,
// dan menandai tautan navigasi yang sedang aktif. Tidak ada logika lain di sini.

const NusaRouter = (function () {
  const routes = {
    '': NusaViews.overview,
    '/': NusaViews.overview,
    '/penduduk': NusaViews.penduduk,
    '/ekonomi': NusaViews.ekonomi,
    '/kerja': NusaViews.kerja,
    '/sehat': NusaViews.sehat,
    '/didik': NusaViews.didik,
    '/provinsi': NusaViews.provinsi
  };

  const titles = {
    '': 'Ringkasan',
    '/': 'Ringkasan',
    '/penduduk': 'Penduduk',
    '/ekonomi': 'Ekonomi',
    '/kerja': 'Ketenagakerjaan',
    '/sehat': 'Kesehatan',
    '/didik': 'Pendidikan',
    '/provinsi': 'Provinsi'
  };

  let appEl = null;
  let navEl = null;
  let lastPath = null;

  function currentPath() {
    const raw = window.location.hash || '#/';
    const path = raw.slice(1) || '/';
    return routes[path] ? path : '/';
  }

  function render() {
    const path = currentPath();
    const view = routes[path]();
    appEl.innerHTML = view.html;
    document.title = 'NusaStat — ' + titles[path] + ' | Statistik Indonesia';
    navEl.querySelectorAll('a').forEach(function (a) {
      const href = a.getAttribute('href') || '';
      const p = href.slice(1) || '/';
      if (p === path) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (view.mount) view.mount(appEl);
    if (path !== lastPath) window.scrollTo(0, 0);
    lastPath = path;
  }

  function start(app, nav) {
    appEl = app;
    navEl = nav;
    window.addEventListener('hashchange', render);
    render();
  }

  return { start: start, currentPath: currentPath };
})();
