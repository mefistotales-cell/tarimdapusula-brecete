/* /api/ayaz-anlik: Ayaz bülteninin 34 noktası için anlık sıcaklık, nem, çiy noktası ve bu gecenin en düşük
   sıcaklığı (MET Norway Locationforecast 2.0, CC BY 4.0). Yanıt 30 dakika önbellekte tutulur; MET'e en çok
   30 dakikada bir, aynı anda en çok 6 istekle gidilir. Nokta listesi sabittir (dışarıdan koordinat alınmaz).
   Noktalar ayasiz-erken-uyari deposundaki ayaz/config/istasyonlar.json ile aynıdır. */
var AYAZ_UA = "cukurovadefteri.com bilgi@cukurovadefteri.com";
var AYAZ_TTL = 1800;
var AYAZ_ESKI_TTL = 21600;
export var AYAZ_NOKTALAR = [
  { id: "adana", lat: 37.0002, lon: 35.3196 },
  { id: "ceyhan", lat: 37.0257, lon: 35.8171 },
  { id: "karaisali", lat: 37.2500, lon: 35.0576 },
  { id: "karatas", lat: 36.5661, lon: 35.3866 },
  { id: "kozan", lat: 37.4394, lon: 35.8210 },
  { id: "yumurtalik", lat: 36.7748, lon: 35.7821 },
  { id: "tuzla", lat: 36.6992, lon: 35.0883 },
  { id: "misis", lat: 36.9626, lon: 35.6270 },
  { id: "imamoglu", lat: 37.2577, lon: 35.6613 },
  { id: "mersin", lat: 36.8005, lon: 34.6338 },
  { id: "tarsus", lat: 36.9177, lon: 34.8920 },
  { id: "egemen", lat: 36.7988, lon: 34.9479 },
  { id: "coplu", lat: 36.8024, lon: 35.0914 },
  { id: "yaramis", lat: 36.8227, lon: 35.0476 },
  { id: "alifaki", lat: 36.8841, lon: 34.9946 },
  { id: "yesiltepe", lat: 36.8471, lon: 34.8957 },
  { id: "bahsis", lat: 36.8236, lon: 34.8848 },
  { id: "kulak", lat: 36.7921, lon: 34.8722 },
  { id: "tekelioren", lat: 36.9676, lon: 35.0005 },
  { id: "hacibozan", lat: 36.9351, lon: 35.0074 },
  { id: "nemiroglu", lat: 36.9185, lon: 35.0126 },
  { id: "agzidelik", lat: 36.8000, lon: 34.9765 },
  { id: "kelahmet", lat: 36.8187, lon: 34.9791 },
  { id: "saglikli", lat: 37.0333, lon: 34.9084 },
  { id: "ballica", lat: 36.9004, lon: 35.0216 },
  { id: "erdemli", lat: 36.6026, lon: 34.3086 },
  { id: "silifke", lat: 36.3581, lon: 33.9216 },
  { id: "mut", lat: 36.6341, lon: 33.4492 },
  { id: "gulnar", lat: 36.3387, lon: 33.3990 },
  { id: "anamur", lat: 36.0717, lon: 32.8332 },
  { id: "antakya", lat: 36.1926, lon: 36.1680 },
  { id: "iskenderun", lat: 36.5855, lon: 36.1569 },
  { id: "dortyol", lat: 36.8526, lon: 36.2178 },
  { id: "samandag", lat: 36.0754, lon: 35.9708 }
];

function yerel(ms) {
  /* Türkiye yıl boyu UTC+3 */
  var d = new Date(ms + 3 * 3600e3);
  return { gun: d.toISOString().slice(0, 10), saat: d.getUTCHours(), hhmm: d.toISOString().slice(11, 16) };
}
export function ciyNoktasi(t, nem) {
  if (typeof t !== "number" || !(nem > 0)) return null;
  var g = Math.log(nem / 100) + 17.625 * t / (243.04 + t);
  return Math.round(243.04 * g / (17.625 - g) * 10) / 10;
}
export function seviye(t) { return t <= 0 ? "yuksek" : t <= 2 ? "orta" : "dusuk"; }

