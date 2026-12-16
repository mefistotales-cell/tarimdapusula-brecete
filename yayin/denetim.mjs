/* Yayın öncesi denetim: site/ klasörü canlıdaki SEO çalışmasını içermiyorsa paketlemeyi durdurur.
   Neden: haber-seo/uret.js canlı siteyi üreten sürümden eskidir; bütün siteye çalıştırılırsa
   SSS bölümlerini, şehir hal sayfalarını ve başlıkları geri alır. Bu denetim o sürümün yayına çıkmasını engeller.
   Bilerek atlamak için: DENETIM_ATLA=1 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function denetle(kok) {
  const hata = [];
  const oku = (p) => { try { return readFileSync(join(kok, p), 'utf8'); } catch { hata.push('eksik dosya: ' + p); return ''; } };
  for (const p of ['borsa/soya.html', 'haller.html', 'hal/mersin.html', 'hal/adana.html', 'hal/antalya.html', 'hal/izmir.html', 'hal/ankara.html', 'araclar/donum-maliyet-hesaplama.html', 'rehber'])
    if (!existsSync(join(kok, p))) hata.push('eksik: ' + p);
  for (const p of ['borsa/bugday.html', 'borsa/misir.html', 'borsa/arpa.html', 'borsa/pamuk.html', 'borsa/soya.html', 'hal/mersin.html', 'hal/adana.html', 'hal/antalya.html', 'hal/izmir.html', 'hal/ankara.html', 'araclar/donum-maliyet-hesaplama.html'])
    if (existsSync(join(kok, p)) && !oku(p).includes('"FAQPage"')) hata.push('SSS (FAQPage) silinmiş: ' + p);
  const sm = oku('sitemap.xml');
  for (const u of ['/borsa/soya.html', '/hal/mersin.html', '/araclar/donum-maliyet-hesaplama.html']) if (!sm.includes(u)) hata.push('sitemap.xml içinde yok: ' + u);
  let yazi = 0; try { yazi = JSON.parse(oku('haber/icerik.json')).yazilar.length; } catch { hata.push('icerik.json okunamadı'); }
  if (yazi < 160) hata.push('icerik.json yalnızca ' + yazi + ' yazı içeriyor (en az 160 olmalı): yazılar silinmiş olabilir');
  for (const p of ['index.html', 'borsa.html', 'haller.html', 'borsa/bugday.html', 'borsa/misir.html', 'hal/mersin.html', 'hal/adana.html']) {
    const t = (oku(p).match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    if (t.replace(/&amp;/g, '&').length > 60) hata.push('başlık 60 karakteri aşıyor: ' + p + ' (' + t + ')');
  }
  return hata;
}
