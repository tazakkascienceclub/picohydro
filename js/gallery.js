/* Gallery + shared lightbox */
window.Gallery = (function () {
  var root, filter = 'all', cur = 0, list = [], lb, img, cap;
  function capOf(i) { return i.id === 'logo' ? I18N.plain('gal.logoCap') : I18N.plain('art.fig.' + i.id + '.cap'); }
  function altOf(i) { return i.id === 'logo' ? I18N.plain('gal.logoCap') : I18N.plain('art.fig.' + i.id + '.alt'); }
  function render() {
    var cats = ['all', 'Diagram', 'Photo', 'Chart', 'Logo'];
    root.innerHTML = '<div class="wrap"><div class="pghead"><span class="kick">' + I18N.t('gal.kicker') + '</span><h1>' + I18N.t('gal.title') + '</h1><p class="sub">' + I18N.t('gal.lead') + '</p></div>' +
      '<div class="chips">' + cats.map(function (c) { return '<button data-f="' + c + '" class="' + (c === filter ? 'on' : '') + '">' + I18N.t('gal.' + c) + '</button>'; }).join('') + '</div>' +
      '<div class="ggrid">' + DATA.images.filter(function (i) { return filter === 'all' || i.cat === filter; }).map(function (i) {
        return '<figure class="gi' + (i.id === 'logo' ? ' glogo' : '') + '"><button data-open="' + i.id + '" aria-label="' + I18N.plain('gal.open') + '"><img src="' + i.src + '" width="' + i.w + '" height="' + i.h + '" alt="' + altOf(i).replace(/"/g, '&quot;') + '" loading="lazy"></button><figcaption><span class="tag">' + I18N.t('gal.' + i.cat) + '</span> ' + capOf(i) + '</figcaption></figure>';
      }).join('') + '</div></div>';
  }
  function open(id) {
    list = DATA.images.filter(function (i) { return filter === 'all' || i.cat === filter || root.classList.contains('on') === false; });
    if (!list.some(function (i) { return i.id === id; })) list = DATA.images;
    cur = list.map(function (i) { return i.id; }).indexOf(id); show(); lb.hidden = false; document.body.style.overflow = 'hidden';
    document.getElementById('lbX').focus();
  }
  function show() { var i = list[cur]; img.src = i.src; img.alt = altOf(i); img.style.background = i.id === 'logo' ? 'transparent' : '#fff'; cap.textContent = capOf(i) + '  (' + (cur + 1) + '/' + list.length + ')'; }
  function close() { lb.hidden = true; document.body.style.overflow = ''; }
  function step(d) { cur = (cur + d + list.length) % list.length; show(); }
  function init(el) {
    root = el; lb = document.getElementById('lb'); img = document.getElementById('lbImg'); cap = document.getElementById('lbCap');
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f],[data-open]'); if (!b) return;
      if (b.dataset.f) { filter = b.dataset.f; render(); } else open(b.dataset.open);
    });
    document.getElementById('lbX').onclick = close;
    document.getElementById('lbPrev').onclick = function () { step(-1); };
    document.getElementById('lbNext').onclick = function () { step(1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      var rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
    });
  }
  return { init: init, render: render, open: open };
})();