/* MET yanıtından anlık durum ve içinde bulunulan ya da sıradaki gecenin (18.00–09.00) en düşük sıcaklığı. */
export function ozetle(js, simdiMs) {
  var ts = (js && js.properties && js.properties.timeseries) || [];
  var satir = ts.map(function (t) { return { ms: Date.parse(t.time), d: (t.data && t.data.instant && t.data.instant.details) || {} }; })
    .filter(function (x) { return typeof x.d.air_temperature === "number"; });
  if (!satir.length) return null;
  var simdi = satir.filter(function (x) { return x.ms <= simdiMs + 1800e3; }).pop() || satir[0];
  var y = yerel(simdiMs);
  var basGun = y.saat < 9 ? yerel(simdiMs - 86400e3).gun : y.gun;
  var bas = Date.parse(basGun + "T18:00:00+03:00"), bit = bas + 15 * 3600e3;
  var gece = satir.filter(function (x) { return x.ms >= Math.max(bas, simdiMs - 3600e3) && x.ms <= bit; });
  var en = gece.reduce(function (a, x) { return !a || x.d.air_temperature < a.d.air_temperature ? x : a; }, null);
  var d = simdi.d;
  return {
    zaman: yerel(simdi.ms).hhmm,
    sicaklik_c: d.air_temperature,
    nem_yuzde: typeof d.relative_humidity === "number" ? Math.round(d.relative_humidity) : null,
    ciy_noktasi_c: ciyNoktasi(d.air_temperature, d.relative_humidity),
    ruzgar_ms: typeof d.wind_speed === "number" ? d.wind_speed : null,
    bulut_yuzde: typeof d.cloud_area_fraction === "number" ? Math.round(d.cloud_area_fraction) : null,
    bu_gece: en ? { gece: basGun, en_dusuk_c: en.d.air_temperature, saat: yerel(en.ms).hhmm, seviye: seviye(en.d.air_temperature) } : null
  };
}

async function getir(n) {
  var r = await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=" + n.lat.toFixed(4) + "&lon=" + n.lon.toFixed(4),
    { headers: { "User-Agent": AYAZ_UA, "Accept": "application/json" }, signal: AbortSignal.timeout(8e3) });
  if (!r.ok) throw new Error("met " + r.status);
  return r.json();
}

export async function ayazUret(getirFn, simdiMs) {
  getirFn = getirFn || getir;
  simdiMs = simdiMs || Date.now();
  var sonuc = {}, hata = 0;
  for (var i = 0; i < AYAZ_NOKTALAR.length; i += 6) {
    var grup = AYAZ_NOKTALAR.slice(i, i + 6);
    var yan = await Promise.all(grup.map(function (n) { return getirFn(n).then(function (js) { return ozetle(js, simdiMs); }).catch(function () { return null; }); }));
    grup.forEach(function (n, k) { if (yan[k]) sonuc[n.id] = yan[k]; else hata++; });
  }
  if (hata > AYAZ_NOKTALAR.length / 2) return null;
  return { uretildi: new Date(simdiMs).toISOString(), noktalar: sonuc, eksik: hata,
    kaynak: "MET Norway Locationforecast 2.0 (CC BY 4.0); çiy noktası Magnus formülüyle hesaplanır" };
}

function yanit(veri, ek) {
  return new Response(JSON.stringify(Object.assign({}, veri, ek || {})), { status: 200, headers: {
    "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300",
    "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" } });
}

/* Önbellek boşken aynı anda gelen istekler tek üretimi bekler; her biri MET'e ayrı ayrı 32 istek atmaz. */
var ucan = null;
async function tazele(onb, deps, anahtar, eskiAnahtar) {
  var veri = null;
  try { veri = await ayazUret(deps && deps.getir, deps && deps.simdi); } catch (e) { veri = null; }
  if (veri) {
    await onb.put(anahtar, new Response(JSON.stringify(veri), { headers: { "Cache-Control": "public, max-age=" + AYAZ_TTL } }));
    await onb.put(eskiAnahtar, new Response(JSON.stringify(veri), { headers: { "Cache-Control": "public, max-age=" + AYAZ_ESKI_TTL } }));
  }
  return veri;
}

export async function ayazAnlikIstek(istek, deps) {
  var onb = (deps && deps.onb) || caches.default;
  var anahtar = new Request("https://www.cukurovadefteri.com/__ayaz/anlik");
  var eskiAnahtar = new Request("https://www.cukurovadefteri.com/__ayaz/anlik-eski");
  var bulunan = await onb.match(anahtar);
  if (bulunan) return yanit(await bulunan.json());
  if (!ucan) ucan = tazele(onb, deps, anahtar, eskiAnahtar).finally(function () { ucan = null; });
  var veri = await ucan;
  if (veri) return yanit(veri);
  var eski = await onb.match(eskiAnahtar);
  if (eski) return yanit(await eski.json(), { eski: true });
  return new Response(JSON.stringify({ hata: "kaynak" }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}
