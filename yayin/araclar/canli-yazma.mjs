/* Canlı Cloudflare verisine (Workers KV GORSEL, D1 DB) yazan derleme betiklerinin ortak koruması.

   Cloudflare Workers Builds her kurulumda WORKERS_CI=1 ve WORKERS_CI_BRANCH=<dal> verir. Önizleme (main dışı dal)
   kurulumu canlı KV ve D1'e yazmamalı: d1-esitle o daldaki yazıları canlı veritabanına yazar ve dalda olmayanları
   "sitede-yok" yapar; gorsel-yukle canlı KV'ye ekler. Bu yüzden Workers Builds içinde yalnız main dalı yazabilir;
   dal adı yoksa ya da okunamıyorsa yazılmaz (güvenli taraf).
   Workers Builds dışında (README'deki elle `wrangler deploy`) davranış değişmez. */

export const CANLI_DAL = 'main';

/** {izin: boolean, neden: string} — ortam değişkenleri verilmezse process.env okunur. */
export function canliYazmaIzni(ortam = process.env) {
  if (ortam.WORKERS_CI !== '1') return { izin: true, neden: 'Workers Builds dışında (elle yayın)' };
  const dal = (ortam.WORKERS_CI_BRANCH || '').trim();
  if (dal === CANLI_DAL) return { izin: true, neden: 'Workers Builds, dal ' + CANLI_DAL };
  return { izin: false, neden: 'Workers Builds, dal ' + (dal ? '"' + dal + '"' : 'bilinmiyor') + ': canlı KV ve D1\'e yazılmaz' };
}
