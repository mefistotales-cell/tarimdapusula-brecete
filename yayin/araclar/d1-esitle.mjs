/* haber/icerik.json'daki yazıları D1'e (cukurovadefteri-db, yazilar tablosu) yazar; /api/ara bu tablodan arar.
   wrangler deploy'un build adımında çalışır. Anahtar yoksa ya da Cloudflare'e ulaşılamazsa uyarı verir, yayını DURDURMAZ
   (site yazıları yine icerik.json'dan gösterir; yalnızca arama eski kalır).
   Elle: CLOUDFLARE_API_TOKEN=proxy-injected node araclar/d1-esitle.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aramaMetni, normallestir } from '../functions/api/arama-ortak.js';
import { canliYazmaIzni } from './canli-yazma.mjs';

const HESAP = 'a48b67cc313c48d75bdcb3893d543a25';
const VT = 'e73f990f-5240-462f-a561-0d65dc323986';
const URL_ = `https://api.cloudflare.com/client/v4/accounts/${HESAP}/d1/database/${VT}/query`;
const ANAHTAR = process.env.CLOUDFLARE_API_TOKEN;
const kok = join(dirname(fileURLToPath(import.meta.url)), '..');

async function sorgu(sql, params) {
  const r = await fetch(URL_, { method: 'POST', headers: { 'Authorization': 'Bearer ' + ANAHTAR, 'Content-Type': 'application/json' }, body: JSON.stringify(params ? { sql, params } : { sql }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.success) throw new Error('D1 ' + r.status + ' ' + JSON.stringify(d.errors || '').slice(0, 200));
  return d.result[0].results;
}
const ALANLAR = ['id', 'tur', 'tarih', 'yer', 'etiket', 'kategori', 'baslik', 'ozet', 'govde', 'kaynaklar', 'dizi', 'yazar'];
const yaz = (v) => v == null ? null : (typeof v === 'string' ? v : JSON.stringify(v));

async function esitle() {
  const { yazilar } = JSON.parse(readFileSync(join(kok, 'site', 'haber', 'icerik.json'), 'utf8'));
  await sorgu(`CREATE TABLE IF NOT EXISTS yazilar (id TEXT PRIMARY KEY, tur TEXT, tarih TEXT, yer TEXT, etiket TEXT, kategori TEXT, baslik TEXT NOT NULL, ozet TEXT, govde TEXT, kaynaklar TEXT, dizi TEXT, yazar TEXT, kaynak_dosya TEXT, eklenme TEXT DEFAULT (datetime('now')), seo_baslik TEXT, ek TEXT, durum TEXT, arama TEXT, baslik_arama TEXT)`);
  const sutunlar = new Set((await sorgu('PRAGMA table_info(yazilar)')).map((s) => s.name));
  for (const s of ['seo_baslik', 'ek', 'durum', 'arama', 'baslik_arama']) if (!sutunlar.has(s)) await sorgu(`ALTER TABLE yazilar ADD COLUMN ${s} TEXT`);
  const sql = `INSERT OR REPLACE INTO yazilar (${ALANLAR.join(',')},seo_baslik,ek,kaynak_dosya,durum,arama,baslik_arama) VALUES (${Array(18).fill('?').join(',')})`;
  const kuyruk = [...yazilar];
  let hata = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let y; (y = kuyruk.shift());) {
      const ek = Object.fromEntries(Object.entries(y).filter(([k]) => !ALANLAR.includes(k) && k !== 'seoBaslik'));
      const p = [...ALANLAR.map((a) => yaz(y[a])), y.seoBaslik || null, Object.keys(ek).length ? JSON.stringify(ek) : null,
        'tarimdapusula-brecete/yayin/site/haber/icerik.json', 'yayinda', aramaMetni(y), normallestir(y.seoBaslik ? y.baslik + ' ' + y.seoBaslik : y.baslik)];
      try { await sorgu(sql, p); } catch (e) { hata++; if (hata <= 3) console.warn('d1-esitle: ' + y.id + ': ' + e.message); }
    }
  }));
  /* icerik.json'dan çıkarılan bir yazı aramada görünmesin (silinmez, durumu değişir). */
  const kimlikler = new Set(yazilar.map((y) => y.id));
  const vt = await sorgu("SELECT id FROM yazilar WHERE durum = 'yayinda'");
  for (const { id } of vt) if (!kimlikler.has(id)) await sorgu("UPDATE yazilar SET durum = 'sitede-yok' WHERE id = ?", [id]);
  console.log(`d1-esitle: ${yazilar.length - hata}/${yazilar.length} yazı D1'de` + (hata ? ` (${hata} hata)` : ''));
}

const izin = canliYazmaIzni();
if (!izin.izin) console.warn('d1-esitle: ' + izin.neden + '; D1 eşitlenmedi.');
else if (!ANAHTAR) console.warn('d1-esitle: CLOUDFLARE_API_TOKEN yok, D1 eşitlenmedi (arama eski verilerle çalışır).');
else await esitle().catch((e) => console.warn('d1-esitle: eşitlenemedi, yayın sürüyor: ' + e.message));
