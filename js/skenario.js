/* Skenario pengunjung: simpan hasil kalkulator ke Supabase dan muat skenario orang lain. */
window.Skenario = (function () {
  var st = { rows: [], loading: true, err: false, busy: false, msg: '', bad: false, fetched: false }, root = null;
  var TX = {
    id: { kick: 'Data pengunjung', title: 'Skenario dari lokasi lain', lead: 'Simpan pengaturan kalkulator di atas (debit, head, jam aliran) untuk lokasi Anda, lalu bandingkan dengan skenario pengunjung lain. Ketuk "Muat" untuk mencobanya di kalkulator.',
      name: 'Nama skenario', namePh: 'mis. Mata air pondok putri', loc: 'Lokasi (opsional)', locPh: 'mis. Ponorogo, Jawa Timur', save: 'Simpan skenario ini', saving: 'Menyimpan…',
      ok: 'Skenario tersimpan. Terima kasih!', bad: 'Nama skenario minimal 2 huruf.', fail: 'Gagal menyimpan: ', loading: 'Memuat skenario…', empty: 'Belum ada skenario. Simpan yang pertama!', loadFail: 'Skenario belum bisa dimuat.',
      flow: 'Debit', head: 'Head', hours: 'Jam', day: 'Energi/hari', load: 'Muat', note: 'Nama dan lokasi tampil untuk umum.' },
    en: { kick: 'Visitor data', title: 'Scenarios from other sites', lead: 'Save the calculator settings above (flow, head, flow hours) for your site and compare them with other visitors\' scenarios. Tap "Load" to try one in the calculator.',
      name: 'Scenario name', namePh: 'e.g. Girls\' campus spring', loc: 'Location (optional)', locPh: 'e.g. Ponorogo, East Java', save: 'Save this scenario', saving: 'Saving…',
      ok: 'Scenario saved. Thank you!', bad: 'Scenario name needs at least 2 letters.', fail: 'Could not save: ', loading: 'Loading scenarios…', empty: 'No scenarios yet. Save the first one!', loadFail: 'Scenarios could not be loaded.',
      flow: 'Flow', head: 'Head', hours: 'Hours', day: 'Energy/day', load: 'Load', note: 'Name and location are public.' },
    ar: { kick: 'بيانات الزوار', title: 'سيناريوهات من مواقع أخرى', lead: 'احفظ إعدادات الحاسبة أعلاه (التدفق والارتفاع وساعات الجريان) لموقعك، ثم قارنها بسيناريوهات الزوار الآخرين. اضغط "تحميل" لتجربتها في الحاسبة.',
      name: 'اسم السيناريو', namePh: 'مثلاً: نبع حرم البنات', loc: 'الموقع (اختياري)', locPh: 'مثلاً: بونوروغو، جاوة الشرقية', save: 'احفظ هذا السيناريو', saving: 'جارٍ الحفظ…',
      ok: 'تم حفظ السيناريو. شكراً لك!', bad: 'يجب أن يتكون اسم السيناريو من حرفين على الأقل.', fail: 'تعذّر الحفظ: ', loading: 'جارٍ تحميل السيناريوهات…', empty: 'لا توجد سيناريوهات بعد. احفظ الأول!', loadFail: 'تعذّر تحميل السيناريوهات.',
      flow: 'التدفق', head: 'الارتفاع', hours: 'الساعات', day: 'الطاقة/يوم', load: 'تحميل', note: 'الاسم والموقع يظهران للجميع.' }
  };
  function t(k) { return (TX[I18N.lang] || TX.id)[k]; }
  function n(v, d) { return I18N.num(v, d); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function list() {
    if (st.loading) return '<p class="muted">' + t('loading') + '</p>';
    if (st.err) return '<p class="muted">' + t('loadFail') + '</p>';
    if (!st.rows.length) return '<p class="muted">' + t('empty') + '</p>';
    return '<div class="sklist">' + st.rows.map(function (r, i) {
      var ok = +r.energi_wh_hari >= 296;
      return '<article class="card skc"><div class="skh"><b dir="auto">' + esc(r.nama) + '</b>' + (r.lokasi ? '<small dir="auto">' + esc(r.lokasi) + '</small>' : '') + '</div>' +
        '<dl><div><dt>' + t('flow') + '</dt><dd class="ltr">' + n(r.debit_lps, 1) + ' L/s</dd></div><div><dt>' + t('head') + '</dt><dd class="ltr">' + n(r.head_m, 1) + ' m</dd></div>' +
        '<div><dt>' + t('hours') + '</dt><dd class="ltr">' + n(r.jam_aliran, 1) + ' h</dd></div><div><dt>' + t('day') + '</dt><dd class="ltr ' + (ok ? 'good' : 'bad') + '">' + n(r.energi_wh_hari, 0) + ' Wh</dd></div></dl>' +
        '<button type="button" class="btn ghost sm" data-skload="' + i + '">' + t('load') + '</button></article>';
    }).join('') + '</div>';
  }
  function html() {
    return '<section class="sec sk rv in"><span class="kick">' + t('kick') + '</span><h2 class="h2">' + t('title') + '</h2><p class="sub">' + t('lead') + '</p>' +
      '<form class="card skform" id="skForm" novalidate><label>' + t('name') + '<input id="skNama" maxlength="60" placeholder="' + esc(t('namePh')) + '" required></label>' +
      '<label>' + t('loc') + '<input id="skLok" maxlength="80" placeholder="' + esc(t('locPh')) + '"></label>' +
      '<button class="btn pri" id="skSave" type="submit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? t('saving') : t('save')) + '</button>' +
      '<p class="muted small">' + t('note') + '</p><p class="tout' + (st.msg ? (st.bad ? ' bad' : ' good') : '') + '" role="status" aria-live="polite">' + esc(st.msg) + '</p></form>' +
      '<div id="skList">' + list() + '</div></section>';
  }
  function refresh() { var b = root && root.querySelector('#skList'); if (b) b.innerHTML = list(); }
  async function load() {
    try { st.rows = await Backend.list('picohydro_skenario', 'id,nama,lokasi,debit_lps,head_m,jam_aliran,mode_eff,eff_persen,energi_wh_hari,created_at', 'created_at.desc', 60) || []; st.err = false; }
    catch (e) { st.err = true; }
    st.loading = false; refresh();
  }
  function mount(r) {
    root = r;
    if (!st.fetched) { st.fetched = true; load(); }
    var f = root.querySelector('#skForm');
    f.addEventListener('submit', async function (e) {
      e.preventDefault(); if (st.busy) return;
      var nama = f.querySelector('#skNama').value.trim(), lok = f.querySelector('#skLok').value.trim(), s = Dashboard.state;
      var setMsg = function (m, bad) { st.msg = m; st.bad = bad; var o = f.querySelector('.tout'); o.textContent = m; o.className = 'tout ' + (bad ? 'bad' : 'good'); };
      if (nama.length < 2) { setMsg(t('bad'), true); return; }
      var btn = f.querySelector('#skSave'); st.busy = true; btn.disabled = true; btn.textContent = t('saving');
      try {
        await Backend.insert('picohydro_skenario', { nama: nama, lokasi: lok || null, debit_lps: +s.flow.toFixed(2), head_m: +s.head.toFixed(1), jam_aliran: +s.hours.toFixed(1),
          mode_eff: s.mode, eff_persen: +Math.min(90, Math.max(10, s.lastE)).toFixed(1), energi_wh_hari: +Math.min(100000, s.lastDay).toFixed(1) });
        f.reset(); setMsg(t('ok'), false); load();
      } catch (err) { setMsg(t('fail') + (err.message || err), true); }
      st.busy = false; btn.disabled = false; btn.textContent = t('save');
    });
    root.querySelector('#skList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-skload]'); if (!b) return;
      var r = st.rows[+b.dataset.skload]; if (!r) return;
      st.msg = '';
      Dashboard.load({ flow: +r.debit_lps, head: +r.head_m, hours: +r.jam_aliran, mode: r.mode_eff, eff: +r.eff_persen });
    });
  }
  return { html: html, mount: mount };
})();
