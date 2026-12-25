/* Tarsus 8 bölgeli ayaz sayfası: veri, önceden işlenmiş HTML ve canlı yenileme yedekleri.
   Çalıştırma: node --test test/yayin-tarsus-ayaz.test.mjs */
import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const rapor = JSON.parse(readFileSync(join(kok, 'yayin/site/ayaz/tarsus-gunluk.json'), 'utf8'));
const geo = JSON.parse(readFileSync(join(kok, 'yayin/site/ayaz/tarsus-bolgeler.json'), 'utf8'));
const html = readFileSync(join(kok, 'yayin/site/ayaz.html'), 'utf8');
const { ciz, ayazSinif, canliUygula } = createRequire(import.meta.url)(join(kok, 'yayin/site/ayaz/tarsus-risk.js'));

test('rapor 8 bölge ve 9 katman taşır', () => {
  assert.strictEqual(rapor.bolgeler.length, 8);
  assert.deepStrictEqual(rapor.bolgeler.map((b) => b.id), ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8']);
  for (const b of rapor.bolgeler) {
    for (const k of ['A_ayaz', 'B_yagis_kuraklik', 'C_ilaclama', 'D_uydu', 'E_hastalik_zararli', 'F_sicak_vpd_firtina', 'G_toprak_tavi', 'H_saganak_dolu', 'I_sera_gece'])
      assert.ok(b[k], b.id + ' ' + k);
  }
  assert.strictEqual(rapor.genel_ozet.en_dusuk_sicaklik, 3.6);
  assert.strictEqual(rapor.genel_ozet.en_dusuk_sicaklik_bolge, 'Yenice Ovası');
  assert.strictEqual(rapor.uretim_zamani_tsi, '2026-12-25 09:32 TSİ');
  const ndvi = Object.fromEntries(rapor.bolgeler.map((b) => [b.id, b.D_uydu]));
  assert.strictEqual(ndvi.B7.ndvi_ortalama, 0.497);
  assert.strictEqual(ndvi.B7.ortu_sinifi, 'Orta örtü');
  assert.strictEqual(ndvi.B7.degisim, 'Stabil');
  assert.strictEqual(ndvi.B8.ndvi_ortalama, 0.562);
  assert.strictEqual(ndvi.B8.ortu_sinifi, 'Yoğun örtü');
  assert.strictEqual(ndvi.B8.degisim, 'Stabil');
  for (const b of rapor.bolgeler) {
    assert.ok(b.D_uydu.ndvi_ortalama >= 0.32 && b.D_uydu.ndvi_ortalama <= 0.562, b.id);
    assert.ok(Math.abs(b.D_uydu.delta_ndvi) < 0.05, b.id + ' delta');
  }
  assert.strictEqual(rapor.uydu.ilce_ortalama_ndvi, 0.491);
  assert.strictEqual(rapor.genel_ozet.ortalama_bolge_ndvi, 0.442);
});

test('GeoJSON 8 bölge poligonu ve ilçe sınırı içerir', () => {
  const ids = geo.features.filter((f) => f.properties && f.properties.id).map((f) => f.properties.id);
  assert.deepStrictEqual(ids, ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8']);
  assert.ok(geo.features.some((f) => f.properties && f.properties.tur === 'ilce_siniri'));
});

test('çizilen HTML 9 katmanı, bölge seçiciyi ve kayıtlı sayıları gösterir', () => {
  const s = ciz(rapor, geo, 'hepsi');
  for (const id of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']) assert.ok(s.includes('id="katman-' + id + '"'));
  assert.ok(s.includes('Tarsus Geneli (8 Bölge)'));
  assert.ok(s.includes('Sahil Ovası'));
  assert.ok(s.includes('Yenice Ovası'));
  assert.ok(s.includes('3,6 °C'));
  assert.ok(s.includes('0,497'));
  assert.ok(s.includes('0,562'));
  assert.ok(!s.includes('19,955'));
  assert.ok(!s.includes('38,381'));
  assert.ok(s.includes('Bu tablo ne') || s.includes('Bu tablo'));
  assert.ok(s.includes('Canlı veriyi güncelle'));
});

test('ayaz.html SEO ve önceden işlenmiş Tarsus içeriğini taşır', () => {
  assert.match(html, /<title>Tarsus ayaz uyarısı ve don haritası \| Çukurova Defteri<\/title>/);
  assert.ok(html.includes('rel="canonical" href="https://www.cukurovadefteri.com/ayaz.html"'));
  assert.ok(html.includes('og:image" content="https://www.cukurovadefteri.com/assets/img/og-jpg/tarsus-ayaz-harita.jpg"'));
  assert.ok(html.includes('twitter:card'));
  assert.ok(html.includes('"FAQPage"'));
  assert.ok(html.includes('"WebApplication"'));
  assert.ok(html.includes('"BreadcrumbList"'));
  assert.ok(html.includes('id="tarsus"'));
  assert.ok(html.includes('Radyatif ayaz nedir?'));
  assert.ok(html.includes('Toprak tavı nedir'));
  assert.ok(html.includes('0,497'));
  assert.ok(html.includes('0,562'));
  assert.ok(html.includes('2026-12-25 09:32 TSİ'));
  assert.ok(!html.includes('19,955'));
  assert.ok(!html.includes('38,381'));
  assert.ok(html.includes('/ayaz/tarsus-risk.js'));
  assert.strictEqual((html.match(/<h1[\s>]/g) || []).length, 1);
});

test('radyatif ayaz eşiği kaynak dosyadaki kurala uyar', () => {
  assert.strictEqual(ayazSinif(1.2, 10, 3), 'Radyatif Ayaz');
  assert.strictEqual(ayazSinif(1.2, 40, 3), 'Yok');
  assert.strictEqual(ayazSinif(-0.2, 10, 3), 'Hafif Don');
  assert.strictEqual(ayazSinif(-2.1, 80, 12), 'Orta Don');
  assert.strictEqual(ayazSinif(-4.0, 80, 12), 'Şiddetli Don');
});

test('canlı yenileme saatlik diziden 7 gün en düşüğünü üretir; bozuk yanıt kayıtlı veriyi bozmaz', () => {
  const saat = [];
  const sic = [];
  for (let g = 25; g <= 31; g++) for (let s = 0; s < 24; s++) {
    saat.push('2026-12-' + g + 'T' + String(s).padStart(2, '0') + ':00');
    sic.push(s === 7 ? 4.1 : 9);
  }
  const bir = {
    hourly: {
      time: saat,
      temperature_2m: sic,
      relative_humidity_2m: saat.map(() => 70),
      dew_point_2m: saat.map(() => 3),
      precipitation: saat.map(() => 0),
      cloud_cover: saat.map(() => 40),
      wind_speed_10m: saat.map(() => 8),
      wind_gusts_10m: saat.map(() => 12),
      vapour_pressure_deficit: saat.map(() => 0.8),
      cape: saat.map(() => 10),
      soil_moisture_0_to_7cm: saat.map(() => 0.33)
    }
  };
  const yanit = rapor.bolgeler.map(() => bir);
  const yeni = canliUygula(rapor, yanit);
  assert.strictEqual(yeni.bolgeler[0].A_ayaz.Tmin_7gun, 4.1);
  assert.strictEqual(rapor.bolgeler[0].A_ayaz.Tmin_7gun, 5.2);
  assert.throws(() => canliUygula(rapor, { hourly: null }));
});
