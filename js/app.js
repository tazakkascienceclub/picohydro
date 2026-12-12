/* App shell: hash routing, language, theme, reveal-on-scroll */
(function () {
  var html = document.documentElement;
  var routes = ['beranda', 'artikel', 'tim-peneliti', 'institusi', 'galeri', 'dashboard', 'testimoni'];
  var mods = { 'beranda': Home, 'artikel': Article, 'tim-peneliti': Team, 'institusi': Institution, 'galeri': Gallery, 'dashboard': Dashboard, 'testimoni': Testimoni };
  var cur = null, io = null;
  html.classList.add('js');

  routes.forEach(function (r) { mods[r].init(document.getElementById('page-' + r)); });

  function observe(root) {
    if (!('IntersectionObserver' in window)) { root.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    root.querySelectorAll('.rv:not(.in)').forEach(function (e) { io.observe(e); });
  }
  function renderAll() {
    I18N.apply(document);
    document.title = 'HydroLoRa – ' + I18N.plain('ui.title');
    document.getElementById('ftrText').innerHTML = I18N.t('ui.footer');
    document.querySelectorAll('.langs button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === I18N.lang); });
    routes.forEach(function (r) { mods[r].render(); observe(document.getElementById('page-' + r)); });
    document.getElementById('themeBtn').setAttribute('aria-label', html.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode');
    if (cur) enter(cur);
  }
  function enter(r) {
    var m = mods[r]; if (m && m.enter) m.enter();
    if (r === 'dashboard') mods[r].render();
  }
  function route() {
    var r = (location.hash || '').replace('#', '');
    if (routes.indexOf(r) < 0) r = 'beranda';
    if (cur && mods[cur].leave) mods[cur].leave();
    cur = r;
    document.querySelectorAll('.page').forEach(function (p) { p.classList.toggle('on', p.dataset.page === r); });
    document.querySelectorAll('.nav a').forEach(function (a) { a.classList.toggle('on', a.dataset.route === r); });
    document.getElementById('nav').classList.remove('open'); document.getElementById('burger').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    enter(r); observe(document.getElementById('page-' + r));
  }
  window.addEventListener('hashchange', route);

  document.querySelectorAll('.langs button').forEach(function (b) { b.addEventListener('click', function () { I18N.set(b.dataset.lang); }); });
  I18N.onChange(renderAll);
  document.getElementById('themeBtn').addEventListener('click', function () {
    var t = html.dataset.theme === 'dark' ? 'light' : 'dark'; html.dataset.theme = t;
    try { localStorage.setItem('hl-theme', t); } catch (e) {}
    document.getElementById('themeBtn').setAttribute('aria-label', t === 'dark' ? 'Light mode' : 'Dark mode');
    Home.redraw();
  });
  document.getElementById('burger').addEventListener('click', function () {
    var n = document.getElementById('nav'), o = n.classList.toggle('open'); this.setAttribute('aria-expanded', o);
  });

  var l = 'en', th = null;
  try { l = localStorage.getItem('hl-lang') || 'id'; th = localStorage.getItem('hl-theme'); } catch (e) { l = 'id'; }
  if (['id', 'en', 'ar'].indexOf(l) < 0) l = 'id';
  if (th) html.dataset.theme = th;
  I18N.set(l); // triggers renderAll
  route();
})();
