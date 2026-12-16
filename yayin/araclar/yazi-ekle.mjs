#!/usr/bin/env node
/* Yeni yazıları siteye güvenle ekler. haber-seo/uret.js'yi geçici klasöre çalıştırır ve YALNIZCA yeni yazıların
   sayfalarını (ve varsa paylaşım görsellerini) alır; sitenin geri kalanına dokunmaz.
   Kullanım: node yayin/araclar/yazi-ekle.mjs <yeni-yazilar.json>
   yeni-yazilar.json: {"yazilar":[{id,tur,tarih,yer,etiket,kategori,baslik,seoBaslik,ozet,govde[],kaynaklar[{ad,url}]}]} */
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const cli = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'haber-seo', 'cli.mjs');
const kaynak = process.argv[2];
if (!kaynak) { console.error('Kullanım: node yayin/araclar/yazi-ekle.mjs <yeni-yazilar.json>'); process.exit(1); }
const bugun = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
const gerekli = ['id', 'tur', 'tarih', 'kategori', 'baslik', 'ozet', 'govde', 'kaynaklar'];
const gelen = JSON.parse(readFileSync(kaynak, 'utf8')).yazilar;
const ip = join(kok, 'haber/icerik.json');
const d = JSON.parse(readFileSync(ip, 'utf8'));
const var_ = new Set(d.yazilar.map((y) => y.id));
const yeni = gelen.filter((y) => !var_.has(y.id));
for (const y of yeni) {
  const eksik = gerekli.filter((k) => y[k] === undefined);
  if (eksik.length || !/^[a-z0-9-]+$/.test(y.id)) { console.error('Hatalı kayıt ' + y.id + ': eksik ' + eksik.join(',')); process.exit(1); }
}
if (!yeni.length) { console.log('eklenecek yeni yazı yok'); process.exit(0); }
d.yazilar = [...yeni, ...d.yazilar].sort((a, b) => (a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0));
d.guncelleme = bugun;
const eskiIcerik = readFileSync(ip, 'utf8');
writeFileSync(ip, JSON.stringify(d, null, 2) + '\n');
const gecici = mkdtempSync(join(tmpdir(), 'uret-'));
try {
  execFileSync('node', [cli, kok, gecici, bugun], { stdio: 'inherit' });
  let sm = readFileSync(join(kok, 'sitemap.xml'), 'utf8');
  let st = readFileSync(join(kok, 'haber/statik.js'), 'utf8');
  for (const y of yeni) {
    const sayfa = join(gecici, 'yazi', y.id + '.html');
    if (!existsSync(sayfa)) throw new Error('sayfa üretilmedi: ' + y.id);
    let html = readFileSync(sayfa, 'utf8');
    /* Eski üreteç seoBaslik'i kullanmıyor, uzun başlığı kelime ortasında kesiyor: arama başlığını burada düzelt. */
    if (y.seoBaslik) {
      const kac = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
      const ek = ' | Çukurova Defteri', yeniT = kac(y.seoBaslik.length + ek.length <= 60 ? y.seoBaslik : y.seoBaslik.slice(0, 60 - ek.length).replace(/\s+\S*$/, ''));
      const m = html.match(/<title>(.*?) \| Çukurova Defteri<\/title>/);
      if (m) html = html.split(m[1] + ek).join(yeniT + ek);
    }
    writeFileSync(join(kok, 'yazi', y.id + '.html'), html);
    for (const uz of ['jpg', 'webp', 'png']) {
      const g = join(gecici, 'assets/og', y.id + '.' + uz);
      if (existsSync(g)) copyFileSync(g, join(kok, 'assets/og', y.id + '.' + uz));
    }
    const u = 'https://www.cukurovadefteri.com/yazi/' + y.id + '.html';
    if (!sm.includes(u)) sm = sm.replace('</urlset>', '<url><loc>' + u + '</loc><lastmod>' + y.tarih + '</lastmod></url>\n</urlset>');
    if (!st.includes('"' + y.id + '":1')) st = st.replace('"yazi":{', '"yazi":{"' + y.id + '":1,');
  }
  writeFileSync(join(kok, 'sitemap.xml'), sm);
  /* RSS ve Google Haberler site haritası yalnızca yazı listesinden oluşur: üretilen hali doğrudan alınır. */
  for (const f of ['haber/rss.xml', 'haber/haber-haritasi.xml']) if (existsSync(join(gecici, f))) copyFileSync(join(gecici, f), join(kok, f));
  writeFileSync(join(kok, 'haber/statik.js'), st);
  /* statik.js değişti: bütün sayfalar yeni sürümü istesin (eski önbellek yeni yazıyı tanımaz). */
  const surum = 'statik-' + bugun.replace(/-/g, '');
  const sayfalar = (d0) => readdirSync(d0, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? sayfalar(join(d0, e.name)) : e.name.endsWith('.html') ? [join(d0, e.name)] : []);
  for (const f of sayfalar(kok)) {
    const h = readFileSync(f, 'utf8'), h2 = h.replace(/haber\/statik\.js\?v=statik-\d{8}/g, 'haber/statik.js?v=' + surum);
    if (h2 !== h) writeFileSync(f, h2);
  }
  console.log('eklendi: ' + yeni.map((y) => y.id).join(', '));
  /* Konu sayfaları (Tarım, Hayvancılık…) yeni yazıyı listelesin. */
  execFileSync('node', [join(dirname(fileURLToPath(import.meta.url)), 'konu-sayfa.mjs')], { stdio: 'inherit' });
  /* Kategori sayfaları, arşiv ve llms.txt de yeni yazıyı listelesin. */
  execFileSync('node', [join(dirname(fileURLToPath(import.meta.url)), 'liste-sayfa.mjs')], { stdio: 'inherit' });
} catch (e) {
  writeFileSync(ip, eskiIcerik);
  console.error('Hata, icerik.json geri alındı: ' + e.message);
  process.exit(1);
} finally { rmSync(gecici, { recursive: true, force: true }); }
