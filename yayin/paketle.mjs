/* site/ klasöründeki bütün dosyaları tek bir modüle (.derleme/varliklar.js) gömer; worker.js bunları sunar.
   Neden: Cloudflare'in dosya yükleme uçları geçici bir anahtar ister ve bu ortamdan kullanılamıyor.
   Worker kodu ise yalnızca hesap anahtarıyla yüklenebiliyor. Site sıkıştırılmış hâliyle ~1 MB (sınır 3 MB). */
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fiyatVerisiniEkle } from './araclar/fiyat-veri-kumesi.mjs';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), 'site');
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
const varliklar = {};
(function gez(klasor) {
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) { gez(yol); continue; }
    const goreli = '/' + yol.slice(kok.length + 1).split('\\').join('/');
    if (ad.startsWith('_')) continue; /* _headers gibi Pages dosyaları: kuralları worker.js'de */
    const uz = extname(ad).toLowerCase();
    const veri = readFileSync(yol);
    varliklar[goreli] = METIN.has(uz) ? { t: TUR[uz], s: fiyatVerisiniEkle(goreli, veri.toString('utf8')) } : { t: TUR[uz] || 'application/octet-stream', b: veri.toString('base64') };
  }
})(kok);
mkdirSync(join(dirname(kok), '.derleme'), { recursive: true });
writeFileSync(join(dirname(kok), '.derleme', 'varliklar.js'), 'export const VARLIKLAR = ' + JSON.stringify(varliklar) + ';\n');
console.log('paketlendi: ' + Object.keys(varliklar).length + ' dosya');
