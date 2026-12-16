/* Üst fiyat bandı: güncel borsa ve hal fiyatlarını /haber/piyasa.json'dan doldurur (günlük fiyat iş akışı yeniler)
   ve bandı yatay akıtır. Veri alınamazsa sayfadaki sabit liste kalır. Fare ya da klavye odağı bandın üstündeyken
   durur; "hareketi azalt" tercihinde akmaz, elle kaydırılır. */
(function () {
  var liste = document.getElementById('piyasa-bant');
  if (!liste) return;
  var akis = liste.parentNode;
  var bolge = akis.closest('.bant');
  var ad = bolge && bolge.querySelector('.bant-ad');
  if (ad) ad.textContent = 'Fiyatlar';
  if (bolge) bolge.setAttribute('aria-label', 'Borsa ve hal fiyatları');

  var stil = document.createElement('style');
  stil.textContent =
    '.bant-akis.akiyor{overflow:hidden}' +
    '.bant-iz{display:flex;width:max-content;animation:bant-ak var(--bant-sure,60s) linear infinite}' +
    '.bant-akis.akiyor:hover .bant-iz,.bant-akis.akiyor:focus-within .bant-iz,.bant-akis.durdu .bant-iz{animation-play-state:paused}' +
    '.bant-iz .bant-liste{flex:none}' +
    '@keyframes bant-ak{to{transform:translateX(-50%)}}' +
    '@media (prefers-reduced-motion:reduce){.bant-iz{animation:none}}';
  document.head.appendChild(stil);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function sayiMi(v) { return /\d/.test(String(v || '')); }
  function aralik(r) {
    if (!sayiMi(r.enCok) || r.enAz === r.enCok) return r.enAz;
    return r.enAz + '–' + r.enCok;
  }
  function kisa(ad, n) { return ad.length > n ? ad.slice(0, n - 1).replace(/[\s(,]+$/, '') + '…' : ad; }
  var HAL_SAYFA = { Mersin: '/hal/mersin.html', Adana: '/hal/adana.html', Antalya: '/hal/antalya.html', 'İzmir': '/hal/izmir.html', Ankara: '/hal/ankara.html' };

  function ogeler(veri) {
    var h = [];
    var borsalar = (veri.borsa && veri.borsa.borsalar) || [];
    borsalar.forEach(function (b) {
      var yer = b.ad.replace(/ Ticaret Borsası$/, '').replace(/^Et ve Süt Kurumu$/, 'ESK').replace(/^Ulusal Süt Konseyi$/, 'USK');
      var birim = /süt/i.test(b.ad) ? ' TL/lt' : '';
      (b.satirlar || []).filter(function (r) { return sayiMi(r.enAz); }).slice(0, 3).forEach(function (r) {
        h.push('<li><a href="/borsa.html">' + esc(kisa(r.urun, 30)) + ' (' + esc(yer) + ') <b>' + esc(aralik(r)) + esc(birim) + '</b></a></li>');
      });
    });
    var sehirler = (veri.hal && veri.hal.sehirler) || [];
    sehirler.forEach(function (s) {
      (s.satirlar || []).filter(function (r) { return sayiMi(r.enAz); }).forEach(function (r) {
        h.push('<li><a href="' + (HAL_SAYFA[s.ad] || '/haller.html') + '">' + esc(kisa(r.urun, 26)) + ' (' + esc(s.ad) + ' hali) <b>' + esc(aralik(r)) + '</b></a></li>');
      });
    });
    return h;
  }

  function tarihKisa(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    return parseInt(m[3], 10) + ' ' + ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][parseInt(m[2], 10) - 1];
  }

  function akit() {
    if (akis.querySelector('.bant-iz')) return;
    var iz = document.createElement('div');
    iz.className = 'bant-iz';
    akis.insertBefore(iz, liste);
    iz.appendChild(liste);
    var kopya = liste.cloneNode(true);
    kopya.removeAttribute('id');
    kopya.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(kopya.querySelectorAll('a'), function (a) { a.setAttribute('tabindex', '-1'); });
    iz.appendChild(kopya);
    // Saniyede ~45 piksel: uzun listede de okunur hız.
    iz.style.setProperty('--bant-sure', Math.max(30, Math.round(liste.scrollWidth / 45)) + 's');
    akis.classList.add('akiyor');
    // Dokunmatik ekranda dokununca durur/sürer (bağlantıya dokunmak yine sayfayı açar).
    akis.addEventListener('touchstart', function () { akis.classList.toggle('durdu'); }, { passive: true });
  }

  fetch('/haber/piyasa.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (veri) {
      var h = ogeler(veri);
      if (h.length >= 4) {
        var notlar = [];
        if (veri.borsa && veri.borsa.guncelleme) notlar.push('borsa ' + tarihKisa(veri.borsa.guncelleme));
        if (veri.hal && veri.hal.guncelleme) notlar.push('hal ' + tarihKisa(veri.hal.guncelleme));
        h.push('<li class="not">TL/kg · ' + esc(notlar.join(', ')) + ' · her fiyatın bülten tarihi ilgili sayfada</li>');
        liste.innerHTML = h.join('');
      }
    })
    .catch(function () { /* sabit liste kalır */ })
    .then(akit);
})();
