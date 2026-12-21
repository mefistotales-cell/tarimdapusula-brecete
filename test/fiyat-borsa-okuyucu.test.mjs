// Konya/Polatlı (TR Hububat Bülteni) ve Polatlı günlük bülten okuyucuları: gerçek 21 Aralık 2026 bülteninden kısaltılmış örnek.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

function py(kod) {
  const giris = "import sys, json; sys.path.insert(0, 'yayin/araclar'); import gunluk_fiyat as g\n";
  // Okuyucu bilgi satırları da yazar ('eski veri kalır'); sonuç son satırdaki JSON'dur.
  return JSON.parse(execFileSync('python3', ['-I', '-c', giris + kod], { encoding: 'utf-8' }).trim().split('\n').pop());
}

test('TR Hububat: tarih, Konya ve Polatlı sütunları kaynaktaki gibi okunur', () => {
  const r = py("t, d = g.tr_hububat_tablosu(open('test/veri/tr-hububat-2026-12-21.html', encoding='utf-8').read()); print(json.dumps([t, d]))");
  const [tarih, tablo] = r;
  assert.equal(tarih, '2026-12-21');
  assert.deepEqual(tablo.konya[0], ['Düşük Vasıflı Durum Buğdayı', '17,901', '18,555', '18,1260']);
  // Yalnız "en çok" yazılı satırda en az = en çok (tek işlem fiyatı)
  assert.deepEqual(tablo.konya.find((x) => x[0].startsWith('Beyaz Sert')), ['Beyaz Sert Buğday (1.Derece)', '24,002', '24,002', '24,0020']);
  assert.deepEqual(tablo.polatli.map((x) => x[0]), ['Beyaz Arpa (1.Grup)'], 'fiyatı olmayan satır ve grup başlığı atlanır');
  assert.ok(!tablo.konya.some((x) => x[0].startsWith('Kanola')), 'boş satır yazılmaz');
});

test('TR Hububat: bülten tarihi istenen gün değilse hiçbir kart yazılmaz', () => {
  const r = py("g.al = lambda url: open('test/veri/tr-hububat-2026-12-21.html', encoding='utf-8').read(); print(json.dumps(g.b_tr_hububat('2026-12-22')))");
  assert.deepEqual(r, {});
});

test('Polatlı günlük: grup toplamları atlanır, adlar düzeltilir, tekrar yazılmaz', () => {
  const r = py("print(json.dumps(g.polatli_gunluk_satirlari(json.load(open('test/veri/polatli-gunluk-2026-12-21.json', encoding='utf-8')))))");
  assert.deepEqual(r.map((x) => x[0]), ['Düşük vasıflı kırmızı ekmeklik buğday', 'Standart dışı buğday', 'Beyaz arpa (1. grup)', 'Standart dışı arpa']);
  assert.deepEqual(r[0].slice(1, 4), ['16,83', '22,41', '20,53']);
  assert.equal(r[0][4], 909000);
});
