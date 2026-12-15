/* Arşivde yazı arama. Sonuçlar /api/ara'dan gelir (Worker, D1 veritabanı). */
(function () {
  'use strict';
  var KATAD = {'sorunlar':'Eleştirel Çalışmalar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  var AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  var form = document.getElementById('ara-form'), kutu = document.getElementById('ara-q'), cikti = document.getElementById('ara-sonuc');
  var liste = document.getElementById('arsiv-liste'), suzgec = document.getElementById('arsiv-suzgec');
  if (!form || !kutu || !cikti) return;
  var sira = 0;
  function goster(aramada) { if (liste) liste.hidden = aramada; if (suzgec) suzgec.hidden = aramada; cikti.hidden = !aramada; }
  function ara(q, gecmiseYaz) {
    q = q.trim();
    if (gecmiseYaz) history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
    if (q.length < 2) { goster(false); cikti.innerHTML = ''; return; }
    var no = ++sira;
    goster(true);
    cikti.innerHTML = '<p class="ara-durum">Aranıyor…</p>';
    fetch('/api/ara?q=' + encodeURIComponent(q)).then(function (r) { return r.json(); }).then(function (d) {
      if (no !== sira) return;
      var s = d.sonuclar || [];
      if (d.hata && !s.length) { cikti.innerHTML = '<p class="ara-durum">' + esc(d.hata) + '</p>'; return; }
      cikti.innerHTML = '<p class="ara-durum">“' + esc(q) + '” için ' + (s.length ? s.length + (s.length === 30 ? '+' : '') + ' yazı bulundu.' : 'yazı bulunamadı.') + '</p>' +
        s.map(function (y) {
          return '<article class="haber"><h3><a href="/yazi/' + encodeURIComponent(y.id) + '.html">' + esc(y.baslik) + '</a></h3>' +
            '<p class="ozet">' + esc(y.ozet) + '</p><p class="ara-meta">' + esc(KATAD[y.kategori] || y.etiket || '') + ' · ' + tarih(y.tarih) + '</p></article>';
        }).join('');
    }).catch(function () { if (no === sira) cikti.innerHTML = '<p class="ara-durum">Arama şu an yapılamadı. Biraz sonra yeniden deneyin.</p>'; });
  }
  var bekle;
  kutu.addEventListener('input', function () { clearTimeout(bekle); bekle = setTimeout(function () { ara(kutu.value, true); }, 300); });
  form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(bekle); ara(kutu.value, true); });
  var ilk = new URLSearchParams(location.search).get('q');
  if (ilk) { kutu.value = ilk; ara(ilk, false); }
})();
