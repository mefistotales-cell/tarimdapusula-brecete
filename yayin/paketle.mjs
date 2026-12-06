/* site/ klasöründeki bütün dosyaları tek bir modüle (.derleme/varliklar.js) gömer; worker.js bunları sunar.
   Neden: Cloudflare'in dosya yükleme uçları geçici bir anahtar ister ve bu ortamdan kullanılamıyor.
   Worker kodu ise yalnızca hesap anahtarıyla yüklenebiliyor. Sınır sıkıştırılmış 3 MB; jpg/jpeg/webp görseller bu yüzden Workers KV'dedir (araclar/gorsel-kv.mjs). */
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fiyatVerisiniEkle } from './araclar/fiyat-veri-kumesi.mjs';
import { semayiTamamla } from './araclar/sema-tamamla.mjs';
import { KV_UZANTI, kvAnahtari, yukluAnahtarlar } from './araclar/gorsel-kv.mjs';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), 'site');
/* Borsa, hal ve fiyat geçmişini küçük bir dosyaya ayır: sayfadaki etkileşimli birimler (assets/js/cd-birimler.js)
   1 MB'lık icerik.json yerine bunu okur. Her yayında icerik.json'dan yeniden üretilir, elle düzenleme. */
{
  const ic = JSON.parse(readFileSync(join(kok, 'haber', 'icerik.json'), 'utf8'));
  const gecmis = JSON.parse(readFileSync(join(kok, 'haber', 'borsa-gecmis.json'), 'utf8'));
  writeFileSync(join(kok, 'haber', 'piyasa.json'), JSON.stringify({ aciklama: 'paketle.mjs icerik.json ve borsa-gecmis.json dosyalarından üretir; elle düzenleme.', borsa: ic.borsa || null, hal: ic.hal || null, gecmis: gecmis.kayitlar || [] }));
}
const { denetle } = await import('./denetim.mjs');
const sorunlar = denetle(kok);
if (sorunlar.length && process.env.DENETIM_ATLA !== '1') {
  console.error('YAYIN DURDURULDU: site/ canlıdaki SEO çalışmasını içermiyor.\n - ' + sorunlar.join('\n - ') + '\nAyrıntı: yayin/YAYIN.md. Bilerek atlamak için DENETIM_ATLA=1.');
  process.exit(1);
}
const TUR = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp'
};
const METIN = new Set(['.html', '.js', '.css', '.json', '.xml', '.txt', '.svg']);
/* HTML: fiyat tablosu Dataset'i eklenir, sonra kimlikle anılan kuruluş/site tanımları tamamlanır (araclar/sema-tamamla.mjs). */
const metniHazirla = (goreli, uz, metin) => uz === '.html' ? semayiTamamla(fiyatVerisiniEkle(goreli, metin)) : fiyatVerisiniEkle(goreli, metin);
const varliklar = {};
const kvYuklu = yukluAnahtarlar();
const kvEksik = [];
(function gez(klasor) {
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) { gez(yol); continue; }
    const goreli = '/' + yol.slice(kok.length + 1).split('\\').join('/');
    if (ad.startsWith('_')) continue; /* _headers gibi Pages dosyaları: kuralları worker.js'de */
    const uz = extname(ad).toLowerCase();
    const veri = readFileSync(yol);
    if (KV_UZANTI.has(uz)) { /* görsel KV'den sunulur; pakete yalnızca anahtarı girer */
      const k = kvAnahtari(veri);
      if (!kvYuklu.has(k)) kvEksik.push(goreli);
      varliklar[goreli] = { t: TUR[uz], k };
      continue;
    }
    varliklar[goreli] = METIN.has(uz) ? { t: TUR[uz], s: metniHazirla(goreli, uz, veri.toString('utf8')) } : { t: TUR[uz] || 'application/octet-stream', b: veri.toString('base64') };
  }
})(kok);
if (kvEksik.length) {
  console.error('YAYIN DURDURULDU: şu görseller Workers KV\'ye yüklenmemiş: ' + kvEksik.join(', ') + '\nÖnce: node araclar/gorsel-yukle.mjs');
  process.exit(1);
}
mkdirSync(join(dirname(kok), '.derleme'), { recursive: true });
writeFileSync(join(dirname(kok), '.derleme', 'varliklar.js'), 'export const VARLIKLAR = ' + JSON.stringify(varliklar) + ';\n');
console.log('paketlendi: ' + Object.keys(varliklar).length + ' dosya');
