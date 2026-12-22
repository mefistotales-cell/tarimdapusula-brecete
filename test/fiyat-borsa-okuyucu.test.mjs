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

const HUBUBAT = "g.al = lambda url: open('test/veri/tr-hububat-2026-12-21.html', encoding='utf-8').read()\n"
  + "kart = lambda k, t: '<div class=\"borsa-kart\" id=\"%s\"><p class=\"ara\">TR Hububat Bülteni, %s</p></div>' % (k, t)\n";
const hububat = (gun, konya, polatli) => py(HUBUBAT + `print(json.dumps(g.b_tr_hububat('${gun}', kart('konya', '${konya}') + kart('polatli', '${polatli}'))))`);

test('TR Hububat: karttakinden yeni bülten kendi tarihiyle yazılır, yeni olmayan yazılmaz', () => {
  const r = hububat('2026-12-22', '16 Aralık 2026', '21 Aralık 2026');
  assert.deepEqual(Object.keys(r), ['konya'], 'Polatlı kartı zaten 21 Aralık');
  assert.equal(r.konya[0], 'TR Hububat Bülteni (Konya sütunu), 21 Aralık 2026');
  assert.deepEqual(hububat('2026-12-22', '22 Aralık 2026', '22 Aralık 2026'), {}, 'eski bülten yeni kartın üstüne yazılmaz');
  assert.deepEqual(hububat('2026-12-20', '16 Aralık 2026', '16 Aralık 2026'), {}, 'istenen günden sonraki bülten yazılmaz');
  assert.deepEqual(py(HUBUBAT + "print(json.dumps(g.b_tr_hububat('2026-12-22')))"), {}, 'kart tarihi okunamazsa yazılmaz');
});

test('TR Hububat: gerçek sayfada kart, icerik.json kaydı ve notu bültenin tarihini taşır', () => {
  const r = py(HUBUBAT + `import shutil, tempfile, os
d = tempfile.mkdtemp(); os.mkdir(d + '/haber')
s = open('yayin/site/borsa.html', encoding='utf-8').read()
s = s.replace(g.re.search(r'TR Hububat Bülteni \\(Konya sütunu\\), [^<]*', s).group(0), 'TR Hububat Bülteni (Konya sütunu), 16 Aralık 2026')
open(d + '/borsa.html', 'w', encoding='utf-8').write(s)
shutil.copy('yayin/site/haber/icerik.json', d + '/haber/icerik.json')
g.borsa_yaz(d, '2026-12-22', {'konya': g.b_tr_hububat('2026-12-22', s)['konya']})
b = [x for x in json.load(open(d + '/haber/icerik.json', encoding='utf-8'))['borsa']['borsalar'] if x['ad'].startswith('Konya')][0]
k = g.kart_tarihi(open(d + '/borsa.html', encoding='utf-8').read(), 'konya'); shutil.rmtree(d)
print(json.dumps([k, b['tarih'], b['not'], len(b['satirlar'])]))`);
  assert.deepEqual(r.slice(0, 3), ['2026-12-21', 'TR Hububat Bülteni (Konya sütunu), 21 Aralık 2026', '21 Aralık bülteninde fiyat bildirilen Konya kalemleri.']);
  assert.ok(r[3] > 0);
});

test('Polatlı günlük: grup toplamları atlanır, adlar düzeltilir, tekrar yazılmaz', () => {
  const r = py("print(json.dumps(g.polatli_gunluk_satirlari(json.load(open('test/veri/polatli-gunluk-2026-12-21.json', encoding='utf-8')))))");
  assert.deepEqual(r.map((x) => x[0]), ['Düşük vasıflı kırmızı ekmeklik buğday', 'Standart dışı buğday', 'Beyaz arpa (1. grup)', 'Standart dışı arpa']);
  assert.deepEqual(r[0].slice(1, 4), ['16,83', '22,41', '20,53']);
  assert.equal(r[0][4], 909000);
});
