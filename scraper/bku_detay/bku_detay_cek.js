/* BKÜ ruhsat listesi + ruhsat detay (bitki / zararlı / doz / hasat arası süre) toplayıcı.
   Yalnızca herkese açık sayfalar (BKURuhsat/Index, BKURuhsat/Details/<id>) gerçek bir tarayıcıyla,
   ziyaretçi gibi gezilir; sayfaların kendi yüklediği tablo verisi okunur. Giriş, doğrulama kodu atlatma yok.
   Nazik: her sayfa arasında >= 1 sn bekleme, hatada artan bekleme, art arda çok hata veya engel belirtisinde durur.
   İlerleme diske yazılır, yeniden çalıştırınca kaldığı yerden devam eder.
   Kullanım: node bku_detay_cek.js liste | detay   (ortam: CIKTI=klasör, EXE=chromium yolu) */
const { chromium } = require('playwright-core');
const fs = require('fs'), path = require('path');
const OUT = process.env.CIKTI || __dirname;
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://bku.tarimorman.gov.tr';
const istenenBekle = Number(process.env.BEKLE_MS || 1000);
const BEKLE = Number.isFinite(istenenBekle) ? Math.max(1000, istenenBekle) : 1000;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => { const s = new Date().toISOString() + ' ' + a.join(' '); console.log(s); fs.appendFileSync(path.join(OUT, 'gunluk.txt'), s + '\n'); };

async function tarayici() {
  const exe = process.env.EXE || (fs.existsSync(path.join(OUT, 'exe.txt')) ? fs.readFileSync(path.join(OUT, 'exe.txt'), 'utf8').trim() : undefined);
  const b = await chromium.launch({ executablePath: exe });
  const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) TarimPusula-katalog/1.0 (+https://www.cukurovadefteri.com)' });
  await ctx.route('**/*', r => ['image', 'font', 'media'].includes(r.request().resourceType()) ? r.abort() : r.continue());
  return { b, ctx };
}
function engelMi(status, text) {
  return status === 403 || status === 429 || /captcha|robot|erişim engellendi|access denied/i.test(text || '');
}

// Tablonun "Sonraki" (>) düğmesine görünür olanı bularak tıklar; bulamazsa sayfanın kendi tablo bileşeniyle ileri geçer.
async function sonraki(p, sel) {
  const loc = p.locator('.paginate_button.next:visible, li.next:visible a, a:text-is(">"):visible').first();
  if (await loc.count()) { await loc.click({ timeout: 10000 }); }
  else { await p.evaluate(s => { const t = s ? jQuery(s) : jQuery('table.dataTable').last(); t.DataTable().page('next').draw('page'); }, sel); }
}

function tamlikKontrol(rows, toplam) {
  if (!Number.isInteger(toplam) || toplam < 0 || !Array.isArray(rows) ||
      rows.length !== toplam || rows.some(r => r.id === undefined || r.id === null) ||
      new Set(rows.map(r => String(r.id))).size !== rows.length) {
    throw new Error('Eksik veya yinelenen kayıt: beklenen ' + toplam + ', alınan ' + (rows && rows.length));
  }
}

async function liste() {
  const { b, ctx } = await tarayici();
  const p = await ctx.newPage();
  const sayfalar = {};
  p.on('response', async r => {
    if (!r.url().includes('/BKURuhsat/RuhsatIndeksGetir')) return;
    try { const j = await r.json(); const st = new URL(r.url()).searchParams.get('start'); sayfalar[st] = j; } catch (e) {}
  });
  await p.goto(BASE + '/BKURuhsat/Index', { waitUntil: 'networkidle', timeout: 90000 });
  await p.selectOption('select[name="tablo_length"]', '100');
  await p.waitForLoadState('networkidle'); await sleep(BEKLE);
  let toplam = null;
  for (let i = 0; i < 200; i++) {
    const st = String(i * 100);
    for (let t = 0; t < 30 && !sayfalar[st]; t++) await sleep(500);
    if (!sayfalar[st]) { log('liste: sayfa gelmedi', st); break; }
    toplam = sayfalar[st].recordsTotal;
    log('liste: start', st, 'kayıt', sayfalar[st].data.length, '/', toplam);
    if ((i + 1) * 100 >= toplam) break;
    await sleep(BEKLE);
    await sonraki(p, '#tablo');
    await p.waitForLoadState('networkidle');
  }
  const hepsi = Object.keys(sayfalar).sort((a, b) => a - b).flatMap(k => sayfalar[k].data);
  const tekil = Object.values(Object.fromEntries(hepsi.map(x => [x.id, x])));
  try { tamlikKontrol(tekil, toplam); } catch (e) { await b.close(); throw e; }
  fs.writeFileSync(path.join(OUT, 'liste.json'), JSON.stringify({ toplam, alindi: tekil.length, tarih: new Date().toISOString(), kayitlar: tekil }));
  log('liste bitti:', tekil.length, '/', toplam);
  await b.close();
}

