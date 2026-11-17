'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const bku = require('../site/js/brecete/bku.js');
const cikis = require('../site/js/brecete/stok-cikis.js');
const onay = require('../site/js/brecete/ciftci-onay.js');
const bildirim = require('../site/js/brecete/cikis-bildirim.js');

const SECRET = 'test-anahtar';
const SIMDI = Date.parse('2026-11-17T12:00:00.000Z');
const BEYAN = 'Aldığım bitki koruma ürünlerini beyan ettiğim parselde, yazılan doz ve hasat öncesi bekleme süresine uyarak uyguladığımı; bu kaydın üretici kayıt defterime işlenmesini kabul ediyorum.';

function kullanim(bitki, phiRaw, doz) {
  return { bitki, zararli: 'örnek zararlı', doz: doz || '50 ml/da', phi: bku.parsePhi(phiRaw), kaynak: 'BKÜ' };
}

function katalog() {
  return [
    {
      ruhsatNo: '1001', ad: 'ÖRNEK A', etken: 'madde', firma: 'FİRMA', formulasyon: 'EC', durum: 'Ruhsatlı',
      karantina: false, ekBitkiler: [],
      kullanimlar: [kullanim('Domates', '7 gün'), kullanim('Biber', '-', '40 ml/da')],
    },
    {
      ruhsatNo: '11151', ad: 'KIRNAPP 400 SC', etken: 'madde', firma: 'FİRMA', formulasyon: 'SC', durum: 'Ruhsatlı',
      karantina: true, ekBitkiler: [], kullanimlar: [kullanim('Domates', '7 gün', '10 ml/da')],
    },
  ];
}

const parseller = [
  { id: 'p1', name: 'Dere Tarla', crop: 'Domates' },
  { id: 'p2', name: 'Yol Üstü', crop: 'Domates' },
  { id: 'p3', name: 'Bağ Yeri', crop: 'Biber' },
  { id: 'p4', name: 'Ova', crop: 'Pamuk' },
];

function komut(key) {
  return {
    key,
    bayi: '8680000000017',
    ciftci: '11111111110',
    parselId: 'p1',
    bitki: 'Domates',
    satirlar: [{ stokId: 's1', adet: 2, izin: true, doz: '50 ml/da', phi: bku.parsePhi('7 gün'), ruhsatNo: '1001', yontem: 'elle' }],
  };
}

function ctx(extra) {
  return Object.assign({
    secret: SECRET,
    simdi: SIMDI,
    ciftciAd: 'Ahmet Örnek',
    bayiAd: 'Örnek Zirai İlaç Bayii',
    tarih: '17.11.2026',
    parsel: 'Dere Tarla (112/7)',
    eposta: 'ahmet.ornek@ornek.test',
    panelUrl: 'https://www.cukurovadefteri.com/ciftci-panel.html',
  }, extra || {});
}

async function hazir(key, deps) {
  const store = cikis.yeni([{ id: 's1', urun: 'ÖRNEK A', adet: 5 }]);
  const sonuc = await bildirim.cikisVeBildir(store, komut(key), ctx(), deps || {});
  return { store, sonuc };
}

test('beyan metni düz Türkçe ve sürümü sabit', () => {
  assert.equal(onay.BEYAN_METNI, BEYAN);
  assert.equal(onay.BEYAN_SURUM, '2026-11-17');
  assert.equal(onay.BEYAN_METNI.includes('<'), false);
});

