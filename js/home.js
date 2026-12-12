/* Home page: hero (canvas animation), key figures, at-a-glance */
window.Home = (function () {
  var root, raf = 0, running = false, cv, ctx, W = 0, H = 0, t0 = 0, parts = [], rings = [], rtl = false, reduce = false;
  var stats = [
    { k: 'head', v: 8, d: 0, u: 'm' }, { k: 'eff', v: 42.0, d: 1, u: 'pct' }, { k: 'pow', v: 76.6, d: 1, u: 'whh' },
    { k: 'dem', v: 296, d: 0, u: 'wh' }, { k: 'hrs', v: 4.5, d: 1, u: 'h' }, { k: 'bat', v: 1.7, d: 1, u: 'd' }
  ];

  function render() {
    var T = function (k) { return I18N.t('home.' + k); };
    root.innerHTML =
      '<section class="hero"><canvas id="heroCv" aria-label="' + I18N.plain('home.canvasLabel') + '" role="img"></canvas>' +
      '<div class="hero-in wrap"><span class="kick">' + T('kicker') + '</span>' +
      '<h1>' + I18N.t('ui.title') + '</h1>' +
      '<p class="lead">' + T('lead') + '</p>' +
      '<div class="cta"><a class="btn pri" href="#artikel">' + T('cta1') + '</a><a class="btn ghost" href="#tim-peneliti">' + T('cta2') + '</a><a class="btn ghost" href="#dashboard">' + T('cta3') + '</a></div></div></section>' +
      '<section class="sec wrap"><div class="rv"><span class="kick">' + T('statsK') + '</span><h2 class="h2">' + T('statsT') + '</h2></div>' +
      '<div class="stats">' + stats.map(function (s, i) {
        return '<div class="stat rv" style="--d:' + (i * 70) + 'ms"><div class="stat-v"><span class="cnt ltr" data-v="' + s.v + '" data-d="' + s.d + '">' + I18N.num(s.v, s.d) + '</span><small>' + I18N.t('home.u.' + s.u) + '</small></div><p>' + T('s.' + s.k) + '</p></div>';
      }).join('') + '</div></section>' +
      '<section class="sec wrap gl"><div class="rv"><span class="kick">' + T('glK') + '</span><h2 class="h2">' + T('glT') + '</h2></div>' +
      '<div class="gl-grid">' + I18N.raw('home.gl').map(function (g, i) {
        return '<article class="card rv" style="--d:' + (i * 90) + 'ms"><div class="gl-n">0' + (i + 1) + '</div><h3>' + I18N.rich(g.t) + '</h3><p>' + I18N.rich(g.p) + '</p></article>';
      }).join('') + '</div></section>';
    initCanvas(); initCounters();
  }

  function initCounters() {
    root.querySelectorAll('.cnt').forEach(function (n) {
      var v = +n.dataset.v, d = +n.dataset.d, done = false;
      Charts.onVisible(n, function () {
        if (done) return; done = true;
        if (reduce) { n.textContent = I18N.num(v, d); return; }
        var s = performance.now();
        (function step(now) {
          var p = Math.min(1, (now - s) / 1300), e = 1 - Math.pow(1 - p, 3);
          n.textContent = I18N.num(v * e, d);
          if (p < 1) requestAnimationFrame(step); else n.textContent = I18N.num(v, d);
        })(s);
      });
    });
  }

  /* ---- canvas scene: reservoir -> pipe -> turbine -> battery -> lamp / LoRa ---- */
  function initCanvas() {
    cv = root.querySelector('#heroCv'); ctx = cv.getContext('2d');
    reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    rtl = document.documentElement.dir === 'rtl';
    resize(); parts = []; rings = [];
    for (var i = 0; i < 90; i++) parts.push({ p: Math.random(), s: .12 + Math.random() * .1, o: (Math.random() - .5) * 8 });
    if (reduce) draw(2.4); else start();
  }
  function resize() {
    if (!cv) return;
    var r = cv.parentElement.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function start() { if (running) return; running = true; t0 = performance.now(); loop(); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function loop() { if (!running) return; draw((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); }

  function draw(t) {
    var light = document.documentElement.dataset.theme === 'light';
    var pri = light ? '#3fae38' : '#86e07a', acc = '#ff8a3d', water = light ? '#4a90e2' : '#58b7ff', ink = light ? '#0a1930' : '#eaf2ff';
    ctx.save(); ctx.clearRect(0, 0, W, H);
    if (rtl) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    var wide = W > 760, sc = wide ? Math.min(H / 560, (W * 0.5) / 900, 1.2) : (W - 16) / 900;
    ctx.translate(wide ? W * 0.74 : W * 0.5, wide ? H * 0.5 : H - 150 * sc - 20); ctx.scale(sc, sc); ctx.translate(-445, -260);
    ctx.globalAlpha = light ? .95 : .9;
    // glow
    var g = ctx.createRadialGradient(560, 300, 20, 560, 300, 420); g.addColorStop(0, light ? 'rgba(111,210,95,.18)' : 'rgba(134,224,122,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(-200, -100, 1400, 800);
    // reservoir
    ctx.fillStyle = light ? '#cfe6ff' : 'rgba(255,255,255,.08)'; ctx.strokeStyle = ink; ctx.lineWidth = 3; roundRect(30, 40, 230, 170, 14); ctx.fill(); ctx.stroke();
    var lvl = 120 + Math.sin(t * .6) * 4;
    ctx.save(); roundRect(32, 42, 226, 166, 12); ctx.clip(); ctx.fillStyle = water; ctx.globalAlpha = .75;
    ctx.beginPath(); ctx.moveTo(32, 208);
    for (var x = 32; x <= 258; x += 6) ctx.lineTo(x, lvl + Math.sin(x * .05 + t * 2) * 4);
    ctx.lineTo(258, 208); ctx.closePath(); ctx.fill(); ctx.restore();
    // pipe path
    var path = [[150, 208], [150, 330], [330, 330], [440, 330]];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = light ? '#8fb4e8' : 'rgba(120,170,230,.45)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]); path.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.stroke();
    ctx.strokeStyle = light ? '#e9f3ff' : '#0a1930'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]); path.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.stroke();
    // water particles along pipe
    ctx.fillStyle = water;
    parts.forEach(function (p) {
      var u = ((p.p + t * p.s) % 1), pos = along(path, u);
      ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(pos[0] + (pos[2] ? p.o * .3 : 0), pos[1] + (pos[2] ? 0 : p.o * .3), 2.6, 0, 6.3); ctx.fill();
    });
    ctx.globalAlpha = .9;
    // turbine
    var cx = 470, cy = 330;
    ctx.fillStyle = light ? '#fff' : '#0d2042'; ctx.strokeStyle = pri; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, 52, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 3.2); ctx.fillStyle = pri;
    for (var i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.ellipse(0, -28, 9, 22, 0, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 6.3); ctx.fill(); ctx.restore();
    // tail water drips
    ctx.fillStyle = water; for (var d = 0; d < 5; d++) { var yy = 392 + ((t * 60 + d * 18) % 80); ctx.globalAlpha = 1 - (yy - 392) / 80; ctx.beginPath(); ctx.arc(cx + (d - 2) * 7, yy, 2.4, 0, 6.3); ctx.fill(); }
    ctx.globalAlpha = .9;
    // wire to battery
    var wire = [[522, 330], [600, 330], [600, 250]];
    ctx.strokeStyle = acc; ctx.lineWidth = 3; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(522, 330); ctx.lineTo(600, 330); ctx.lineTo(600, 250); ctx.stroke();
    pulses(wire, t, acc, 0);
    // battery
    ctx.fillStyle = light ? '#fff' : '#0d2042'; ctx.strokeStyle = ink; ctx.lineWidth = 3; roundRect(556, 170, 90, 80, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink; ctx.fillRect(590, 162, 22, 8);
    var fill = .55 + .35 * (Math.sin(t * .5) * .5 + .5);
    ctx.fillStyle = pri; roundRect(564, 178 + 64 * (1 - fill), 74, 64 * fill, 6); ctx.fill();
    // to lamp and node
    var wl = [[646, 210], [760, 210], [760, 150]], wn = [[646, 230], [800, 230], [800, 330]];
    ctx.strokeStyle = acc; ctx.lineWidth = 3;
    [wl, wn].forEach(function (w, i) { ctx.beginPath(); ctx.moveTo(w[0][0], w[0][1]); for (var k = 1; k < w.length; k++) ctx.lineTo(w[k][0], w[k][1]); ctx.stroke(); pulses(w, t, acc, i * .4); });
    // lamp
    var on = .6 + .4 * Math.sin(t * 1.6);
    var lg = ctx.createRadialGradient(760, 110, 4, 760, 110, 90); lg.addColorStop(0, 'rgba(255,200,90,' + (.55 * on) + ')'); lg.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = lg; ctx.fillRect(660, 20, 200, 200);
    ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(760, 112, 22, 0, 6.3); ctx.fill();
    ctx.fillStyle = ink; ctx.fillRect(752, 132, 16, 18);
    // ESP32 node + LoRa
    ctx.fillStyle = light ? '#fff' : '#0d2042'; ctx.strokeStyle = pri; ctx.lineWidth = 3; roundRect(755, 330, 90, 60, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = pri; for (var q = 0; q < 4; q++) ctx.fillRect(768 + q * 18, 345, 10, 6);
    ctx.fillStyle = ink; ctx.font = '700 12px Sora, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ESP32', 800, 378);
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(830, 330); ctx.lineTo(830, 290); ctx.stroke();
    if (!reduce && (!rings.length || t - rings[rings.length - 1].t > 1.1)) rings.push({ t: t });
    if (reduce && !rings.length) rings.push({ t: t - .5 }, { t: t - 1.2 });
    rings = rings.filter(function (r) { return t - r.t < 3; });
    rings.forEach(function (r) {
      var a = (t - r.t) / 3; ctx.strokeStyle = 'rgba(255,138,61,' + (1 - a) * .9 + ')'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(830, 288, 14 + a * 110, -Math.PI * .85, -Math.PI * .15); ctx.stroke();
    });
    // labels
    ctx.fillStyle = ink; ctx.font = '600 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('LiFePO₄ 12.8 V', 601, 275);
    ctx.fillText('12 V', 470, 410); ctx.fillText('h = 8 m', 98, 270);
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(68, 208); ctx.lineTo(68, 330); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(62, 214); ctx.lineTo(68, 206); ctx.lineTo(74, 214); ctx.moveTo(62, 324); ctx.lineTo(68, 332); ctx.lineTo(74, 324); ctx.stroke();
    ctx.restore();
  }
  function along(path, u) {
    var lens = [], tot = 0;
    for (var i = 1; i < path.length; i++) { var l = Math.abs(path[i][0] - path[i - 1][0]) + Math.abs(path[i][1] - path[i - 1][1]); lens.push(l); tot += l; }
    var d = u * tot;
    for (var j = 0; j < lens.length; j++) {
      if (d <= lens[j]) { var a = path[j], b = path[j + 1], f = d / lens[j]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[1] === b[1]]; }
      d -= lens[j];
    }
    var e = path[path.length - 1]; return [e[0], e[1], false];
  }
  function pulses(path, t, color, off) {
    ctx.fillStyle = color;
    for (var i = 0; i < 4; i++) { var p = along(path, ((t * .35 + i / 4 + off) % 1)); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(p[0], p[1], 4.2, 0, 6.3); ctx.fill(); }
    ctx.globalAlpha = .9;
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  window.addEventListener('resize', function () { if (cv && root.classList.contains('on')) { resize(); if (reduce) draw(2.4); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (root.classList.contains('on') && !reduce) start(); });

  return {
    init: function (el) { root = el; },
    render: render,
    enter: function () { if (cv && !reduce) { resize(); start(); } },
    leave: stop,
    redraw: function () { if (cv && reduce) draw(2.4); }
  };
})();
