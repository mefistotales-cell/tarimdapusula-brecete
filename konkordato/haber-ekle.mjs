#!/usr/bin/env node
/* Son konkordato haberlerini günceller: node haber-ekle.mjs yeni-haberler.json
 * Girdi: haber nesnelerinden oluşan JSON dizisi (alanlar HABERLER.md'de).
 * Yapar: alanları denetler, aynı kaynak adresini ya da aynı gün/tür/başlığı tekrar eklemez, tarihe göre sıralar,
 * icerik/haberler.json'u yazar, sonra uret.mjs ve paketle.mjs'yi çalıştırır. Yayına alma ayrı adımdır (HABERLER.md). */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const KOK = dirname(fileURLToPath(import.meta.url));
const DOSYA = join(KOK, 'icerik/haberler.json');
const TURLER = ['sirket', 'mevzuat', 'karar', 'istatistik', 'gelisme'];
const ALANLAR = ['tarih', 'tur', 'baslik', 'yer', 'ozet', 'kaynak', 'url'];
const ENFAZLA = 60; /* sayfada tutulan en fazla haber; eskiler JSON'dan düşer */

const girdi = process.argv[2];
const yeni = girdi ? JSON.parse(readFileSync(girdi, 'utf8')) : [];
const mevcut = JSON.parse(readFileSync(DOSYA, 'utf8'));
const hatalar = [];
const bugun = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
const anahtar = (h) => `${h.tarih}|${h.tur}|${h.baslik.toLocaleLowerCase('tr')}`;
const adres = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
const gorulen = new Set(mevcut.flatMap((h) => [adres(h.url), anahtar(h)]));
let eklenen = 0;
for (const h of yeni) {
  const eksik = ALANLAR.filter((a) => a !== 'yer' && !String(h[a] ?? '').trim());
  if (eksik.length) { hatalar.push(`${h.baslik || '?'}: eksik alan ${eksik.join(', ')}`); continue; }
  if (!TURLER.includes(h.tur)) { hatalar.push(`${h.baslik}: geçersiz tür "${h.tur}"`); continue; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(h.tarih) || h.tarih > bugun) { hatalar.push(`${h.baslik}: tarih hatalı (${h.tarih})`); continue; }
  if (!/^https:\/\//.test(h.url) || /konkordatotakip\.org/.test(h.url)) { hatalar.push(`${h.baslik}: kaynak adresi geçersiz`); continue; }
  if (gorulen.has(adres(h.url)) || gorulen.has(anahtar(h))) continue;
  gorulen.add(adres(h.url)); gorulen.add(anahtar(h));
  mevcut.push(Object.fromEntries(ALANLAR.map((a) => [a, String(h[a] ?? '').trim()]))); eklenen++;
}
mevcut.sort((a, b) => b.tarih.localeCompare(a.tarih));
writeFileSync(DOSYA, JSON.stringify(mevcut.slice(0, ENFAZLA), null, 1) + '\n');
if (hatalar.length) console.error('Atlananlar:\n- ' + hatalar.join('\n- '));
console.log(`eklenen: ${eklenen}, toplam: ${Math.min(mevcut.length, ENFAZLA)}`);
execFileSync('node', [join(KOK, 'uret.mjs')], { stdio: 'ignore' });
execFileSync('node', [join(KOK, 'paketle.mjs')], { stdio: 'inherit' });
