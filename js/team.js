/* Research team: "starting line-up" stage. Each member shows for 6 s.
   Members with a `video` (stacked colour + mask MP4, 720x2560) are drawn through a WebGL alpha shader;
   members without media show a labelled silhouette placeholder. */
window.Team = (function () {
  var root, idx = 0, playing = true, elapsed = 0, last = 0, raf = 0, active = false, pcv, pctx, pw = 0, ph = 0, pp = [];
  var M = DATA.team, SEC = DATA.teamSeconds * 1000;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vid = null, gl = null;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function initials(m) { return (m.first.charAt(0) + m.last.charAt(0)).toUpperCase(); }
  function silhouette(m) {
    return '<svg class="sil" viewBox="0 0 300 520" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + m.ac + '" stop-opacity=".95"/><stop offset="1" stop-color="' + m.ac + '" stop-opacity=".25"/></linearGradient></defs>' +
      '<circle cx="150" cy="110" r="62" fill="url(#sg)"/><path d="M40 520 C40 330 80 240 150 240 C220 240 260 330 260 520Z" fill="url(#sg)"/>' +
      '<path d="M122 240 L150 300 L178 240" fill="none" stroke="rgba(8,20,40,.55)" stroke-width="6"/></svg>';
  }
  function render() {
    var T = function (k) { return I18N.t('team.' + k); };
    root.innerHTML = '<div class="wrap"><div class="pghead"><span class="kick">' + T('kicker') + '</span><h1>' + T('title') + '</h1><p class="sub">' + T('lead') + '</p></div></div>' +
      '<div class="tstage-wrap wrap"><div class="tstage" id="tst" role="region" aria-label="' + I18N.plain('team.stage') + '" aria-live="off">' +
      '<div class="tbg"></div><div class="spot sp1"></div><div class="spot sp2"></div><div class="tgrid"></div><canvas class="tpart" id="tpart"></canvas>' +
      '<div class="tfig" id="tfig"></div>' +
      '<div class="tname" id="tname"></div>' +
      '<div class="tcard" id="tcard"></div>' +
      '<div class="tbar"><div class="tprog"><i id="tprog"></i></div>' +
      '<div class="tctl"><button data-t="prev" aria-label="' + I18N.plain('ui.prev') + '">‹</button><button data-t="pp" id="tpp" aria-label="' + I18N.plain('ui.pause') + '">❚❚</button><button data-t="next" aria-label="' + I18N.plain('ui.next') + '">›</button>' +
      '<span class="tcount ltr" id="tcount"></span></div></div></div>' +
      '<div class="thumbs" role="list" aria-label="' + I18N.plain('team.list') + '">' + M.map(function (m, i) {
        return '<button role="listitem" class="th" data-i="' + i + '" style="--ac:' + m.ac + '" aria-label="' + esc(m.first + ' ' + m.last) + '"><span>' + initials(m) + '</span><em class="ltr">' + esc(m.first.split(' ')[0]) + '</em></button>';
      }).join('') + '</div></div>';
    pcv = root.querySelector('#tpart'); pctx = pcv.getContext('2d'); sizeP();
    show(idx, true);
  }
  function show(i, noReset) {
    idx = (i + M.length) % M.length; var m = M[idx], st = root.querySelector('#tst');
    st.style.setProperty('--ac', m.ac);
    var fig = root.querySelector('#tfig');
    killVideo();
    fig.className = 'tfig'; fig.innerHTML = m.video ? '<canvas class="vcv" id="vcv"></canvas>' : '<div class="ph">' + silhouette(m) + '<span class="soon">' + I18N.t('team.soon') + '</span></div>';
    void fig.offsetWidth; fig.classList.add('a-' + m.anim);
    root.querySelector('#tname').innerHTML = '<span class="lab">' + I18N.t('team.label') + '</span><span class="fn ltr">' + esc(m.first) + '</span><span class="ln ltr">' + esc(m.last) + '</span>';
    root.querySelector('#tcard').innerHTML = '<div class="cd-role">' + I18N.t('team.role') + '</div><div class="cd-inst">' + I18N.t('team.inst') + '</div><p>' + I18N.t('team.bio') + '</p>';
    root.querySelector('#tcount').textContent = (idx + 1) + ' / ' + M.length;
    root.querySelectorAll('.th').forEach(function (b, k) { b.classList.toggle('on', k === idx); });
    ['tname', 'tcard'].forEach(function (id) { var e = root.querySelector('#' + id); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); });
    elapsed = 0; setProg();
    if (m.video) startVideo(m);
  }
  function setProg() { var p = root.querySelector('#tprog'); if (p) p.style.transform = 'scaleX(' + Math.min(1, elapsed / SEC) + ')'; }
  function tick(now) {
    if (!active) return;
    var dt = now - last; last = now;
    if (playing) { elapsed += dt; setProg(); if (elapsed >= SEC) show(idx + 1); }
    drawP(now / 1000);
    raf = requestAnimationFrame(tick);
  }
  function setPlaying(v) {
    playing = v; var b = root.querySelector('#tpp');
    if (b) { b.textContent = v ? '❚❚' : '▶'; b.setAttribute('aria-label', I18N.plain(v ? 'ui.pause' : 'ui.play')); }
    if (vid) { v ? vid.play().catch(function () {}) : vid.pause(); }
  }
  /* ---- particles ---- */
  function sizeP() { if (!pcv) return; var r = pcv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); pw = r.width; ph = r.height; pcv.width = pw * d; pcv.height = ph * d; pctx.setTransform(d, 0, 0, d, 0, 0); if (!pp.length) for (var i = 0; i < 60; i++) pp.push({ x: Math.random(), y: Math.random(), s: .02 + Math.random() * .05, r: .6 + Math.random() * 1.8 }); }
  function drawP(t) {
    if (!pctx) return; pctx.clearRect(0, 0, pw, ph); var ac = M[idx].ac; pctx.fillStyle = ac;
    pp.forEach(function (p) { var y = (p.y - t * p.s) % 1; if (y < 0) y += 1; pctx.globalAlpha = .15 + .45 * Math.abs(Math.sin(t + p.x * 9)); pctx.beginPath(); pctx.arc(p.x * pw, y * ph, p.r, 0, 6.3); pctx.fill(); });
  }
  /* ---- transparent video via WebGL (colour on top half, mask on bottom half) ---- */
  function killVideo() { if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); vid = null; } gl = null; }
  function startVideo(m) {
    var cv = root.querySelector('#vcv'); if (!cv) return;
    vid = document.createElement('video'); vid.muted = true; vid.playsInline = true; vid.loop = true; vid.setAttribute('playsinline', ''); vid.crossOrigin = 'anonymous'; vid.src = m.video;
    var ok = false;
    try {
      gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
      var vs = 'attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
      var fs = 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,u.y*.5)).rgb;float a=texture2D(t,vec2(u.x,.5+u.y*.5)).r;a*=smoothstep(1.,.9,u.y);gl_FragColor=vec4(c*a,a);}';
      var pr = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) { var sh = gl.createShader(s[0]); gl.shaderSource(sh, s[1]); gl.compileShader(sh); gl.attachShader(pr, sh); });
      gl.linkProgram(pr); gl.useProgram(pr);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      cv.width = 720; cv.height = 1280; gl.viewport(0, 0, 720, 1280); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      var myGl = gl;
      (function frame() {
        if (gl !== myGl || !vid) return;
        if (vid.readyState >= 2) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
        (vid.requestVideoFrameCallback ? vid.requestVideoFrameCallback.bind(vid) : requestAnimationFrame)(frame);
      })();
      ok = true;
    } catch (e) { ok = false; }
    if (!ok) { /* fallback: plain video inside a card frame */
      var f = root.querySelector('#tfig'); f.innerHTML = ''; vid.className = 'vfall'; f.appendChild(vid);
    }
    if (playing) vid.play().catch(function () {});
  }

  function init(el) {
    root = el;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t],[data-i]'); if (!b) return;
      if (b.dataset.i != null) show(+b.dataset.i);
      else if (b.dataset.t === 'prev') show(idx - 1); else if (b.dataset.t === 'next') show(idx + 1); else setPlaying(!playing);
    });
    document.addEventListener('keydown', function (e) {
      if (!active || !document.getElementById('lb').hidden) return;
      var tg = e.target.tagName; if (tg === 'INPUT' || tg === 'SELECT' || tg === 'TEXTAREA') return;
      var rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') show(idx + (rtl ? -1 : 1)); if (e.key === 'ArrowLeft') show(idx + (rtl ? 1 : -1));
    });
    window.addEventListener('resize', function () { if (active) sizeP(); });
  }
  return {
    init: init, render: render,
    enter: function () { active = true; if (reduce) playing = false; setPlaying(playing); sizeP(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); },
    leave: function () { active = false; cancelAnimationFrame(raf); if (vid) vid.pause(); }
  };
})();