test('onay akışı: beyan, zaman ve sürüm yazılır; stok değişmez', async () => {
  const { store, sonuc } = await hazir('onay-1', {});
  assert.equal(cikis.adet(store, 's1'), 3);
  const c = sonuc.cikis;
  assert.equal(c.defterDurum, 'onay bekliyor');
  const taslak = onay.formTaslagi(c, parseller);
  assert.deepEqual(taslak.secilen, ['p1']);
  assert.equal(taslak.beyanMetni, BEYAN);
  const token = c.bildirim.token;
  assert.equal(token.includes(SECRET), false);
  const cevap = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: taslak.secilen, tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(cevap.ok, true);
  assert.equal(cevap.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.equal(cevap.cikis.defterDurum, 'çiftçi onayladı');
  assert.equal(cevap.cikis.beyan.metin, BEYAN);
  assert.equal(cevap.cikis.beyan.surum, '2026-11-17');
  assert.equal(cevap.cikis.beyan.zaman, '2026-11-17T12:00:00.000Z');
  assert.equal(cevap.cikis.beyan.uygulamaTarihi, '2026-11-17');
  assert.equal(cikis.defterKaydi(cevap.cikis).durum, 'çiftçi onayladı');
  const tekrar = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(tekrar.ok, false);
  assert.match(tekrar.neden, /daha önce kullanıldı/);
  assert.equal(tekrar.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('ret akışı bayiyi işaretler, defteri onaylamaz, stok aynı kalır', async () => {
  const { store, sonuc } = await hazir('red-1', {});
  const token = sonuc.cikis.bildirim.token;
  const cevap = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'red', parseller, secilen: ['p1'], katalog: katalog(),
  });
  assert.equal(cevap.ok, true);
  assert.equal(cevap.karar, 'red');
  assert.equal(cevap.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.equal(sonuc.cikis.durum, 'reddedildi');
  assert.equal(sonuc.cikis.defterDurum, 'onay bekliyor');
  assert.equal(sonuc.cikis.beyan, null);
  assert.equal(sonuc.cikis.bayiBayragi.tur, 'red');
  const tekrar = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(tekrar.ok, false);
  assert.match(tekrar.neden, /daha önce kullanıldı/);
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('farklı ama ruhsatlı parsel onaylanır ve bayiye işaret düşer', async () => {
  const { store, sonuc } = await hazir('parsel-1', {});
  const cevap = await onay.isle(store, {
    token: sonuc.cikis.bildirim.token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p2'], tarih: '2026-11-16', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(cevap.ok, true);
  assert.equal(cevap.farkli, true);
  assert.equal(cevap.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.equal(sonuc.cikis.defterDurum, 'çiftçi onayladı');
  assert.equal(sonuc.cikis.bayiBayragi.tur, 'parsel');
  assert.deepEqual(sonuc.cikis.beyan.parseller.map(p => p.id), ['p2']);
});

test('ruhsatsız parsel onayı keser, uyarı verir, uygun saymaz', async () => {
  const { store, sonuc } = await hazir('engel-1', {});
  const token = sonuc.cikis.bildirim.token;
  const once = cikis.adet(store, 's1');
  const cevap = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p4'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(cevap.ok, false);
  assert.equal(cevap.engel, true);
  assert.match(cevap.uyari, /ruhsatlı değil/);
  assert.match(cevap.uyari, /uygun sayılmaz/);
  assert.equal(cevap.stokAyni, true);
  assert.equal(cikis.adet(store, 's1'), once);
  assert.equal(sonuc.cikis.defterDurum, 'onay bekliyor');
  assert.equal(sonuc.cikis.durum, 'bekliyor');
  assert.equal(sonuc.cikis.beyan, null);
  assert.equal(sonuc.cikis.bayiBayragi.tur, 'ruhsatsiz');
  const duzeltme = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(duzeltme.ok, true);
  assert.equal(sonuc.cikis.defterDurum, 'çiftçi onayladı');
  assert.equal(sonuc.cikis.bayiBayragi, null);
  assert.equal(cikis.adet(store, 's1'), once);
});

test('Biber, BİBER (Sera) ruhsatıyla onaylanmaz; birebir ve İ/ı onaylanır', async () => {
  const kat = [{
    ruhsatNo: '3712', ad: 'ARVİLMEC EC', durum: 'Ruhsatlı', karantina: false, ekBitkiler: [],
    kullanimlar: [kullanim('BİBER (Sera)', '10 gün', '25 ml/100 l su')],
  }, {
    ruhsatNo: '3800', ad: 'AÇIK BİBER', durum: 'Ruhsatlı', karantina: false, ekBitkiler: [],
    kullanimlar: [kullanim('biber', '7 gün', '20 ml/da')],
  }];
  const seraParseller = [
    { id: 'p3', name: 'Bağ Yeri', crop: 'Biber' },
    { id: 'ps', name: 'Sera', crop: 'Biber (Sera)' },
  ];
  const store = cikis.yeni([{ id: 's1', urun: 'ARVİLMEC EC', adet: 4 }]);
  const kayit = cikis.kaydet(store, {
    key: 'sera-1', bayi: '8680000000017', ciftci: '11111111110', parselId: 'p3', bitki: 'Biber',
    satirlar: [{ stokId: 's1', adet: 1, izin: true, doz: '25 ml/100 l su', phi: bku.parsePhi('10 gün'), ruhsatNo: '3712' }],
  });
  const token = await onay.tokenUret('sera-1', SECRET, SIMDI);
  const engel = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller: seraParseller, secilen: ['p3'], tarih: '2026-11-17', beyanKabul: true, katalog: kat,
  });
  assert.equal(engel.ok, false);
  assert.equal(engel.engel, true);
  assert.match(engel.uyari, /BİBER \(Sera\)/);
  assert.match(engel.uyari, /uygun sayılmaz/);
  assert.equal(engel.stokAyni, true);
  assert.equal(kayit.cikis.defterDurum, 'onay bekliyor');
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.equal((kayit.cikis.kullanilanJti || []).length, 0);
  const acikStore = cikis.yeni([{ id: 's1', urun: 'AÇIK BİBER', adet: 4 }]);
  const acikKayit = cikis.kaydet(acikStore, {
    key: 'acik-1', bayi: '8680000000017', ciftci: '11111111110', parselId: 'p3', bitki: 'Biber',
    satirlar: [{ stokId: 's1', adet: 1, izin: true, doz: '20 ml/da', phi: bku.parsePhi('7 gün'), ruhsatNo: '3800' }],
  });
  const acikToken = await onay.tokenUret('acik-1', SECRET, SIMDI);
  const buyuk = await onay.isle(acikStore, {
    token: acikToken, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller: seraParseller, secilen: ['p3'], tarih: '2026-11-17', beyanKabul: true, katalog: kat,
  });
  assert.equal(buyuk.ok, true);
  assert.equal(acikKayit.cikis.defterDurum, 'çiftçi onayladı');
  assert.equal(cikis.adet(acikStore, 's1'), 3);
  const seraStore = cikis.yeni([{ id: 's1', urun: 'ARVİLMEC EC', adet: 2 }]);
  cikis.kaydet(seraStore, {
    key: 'sera-2', bayi: '8680000000017', ciftci: '11111111110', parselId: 'ps', bitki: 'Biber (Sera)',
    satirlar: [{ stokId: 's1', adet: 1, izin: true, doz: '25 ml/100 l su', phi: bku.parsePhi('10 gün'), ruhsatNo: '3712' }],
  });
  const seraToken = await onay.tokenUret('sera-2', SECRET, SIMDI);
  const seraOnay = await onay.isle(seraStore, {
    token: seraToken, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller: seraParseller, secilen: ['ps'], tarih: '2026-11-17', beyanKabul: true, katalog: kat,
  });
  assert.equal(seraOnay.ok, true);
  assert.equal(cikis.adet(seraStore, 's1'), 1);
});

test('karantina ürünü onaylanamaz', async () => {
  const store = cikis.yeni([{ id: 's1', urun: 'KIRNAPP 400 SC', adet: 4 }]);
  const kayit = cikis.kaydet(store, {
    key: 'kar-1', bayi: '8680000000017', ciftci: '11111111110', parselId: 'p1', bitki: 'Domates',
    satirlar: [{ stokId: 's1', adet: 1, izin: true, doz: '10 ml/da', phi: bku.parsePhi('7 gün'), ruhsatNo: '11151' }],
  });
  const token = await onay.tokenUret('kar-1', SECRET, SIMDI);
  const cevap = await onay.isle(store, {
    token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.equal(cevap.ok, false);
  assert.equal(kayit.cikis.defterDurum, 'onay bekliyor');
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('süresi dolmuş veya bozuk bağlantı reddedilir', async () => {
  const { store, sonuc } = await hazir('sure-1', {});
  const kisa = await onay.tokenUret(sonuc.cikis.key, SECRET, SIMDI, -1);
  const dolmus = await onay.isle(store, {
    token: kisa, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.match(dolmus.neden, /süresi doldu/);
  assert.equal(dolmus.stokAyni, true);
  const bozuk = sonuc.cikis.bildirim.token.slice(0, -3) + (sonuc.cikis.bildirim.token.endsWith('aaa') ? 'bbb' : 'aaa');
  const imza = await onay.isle(store, {
    token: bozuk, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: true, katalog: katalog(),
  });
  assert.match(imza.neden, /imzası geçersiz/);
  assert.equal(sonuc.cikis.defterDurum, 'onay bekliyor');
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('beyan kutusu işaretlenmeden onay olmaz', async () => {
  const { store, sonuc } = await hazir('kutu-1', {});
  const cevap = await onay.isle(store, {
    token: sonuc.cikis.bildirim.token, secret: SECRET, simdi: SIMDI, karar: 'onay',
    parseller, secilen: ['p1'], tarih: '2026-11-17', beyanKabul: false, katalog: katalog(),
  });
  assert.equal(cevap.ok, false);
  assert.match(cevap.neden, /Beyan/);
  assert.equal(sonuc.cikis.defterDurum, 'onay bekliyor');
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('çıkış başına bir ileti; yeniden okutma göndermez', async () => {
  let eposta = 0;
  let panel = 0;
  const deps = {
    panel: async () => { panel += 1; },
    eposta: async (yuk) => {
      eposta += 1;
      assert.equal(yuk.konu_tipi, 'cikis');
      assert.match(yuk.alanlar.kalemler[0], /ÖRNEK A, ruhsat 1001, 2 adet/);
      assert.match(yuk.alanlar.kalemler[0], /7 gün/);
      assert.match(yuk.alanlar.onay_url, /onay=/);
    },
  };
  const store = cikis.yeni([{ id: 's1', urun: 'ÖRNEK A', adet: 5 }]);
  const ilk = await bildirim.cikisVeBildir(store, komut('tek-1'), ctx(), deps);
  const ikinci = await bildirim.cikisVeBildir(store, komut('tek-1'), ctx(), deps);
  assert.equal(eposta, 1);
  assert.equal(panel, 1);
  assert.equal(ikinci.tekrar, true);
  assert.equal(ikinci.bildirimTekrar, true);
  assert.equal(ikinci.stokDegisti, false);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.match(ilk.cikis.bildirim.mesaj, /onay isteğidir/);
  assert.match(ilk.cikis.bildirim.mesaj, /onay bekliyor/);
  assert.match(ilk.cikis.bildirim.mesaj, /Örnek Zirai İlaç Bayii/);
  assert.match(ilk.cikis.bildirim.mesaj, /üretici kayıt defterinize/);
  assert.match(ilk.cikis.bildirim.mesaj, /14 gün geçerlidir/);
  const yok = bildirim.metinOlustur({ bitki: 'Domates', satirlar: [{ urun: 'X', ruhsatNo: '1', adet: 1, doz: '1 ml/da', phi: bku.parsePhi('-') }] }, ctx());
  assert.match(yok.govde, /BKÜ bu kullanımda süre vermiyor/);
  const eksik = bildirim.metinOlustur({ bitki: 'Domates', satirlar: [{ urun: 'X', ruhsatNo: '1', adet: 1, doz: '1 ml/da', phi: bku.parsePhi('çekilemedi') }] }, ctx());
  assert.match(eksik.govde, /çekilemedi \/ eksik/);
});

test('e-posta hatası stoku geri almaz; yeniden deneme düşürmez', async () => {
  let eposta = 0;
  let panel = 0;
  const store = cikis.yeni([{ id: 's1', urun: 'ÖRNEK A', adet: 5 }]);
  const bozuk = {
    panel: async () => { panel += 1; },
    eposta: async () => { eposta += 1; throw new Error('ağ kapalı'); },
  };
  const ilk = await bildirim.cikisVeBildir(store, komut('hata-1'), ctx(), bozuk);
  assert.equal(ilk.stokDegisti, true);
  assert.equal(cikis.adet(store, 's1'), 3);
  assert.equal(ilk.bildirim.durum, 'hata');
  assert.equal(ilk.bildirim.eposta, 'hata');
  assert.equal(ilk.bildirim.panel, 'gonderildi');
  const kopya = await bildirim.cikisVeBildir(store, komut('hata-1'), ctx(), bozuk);
  assert.equal(kopya.stokDegisti, false);
  assert.equal(eposta, 1);
  assert.equal(panel, 1);
  const saglam = {
    panel: async () => { panel += 1; },
    eposta: async () => { eposta += 1; },
  };
  const yeniden = await bildirim.yenidenBildir(store, 'hata-1', ctx(), saglam);
  assert.equal(yeniden.stokDegisti, false);
  assert.equal(yeniden.bildirim.durum, 'gonderildi');
  assert.equal(eposta, 2);
  assert.equal(panel, 1);
  assert.equal(cikis.adet(store, 's1'), 3);
  const birDaha = await bildirim.yenidenBildir(store, 'hata-1', ctx(), saglam);
  assert.equal(birDaha.tekrar, true);
  assert.equal(eposta, 2);
  assert.equal(cikis.adet(store, 's1'), 3);
});

test('SMS sağlayıcısı bağlı değil; verilirse bir kez çağrılır', async () => {
  assert.equal(bildirim.smsArayuzu(), null);
  let sms = 0;
  const store = cikis.yeni([{ id: 's1', urun: 'ÖRNEK A', adet: 5 }]);
  const deps = { sms: async (m) => { sms += 1; assert.match(m.metin, /onay isteğidir/); } };
  await bildirim.cikisVeBildir(store, komut('sms-1'), ctx(), deps);
  await bildirim.cikisVeBildir(store, komut('sms-1'), ctx(), deps);
  assert.equal(sms, 1);
  assert.equal(cikis.adet(store, 's1'), 3);
});
