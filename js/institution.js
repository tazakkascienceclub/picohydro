/* Institution page */
window.Institution = (function () {
  var root;
  function render() {
    var T = function (k) { return I18N.t('inst.' + k); };
    root.innerHTML = '<div class="wrap"><div class="pghead"><span class="kick">' + T('kicker') + '</span><h1>' + T('title') + '</h1></div>' +
      '<div class="inst-top"><div class="card inst-id rv"><img src="img/logo.webp" width="150" height="150" alt="' + I18N.plain('gal.logoCap') + '"><div><h2>' + T('name') + '</h2><p>' + T('sum') + '</p></div></div>' +
      '<div class="card inst-meta rv"><h3>' + T('addrT') + '</h3><p>' + T('addr') + '</p><h3>' + T('srcT') + '</h3><p><a href="' + DATA.inst.url + '" target="_blank" rel="noopener">' + T('src') + '</a></p><p class="muted small">' + T('srcNote') + '</p></div></div>' +
      '<section class="sec"><span class="kick">' + T('factsK') + '</span><h2 class="h2">' + T('factsT') + '</h2><div class="facts">' +
      I18N.raw('inst.facts').map(function (f, i) { return '<div class="fact rv" style="--d:' + i * 60 + 'ms"><b class="ltr">' + I18N.rich(f.v) + '</b><span>' + I18N.rich(f.l) + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="sec"><span class="kick">' + T('sysK') + '</span><h2 class="h2">' + T('sysT') + '</h2><div class="tags">' +
      I18N.raw('inst.sys').map(function (s) { return '<span class="tag big">' + I18N.rich(s) + '</span>'; }).join('') + '</div></section></div>';
  }
  return { init: function (el) { root = el; }, render: render };
})();