async function detay() {
  const kaynakListe = JSON.parse(fs.readFileSync(path.join(OUT, 'liste.json'), 'utf8'));
  const L = kaynakListe.kayitlar;
  tamlikKontrol(L, kaynakListe.toplam);
  const dir = path.join(OUT, 'detay'); fs.mkdirSync(dir, { recursive: true });
  let { b, ctx } = await tarayici();
  let p = await ctx.newPage();
  let ardisikHata = 0, yapilan = 0;
  for (const k of L) {
    const f = path.join(dir, k.id + '.json');
    if (fs.existsSync(f)) continue;
    const tav = {};
    const h = async r => {
      if (!r.url().includes('/BKURuhsat/RuhsataAitPublicTavsiyeleriGetir')) return;
      try { const j = await r.json(); tav[new URL(r.url()).searchParams.get('start') + '|' + new URL(r.url()).searchParams.get('length')] = j; } catch (e) {}
    };
    p.on('response', h);
    try {
      const resp = await p.goto(BASE + '/BKURuhsat/Details/' + k.id, { waitUntil: 'networkidle', timeout: 60000 });
      const st = resp ? resp.status() : 0;
      const body = await p.innerText('body').catch(() => '');
      if (engelMi(st, body)) { log('ENGEL belirtisi, durduruldu. id', k.id, 'durum', st); fs.writeFileSync(path.join(OUT, 'ENGEL.txt'), 'id ' + k.id + ' durum ' + st); process.exitCode = 1; break; }
      if (st >= 400) throw new Error('HTTP ' + st);
      for (let t = 0; t < 20 && !Object.keys(tav).length; t++) await sleep(300);
      let ilk = Object.values(tav)[0];
      if (!ilk) throw new Error('tavsiye tablosu gelmedi');
      let rows = [];
      if (ilk.recordsTotal > ilk.data.length) {
        // sayfa boyutunu 100 yap, gerekirse sonraki sayfalara geç
        for (const key of Object.keys(tav)) delete tav[key];
        await sleep(BEKLE);
        await p.selectOption('select[name$="_length"]', '100');
        await p.waitForLoadState('networkidle');
        for (let t = 0; t < 20 && !Object.keys(tav).length; t++) await sleep(300);
        let sayfa = 0;
        while (true) {
          const cur = tav[(sayfa * 100) + '|100'];
          if (!cur) { for (let t = 0; t < 20 && !tav[(sayfa * 100) + '|100']; t++) await sleep(300); }
          const c = tav[(sayfa * 100) + '|100'];
          if (!c) throw new Error('sayfa ' + sayfa + ' gelmedi');
          rows.push(...c.data);
          if ((sayfa + 1) * 100 >= c.recordsTotal) break;
          sayfa++; await sleep(BEKLE);
          await sonraki(p, null);
          await p.waitForLoadState('networkidle');
        }
      } else rows = ilk.data;
      tamlikKontrol(rows, ilk.recordsTotal);
      const bas = await p.$$eval('table tr', trs => trs.map(tr => Array.from(tr.children).map(td => td.innerText.trim())).filter(r => r.length === 2)).catch(() => []);
      const bilgi = Object.fromEntries(bas);
      fs.writeFileSync(f, JSON.stringify({ id: k.id, ruhsatNo: k.ruhsatNo, durum: k.itsRuhsatDurum, bilgi, toplam: rows.length, satirlar: rows }));
      ardisikHata = 0; yapilan++;
      if (yapilan % 50 === 0) log('detay:', yapilan, 'yeni; son id', k.id);
    } catch (e) {
      process.exitCode = 1;
      ardisikHata++;
      log('hata id', k.id, String(e.message || e).slice(0, 150), 'ardışık', ardisikHata);
      if (ardisikHata >= 8) { log('çok hata, durduruldu'); break; }
      await sleep(Math.min(120000, 5000 * Math.pow(2, ardisikHata - 1)));
      try { await b.close(); } catch (x) {}
      ({ b, ctx } = await tarayici()); p = await ctx.newPage();
      continue;
    } finally { p.off('response', h); }
    await sleep(BEKLE);
  }
  log('detay döngüsü bitti; bu çalıştırmada', yapilan);
  await b.close();
}

(process.argv[2] === 'liste' ? liste : detay)().catch(e => { log('ölümcül', e.stack || e); process.exit(1); });
