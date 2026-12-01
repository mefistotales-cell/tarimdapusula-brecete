/* Sipariş sayacı (paket, adet, toplam, WhatsApp mesajı) ve sipariş formu (/api/siparis). */
(function () {
  var tl = function (n) { return n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL'; };
  var sayac = document.getElementById('sayac');
  if (sayac) {
    var adet = sayac.querySelector('#adet');
    var toplam = sayac.querySelector('#toplam') || document.createElement('output');
    var wa = document.getElementById('wa-siparis');
    var guncelle = function () {
      var n = Math.min(99, Math.max(1, parseInt(adet.value, 10) || 1));
      adet.value = n;
      var sel = sayac.querySelector('#paket'); var p = sel.options[sel.selectedIndex];
      var f = parseFloat(p.dataset.fiyat);
      toplam.textContent = isNaN(f) ? 'Fiyat için WhatsApp’tan yazın' : tl(f * n);
      toplam.toggleAttribute('data-yok', isNaN(f));
      sayac.querySelector('[data-adim="-1"]').disabled = n <= 1;
      if (wa) wa.href = wa.dataset.wa + '?text=' + encodeURIComponent('Merhaba, ' + n + ' adet ' + p.value + ' sipariş etmek istiyorum.');
    };
    sayac.addEventListener('change', guncelle);
    adet.addEventListener('input', function () { if (adet.value !== '') guncelle(); });
    sayac.querySelectorAll('.adet-dugme').forEach(function (b) {
      b.addEventListener('click', function () { adet.value = (parseInt(adet.value, 10) || 1) + parseInt(b.dataset.adim, 10); guncelle(); });
    });
    sayac.addEventListener('submit', function (e) { e.preventDefault(); });
    guncelle();
  }

  var form = document.getElementById('siparis-formu');
  if (!form) return;
  var durum = form.querySelector('.form-durum');
  var dugme = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var eksik = false;
    ['ad', 'telefon'].forEach(function (ad) { var el = form.elements[ad]; var bos = !el.value.trim(); el.setAttribute('aria-invalid', bos ? 'true' : 'false'); if (bos) eksik = true; });
    if (eksik) { durum.textContent = 'Ad ve telefon gerekli.'; return; }
    var veri = {}; ['ad', 'telefon', 'yer', 'paket', 'mesaj', 'web'].forEach(function (k) { veri[k] = form.elements[k].value.trim(); });
    dugme.disabled = true; dugme.setAttribute('aria-busy', 'true'); durum.textContent = 'Gönderiliyor…';
    fetch('/api/siparis', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(veri) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.hata || ''); }); })
      .then(function () { form.reset(); durum.textContent = 'Siparişiniz ulaştı. Kısa süre içinde telefonla dönüş yapılacak.'; })
      .catch(function () { durum.textContent = 'Gönderilemedi. Lütfen biraz sonra yeniden deneyin.'; })
      .then(function () { dugme.disabled = false; dugme.removeAttribute('aria-busy'); });
  });
})();
