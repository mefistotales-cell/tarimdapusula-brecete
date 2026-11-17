/* BKÜ ruhsat süzgeci, bekleme süresi ve stok adı eşleştirmesi.
 * Uygunluk yalnızca BKÜ kullanım satırından gelir. Model sırayı değiştirebilir,
 * listeye ürün ekleyemez. LLM kapalıyken deterministik eşleştirme yeterlidir.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TPBku = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const YOK = 'BKÜ bu kullanımda süre vermiyor';
  const EKSIK = 'çekilemedi / eksik';
  const KARANTINA = new Set(['11151', '11246']);
  const FORM = new Set(['ec','sc','wg','wp','sl','od','sg','ds','fs','df','cs','se','ew','me','sp','wsg','wdg','of','tb','dp','ul','al','ls','zc','rb','dc','cb','ol','ws','st','hn','gl','cf']);
  const BIRIM = new Set(['lt','l','ml','kg','g','cc','li','litre','adet','gr']);
  const GURULTU = new Set(['tr','tur','bot','btl','hpe','gf','btlhpe','box','pet','hdpe']);

  function fold(s) {
    return String(s ?? '')
      .replace(/İ/g, 'i').replace(/I/g, 'ı')
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .normalize('NFD')
      .replace(/\p{M}/gu, '');
  }

  function parsePhi(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
      return { durum: 'sayi', gun: raw, metin: String(raw) + ' gün' };
    }
    if (raw == null) return { durum: 'yok', gun: null, metin: YOK };
    const s = String(raw).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (s === '' || /^[-–—]+$/.test(s)) return { durum: 'yok', gun: null, metin: YOK };
    const f = fold(s);
    if (f.includes('cekilemedi') || f === 'eksik') return { durum: 'eksik', gun: null, metin: EKSIK };
    const tek = s.match(/^(\d+)\s*(?:gün|gun)?$/i);
    if (tek) return { durum: 'sayi', gun: Number(tek[1]), metin: tek[1] + ' gün' };
    if (/\d/.test(s)) return { durum: 'metin', gun: null, metin: s };
    return { durum: 'eksik', gun: null, metin: EKSIK };
  }

  function bitkiParca(s) {
    const kosullar = [];
    const govde = String(s ?? '').replace(/\(([^)]*)\)/g, (_, ic) => {
      const k = fold(ic).replace(/[^a-z0-9]+/g, ' ').trim();
      if (k) kosullar.push(k);
      return ' ';
    });
    kosullar.sort();
    return {
      taban: fold(govde).replace(/[^a-z0-9]+/g, ' ').trim(),
      kosul: kosullar.join('|'),
    };
  }

  function bitkiUyar(parsel, bkuBitki) {
    const a = bitkiParca(parsel);
    const b = bitkiParca(bkuBitki);
    if (!a.taban || !b.taban) return { uyar: false, kosul: null, ayrim: 'yok' };
    if (a.taban !== b.taban) return { uyar: false, kosul: null, ayrim: 'bitki' };
    if (a.kosul !== b.kosul) return { uyar: false, kosul: String(bkuBitki ?? '').trim() || null, ayrim: 'kosul' };
    return { uyar: true, kosul: null, ayrim: 'tam' };
  }

  function karantinaMi(ruhsat, ad) {
    if (KARANTINA.has(String(ruhsat ?? '').trim())) return true;
    const n = fold(ad);
    if (n.includes('kirnapp') && n.includes('400')) return true;
    if (n.includes('albedo') && n.includes('hektas')) return true;
    return false;
  }

  function coz(ad) {
    let s = fold(ad).replace(/[®™']/g, '');
    s = s.replace(/\([^)]*\)/g, ' ');
    s = s.replace(/(\d)([a-z])/g, '$1 $2').replace(/([a-z])(\d)/g, '$1 $2');
    s = s.replace(/\b\d+\s*x\s*\d+(?:[.,]\d+)?\b/g, ' ');
    s = s.replace(/\b(?:kg|gr|lt|cc)\s*\d+\b/g, ' ');
    s = s.replace(/\b\d+(?:[.,]\d+)?\s*(?:lt|l|ml|kg|gr|g|cc|li|litre|adet)\b/g, ' ');
    const parts = s.split(/[^a-z0-9]+/).filter(Boolean);
    const form = [];
    const conc = [];
    const name = [];
    parts.forEach((p, i) => {
      if (FORM.has(p)) { form.push(p); return; }
      if (BIRIM.has(p)) return;
      if (/^\d+$/.test(p)) {
        const once = parts[i - 1];
        const sonra = parts[i + 1];
        if ((sonra && FORM.has(sonra)) || (once && FORM.has(once))) {
          conc.push(p.length >= 3 ? p : String(Number(p)));
        }
        return;
      }
      if (p.length > 1 && !GURULTU.has(p)) name.push(p);
    });
    return { form: [...new Set(form)], conc: [...new Set(conc)], name: [...new Set(name)] };
  }

  function jaccard(a, b) {
    const A = new Set(a);
    const B = new Set(b);
    if (!A.size || !B.size) return 0;
    let ortak = 0;
    for (const x of A) if (B.has(x)) ortak++;
    return ortak / (A.size + B.size - ortak);
  }

  function formKodlari(urun, cozulmus) {
    const kodlar = new Set(cozulmus.form);
    const alan = fold(urun.formulasyon || '').split(/[^a-z0-9]+/).filter(Boolean)[0];
    if (alan && alan.length <= 5) kodlar.add(alan);
    return [...kodlar];
  }

  function puanla(stokAdi, urun) {
    const a = coz(stokAdi);
    const b = coz(urun.ad);
    const formB = formKodlari(urun, b);
    let score = jaccard(a.name, b.name);
    if (!score) return { score: 0, formCelis: false, concCelis: false };
    let formCelis = false;
    let concCelis = false;
    if (a.form.length && formB.length) {
      if (a.form.some(f => formB.includes(f))) score += 0.12;
      else { score -= 0.4; formCelis = true; }
    }
    if (a.conc.length && b.conc.length) {
      if (a.conc.some(c => b.conc.includes(c))) score += 0.1;
      else { score -= 0.35; concCelis = true; }
    }
    const marka = a.name.slice().sort((x, y) => y.length - x.length)[0];
    if (marka && !b.name.includes(marka)) score *= 0.35;
    return { score: Math.max(0, Math.min(1, score)), formCelis, concCelis };
  }

  function adaylariSirala(stokAdi, katalog) {
    return katalog.map(urun => {
      const p = puanla(stokAdi, urun);
      return { ruhsatNo: String(urun.ruhsatNo), ad: urun.ad, score: p.score, formCelis: p.formCelis, concCelis: p.concCelis };
    }).filter(a => a.score > 0).sort((a, b) => b.score - a.score || a.ruhsatNo.localeCompare(b.ruhsatNo, 'tr'));
  }

  function bagla(stok, katalog) {
    const byNo = new Map(katalog.map(u => [String(u.ruhsatNo), u]));
    return stok.map(item => {
      const yazili = String(item.ruhsatNo || '').trim();
      if (yazili && byNo.has(yazili)) {
        const u = byNo.get(yazili);
        return { stokId: item.id, karar: 'yuksek', ruhsatNo: yazili, adaylar: [{ ruhsatNo: yazili, ad: u.ad, score: 1, formCelis: false, concCelis: false }] };
      }
      const sirali = adaylariSirala(item.urun, katalog);
      const uygun = sirali.filter(a => a.score >= 0.55);
      const best = uygun[0];
      const ikinci = uygun[1];
      if (!best) return { stokId: item.id, karar: 'yok', ruhsatNo: null, adaylar: sirali.slice(0, 3) };
      const tek = !ikinci || ikinci.score <= best.score - 0.12;
      const temiz = !best.formCelis && !best.concCelis;
      if (best.score >= 0.82 && tek && temiz) {
        return { stokId: item.id, karar: 'yuksek', ruhsatNo: best.ruhsatNo, adaylar: uygun.slice(0, 3) };
      }
      return { stokId: item.id, karar: 'onay', ruhsatNo: null, adaylar: uygun.slice(0, 3) };
    });
  }

  function onayla(bag, ruhsatNo) {
    const no = String(ruhsatNo);
    const aday = (bag.adaylar || []).find(a => a.ruhsatNo === no);
    if (!aday) throw new Error('Bu ruhsat, stok adı için aday değil.');
    return { ...bag, karar: 'onaylandi', ruhsatNo: no };
  }

  function oner({ stok, katalog, baglar, bitki }) {
    const byNo = new Map(katalog.map(u => [String(u.ruhsatNo), u]));
    const byBag = new Map(baglar.map(b => [b.stokId, b]));
    const onerilen = [];
    const uygunsuz = [];
    const karantina = [];
    const onayBekleyen = [];
    for (const item of stok) {
      const bag = byBag.get(item.id);
      if (!bag || bag.karar === 'yok' || !bag.ruhsatNo) {
        if (bag && bag.karar === 'onay') onayBekleyen.push({ stokId: item.id, urun: item.urun, adaylar: bag.adaylar });
        continue;
      }
      const product = byNo.get(String(bag.ruhsatNo));
      if (!product) continue;
      const ozet = { stokId: item.id, urun: item.urun, adet: item.adet, ruhsatNo: String(product.ruhsatNo), urunAdi: product.ad, etken: product.etken, firma: product.firma, formulasyon: product.formulasyon, karantina: !!(product.karantina || karantinaMi(product.ruhsatNo, product.ad)) };
      if (ozet.karantina || product.durum !== 'Ruhsatlı') {
        karantina.push({ ...ozet, neden: product.durum !== 'Ruhsatlı' ? 'Ruhsatlı değil.' : 'Kayıt karantinada; önerilmez.' });
        continue;
      }
      const kullanimlar = (product.kullanimlar || []).filter(u => u.kaynak === 'BKÜ' && bitkiUyar(bitki, u.bitki).uyar && String(u.doz || '').trim() && u.phi && u.phi.durum !== 'eksik').map(u => ({ bitki: u.bitki, zararli: u.zararli || '', doz: String(u.doz).trim(), phi: u.phi, kaynak: 'BKÜ', kosul: bitkiUyar(bitki, u.bitki).kosul }));
      if (!kullanimlar.length) {
        const ek = (product.ekBitkiler || []).some(e => bitkiUyar(bitki, e.bitki).uyar);
        uygunsuz.push({ ...ozet, neden: ek ? 'Bu bitki yalnızca ek kaynakta geçiyor; ruhsat sayılmaz.' : 'Bu bitki için BKÜ kullanımı yok.' });
        continue;
      }
      onerilen.push({ ...ozet, kullanimlar, ekBitkiler: product.ekBitkiler || [] });
    }
    onerilen.sort((a, b) => (b.adet - a.adet) || a.urunAdi.localeCompare(b.urunAdi, 'tr'));
    return { onerilen, uygunsuz, karantina, onayBekleyen };
  }

  async function sirala(liste, opts) {
    const base = liste.slice();
    if (!opts || typeof opts.llm !== 'function') return base;
    let order = [];
    try { order = (await opts.llm(base.map(s => ({ id: s.stokId, ruhsatNo: s.ruhsatNo })))) || []; }
    catch { return base; }
    const used = new Set();
    const out = [];
    for (const id of order) {
      const key = typeof id === 'object' && id ? (id.stokId || id.ruhsatNo) : String(id);
      const found = base.find(s => !used.has(s.stokId) && (s.stokId === key || s.ruhsatNo === key));
      if (found) { out.push(found); used.add(found.stokId); }
    }
    for (const s of base) if (!used.has(s.stokId)) out.push(s);
    return out;
  }

  function csvHucreler(line) {
    const out = [];
    let cur = '';
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) {
        if (c === '"') {
          if (line[i + 1] === '"') { cur += '"'; i++; }
          else q = false;
        } else cur += c;
      } else if (c === '"') q = true;
      else if (c === ';') { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out.map(h => h.trim());
  }

  function liste(hucre) {
    const s = String(hucre ?? '').trim();
    if (!s) return [];
    if (s.includes(' | ')) return s.split(' | ').map(x => x.trim());
    if (s.includes('\n')) return s.split(/\n+/).map(x => x.trim()).filter(Boolean);
    return [s];
  }

  function bkuKaynagi(k) {
    const f = fold(k);
    if (!f) return true;
    return f === 'bku' || f.includes('bku');
  }

  function csvOku(text) {
    const lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
    if (!lines.length) return [];
    const baslik = csvHucreler(lines[0]);
    const idx = ad => baslik.findIndex(h => fold(h) === fold(ad));
    const col = {
      ad: idx('Ürün adı'), ruhsat: idx('Ruhsat no'), etken: idx('Etken madde'), firma: idx('Ruhsat sahibi firma'),
      form: idx('Formülasyon'), tarih: idx('Ruhsat tarihi'), durum: idx('Durum'), sayfa: idx('BKÜ sayfası'),
      bitki: idx('Bitkiler'), zararli: idx('Zararlılar'), doz: idx('Doz'), phi: idx('Hasat öncesi bekleme'),
      kaynak: idx('Kaynak'), cakis: idx('Çakışma'),
    };
    return lines.slice(1).map(line => {
      const c = csvHucreler(line);
      const al = i => i >= 0 ? (c[i] || '') : '';
      const bitkiler = liste(al(col.bitki));
      const zararlar = liste(al(col.zararli));
      const dozlar = liste(al(col.doz));
      const philer = liste(al(col.phi));
      const kaynaklar = liste(al(col.kaynak));
      const kullanimlar = [];
      const ekBitkiler = [];
      bitkiler.forEach((bitki, i) => {
        const kaynak = kaynaklar.length ? (kaynaklar[i] ?? kaynaklar[0]) : 'BKÜ';
        if (!bkuKaynagi(kaynak)) { ekBitkiler.push({ bitki, kaynak }); return; }
        const phiRaw = i < philer.length ? philer[i] : null;
        kullanimlar.push({
          bitki, zararli: zararlar[i] || '', doz: i < dozlar.length ? dozlar[i] : '',
          phiRaw, phi: i < philer.length ? parsePhi(philer[i]) : { durum: 'eksik', gun: null, metin: EKSIK },
          kaynak: 'BKÜ',
        });
      });
      for (const bitki of liste(al(col.cakis))) {
        if (!kullanimlar.some(u => bitkiUyar(bitki, u.bitki).uyar)) ekBitkiler.push({ bitki, kaynak: 'Çakışma' });
      }
      const ruhsatNo = al(col.ruhsat);
      const ad = al(col.ad);
      return {
        ruhsatNo, ad, etken: al(col.etken), firma: al(col.firma), formulasyon: al(col.form),
        tarih: al(col.tarih), durum: al(col.durum) || 'Ruhsatlı', sayfa: al(col.sayfa),
        karantina: karantinaMi(ruhsatNo, ad), kullanimlar, ekBitkiler,
      };
    }).filter(p => p.ruhsatNo && p.ad);
  }

  return Object.freeze({
    YOK, EKSIK, KARANTINA, parsePhi, bitkiUyar, karantinaMi, bagla, onayla, oner, sirala, csvOku, fold,
  });
});
