'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const bku = require('../site/js/brecete/bku.js');
const cikis = require('../site/js/brecete/stok-cikis.js');
require('../site/js/brecete/rules.js');

const YOK = 'BKÜ bu kullanımda süre vermiyor';
const EKSIK = 'çekilemedi / eksik';

function kullanim(bitki, opts = {}) {
  const phiRaw = Object.prototype.hasOwnProperty.call(opts, 'phiRaw') ? opts.phiRaw : '7 gün';
  return {
    bitki,
    zararli: opts.zararli || 'örnek zararlı',
    doz: Object.prototype.hasOwnProperty.call(opts, 'doz') ? opts.doz : '50 ml/da',
    phiRaw,
    phi: bku.parsePhi(phiRaw),
    kaynak: opts.kaynak || 'BKÜ',
  };
}

function urun(ruhsat, ad, bitkiler, extra = {}) {
  return {
    ruhsatNo: String(ruhsat),
    ad,
    etken: extra.etken || 'örnek etken',
    firma: extra.firma || 'ÖRNEK FİRMA',
    formulasyon: extra.formulasyon || 'EC',
    durum: extra.durum || 'Ruhsatlı',
    sayfa: 'https://bku.tarimorman.gov.tr/BKURuhsat/Details/1',
    karantina: !!extra.karantina || bku.KARANTINA.has(String(ruhsat)),
    ekBitkiler: extra.ekBitkiler || [],
    kullanimlar: bitkiler.map(b => typeof b === 'string' ? kullanim(b) : b),
  };
}

test('bekleme süresi üç durumu: sayı, süre yok, çekilemedi', () => {
  assert.deepEqual(bku.parsePhi('14 gün'), { durum: 'sayi', gun: 14, metin: '14 gün' });
  assert.deepEqual(bku.parsePhi('14'), { durum: 'sayi', gun: 14, metin: '14 gün' });
  assert.deepEqual(bku.parsePhi(0), { durum: 'sayi', gun: 0, metin: '0 gün' });
  for (const raw of ['-', '—', '–', '', '   ', null, undefined]) {
    const p = bku.parsePhi(raw);
    assert.equal(p.durum, 'yok', JSON.stringify(raw));
    assert.equal(p.gun, null);
    assert.equal(p.metin, YOK);
  }
  for (const raw of ['çekilemedi', 'eksik', 'çekilemedi / eksik']) {
    const p = bku.parsePhi(raw);
    assert.equal(p.durum, 'eksik');
    assert.equal(p.gun, null);
    assert.equal(p.metin, EKSIK);
  }
  const aralik = bku.parsePhi('7-14 gün');
  assert.equal(aralik.durum, 'metin');
  assert.equal(aralik.gun, null);
  assert.equal(aralik.metin, '7-14 gün');
  const kosul = bku.parsePhi('Yapraktan 14 gün; tohuma süre verilmemiştir');
  assert.equal(kosul.durum, 'metin');
  assert.equal(kosul.gun, null);
  assert.match(kosul.metin, /14/);
});

test('bitki adı: sera koşulu açık tarlayla eşleşmez, birebir ve İ/ı eşleşir', () => {
  assert.equal(bku.bitkiUyar('Biber', 'BİBER (Sera)').uyar, false);
  assert.equal(bku.bitkiUyar('Biber', 'BİBER (Sera)').ayrim, 'kosul');
  assert.equal(bku.bitkiUyar('Biber', 'BİBER (Örtüaltı)').uyar, false);
  assert.equal(bku.bitkiUyar('Biber', 'BİBER (Tarla)').uyar, false);
  assert.equal(bku.bitkiUyar('Domates', 'DOMATES (tarla)').uyar, false);
  assert.equal(bku.bitkiUyar('Biber (Tarla)', 'BİBER (Sera)').uyar, false);
  assert.equal(bku.bitkiUyar('Biber', 'BİBER').uyar, true);
  assert.equal(bku.bitkiUyar('biber', 'BİBER').uyar, true);
  assert.equal(bku.bitkiUyar('BİBER', 'biber').uyar, true);
  assert.equal(bku.bitkiUyar('Biber (Sera)', 'BİBER (sera)').uyar, true);
  assert.equal(bku.bitkiUyar('Biber (Örtüaltı)', 'BİBER (örtüaltı)').uyar, true);
  const sera = urun(3712, 'ARVİLMEC EC', [kullanim('BİBER (Sera)', { doz: '25 ml/100 l su', phiRaw: '10 gün' })]);
  const acik = urun(3713, 'AÇIK BİBER', [kullanim('BİBER', { doz: '20 ml/da', phiRaw: '7 gün' })]);
  const stok = [
    { id: 'sera', urun: 'ARVİLMEC EC', adet: 4, ruhsatNo: '3712' },
    { id: 'acik', urun: 'AÇIK BİBER', adet: 4, ruhsatNo: '3713' },
  ];
  const baglar = bku.bagla(stok, [sera, acik]);
  const liste = bku.oner({ stok, katalog: [sera, acik], baglar, bitki: 'Biber' });
  assert.deepEqual(liste.onerilen.map(s => s.ruhsatNo), ['3713']);
  assert.ok(liste.uygunsuz.some(s => s.ruhsatNo === '3712'));
  const seraParsel = bku.oner({ stok, katalog: [sera, acik], baglar, bitki: 'Biber (Sera)' });
  assert.deepEqual(seraParsel.onerilen.map(s => s.ruhsatNo), ['3712']);
});

