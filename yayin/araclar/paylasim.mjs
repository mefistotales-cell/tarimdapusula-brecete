// Programlar arası işlenmiş bilgi paylaşımı: yayin/site/paylasim.json
// Sözleşme ayasiz-erken-uyari/config/paylasim.json ile aynıdır: üretim anı, dosya başına şema sürümü, tür,
// içeriğin son değiştiği an, sha256 ve boyut. Ayaz (ve ileride onaylanırsa AgroEngine) bu dosyaya bakarak
// sitenin işlenmiş çıktılarını gerektiğinde salt okunur çeker. Site başka programın koduna yazmaz.
// Kullanım: node yayin/araclar/paylasim.mjs   (yalnız işlenecek değişiklik varken çağrılır)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const YOL = 'yayin/site/paylasim.json';
export const URETILEN = [
  { yol: 'yayin/site/ayaz/gunluk.json', tur: 'tahmin', sema: 1, aciklama: 'Ayaz don ve kuraklık bülteni (yayımlanan)' },
  { yol: 'yayin/site/ayaz/uyari/liste.json', tur: 'tahmin', sema: 1, aciklama: 'Ayaz uyarı sayfaları listesi' },
  { yol: 'yayin/site/haber/hal.json', tur: 'fiyat', sema: 1, aciklama: 'Hal fiyatları' },
  { yol: 'yayin/site/haber/adana-hal.json', tur: 'fiyat', sema: 1, aciklama: 'Adana hal fiyatları' },
  { yol: 'yayin/site/haber/piyasa.json', tur: 'fiyat', sema: 1, aciklama: 'Borsa ve piyasa fiyatları' },
  { yol: 'yayin/site/haber/borsa-gecmis.json', tur: 'fiyat', sema: 1, aciklama: 'Borsa fiyat geçmişi' },
];

const dk = (d) => d.toISOString().slice(0, 16) + 'Z';

export function manifestYaz(kok = KOK, simdi = new Date()) {
  const yolM = join(kok, YOL);
  const eski = {};
  if (existsSync(yolM)) for (const d of JSON.parse(readFileSync(yolM, 'utf8')).dosyalar || []) eski[d.yol] = d;
  const dosyalar = [];
  for (const u of URETILEN) {
    const y = join(kok, u.yol);
    if (!existsSync(y)) continue;
    const b = readFileSync(y);
    const h = createHash('sha256').update(b).digest('hex');
    const once = eski[u.yol];
    dosyalar.push({ ...u, degisti: once && once.sha256 === h ? once.degisti : dk(simdi), sha256: h, boyut: b.length });
  }
  const m = { surum: 1, uretici: 'site', uretim: dk(simdi), dosyalar };
  writeFileSync(yolM, JSON.stringify(m, null, 1) + '\n');
  return m;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const m = manifestYaz();
  console.log(`paylasim.json: ${m.dosyalar.length} dosya`);
}
