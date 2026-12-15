/* /api/ayaz-anlik birim testleri: ağ yerine sahte MET yanıtı ve bellek içi önbellek.
   Çalıştırma: node --test test/yayin-ayaz-anlik.test.mjs */
import test from 'node:test';
import assert from 'node:assert';
import { ozetle, ciyNoktasi, seviye, ayazUret, ayazAnlikIstek, AYAZ_NOKTALAR } from '../yayin/functions/api/ayaz-anlik.js';

const met = (basMs, sic, nem = 80) => ({ properties: { timeseries: sic.map((t, i) => ({
  time: new Date(basMs + i * 3600e3).toISOString().replace('.000', ''),
  data: { instant: { details: { air_temperature: t, relative_humidity: nem, wind_speed: 1.2, cloud_area_fraction: 5 } } } })) } });
const simdi = Date.parse('2026-12-16T20:10:00+03:00');
const bas = Date.parse('2026-12-16T20:00:00+03:00');

test('çiy noktası ve seviye', () => {
  assert.strictEqual(ciyNoktasi(20, 100), 20);
  assert.ok(Math.abs(ciyNoktasi(20, 50) - 9.3) < 0.1);
  assert.strictEqual(ciyNoktasi(5, null), null);
  assert.deepStrictEqual([seviye(-0.1), seviye(0), seviye(1.5), seviye(2.1)], ['yuksek', 'yuksek', 'orta', 'dusuk']);
});
test('anlık değer ve bu gecenin en düşüğü', () => {
  const sic = Array.from({ length: 20 }, (_, i) => (i === 9 ? -1.4 : 6 - i * 0.2)); // 05.00'te -1,4
  const o = ozetle(met(bas, sic), simdi);
  assert.strictEqual(o.zaman, '20:00');
  assert.strictEqual(o.sicaklik_c, 6);
  assert.strictEqual(o.bu_gece.gece, '2026-12-16');
  assert.strictEqual(o.bu_gece.en_dusuk_c, -1.4);
  assert.strictEqual(o.bu_gece.saat, '05:00');
  assert.strictEqual(o.bu_gece.seviye, 'yuksek');
});
test('sabah erken saatte içinde bulunulan gece dünün tarihini alır', () => {
  const sabah = Date.parse('2026-12-17T03:00:00+03:00');
  const o = ozetle(met(sabah, [1, 0.5, 0.2, 0.8, 2, 4, 6, 8]), sabah);
  assert.strictEqual(o.bu_gece.gece, '2026-12-16');
  assert.strictEqual(o.bu_gece.en_dusuk_c, 0.2);
});
test('nokta listesi 34, kimlikler tekil', () => {
  assert.strictEqual(AYAZ_NOKTALAR.length, 34);
  assert.strictEqual(new Set(AYAZ_NOKTALAR.map((n) => n.id)).size, 34);
});
test('yarıdan fazlası hatalıysa üretim yapılmaz; önbellek ve eski yedek çalışır', async () => {
  let cagri = 0;
  const iyi = async () => { cagri++; return met(bas, [5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); };
  const v = await ayazUret(iyi, simdi);
  assert.strictEqual(Object.keys(v.noktalar).length, 34);
  assert.strictEqual(await ayazUret(async () => { throw new Error('x'); }, simdi), null);
  const depo = new Map();
  const onb = { match: async (r) => (depo.has(r.url) ? new Response(depo.get(r.url)) : undefined), put: async (r, y) => depo.set(r.url, await y.text()) };
  const r1 = await ayazAnlikIstek(new Request('https://x/api/ayaz-anlik'), { onb, getir: iyi, simdi });
  assert.strictEqual(r1.status, 200);
  const once = cagri;
  const r2 = await ayazAnlikIstek(new Request('https://x/api/ayaz-anlik'), { onb, getir: iyi, simdi });
  assert.strictEqual(cagri, once, 'ikinci istek önbellekten');
  assert.strictEqual((await r2.json()).noktalar.tarsus.sicaklik_c, 5);
  depo.delete('https://www.cukurovadefteri.com/__ayaz/anlik');
  const r3 = await ayazAnlikIstek(new Request('https://x/api/ayaz-anlik'), { onb, getir: async () => { throw new Error('x'); }, simdi });
  assert.strictEqual((await r3.json()).eski, true);
});

test('önbellek boşken eşzamanlı istekler MET\'e tek tur gider', async () => {
  let cagri = 0;
  const getir = async () => { cagri++; await new Promise((r) => setTimeout(r, 5)); return met(bas, [5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); };
  const depo = new Map();
  const onb = { match: async (r) => (depo.has(r.url) ? new Response(depo.get(r.url)) : undefined), put: async (r, y) => depo.set(r.url, await y.text()) };
  const yanitlar = await Promise.all(Array.from({ length: 5 }, () => ayazAnlikIstek(new Request('https://x/api/ayaz-anlik'), { onb, getir, simdi })));
  assert.deepStrictEqual(yanitlar.map((r) => r.status), [200, 200, 200, 200, 200]);
  assert.strictEqual(cagri, AYAZ_NOKTALAR.length);
});
