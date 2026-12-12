/* Minimal i18n: dictionaries register per language; lookup by dot path with English fallback */
window.I18N = (function () {
  var dict = {}, lang = 'en', listeners = [];
  function get(obj, path) {
    var p = path.split('.'), o = obj;
    for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; }
    return o;
  }
  /* In Arabic, wrap Latin/number runs in <bdi dir=ltr> so order is never reversed */
  function bidi(s) {
    if (typeof s !== 'string') return s;
    var parts = s.split(/(<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(
        /[A-Za-z0-9][A-Za-z0-9₀-₉.,:;%+\-–\/×·²³µΩ≈±()\s]*[A-Za-z0-9%²³₀-₉)]|[A-Za-z0-9]/g,
        function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; });
    }
    return parts.join('');
  }
  function cites(s) {
    return s.replace(/\[(\d+(?:[,–]\d+)*)\]/g, function (m, n) {
      return '<a class="cite" href="#artikel" data-ref="' + n + '"><bdi dir="ltr">[' + n + ']</bdi></a>';
    });
  }
  var api = {
    reg: function (l, d) { dict[l] = d; },
    get lang() { return lang; },
    set: function (l) {
      lang = l;
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
      try { localStorage.setItem('hl-lang', l); } catch (e) {}
      listeners.forEach(function (f) { f(l); });
    },
    onChange: function (f) { listeners.push(f); },
    raw: function (path) {
      var v = get(dict[lang] || {}, path);
      if (v === undefined) v = get(dict.en || {}, path);
      return v;
    },
    /* rich text: citations + bidi (html) */
    t: function (path) {
      var v = api.raw(path);
      if (typeof v !== 'string') return v == null ? path : v;
      v = cites(v);
      return lang === 'ar' ? bidi(v) : v;
    },
    /* plain text for attributes */
    plain: function (path) { var v = api.raw(path); return typeof v === 'string' ? v.replace(/<[^>]+>/g, '') : path; },
    apply: function (root) {
      (root || document).querySelectorAll('[data-i18n]').forEach(function (el) { el.innerHTML = api.t(el.getAttribute('data-i18n')); });
      (root || document).querySelectorAll('[data-i18n-attr]').forEach(function (el) {
        el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
          var kv = pair.split(':'); if (kv[1]) el.setAttribute(kv[0], api.plain(kv[1]));
        });
      });
    },
    rich: function (s) { s = cites(s); return lang === 'ar' ? bidi(s) : s; },
    num: function (n, d) {
      var s = Number(n).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
      return lang === 'id' ? s.replace(/,/g, '#').replace(/\./g, ',').replace(/#/g, '.') : s;
    }
  };
  return api;
})();
