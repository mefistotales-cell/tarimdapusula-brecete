/* /api/ara birim testleri. D1 yerine aynı SQL'i çalıştıran bellek içi SQLite (node:sqlite) kullanılır.
   Çalıştırma: node --test test/yayin-ara.test.mjs */
import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { araIstek } from '../yayin/functions/api/ara.js';
import { normallestir, aramaMetni } from '../yayin/functions/api/arama-ortak.js';

const { yazilar } = JSON.parse(readFileSync(new URL('../yayin/site/haber/icerik.json', import.meta.url), 'utf8'));
const vt = new DatabaseSync(':memory:');
vt.exec('CREATE TABLE yazilar (id TEXT PRIMARY KEY, baslik TEXT, ozet TEXT, tarih TEXT, kategori TEXT, etiket TEXT, durum TEXT, arama TEXT, baslik_arama TEXT)');
const ekle = vt.prepare('INSERT INTO yazilar VALUES (?,?,?,?,?,?,?,?,?)');
for (const y of yazilar) ekle.run(y.id, y.baslik, y.ozet, y.tarih, y.kategori ?? null, y.etiket, 'yayinda', aramaMetni(y), normallestir(y.baslik));
ekle.run('gizli-yazi', 'Narenciye gizli', '', '2026-12-31', 'x', 'x', 'sitede-yok', 'narenciye gizli', 'narenciye gizli');
const env = { DB: { prepare: (sql) => ({ bind: (...p) => ({ all: async () => ({ results: vt.prepare(sql).all(...p) }) }) }) } };
const ara = async (q, e = env) => { const r = await araIstek(new Request('https://www.cukurovadefteri.com/api/ara?q=' + encodeURIComponent(q)), e); return { durum: r.status, ...(await r.json()) }; };

test('normalleştirme Türkçe harfleri ve büyük harfi eşitler', () => {
  assert.strictEqual(normallestir('İLAÇ Şeker  Göğüş'), 'ilac seker gogus');
  assert.strictEqual(normallestir('Iğdır'), 'igdir');
  assert.strictEqual(normallestir("B-Reçete'de (ilaç)"), 'b recete de ilac');
});
test('Türkçe karakterli ve karaktersiz arama aynı sonucu verir', async () => {
  const a = await ara('narenciye ihracatı'), b = await ara('NARENCIYE ihracati');
  assert.strictEqual(a.durum, 200);
  assert.ok(a.sonuclar.length > 0);
  assert.deepStrictEqual(a.sonuclar.map((s) => s.id), b.sonuclar.map((s) => s.id));
});
test('yalnızca yayındaki yazılar döner, başlıkta geçen öne gelir', async () => {
  const r = await ara('narenciye');
  assert.ok(!r.sonuclar.some((s) => s.id === 'gizli-yazi'));
  assert.ok(normallestir(r.sonuclar[0].baslik).includes('narenciye'));
  assert.ok(r.sonuclar.length <= 30);
});
test('kısa sorgu 400, veritabanı yoksa 503, LIKE karakterleri zarar vermez', async () => {
  assert.strictEqual((await ara('a')).durum, 400);
  assert.strictEqual((await ara('narenciye', {})).durum, 503);
  assert.strictEqual((await ara('%% __')).durum, 400); /* noktalama temizlenince sorgu boş kalır */
  const r = await ara('narenciye%');
  assert.strictEqual(r.durum, 200);
  assert.ok(r.sonuclar.length > 0);
});
test('kelime ortasındaki eşleşme sayılmaz, kelime başı sayılır', async () => {
  const r = await ara('ilaç');
  assert.ok(r.sonuclar.length > 0);
  const ilk = normallestir(r.sonuclar[0].baslik);
  assert.ok(/(^| )ilac/.test(ilk), 'ilk sonucun başlığında "ilaç" ile başlayan bir kelime olmalı: ' + ilk);
  assert.ok(!r.sonuclar.some((s) => normallestir(s.baslik).includes('toplatilacak') && !/(^| )ilac/.test(normallestir(s.baslik + ' ' + s.ozet))));
});

test('çok uzun kelime 503 vermez: kalıp D1 sınırı olan 50 baytın altında kalır', async () => {
  const sinirli = { DB: { prepare: (sql) => ({ bind: (...p) => ({ all: async () => {
    if (p.some((x) => typeof x === 'string' && new TextEncoder().encode(x).length > 50)) throw new Error('LIKE or GLOB pattern too complex');
    return { results: vt.prepare(sql).all(...p) };
  } }) }) } };
  assert.strictEqual((await ara('a'.repeat(48), sinirli)).durum, 200);
  assert.strictEqual((await ara('https://www.cukurovadefteri.com/yazi/2026-11-24-tarim-dronlari-uzun-bir-adres', sinirli)).durum, 200);
  const r = await ara('narenciyeihracatiuzunbirkelimeolarakyazilmisbirsorgu' + 'x'.repeat(20), sinirli);
  assert.strictEqual(r.durum, 200);
  assert.ok((await ara('narenciye', sinirli)).sonuclar.length > 0);
});
