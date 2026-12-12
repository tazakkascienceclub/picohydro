/* Small SVG chart helpers (no framework). Charts are drawn at real pixel width and redrawn on resize. */
window.Charts = (function () {
  var NS = 'http://www.w3.org/2000/svg', tip;
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function lin(d0, d1, r0, r1) { return function (v) { return r0 + (v - d0) / (d1 - d0) * (r1 - r0); }; }
  function ticks(max, n) {
    var step = Math.pow(10, Math.floor(Math.log10(max / n))), m = max / n / step;
    step *= m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1;
    var out = []; for (var v = 0; v <= max + 1e-9; v += step) out.push(+v.toFixed(6));
    return { list: out, max: out[out.length - 1] < max ? out[out.length - 1] + step : out[out.length - 1] };
  }
  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement('div'); tip.className = 'ctip'; tip.hidden = true; document.body.appendChild(tip);
    return tip;
  }
  function showTip(html, x, y) {
    var t = ensureTip(); t.innerHTML = html; t.hidden = false;
    var w = t.offsetWidth, h = t.offsetHeight;
    var left = Math.min(Math.max(8, x - w / 2), window.innerWidth - w - 8);
    var top = y - h - 14; if (top < 8) top = y + 18;
    t.style.left = left + 'px'; t.style.top = top + 'px';
  }
  function hideTip() { if (tip) tip.hidden = true; }
  /* attach tooltip to an SVG node */
  function bind(node, html) {
    function move(ev) { var p = ev.touches ? ev.touches[0] : ev; showTip(html, p.clientX, p.clientY); }
    node.addEventListener('mousemove', move); node.addEventListener('mouseenter', move);
    node.addEventListener('mouseleave', hideTip);
    node.addEventListener('touchstart', function (ev) { move(ev); }, { passive: true });
    node.addEventListener('focus', function () { var r = node.getBoundingClientRect(); showTip(html, r.left + r.width / 2, r.top); });
    node.addEventListener('blur', hideTip);
    node.setAttribute('tabindex', '0');
  }
  document.addEventListener('touchstart', function (e) { if (!e.target.closest || !e.target.closest('svg')) hideTip(); }, { passive: true });
  /* run cb once when element becomes visible; if IO is missing run now */
  function onVisible(node, cb) {
    if (!('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { cb(); io.unobserve(node); } });
    }, { threshold: 0.25 });
    io.observe(node);
  }
  /* common frame: returns {svg, g, x, y, W, H, m} */
  function frame(box, o) {
    var W = Math.max(280, box.clientWidth), H = o.h || Math.round(Math.min(380, Math.max(240, W * 0.58)));
    var m = o.m || { l: 46, r: 14, t: 14, b: 46 };
    box.innerHTML = '';
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': o.label || '' }, box);
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var xs = o.x, ys = o.y;
    var gx = lin(xs[0], xs[1], m.l, m.l + iw), gy = lin(ys[0], ys[1], m.t + ih, m.t);
    var grid = el('g', { class: 'grid' }, svg);
    (o.yt || ticks(ys[1], 5).list).forEach(function (v) {
      el('line', { x1: m.l, x2: m.l + iw, y1: gy(v), y2: gy(v) }, grid);
      var t = el('text', { x: m.l - 8, y: gy(v) + 4, 'text-anchor': 'end' }, grid); t.textContent = I18N.num(v, o.yd || 0);
    });
    (o.xt || []).forEach(function (v) {
      var t = el('text', { x: gx(v), y: m.t + ih + 18, 'text-anchor': 'middle' }, grid); t.textContent = I18N.num(v, o.xd == null ? 1 : o.xd);
    });
    if (o.xl) { var xl = el('text', { x: m.l + iw / 2, y: H - 6, 'text-anchor': 'middle', class: 'axl' }, svg); xl.textContent = o.xl; }
    if (o.yl) { var yl = el('text', { x: 12, y: m.t + ih / 2, 'text-anchor': 'middle', class: 'axl', transform: 'rotate(-90 12 ' + (m.t + ih / 2) + ')' }, svg); yl.textContent = o.yl; }
    return { svg: svg, x: gx, y: gy, W: W, H: H, m: m, iw: iw, ih: ih };
  }
  return { el: el, lin: lin, ticks: ticks, bind: bind, hide: hideTip, onVisible: onVisible, frame: frame };
})();