test('rules.js süre verilmeyen kullanımı reddetmez, eksik süreyi reddeder', () => {
  const now = Date.parse('2026-11-17T12:00:00Z');
  const baseEvidence = {
    source: 'BKU', verified: true, status: 'ACTIVE',
    checkedAt: '2026-11-01T00:00:00Z', validUntil: '2026-12-01T00:00:00Z',
    sourceUrl: 'https://bku.tarimorman.gov.tr/BKURuhsat/Details/1',
    licenseId: '1001', sourceVersion: 'test', productId: 'p1', gtin: '08680000000001',
  };
  const product = { id: 'p1', gtin: '08680000000001', formulation: 'EC', concentration: '50', availableUnits: 3, activeIngredient: 'örnek' };
  const context = { crop: 'Domates', pest: 'örnek', activeIngredient: 'örnek' };
  const yok = globalThis.TPBkuRules.assess(product, context, {
    ...baseEvidence,
    uses: [{ crop: 'Domates', pest: 'örnek', doseText: '50 ml/da', phiState: 'yok', phiDays: null }],
  }, now);
  assert.equal(yok.eligible, true, yok.reasons.join(' '));
  const eksik = globalThis.TPBkuRules.assess(product, context, {
    ...baseEvidence,
    uses: [{ crop: 'Domates', pest: 'örnek', doseText: '50 ml/da', phiState: 'eksik' }],
  }, now);
  assert.equal(eksik.eligible, false);
  const sayi = globalThis.TPBkuRules.assess(product, context, {
    ...baseEvidence,
    uses: [{ crop: 'Domates', pest: 'örnek', dose: 50, doseUnit: 'ml/da', phiDays: 7 }],
  }, now);
  assert.equal(sayi.eligible, true, sayi.reasons.join(' '));
});

