/* Dashboard: charts from Tables 2-5 / Figure 3 + energy balance calculator */
window.Dashboard = (function () {
  var root, st = { flow: 1.5, head: 8, hours: 6, mode: 'measured', eff: 40, chead: 8 };
  var D = DATA, E = Charts.el;
  function n(v, d) { return I18N.num(v, d); }
  function T(k) { return I18N.t('dash.' + k); }
  function card(id, k, extra) {
    return '<article class="card dc rv" id="' + id + '"><h3>' + T(k + '.t') + '</h3><p class="src">' + T('src') + ': ' + T(k + '.s') + '</p>' + (extra || '') + '<div class="legend" id="' + id + 'L"></div><div class="cbox" id="' + id + 'B"></div></article>';
  }
  function legend(id, items) {
    document.getElementById(id + 'L').innerHTML = items.map(function (i) { return '<span><i class="' + i[0] + '"></i>' + i[1] + '</span>'; }).join('');
  }
  function eff(q) { // interpolate Table 3 efficiency
    var a = D.t3; if (q <= a[0][0]) return a[0][4]; if (q >= a[4][0]) return a[4][4];
    for (var i = 1; i < a.length; i++) if (q <= a[i][0]) { var f = (q - a[i - 1][0]) / (a[i][0] - a[i - 1][0]); return a[i - 1][4] + f * (a[i][4] - a[i - 1][4]); }
  }
  function reveal(box) { Charts.onVisible(box, function () { box.classList.add('vis'); }); }
  function tipHtml(title, rows) { return '<b>' + title + '</b>' + rows.map(function (r) { return '<div><i class="' + r[0] + '"></i>' + r[1] + ': <b class="ltr">' + r[2] + '</b></div>'; }).join(''); }

  function c1() {
    var box = document.getElementById('c1B'), o = I18N.raw('dash.c1');
    legend('c1', [['s1', o.pot], ['s4', o.kin], ['s2', o.ele]]);
    var f = Charts.frame(box, { x: [0, 5], y: [0, 220], yt: [0, 50, 100, 150, 200], yl: I18N.raw('dash.axes.wh'), xl: I18N.raw('dash.axes.flow'), m: { l: 52, r: 10, t: 12, b: 66 } });
    var gw = f.iw / 5, bw = Math.min(26, gw / 4);
    D.t2.forEach(function (r, i) {
      var cx = f.m.l + gw * (i + .5);
      [[r[3], 's1', -1], [r[4], 's4', 0], [r[5], 's2', 1]].forEach(function (b, k) {
        var h = f.y(0) - f.y(b[0]);
        var rect = E('rect', { class: 'bar ' + b[1], x: cx + (k - 1.5) * (bw + 3) + 0, y: f.y(b[0]), width: bw, height: Math.max(1.5, h), rx: 3, style: 'animation-delay:' + (i * 80 + k * 40) + 'ms' }, f.svg);
        Charts.bind(rect, tipHtml(n(r[0], 1) + ' L/s', [['s1', I18N.raw('dash.c1.pot'), n(r[3], 1) + ' Wh'], ['s4', I18N.raw('dash.c1.kin'), n(r[4], 2) + ' Wh'], ['s2', I18N.raw('dash.c1.ele'), n(r[5], 1) + ' Wh'], ['s4', 'Ek/Ep', n(r[4] / r[3] * 100, 1) + '%']]));
      });
      var t = E('text', { x: cx, y: f.m.t + f.ih + 16, 'text-anchor': 'middle', class: 'tk' }, f.svg); t.textContent = n(r[0], 1);
      var t2 = E('text', { x: cx, y: f.m.t + f.ih + 33, 'text-anchor': 'middle', class: 'tk sm' }, f.svg); t2.textContent = 'Ek/Ep ' + n(r[4] / r[3] * 100, 1) + '%';
    });
    box.classList.remove('vis'); reveal(box);
    document.getElementById('c1B').insertAdjacentHTML('afterend', '');
  }
  function c2() {
    var box = document.getElementById('c2B'), o = I18N.raw('dash.c2');
    legend('c2', [['s2', o.meas], ['dash s3', o.des]]);
    var f = Charts.frame(box, { x: [0.25, 2.75], y: [20, 46], yt: [20, 25, 30, 35, 40, 45], xt: [0.5, 1, 1.5, 2, 2.5], xl: I18N.raw('dash.axes.flow'), yl: I18N.raw('dash.axes.eff') });
    E('line', { class: 'ref s3', x1: f.m.l, x2: f.m.l + f.iw, y1: f.y(40), y2: f.y(40) }, f.svg);
    var d = D.t3.map(function (r, i) { return (i ? 'L' : 'M') + f.x(r[0]) + ' ' + f.y(r[4]); }).join('');
    E('path', { class: 'ln s2', d: d, pathLength: 1 }, f.svg);
    D.t3.forEach(function (r, i) {
      var c = E('circle', { class: 'dot s2' + (r[4] === 42 ? ' peak' : ''), cx: f.x(r[0]), cy: f.y(r[4]), r: r[4] === 42 ? 7 : 5.5, style: 'animation-delay:' + (700 + i * 90) + 'ms' }, f.svg);
      Charts.bind(c, tipHtml(n(r[0], 1) + ' L/s', [['s2', I18N.raw('dash.c2.meas'), n(r[4], 1) + '%'], ['s1', 'V × I', n(r[1], 1) + ' V × ' + n(r[2], 2) + ' A'], ['s4', 'E', n(r[3], 1) + ' Wh']]));
    });
    var pk = E('text', { x: f.x(2) , y: f.y(42) - 14, 'text-anchor': 'middle', class: 'ann' }, f.svg); pk.textContent = o.peak;
    box.classList.remove('vis'); reveal(box);
  }
  function c3() {
    var box = document.getElementById('c3B'), o = I18N.raw('dash.c3');
    var heads = [[5, 's1'], [8, 's2'], [11, 's3']];
    if ([5, 8, 11].indexOf(st.chead) < 0) heads.push([st.chead, 's4']);
    legend('c3', heads.map(function (h) { return [h[1], o.hLbl + ' ' + n(h[0], 0) + ' m']; }).concat([['dash s4', o.load]]));
    var f = Charts.frame(box, { x: [0.4, 2.6], y: [0, 120], yt: [0, 20, 40, 60, 80, 100, 120], xt: [0.5, 1, 1.5, 2, 2.5], xl: I18N.raw('dash.axes.flow'), yl: I18N.raw('dash.axes.w') });
    E('line', { class: 'ref s4', x1: f.m.l, x2: f.m.l + f.iw, y1: f.y(D.loadAvgW), y2: f.y(D.loadAvgW) }, f.svg);
    var P = function (q, h) { return 0.4 * 9.81 * q * h; };
    heads.forEach(function (h, k) {
      var pts = [0.5, 1, 1.5, 2, 2.5];
      E('path', { class: 'ln ' + h[1], d: pts.map(function (q, i) { return (i ? 'L' : 'M') + f.x(q) + ' ' + f.y(P(q, h[0])); }).join(''), pathLength: 1, style: 'animation-delay:' + k * 120 + 'ms' }, f.svg);
      pts.forEach(function (q, i) {
        var c = E('circle', { class: 'dot ' + h[1], cx: f.x(q), cy: f.y(P(q, h[0])), r: 4.6, style: 'animation-delay:' + (700 + i * 70) + 'ms' }, f.svg);
        Charts.bind(c, tipHtml(n(q, 1) + ' L/s · ' + n(h[0], 0) + ' m', [[h[1], '0.4·ρ·g·Q·h', n(P(q, h[0]), 1) + ' W']]));
      });
    });
    box.classList.remove('vis'); reveal(box);
  }
  function c4() {
    var box = document.getElementById('c4B'), o = I18N.raw('dash.c4');
    legend('c4', [['s1', '1.5 L/s'], ['s2', '2.0 L/s'], ['dash s3', o.dem]]);
    var f = Charts.frame(box, { x: [0, 4], y: [0, 560], yt: [0, 100, 200, 300, 400, 500], yl: I18N.raw('dash.axes.dwh'), xl: o.hoursLbl, m: { l: 52, r: 10, t: 12, b: 46 } });
    var gw = f.iw / 4, bw = Math.min(34, gw / 3);
    D.t5.forEach(function (r, i) {
      var cx = f.m.l + gw * (i + .5);
      [[r[1], 's1', -1], [r[2], 's2', 0]].forEach(function (b, k) {
        var rect = E('rect', { class: 'bar ' + b[1], x: cx + (k - 1) * (bw + 4) + 2, y: f.y(b[0]), width: bw, height: f.y(0) - f.y(b[0]), rx: 3, style: 'animation-delay:' + (i * 90 + k * 50) + 'ms' }, f.svg);
        Charts.bind(rect, tipHtml(n(r[0], 0) + ' ' + o.hoursLbl, [[b[1], k ? '2.0 L/s' : '1.5 L/s', n(b[0], 0) + ' Wh'], ['s3', o.dem, n(r[3], 0) + ' Wh'], [b[0] >= r[3] ? 's2' : 's4', b[0] >= r[3] ? I18N.raw('dash.ok') : I18N.raw('dash.short'), n(b[0] - r[3], 0) + ' Wh']]));
      });
      var t = E('text', { x: cx, y: f.m.t + f.ih + 18, 'text-anchor': 'middle', class: 'tk' }, f.svg); t.textContent = n(r[0], 0);
    });
    E('line', { class: 'ref s3', x1: f.m.l, x2: f.m.l + f.iw, y1: f.y(296), y2: f.y(296) }, f.svg);
    box.classList.remove('vis'); reveal(box);
  }
  function c5() {
    var box = document.getElementById('c5B'), o = I18N.raw('dash.c5'); box.innerHTML = '';
    var segs = [[12, 's2', o.node], [240, 's3', o.lamps], [44, 's1', o.loss]];
    legend('c5', segs.map(function (s) { return [s[1], s[2] + ' (' + n(s[0], 0) + ' Wh)']; }));
    var W = Math.max(260, box.clientWidth), S = Math.min(300, W), r = S / 2 - 18, cx = W / 2, cy = S / 2;
    var svg = E('svg', { viewBox: '0 0 ' + W + ' ' + S, width: W, height: S, role: 'img', 'aria-label': o.t }, box);
    var a0 = -Math.PI / 2, tot = 296;
    segs.forEach(function (s, i) {
      var a1 = a0 + s[0] / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
      var d = 'M' + (cx + r * Math.cos(a0)) + ' ' + (cy + r * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + (cx + r * Math.cos(a1 - .001)) + ' ' + (cy + r * Math.sin(a1 - .001));
      var p = E('path', { class: 'arc ' + s[1], d: d, 'stroke-width': 30, fill: 'none', style: 'animation-delay:' + i * 200 + 'ms' }, svg);
      Charts.bind(p, tipHtml(s[2], [[s[1], 'Wh/day', n(s[0], 0)], [s[1], '%', n(s[0] / tot * 100, 1)]])); a0 = a1;
    });
    var t = E('text', { x: cx, y: cy + 8, 'text-anchor': 'middle', class: 'big' }, svg); t.textContent = '≈ ' + n(296, 0);
    var t2 = E('text', { x: cx, y: cy + 30, 'text-anchor': 'middle', class: 'tk' }, svg); t2.textContent = 'Wh/day';
    box.classList.remove('vis'); reveal(box);
  }

  /* ---- calculator ---- */
  function calc() {
    var q = st.flow, h = st.head, ep = q * 9.81 * h;
    var e = st.mode === 'measured' ? eff(q) : st.mode === 'design' ? 40 : st.eff;
    st.lastE = e; var eh = ep * e / 100, day = eh * st.hours; st.lastDay = day; var dem = 296, bal = day - dem, need = eh > 0 ? dem / eh : Infinity;
    var set = function (id, v) { var x = root.querySelector('#' + id); if (x) x.textContent = v; };
    set('vFlow', n(q, 1) + ' L/s'); set('vHead', n(h, 1) + ' m'); set('vHours', n(st.hours, 1) + ' h'); set('vEff', n(e, 1) + ' %');
    set('oEp', n(ep, 1) + ' Wh'); set('oEe', n(eh, 1) + ' Wh'); set('oPw', n(eh, 1) + ' W'); set('oDay', n(day, 0) + ' Wh'); set('oDem', n(dem, 0) + ' Wh');
    set('oBal', (bal >= 0 ? '+' : '−') + n(Math.abs(bal), 0) + ' Wh'); set('oNeed', isFinite(need) ? n(need, 1) + ' h' : '—');
    set('oBat', n(D.battery.usableWh / dem, 1) + ' ' + I18N.raw('home.u.d'));
    var s = root.querySelector('#oStat'); s.textContent = bal >= 0 ? T('enough') : T('notEnough'); s.className = 'stat-pill ' + (bal >= 0 ? 'good' : 'bad');
    root.querySelector('#gaugeF').style.width = Math.min(100, day / dem * 100) + '%';
    root.querySelector('#gaugeF').className = bal >= 0 ? 'good' : 'bad';
    set('gaugeT', n(day / dem * 100, 0) + '%');
  }
  function slider(id, label, min, max, step, val, out) {
    return '<label class="sl"><span>' + label + '</span><output id="' + out + '" class="ltr"></output><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
  }
  function render() {
    root.innerHTML = '<div class="wrap"><div class="pghead"><span class="kick">' + T('kicker') + '</span><h1>' + T('title') + '</h1><p class="sub">' + T('lead') + '</p></div>' +
      '<div class="dgrid">' + card('c1', 'c1', '<p class="note">' + T('c1.note') + '</p>') + card('c2', 'c2') +
      card('c3', 'c3', slider('chead', T('c3.hLbl') + ' (m)', 3, 15, 1, st.chead, 'vChead') + '<p class="note">' + T('c3.note') + '</p>') + card('c4', 'c4') + card('c5', 'c5') + '</div>' +
      '<section class="sec calc rv"><span class="kick">' + T('calcK') + '</span><h2 class="h2">' + T('calcT') + '</h2><p class="sub">' + T('calcLead') + '</p>' +
      '<div class="calc-grid"><div class="card cin">' +
      slider('iFlow', T('flow'), 0.5, 2.5, 0.1, st.flow, 'vFlow') + slider('iHead', T('head'), 3, 15, 0.5, st.head, 'vHead') + slider('iHours', T('hours'), 0, 24, 0.5, st.hours, 'vHours') +
      '<div class="sl"><span>' + T('effMode') + '</span><select id="iMode"><option value="measured">' + T('effMeasured') + '</option><option value="design">' + T('effDesign') + '</option><option value="custom">' + T('effCustom') + '</option></select></div>' +
      '<div id="effWrap">' + slider('iEff', T('effMode') + ' (%)', 10, 90, 1, st.eff, 'vEff') + '</div><p class="muted small">' + T('effNote') + '</p></div>' +
      '<div class="card cout"><div id="oStat" class="stat-pill"></div><div class="gauge"><div id="gaugeF"></div><span id="gaugeT" class="ltr"></span></div><dl>' +
      ['ep', 'ee', 'pw', 'day', 'dem', 'bal', 'need', 'bat'].map(function (k) { return '<div><dt>' + T('o.' + k) + '</dt><dd id="o' + k.charAt(0).toUpperCase() + k.slice(1) + '" class="ltr"></dd></div>'; }).join('') + '</dl></div></div></section>' + Skenario.html() + '</div>';
    var m = root.querySelector('#iMode'); m.value = st.mode; root.querySelector('#effWrap').hidden = st.mode !== 'custom';
    drawAll(); calc(); Skenario.mount(root);
    root.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); });
  }
  function drawAll() { c1(); c2(); c3(); c4(); c5(); }
  function init(el) {
    root = el;
    root.addEventListener('input', function (e) {
      var i = e.target.id, v = +e.target.value;
      if (i === 'iFlow') st.flow = v; else if (i === 'iHead') st.head = v; else if (i === 'iHours') st.hours = v; else if (i === 'iEff') st.eff = v;
      else if (i === 'chead') { st.chead = v; root.querySelector('#vChead').textContent = n(v, 0) + ' m'; c3(); box3(); return; }
      calc();
    });
    root.addEventListener('change', function (e) { if (e.target.id === 'iMode') { st.mode = e.target.value; root.querySelector('#effWrap').hidden = st.mode !== 'custom'; calc(); } });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (root.classList.contains('on')) drawAll(); }, 150); });
  }
  function box3() { var b = document.getElementById('c3B'); b.classList.add('vis'); }
  return { state: st, load: function (o) { st.flow = o.flow; st.head = o.head; st.hours = o.hours; st.mode = o.mode; st.eff = o.eff; render(); var c = root.querySelector('.calc'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, init: init, render: render, enter: function () { var v = root.querySelector('#vChead'); if (v) v.textContent = n(st.chead, 0) + ' m'; } };
})();
