/* Görüşme talebi formu: /api/gorusme işlevine gönderir (worker.js), oradan bilgi@konkordatotakip.org'a e-posta gider. */
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('gorusme-formu');
  if (!form) return;
  var durum = form.querySelector('.form-durum');
  var dugme = form.querySelector('button[type="submit"]');
  function yaz(m, ok) { durum.textContent = m; durum.className = 'form-durum ' + (ok ? 'ok' : 'hata'); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var eksik = false;
    ['ad', 'telefon', 'mesaj'].forEach(function (ad) {
      var el = form.elements[ad];
      var bos = !el.value.trim();
      el.setAttribute('aria-invalid', bos ? 'true' : 'false');
      if (bos) eksik = true;
    });
    if (eksik) { yaz('Ad, telefon ve kısa bir açıklama yazın.', false); return; }
    var veri = { ad: form.elements.ad.value.trim(), telefon: form.elements.telefon.value.trim(), eposta: form.elements.eposta.value.trim(), mesaj: form.elements.mesaj.value.trim(), web: form.elements.web.value, sayfa: location.pathname };
    dugme.disabled = true; dugme.setAttribute('aria-busy', 'true'); yaz('Gönderiliyor…', true);
    fetch('/api/gorusme', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(veri) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.hata || ''); }); })
      .then(function () { form.reset(); yaz('Talebiniz ulaştı. En kısa sürede telefonla dönüş yapılacak.', true); })
      .catch(function (err) { yaz(err && err.message === 'sik' ? 'Kısa sürede çok gönderim yapıldı; lütfen telefonla arayın.' : 'Gönderilemedi. Lütfen 0534 716 32 03 numarasını arayın.', false); })
      .then(function () { dugme.disabled = false; dugme.removeAttribute('aria-busy'); });
  });
});