test('özellik: ruhsatsız ve ek kaynak bitkisi asla önerilmez', () => {
  const rng = mulberry32(20261117);
  for (let n = 0; n < 80; n++) {
    const crops = ['Domates', 'Biber', 'Pamuk', 'Mısır', 'Bağ', 'Elma'].slice(0, 3 + Math.floor(rng() * 3));
    const catalog = [];
    for (let i = 0; i < 6; i++) {
      const licensed = crops.filter(() => rng() > 0.45);
      const outsider = crops.find(c => !licensed.includes(c)) || 'Nohut';
      catalog.push(urun(2000 + n * 10 + i, 'ÜRÜN ' + i, licensed, {
        ekBitkiler: [{ bitki: outsider, kaynak: rng() > 0.5 ? 'Ertar' : 'firma sitesi' }],
      }));
    }
    catalog.push(urun(11151, 'KIRNAPP 400 SC', ['Domates']));
    catalog.push(urun(11246, 'HEKTAŞ ALBEDO', crops));
    const onlyExtra = urun(3000 + n, 'YALNIZ EK', [], { ekBitkiler: [{ bitki: 'Domates', kaynak: 'Çakışma' }] });
    catalog.push(onlyExtra);
    const stock = catalog.slice(0, 6).map((p, i) => ({ id: 's' + i, urun: p.ad, adet: 1 + Math.floor(rng() * 5), ruhsatNo: p.ruhsatNo }));
    stock.push({ id: 'ek', urun: onlyExtra.ad, adet: 4, ruhsatNo: onlyExtra.ruhsatNo });
    stock.push({ id: 'k', urun: 'KIRNAPP 400 SC 1 LT', adet: 2, ruhsatNo: '11151' });
    const baglar = bku.bagla(stock, catalog);
    const crop = crops[Math.floor(rng() * crops.length)];
    const sonuc = bku.oner({ stok: stock, katalog: catalog, baglar, bitki: crop });
    for (const s of sonuc.onerilen) {
      assert.ok(!bku.KARANTINA.has(String(s.ruhsatNo)), s.urunAdi);
      assert.equal(s.karantina, false);
      const p = catalog.find(x => x.ruhsatNo === s.ruhsatNo);
      assert.equal(p.durum, 'Ruhsatlı');
      assert.ok(s.kullanimlar.length > 0);
      for (const u of s.kullanimlar) {
        assert.equal(u.kaynak, 'BKÜ');
        assert.equal(bku.bitkiUyar(crop, u.bitki).uyar, true);
        assert.notEqual(u.phi.durum, 'eksik');
        assert.ok(u.doz && String(u.doz).trim());
        assert.equal(p.ekBitkiler.some(e => e.bitki === u.bitki && !p.kullanimlar.some(k => k.bitki === u.bitki)), false);
      }
    }
    assert.ok(sonuc.onerilen.every(s => s.ruhsatNo !== '11151' && s.ruhsatNo !== '11246'));
    assert.ok(sonuc.onerilen.every(s => s.ruhsatNo !== onlyExtra.ruhsatNo));
    const domates = bku.oner({ stok: stock, katalog: catalog, baglar, bitki: 'Domates' });
    assert.ok(domates.onerilen.every(s => s.ruhsatNo !== onlyExtra.ruhsatNo));
  }
});

test('karantinadaki ürün stokta olsa da önerilmez', () => {
  const katalog = [urun(11151, 'KIRNAPP 400 SC', ['Domates']), urun(11246, 'HEKTAŞ ALBEDO', ['Domates']), urun(1001, 'ÖRNEK İLAÇ', ['Domates'])];
  const stok = [
    { id: 'a', urun: 'KIRNAPP 400 SC 1 LT', adet: 5, ruhsatNo: '11151' },
    { id: 'b', urun: 'HEKTAŞ ALBEDO 1 LT', adet: 5, ruhsatNo: '11246' },
    { id: 'c', urun: 'ÖRNEK İLAÇ 1 LT', adet: 5, ruhsatNo: '1001' },
  ];
  const baglar = bku.bagla(stok, katalog);
  const sonuc = bku.oner({ stok, katalog, baglar, bitki: 'Domates' });
  assert.deepEqual(sonuc.onerilen.map(s => s.ruhsatNo), ['1001']);
  assert.ok(sonuc.karantina.map(s => s.ruhsatNo).sort().join(',').includes('11151'));
  assert.ok(sonuc.karantina.some(s => s.ruhsatNo === '11246'));
});

test('düşük güvenli eşleşme onaylanmadan önerilmez', () => {
  const katalog = [
    urun(1, 'ARİVO 25 EC', ['Pamuk'], { formulasyon: 'EC' }),
    urun(2, 'ARİVO 20 EC', ['Pamuk'], { formulasyon: 'EC' }),
  ];
  const stok = [{ id: 's1', urun: 'Arivo 25 EC-20x1 lt', adet: 3 }];
  const baglar = bku.bagla(stok, katalog);
  const karar = baglar.find(b => b.stokId === 's1');
  assert.ok(karar.adaylar.length >= 1);
  if (karar.karar === 'onay') {
    const once = bku.oner({ stok, katalog, baglar, bitki: 'Pamuk' });
    assert.equal(once.onerilen.length, 0);
    const onayli = bku.onayla(karar, karar.adaylar[0].ruhsatNo);
    const sonra = bku.oner({ stok, katalog, baglar: [onayli], bitki: 'Pamuk' });
    assert.equal(sonra.onerilen.length, 1);
    assert.equal(sonra.onerilen[0].ruhsatNo, onayli.ruhsatNo);
  } else {
    assert.equal(karar.karar, 'yuksek');
    assert.equal(karar.ruhsatNo, '1');
  }
});

