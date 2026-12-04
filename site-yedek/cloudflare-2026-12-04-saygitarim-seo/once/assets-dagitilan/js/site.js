/* Üst çubuk, mobil menü ve sipariş formu (/api/siparis). */
(function () {
  var ust = document.getElementById('ust');
  if (ust && !ust.classList.contains('sabit')) {
    var f = function () { ust.classList.toggle('dolu', window.scrollY > 24); };
    f(); window.addEventListener('scroll', f, { passive: true });
  }
  var ac = document.querySelector('.menu-ac'), menu = document.getElementById('menu');
  if (ac && menu) {
    ac.addEventListener('click', function () {
      var a = menu.classList.toggle('acik'); ac.setAttribute('aria-expanded', a ? 'true' : 'false');
      if (ust) ust.classList.add('dolu');
    });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menu.classList.remove('acik'); ac.setAttribute('aria-expanded', 'false'); } });
  }
  var form = document.getElementById('siparis-formu');
  if (!form) return;
  var durum = form.querySelector('.form-durum'), dugme = form.querySelector('button[type="submit"]');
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
      .catch(function () { durum.innerHTML = 'Şu an gönderilemedi. Lütfen <a href="https://wa.me/905313050091">WhatsApp</a>\'tan yazın ya da <a href="tel:+905313050091">0531 305 00 91</a> numarasını arayın.'; })
      .then(function () { dugme.disabled = false; dugme.removeAttribute('aria-busy'); });
  });
})();
