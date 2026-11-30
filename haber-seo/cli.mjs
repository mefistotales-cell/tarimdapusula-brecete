#!/usr/bin/env node
/* Kullanım: node haber-seo/cli.mjs <site-dosyalari-klasoru> <cikti-klasoru> [YYYY-AA-GG]
 * Site klasöründe index.html, arsiv.html, kategori.html, yazi.html, haber/icerik.json ve
 * haber/{anasayfa,arsiv,kategori,yazi}.js bulunmalı. Çıktı klasörüne yalnızca üretilen dosyalar yazılır;
 * kaynak klasöre dokunulmaz. Tarih verilmezse icerik.json'daki "guncelleme" kullanılır. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { uret } = require('./uret.js');

const [kaynak, cikti, bugun] = process.argv.slice(2);
if (!kaynak || !cikti) {
  console.error('Kullanım: node haber-seo/cli.mjs <site-dosyalari-klasoru> <cikti-klasoru> [YYYY-AA-GG]');
  process.exit(1);
}
const oku = (p) => readFileSync(join(kaynak, p), 'utf8').replace(/<script id="wix-site-script"[^>]*><\/script>/g, '');
const dosyalar = {};
for (const p of ['index.html', 'arsiv.html', 'kategori.html', 'yazi.html', 'haber/anasayfa.js', 'haber/arsiv.js', 'haber/kategori.js', 'haber/yazi.js']) dosyalar[p] = oku(p);
const icerik = JSON.parse(oku('haber/icerik.json'));
try { dosyalar['haber/borsa-gecmis.json'] = oku('haber/borsa-gecmis.json'); } catch (e) { /* ilk çalıştırma: geçmiş yok */ }
try { dosyalar['haber/hal.json'] = oku('haber/hal.json'); } catch (e) { /* hal verisi yok */ }
try { dosyalar['haber/adana-hal.json'] = oku('haber/adana-hal.json'); } catch (e) { /* Adana hali yok */ }
const sonuc = uret({ icerik, dosyalar, bugun });
for (const [yol, metin] of Object.entries(sonuc.dosyalar)) {
  const hedef = join(cikti, yol);
  mkdirSync(dirname(hedef), { recursive: true });
  writeFileSync(hedef, metin);
}
console.log(JSON.stringify(sonuc.ozet));