test('model ruhsat süzgecini genişletemez', async () => {
  const katalog = [urun(10, 'ALFA', ['Domates']), urun(11, 'BETA', ['Pamuk'])];
  const stok = [
    { id: 'a', urun: 'ALFA', adet: 2, ruhsatNo: '10' },
    { id: 'b', urun: 'BETA', adet: 9, ruhsatNo: '11' },
  ];
  const baglar = bku.bagla(stok, katalog);
  const sonuc = bku.oner({ stok, katalog, baglar, bitki: 'Domates' });
  const sirali = await bku.sirala(sonuc.onerilen, {
    llm: async () => ['b', 'uydurma-ruhsat', '11'],
  });
  assert.deepEqual(sirali.map(s => s.ruhsatNo), ['10']);
});

test('CSV: ek kaynak bitkisi kullanım açmaz, karantina ve süre durumları korunur', () => {
  const csv = [
    'Ürün adı;Ruhsat no;Etken madde;Ruhsat sahibi firma;Formülasyon;Ruhsat tarihi;Durum;BKÜ sayfası;Bitkiler;Zararlılar;Doz;Hasat öncesi bekleme;Kaynak;Çakışma',
    'ÖRNEK A;1001;madde A;ÖRNEK FİRMA;EC;2020-01-01;Ruhsatlı;https://bku.tarimorman.gov.tr/BKURuhsat/Details/9;Domates | Pamuk;bit | kurt;50 ml/da | 100 ml/da;7 gün | -;BKÜ | BKÜ;Biber',
    'KIRNAPP 400 SC;11151;madde K;FİRMA;SC;2020-01-01;Ruhsatlı;https://bku.tarimorman.gov.tr/BKURuhsat/Details/7536;Domates;x;10 ml/da;7 gün;BKÜ;',
    'EKSİK ÜRÜN;1002;madde E;FİRMA;WP;2020-01-01;Ruhsatlı;https://bku.tarimorman.gov.tr/BKURuhsat/Details/8;Elma;uyuz;;çekilemedi;BKÜ;',
  ].join('\n');
  const katalog = bku.csvOku(csv);
  const a = katalog.find(p => p.ruhsatNo === '1001');
  assert.equal(a.kullanimlar.length, 2);
  assert.equal(a.kullanimlar[1].phi.durum, 'yok');
  assert.ok(a.ekBitkiler.some(e => bku.bitkiUyar('Biber', e.bitki).uyar));
  assert.equal(a.kullanimlar.some(u => bku.bitkiUyar('Biber', u.bitki).uyar), false);
  const k = katalog.find(p => p.ruhsatNo === '11151');
  assert.equal(k.karantina, true);
  const stok = [{ id: 's', urun: 'ÖRNEK A 1 LT', adet: 2, ruhsatNo: '1001' }];
  const baglar = bku.bagla(stok, katalog);
  const biber = bku.oner({ stok, katalog, baglar, bitki: 'Biber' });
  assert.equal(biber.onerilen.length, 0);
  const domates = bku.oner({ stok, katalog, baglar, bitki: 'Domates' });
  assert.equal(domates.onerilen.length, 1);
  assert.equal(domates.onerilen[0].kullanimlar[0].phi.metin, '7 gün');
});

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

