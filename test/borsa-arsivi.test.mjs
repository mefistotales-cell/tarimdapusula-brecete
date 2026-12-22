// Borsa bülten arşivi (yayin/araclar/borsa_arsivi.py): gerçek bültenlerden kısaltılmış örnekler.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const py = (kod) => JSON.parse(execFileSync('python3', ['-I', '-c',
  "import sys, json, datetime as dt; sys.path.insert(0, 'yayin/araclar'); import borsa_arsivi as b\noku = lambda p: open('test/veri/' + p, encoding='utf-8').read()\n" + kod],
{ encoding: 'utf-8' }).trim().split('\n').pop());

test('Adana: iki satıra bölünen ürün adı kendi fiyatıyla birleşir, işlem olmayan ürün satır olmaz', () => {
  const r = py("print(json.dumps(b.adana_kayitlari(oku('adana-gunluk-2026-12-17.txt'), 'u')))");
  assert.deepEqual(r.map((x) => x.urun), ['Mısır (2.Ürün Rutubetli Serbest Piyasa Fiyatı)', 'Ayçiçeği (40 Rand. Serbest Piyasa Fiyatı)', 'Soya Fasulyesi',
    'Çiğit (Roll.Mak.Top %5 Emp.)', 'Kütlü Pamuk (40 Rand. Makine Toplama)', 'Roll. Çuk. Std. Eks.(41R)', 'Roll. Çuk. Std. 1B (51-52R)',
    'Ekmeklik Buğday (1.Sınıf)', 'Ekmeklik Buğday (2.Sınıf)', 'Ekmeklik Buğday (3.Sınıf)']);
  assert.deepEqual([r[0].tarih, r[0].en_dusuk, r[0].en_yuksek, r[0].dogrulama], ['2026-12-17', '13,500', '13,750', 'yazildigi_gibi']);
  assert.equal(r[2].en_dusuk, '27,000 – 28,000', 'aralık olduğu gibi');
  assert.equal(r[7].bolum, '2026 TMO BUĞDAY ALIM FİYATLARI', 'alım fiyatı piyasa fiyatından ayrı bölümdedir');
  assert.deepEqual(py("print(json.dumps(b.adana_kayitlari('tarihsiz', 'u')))"), []);
});

test('Gaziantep: fiyat satış tutarıyla doğrulanır; tutmayan fiyat yazıldığı gibi kalır', () => {
  const r = py("print(json.dumps(b.gaziantep_kayitlari(oku('gaziantep-gunluk-2026-12-21.html'), 'u')))");
  assert.equal(r.length, 3);
  assert.deepEqual([r[0].tarih, r[0].urun, r[0].ortalama, r[0].miktar, r[0].satis_tutari, r[0].dogrulama], ['2026-12-21', 'BUĞDAY', '19.400', '23900', '463660.000', 'dogrulandi']);
  assert.match(r[0].satis, /^HTSVD/);
  const s = py("print(json.dumps(b.satir('2026-12-01', 'Gaziantep', 'X', 'HTS', '1,000', '1,000', '1,000', '6', 'KG', '5.500,000', 'u')))");
  assert.deepEqual([s.ortalama, s.dogrulama], ['1,000', 'dogrulanamadi']);
  assert.equal(py("print(json.dumps(b.satir('2026-12-16', 'Mersin', 'NOHUT 8 MM', 'İHRAC', '0', '0', '0', '25.000,00', 'KG', '0,00', 'u')))"), null, 'sıfır fiyat yazılmaz');
});

test('Polatlı ve Mersin: grup toplamı alınmaz, birim ve tutar sayı olarak yazılır', () => {
  const p = py("print(json.dumps(b.polatli_kayitlari(json.loads(oku('polatli-gunluk-2026-12-21.json')), '2026-12-21', 'u')))");
  assert.ok(p.length > 0 && p.every((x) => x.dogrulama === 'dogrulandi' && x.fiyat_birimi === 'TL/KG'));
  const m = py("import gunluk_fiyat as g\ng.al = lambda url, veri=None: oku('mersin-gunluk-2026-12-21.html')\nprint(json.dumps(b.oku_mersin(dt.date(2026, 12, 21))))");
  assert.deepEqual(m.filter((x) => x.urun === 'LİMON').map((x) => [x.satis, x.en_dusuk, x.ortalama, x.miktar, x.kaynak]),
    [['MÜSTAHSIL', '3.57', '4.17', '1127000.00', 'https://mersintb.org.tr/SecilenTarih/21-12-2026']]);
  assert.equal(m.find((x) => x.urun === 'DANA').fiyat_birimi, 'TL/ADET');
});

test('Arşiv: eski gün yeniden istenmez, son iki gün tazelenir, bozuk okuma eskisini silmez, bir borsanın hatası öbürünü durdurmaz', () => {
  const r = py(`import tempfile
kok = tempfile.mkdtemp()
R = lambda t, borsa, u: dict({k: '' for k in b.ALANLAR}, tarih=t, borsa=borsa, urun=u)
arsiv = {('2026-12-22', 'A'): [R('2026-12-22', 'A', 'ara')], ('2026-12-21', 'A'): [R('2026-12-21', 'A', str(i)) for i in range(10)], ('2026-12-20', 'A'): [R('2026-12-20', 'A', 'eski')]}
istek = []
def oku_a(d):
    istek.append(d.isoformat())
    return {22: [R('2026-12-22', 'A', 'son'), R('2026-12-22', 'A', 'ek')], 21: [R('2026-12-21', 'A', '0')], 19: [R('2026-12-18', 'A', 'baska gun')]}.get(d.day, [])
def oku_b(d): raise OSError('kapalı')
aylar, sonuc = b.topla(arsiv, dt.date(2026, 12, 22), 5, {'A': oku_a, 'B': oku_b})
b.kaydet(kok, arsiv, aylar)
geri = b.yukle(kok)
print(json.dumps([istek, sonuc, sorted(aylar), {k[0]: [x['urun'] for x in v] for k, v in geri.items()}, geri == arsiv]))`);
  const [istek, sonuc, aylar, geri, ayni] = r;
  assert.deepEqual(istek, ['2026-12-22', '2026-12-21', '2026-12-19', '2026-12-18'], '20 Aralık arşivde: yeniden istenmez');
  assert.deepEqual(geri['2026-12-22'], ['son', 'ek'], 'gün içinde tamamlanan bültenin son hali');
  assert.equal(geri['2026-12-21'].length, 10, 'beşte birden çoğu eksik okuma eskisinin üstüne yazılmaz');
  assert.match(sonuc.A.hata, /2026-12-21: yeni okuma 1 satır, arşivde 10; eskisi kalır/);
  assert.equal(sonuc.A.bulten_yok, 2, 'başka günün bülteni o güne yazılmaz');
  assert.deepEqual([sonuc.B.okunan, /kapalı/.test(sonuc.B.hata)], [0, true]);
  assert.deepEqual([aylar, ayni], [['2026-12'], true]);
});
