/* Article page: tabs, TOC with scroll-spy, tables, figures, equations, references, PDF page viewer */
window.Article = (function () {
  var root, tab = 'abstract', page = 1, zoom = 100, spy = null;
  var order = ['abstract', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'refs', 'pdf'];
  var D = DATA;
  function n(v, d) { return I18N.num(v, d); }
  function tabLabel(k) {
    if (k === 'refs') return I18N.t('art.refsTab');
    if (k === 'pdf') return I18N.t('art.pdfTab');
    return I18N.t('art.tabs.' + k);
  }
  function table(id) {
    var T = I18N.raw('art.tbl.' + id), h = '<div class="tw"><table><thead><tr>';
    var head = T.head;
    head.forEach(function (c) { h += '<th>' + I18N.rich(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    function nc(v, d) { return '<td class="n"><span class="ltr">' + n(v, d) + '</span></td>'; }
    if (id === 't1') T.rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + I18N.rich(c) + '</td>'; }).join('') + '</tr>'; });
    if (id === 't2') D.t2.forEach(function (r) { h += '<tr>' + nc(r[0], 1) + nc(r[1], 0) + nc(r[2], 2) + nc(r[3], 1) + nc(r[4], 2) + nc(r[5], 1) + '</tr>'; });
    if (id === 't3') D.t3.forEach(function (r) { h += '<tr>' + nc(r[0], 1) + nc(r[1], 1) + nc(r[2], 2) + nc(r[3], 1) + nc(r[4], 1) + '</tr>'; });
    if (id === 't4') {
      h += '<tr><td>' + I18N.rich(T.r1) + '</td><td class="n">' + I18N.rich(T.p1) + '</td>' + nc(24, 0) + nc(12, 0) + '</tr>';
      h += '<tr><td>' + I18N.rich(T.r2) + '</td>' + nc(20, 0) + nc(12, 0) + nc(240, 0) + '</tr>';
      h += '<tr class="tot"><td colspan="3">' + I18N.rich(T.total) + '</td>' + nc(252, 0) + '</tr>';
      h += '<tr class="tot"><td colspan="3">' + I18N.rich(T.loss) + '</td><td class="n"><span class="ltr">≈ ' + n(296, 0) + '</span></td></tr>';
    }
    if (id === 't5') D.t5.forEach(function (r) { h += '<tr>' + nc(r[0], 0) + nc(r[1], 0) + nc(r[2], 0) + nc(r[3], 0) + '</tr>'; });
    return '<figure class="tfig"><figcaption>' + I18N.rich(T.cap) + '</figcaption>' + h + '</tbody></table></div></figure>';
  }
  function block(b, tabKey, idx) {
    switch (b[0]) {
      case 'h': return '<h3 id="s-' + tabKey + '-' + idx + '" class="sh"><span class="num ltr">' + b[1] + '.</span> ' + I18N.rich(b[2]) + '</h3>';
      case 'p': return '<p>' + I18N.rich(b[1]) + '</p>';
      case 'ol': return '<ol>' + b[1].map(function (x) { return '<li>' + I18N.rich(x) + '</li>'; }).join('') + '</ol>';
      case 'kw': return '<p class="kw"><b>' + b[1] + ':</b> ' + I18N.rich(b[2]) + '</p>';
      case 'eq': return '<div class="eq"><div class="eqf ltr">' + D.eq[b[1]] + '</div><div class="eqn">' + I18N.rich(I18N.raw('art.eq.' + b[1])) + '</div></div>';
      case 'tbl': return table(b[1]);
      case 'fig':
        var f = I18N.raw('art.fig.' + b[1]), im = D.images.filter(function (i) { return i.id === b[1]; })[0];
        return '<figure class="afig"><button class="zoomimg" data-open="' + b[1] + '" aria-label="' + I18N.plain('gal.open') + '"><img src="' + im.src + '" width="' + im.w + '" height="' + im.h + '" alt="' + f.alt.replace(/"/g, '&quot;') + '" loading="lazy"></button><figcaption>' + I18N.rich(f.cap) + '</figcaption></figure>';
    }
    return '';
  }
  function body(k) {
    if (k === 'refs') {
      return '<h2 class="ct">' + tabLabel('refs') + '</h2><ol class="refs">' + D.refs.map(function (r, i) {
        return '<li id="ref-' + (i + 1) + '" value="' + (i + 1) + '">' + (I18N.lang === 'ar' ? I18N.rich(r.replace(/&amp;/g, '&')) : r) + '</li>';
      }).join('') + '</ol>';
    }
    if (k === 'pdf') return pdfView();
    var s = I18N.raw('art.sec.' + k), h = '<p class="chn">' + (s.n ? I18N.rich(s.n) : '') + '</p><h2 class="ct">' + I18N.rich(s.t) + '</h2>';
    s.b.forEach(function (b, i) { h += block(b, k, i); });
    return h;
  }
  function pdfView() {
    var opts = ''; for (var i = 1; i <= D.pdf.pages; i++) opts += '<option value="' + i + '"' + (i === page ? ' selected' : '') + '>' + i + '</option>';
    return '<h2 class="ct">' + tabLabel('pdf') + '</h2><p class="muted">' + I18N.t('art.pdfNote') + '</p>' +
      '<div class="pv-bar"><button data-pv="prev" aria-label="' + I18N.plain('ui.prev') + '">‹</button>' +
      '<label>' + I18N.t('art.page') + ' <select id="pvSel">' + opts + '</select> ' + I18N.t('art.of') + ' <bdi dir="ltr">' + D.pdf.pages + '</bdi></label>' +
      '<button data-pv="next" aria-label="' + I18N.plain('ui.next') + '">›</button><span class="sp"></span>' +
      '<button data-pv="out" aria-label="' + I18N.plain('art.zoomOut') + '">−</button><input id="pvZ" type="range" min="50" max="300" step="25" value="' + zoom + '" aria-label="Zoom"><button data-pv="in" aria-label="' + I18N.plain('art.zoomIn') + '">+</button>' +
      '<output id="pvO" class="ltr">' + zoom + '%</output><button data-pv="fit" title="' + I18N.plain('art.fit') + '">↺</button></div>' +
      '<div class="pv-view" id="pvView"><img id="pvImg" alt=""></div>';
  }
  function toc(k) {
    if (k === 'refs' || k === 'pdf') return '';
    var s = I18N.raw('art.sec.' + k), items = [];
    s.b.forEach(function (b, i) { if (b[0] === 'h') items.push('<a href="#" data-sec="s-' + k + '-' + i + '"><span class="num ltr">' + b[1] + '</span>' + I18N.rich(b[2]) + '</a>'); });
    if (!items.length) return '';
    return '<aside class="toc"><b>' + I18N.t('art.toc') + '</b>' + items.join('') + '</aside>';
  }
  function render() {
    var title = I18N.t('ui.title');
    root.innerHTML = '<div class="wrap"><div class="pghead"><span class="kick">' + I18N.t('ui.nav.article') + '</span><h1 class="art-h1">' + title + '</h1>' +
      '<p class="muted">' + I18N.t('art.compiled') + ': ' + D.team.map(function (m) { return '<bdi dir="ltr">' + m.first + ' ' + m.last + '</bdi>'; }).join(' · ') + '<br>' + I18N.t('art.cover') + '</p>' +
      '<button class="btn pri" data-dl>⬇ ' + I18N.t('art.download') + '</button></div>' +
      '<div class="tabs" role="tablist" aria-label="' + I18N.plain('art.tabsLabel') + '">' + order.map(function (k) {
        return '<button role="tab" data-tab="' + k + '" aria-selected="' + (k === tab) + '" class="' + (k === tab ? 'on' : '') + '">' + tabLabel(k) + '</button>';
      }).join('') + '</div>' +
      '<div class="alay' + (toc(tab) ? '' : ' notoc') + '">' + toc(tab) + '<article class="abody">' + body(tab) + '</article></div></div>';
    if (tab === 'pdf') setPdf();
    bindSpy();
  }
  function setPdf() {
    var img = root.querySelector('#pvImg'); if (!img) return;
    img.src = 'pages/p-' + (page < 10 ? '0' : '') + page + '.jpg'; img.alt = I18N.plain('art.page') + ' ' + page;
    var v = root.querySelector('#pvView'), base = Math.min(v.clientWidth - 4, 900) || 600;
    img.style.width = (base * zoom / 100) + 'px';
    root.querySelector('#pvO').textContent = zoom + '%'; root.querySelector('#pvZ').value = zoom; root.querySelector('#pvSel').value = page;
  }
  function bindSpy() {
    if (spy) window.removeEventListener('scroll', spy);
    var links = root.querySelectorAll('.toc a'); if (!links.length) return;
    spy = function () {
      var cur = null;
      links.forEach(function (a) { var h = document.getElementById(a.dataset.sec); if (h && h.getBoundingClientRect().top < 140) cur = a; });
      links.forEach(function (a) { a.classList.toggle('on', a === cur); });
      if (!cur) links[0].classList.add('on');
    };
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }
  function setTab(k, scrollId) {
    tab = k; render();
    var t = scrollId && document.getElementById(scrollId);
    if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('flash'); setTimeout(function () { t.classList.remove('flash'); }, 2000); }
    else root.querySelector('.tabs').scrollIntoView({ block: 'start' });
  }
  function download() {
    var a = document.createElement('a'); a.href = D.pdf.file; a.download = D.pdf.name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }
  function init(el) {
    root = el;
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab],[data-sec],[data-dl],[data-pv],[data-open],.cite');
      if (!t) return;
      if (t.dataset.tab) setTab(t.dataset.tab);
      else if (t.dataset.sec) { e.preventDefault(); var h = document.getElementById(t.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth' }); }
      else if (t.hasAttribute('data-dl')) download();
      else if (t.dataset.open) Gallery.open(t.dataset.open);
      else if (t.dataset.pv) {
        var a = t.dataset.pv;
        if (a === 'prev') page = Math.max(1, page - 1); if (a === 'next') page = Math.min(D.pdf.pages, page + 1);
        if (a === 'in') zoom = Math.min(300, zoom + 25); if (a === 'out') zoom = Math.max(50, zoom - 25); if (a === 'fit') zoom = 100;
        setPdf();
      } else if (t.classList.contains('cite')) {
        e.preventDefault(); var first = t.dataset.ref.split(/[,–]/)[0]; setTab('refs', 'ref-' + first);
      }
    });
    root.addEventListener('input', function (e) { if (e.target.id === 'pvZ') { zoom = +e.target.value; setPdf(); } });
    root.addEventListener('change', function (e) { if (e.target.id === 'pvSel') { page = +e.target.value; setPdf(); } });
    window.addEventListener('resize', function () { if (tab === 'pdf' && root.classList.contains('on')) setPdf(); });
  }
  return { init: init, render: render, setTab: setTab };
})();
