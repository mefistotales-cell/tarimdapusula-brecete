import test from 'node:test';
import assert from 'node:assert/strict';
import { sablon, htmlOf } from '../worker/src/index.js';

test('çıkış şablonu onay isteğidir ve istemci HTML’ini şablona basmaz', () => {
  const t = sablon('cikis', 'Ahmet Örnek', {
    bayi: 'Örnek Zirai İlaç Bayii',
    tarih: '17.11.2026',
    urun: 'Domates',
    parsel: 'Dere Tarla (112/7)',
    kalemler: [
      'ÖRNEK A, ruhsat 1001, 2 adet. Doz: 50 ml/da. Hasat öncesi bekleme: 7 gün.',
      'ÖRNEK B, ruhsat 1002, 1 adet. Doz: 40 ml/da. Hasat öncesi bekleme: BKÜ bu kullanımda süre vermiyor.',
    ],
    onay_url: 'https://www.cukurovadefteri.com/ciftci-panel.html?onay=abc.def',
  }, 'https://www.cukurovadefteri.com');
  assert.match(t.konu, /onayınız bekleniyor/);
  const metin = t.satirlar.join('\n');
  assert.match(metin, /onay isteğidir/);
  assert.match(metin, /Örnek Zirai İlaç Bayii/);
  assert.match(metin, /17\.11\.2026/);
  assert.match(metin, /ruhsat 1001/);
  assert.match(metin, /7 gün/);
  assert.match(metin, /BKÜ bu kullanımda süre vermiyor/);
  assert.match(metin, /onay bekliyor/);
  assert.match(metin, /Bu bağlantı 14 gün geçerlidir/);
  assert.match(metin, /https:\/\/www\.cukurovadefteri\.com\/ciftci-panel\.html/);
  assert.equal(metin.includes('onay=abc.def'), false);
  assert.equal(t.dugme.metin, 'Onayla');
  assert.match(t.dugme.href, /onay=abc\.def/);
  const html = htmlOf(t.satirlar.filter(Boolean), t.dugme);
  assert.match(html, />Onayla</);
  assert.match(html, /href="https:\/\/www\.cukurovadefteri\.com\/ciftci-panel\.html\?onay=abc\.def"/);
  const uzun = 'https://www.cukurovadefteri.com/ciftci-panel.html?onay=' + 'a'.repeat(180);
  const u = sablon('cikis', 'A', { onay_url: uzun }, 'https://www.cukurovadefteri.com');
  assert.ok(uzun.length > 200);
  assert.equal(u.satirlar.join('\n').includes(uzun), false);
  assert.equal(u.dugme.href, uzun);
  assert.equal(htmlOf(u.satirlar, u.dugme).includes('>' + uzun + '<'), false);
  const kotu = sablon('cikis', 'A', { kalemler: ['<script>alert(1)</script>'] }, 'https://www.cukurovadefteri.com');
  assert.equal(kotu.satirlar.some(s => s.includes('<')), false);
});