test('stok çıkışı bir kez düşer; onay düşürmez', () => {
  const store = cikis.yeni([
    { id: 's1', urun: 'ÖRNEK A', adet: 5, gtin: '08680000000001' },
    { id: 's2', urun: 'ÖRNEK B', adet: 2, gtin: '08680000000002' },
  ]);
  const komut = {
    key: 'cikis-1',
    bayi: '8680000000017',
    ciftci: '11111111110',
    parselId: 'p1',
    bitki: 'Domates',
    satirlar: [{ stokId: 's1', adet: 2, gtin: '08680000000001', serial: 'SER1', izin: true, doz: '50 ml/da', phi: bku.parsePhi('7 gün'), ruhsatNo: '1001' }],
  };
  const ilk = cikis.kaydet(store, komut);
  assert.equal(ilk.tekrar, false);
  assert.equal(cikis.adet(store, 's1'), 3);
  const ikinci = cikis.kaydet(store, komut);
  assert.equal(ikinci.tekrar, true);
  assert.equal(cikis.adet(store, 's1'), 3);
  const once = cikis.adet(store, 's1');
  const onay = cikis.onayla(store, 'cikis-1');
  assert.equal(onay.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), once);
  assert.throws(() => cikis.kaydet(store, { ...komut, key: 'cikis-2' }), /seri|zaten|çıkış/i);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.throws(() => cikis.kaydet(store, {
    key: 'cikis-3', bayi: '8680000000017', ciftci: '11111111110', parselId: 'p1', bitki: 'Domates',
    satirlar: [{ stokId: 's2', adet: 1, izin: false, doz: 'x', phi: bku.parsePhi('-'), ruhsatNo: '9' }],
  }), /ruhsat|izin/i);
  assert.equal(cikis.adet(store, 's2'), 2);
});

test('uçtan uca: parsel bitkisi, ruhsatlı stok, karekod ve elle çıkış, defter kaydı', () => {
  const barkod = require('../site/js/brecete/barcode.js');
  const katalog = [
    urun(1001, 'ÖRNEK A', [kullanim('Domates', { zararli: 'örnek zararlı', doz: '50 ml/da', phiRaw: '7 gün' }), kullanim('Pamuk', { phiRaw: '-' })]),
    urun(1002, 'ÖRNEK B', ['Pamuk']),
    urun(11151, 'KIRNAPP 400 SC', ['Domates']),
  ];
  const stok = [
    { id: 's1', urun: 'ÖRNEK A 1 LT', adet: 4, ruhsatNo: '1001', gtin: '08680000000001' },
    { id: 's2', urun: 'ÖRNEK B 1 LT', adet: 4, ruhsatNo: '1002', gtin: '08680000000002' },
    { id: 's3', urun: 'KIRNAPP 400 SC 1 LT', adet: 4, ruhsatNo: '11151', gtin: '08680000000003' },
  ];
  const ciftci = { tc: '11111111110', parcels: [{ id: 'p1', crop: 'Domates', area: 10 }] };
  const baglar = bku.bagla(stok, katalog);
  const sonuc = bku.oner({ stok, katalog, baglar, bitki: ciftci.parcels[0].crop });
  assert.deepEqual(sonuc.onerilen.map(s => s.stokId), ['s1']);
  const kod = barkod.parse('(01)08680000000001(21)SER9(10)L1');
  assert.equal(kod.gtin, '08680000000001');
  const bulunan = stok.find(s => s.gtin === kod.gtin);
  assert.equal(bulunan.id, 's1');
  const store = cikis.yeni(stok);
  const phi = sonuc.onerilen[0].kullanimlar[0].phi;
  const komut = {
    key: 'e2e-1',
    bayi: '8680000000017',
    ciftci: ciftci.tc,
    parselId: 'p1',
    bitki: 'Domates',
    satirlar: [
      { stokId: 's1', adet: 1, gtin: kod.gtin, serial: kod.serial, izin: true, doz: '50 ml/da', phi, ruhsatNo: '1001', yontem: 'karekod' },
      { stokId: 's1', adet: 1, izin: true, doz: '50 ml/da', phi, ruhsatNo: '1001', yontem: 'elle' },
    ],
  };
  const kayit = cikis.kaydet(store, komut);
  assert.equal(cikis.adet(store, 's1'), 2);
  cikis.kaydet(store, komut);
  assert.equal(cikis.adet(store, 's1'), 2);
  const defter = cikis.defterKaydi(kayit.cikis, { parsel: 'Dere Tarla', bitki: 'Domates' });
  assert.equal(defter.tur, 'bitki koruma uygulama kaydı');
  assert.equal(defter.satirlar[0].doz, '50 ml/da');
  assert.equal(defter.satirlar[0].bekleme, '7 gün');
  assert.equal(defter.stokDusumu, 'bayi çıkışı');
  assert.equal(defter.durum, 'onay bekliyor');
  cikis.onayla(store, 'e2e-1');
  assert.equal(cikis.adet(store, 's1'), 2);
  assert.equal(cikis.adet(store, 's3'), 4);
  assert.equal(cikis.defterKaydi(kayit.cikis).durum, 'onay bekliyor');
});
