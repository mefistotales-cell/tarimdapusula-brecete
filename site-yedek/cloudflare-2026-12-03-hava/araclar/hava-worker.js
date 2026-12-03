
// functions/api/hava.js
var HAVA_UA = "cukurovadefteri.com bilgi@cukurovadefteri.com";
var HAVA_SEHIRLER = [
  { id: "mersin", ad: "Mersin", lat: 36.8121, lon: 34.6415, istasyon: null },
  { id: "adana", ad: "Adana", lat: 36.9914, lon: 35.3308, istasyon: "LTAF", istasyonAd: "Adana Havalimanı" },
  { id: "tarsus", ad: "Tarsus", lat: 36.9177, lon: 34.892, istasyon: "LTDB", istasyonAd: "Çukurova Havalimanı (Tarsus)" }
];
var HAVA_TTL = 1800;
var HAVA_ESKI_TTL = 21600;
function havaYerelTarih(ms) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
}
__name(havaYerelTarih, "havaYerelTarih");
function havaYerelSaat(ms) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(ms));
}
__name(havaYerelSaat, "havaYerelSaat");
function havaSembol(kod) {
  if (!kod) return null;
  var t = kod.replace(/_(day|night|polartwilight)$/, "");
  var gurultu = /andthunder$/.test(t);
  t = t.replace(/andthunder$/, "");
  var m = {
    clearsky: "Açık", fair: "Az bulutlu", partlycloudy: "Parçalı bulutlu", cloudy: "Bulutlu", fog: "Sisli",
    lightrain: "Hafif yağmur", rain: "Yağmurlu", heavyrain: "Kuvvetli yağmur",
    lightrainshowers: "Hafif sağanak", rainshowers: "Sağanak", heavyrainshowers: "Kuvvetli sağanak",
    lightsleet: "Hafif karla karışık yağmur", sleet: "Karla karışık yağmur", heavysleet: "Yoğun karla karışık yağmur",
    lightsleetshowers: "Karla karışık sağanak", sleetshowers: "Karla karışık sağanak", heavysleetshowers: "Karla karışık sağanak",
    lightsnow: "Hafif kar", snow: "Kar", heavysnow: "Yoğun kar",
    lightsnowshowers: "Hafif kar sağanağı", snowshowers: "Kar sağanağı", heavysnowshowers: "Yoğun kar sağanağı"
  };
  var s = m[t];
  if (!s) return null;
  return gurultu ? "Gök gürültülü " + s.charAt(0).toLowerCase() + s.slice(1) : s;
}
__name(havaSembol, "havaSembol");
function havaMetarDurum(o) {
  var wx = o.wxString || "";
  var oge = /TS/.test(wx) ? "Gök gürültülü" : /SN/.test(wx) ? "Kar" : /RA|SH/.test(wx) ? "Yağmurlu" : /DZ/.test(wx) ? "Çiseleme" : /FG/.test(wx) ? "Sisli" : /BR/.test(wx) ? "Puslu" : /HZ|FU|DU/.test(wx) ? "Puslu" : null;
  if (oge) return oge;
  var c = o.cover || "";
  return { CLR: "Açık", SKC: "Açık", CAVOK: "Açık", NSC: "Açık", FEW: "Az bulutlu", SCT: "Parçalı bulutlu", BKN: "Çok bulutlu", OVC: "Kapalı" }[c] || null;
}
__name(havaMetarDurum, "havaMetarDurum");
function havaNem(t, td) {
  var a = 17.625, b = 243.04;
  var r = Math.exp(a * td / (b + td) - a * t / (b + t)) * 100;
  return Math.max(1, Math.min(100, Math.round(r)));
}
__name(havaNem, "havaNem");
function havaYon(d) {
  if (d == null || isNaN(d)) return null;
  return ["K", "KD", "D", "GD", "G", "GB", "B", "KB"][Math.round(d / 45) % 8];
}
__name(havaYon, "havaYon");
async function havaGetir(url, baslik) {
  var r = await fetch(url, { headers: baslik, signal: AbortSignal.timeout(7e3) });
  if (!r.ok) throw new Error(url + " " + r.status);
  return r.json();
}
__name(havaGetir, "havaGetir");
function havaTahmin(js, simdi) {
  var ts = js.properties.timeseries;
  var gunler = {};
  var bugun = havaYerelTarih(simdi);
  var cur = null;
  for (var i = 0; i < ts.length; i++) {
    var t = Date.parse(ts[i].time);
    if (t <= simdi) cur = ts[i];
  }
  if (!cur) cur = ts[0];
  var geceBas = simdi;
  var yerelSaat = parseInt(havaYerelSaat(simdi).slice(0, 2), 10);
  var gece = null;
  var rzMax = {};
  for (var k = 0; k < ts.length; k++) {
    var e = ts[k], tm = Date.parse(e.time);
    if (tm < simdi - 36e5) continue;
    var g = havaYerelTarih(tm);
    var d = e.data.instant.details;
    var G = gunler[g] || (gunler[g] = { min: null, max: null, yagis: 0, sem: null, semSaat: 99, ruzgar: 0 });
    if (tm >= simdi - 36e5 + 1 && (tm > simdi || g === bugun)) {
      if (G.min === null || d.air_temperature < G.min) G.min = d.air_temperature;
      if (G.max === null || d.air_temperature > G.max) G.max = d.air_temperature;
      if (d.wind_speed > G.ruzgar) G.ruzgar = d.wind_speed;
    }
    if (e.data.next_1_hours && e.data.next_1_hours.details && e.data.next_1_hours.details.precipitation_amount != null) G.yagis += e.data.next_1_hours.details.precipitation_amount;
    else if (e.data.next_6_hours && e.data.next_6_hours.details && e.data.next_6_hours.details.precipitation_amount != null) G.yagis += e.data.next_6_hours.details.precipitation_amount;
    var saat = parseInt(havaYerelSaat(tm).slice(0, 2), 10);
    var blok = e.data.next_6_hours || e.data.next_12_hours;
    if (blok && blok.summary && tm >= simdi - 36e5) {
      var uzak = Math.abs(saat - 14);
      if (uzak < G.semSaat) { G.semSaat = uzak; G.sem = blok.summary.symbol_code; }
    }
  }
  var bitis = Date.parse(havaYerelTarih(simdi + (yerelSaat < 9 ? 0 : 864e5)) + "T09:00:00+03:00");
  for (var j = 0; j < ts.length; j++) {
    var tt = Date.parse(ts[j].time);
    if (tt >= simdi - 36e5 + 1 && tt <= bitis) {
      var v = ts[j].data.instant.details.air_temperature;
      if (gece === null || v < gece) gece = v;
    }
  }
  var dd = cur.data.instant.details;
  var sonraki = cur.data.next_1_hours || cur.data.next_6_hours;
  return {
    model: { zaman: cur.time, sicaklik: dd.air_temperature, nem: dd.relative_humidity, ruzgarMs: dd.wind_speed, ruzgarYon: dd.wind_from_direction, durumKod: sonraki && sonraki.summary && sonraki.summary.symbol_code },
    gunler: gunler,
    gece: gece,
    bugun: bugun,
    guncelleme: js.properties.meta && js.properties.meta.updated_at
  };
}
__name(havaTahmin, "havaTahmin");
function havaKur(sehir, tahmin, gozlemler, simdi) {
  var o = { id: sehir.id, ad: sehir.ad };
  var gm = null;
  if (sehir.istasyon && gozlemler) {
    var liste = gozlemler.filter(function (x) { return x.icaoId === sehir.istasyon && typeof x.temp === "number"; }).sort(function (a, b) { return b.obsTime - a.obsTime; });
    if (liste.length && simdi - liste[0].obsTime * 1e3 <= 105 * 6e4) gm = liste[0];
    o._liste = liste;
  }
  var sim = null, bg = tahmin ? tahmin.bugun : havaYerelTarih(simdi);
  if (gm) {
    var kt = typeof gm.wspd === "number" ? gm.wspd : null;
    sim = {
      kaynak: "gozlem", istasyon: sehir.istasyonAd, zaman: havaYerelSaat(gm.obsTime * 1e3),
      sicaklik: gm.temp,
      nem: typeof gm.dewp === "number" ? havaNem(gm.temp, gm.dewp) : null,
      ruzgarKmh: kt == null ? null : Math.round(kt * 1.852),
      ruzgarYon: gm.wdir === "VRB" ? "Değişken" : havaYon(gm.wdir),
      durum: havaMetarDurum(gm)
    };
  } else if (tahmin) {
    var m = tahmin.model;
    sim = { kaynak: "model", zaman: havaYerelSaat(Date.parse(m.zaman)), sicaklik: Math.round(m.sicaklik * 10) / 10, nem: m.nem == null ? null : Math.round(m.nem), ruzgarKmh: Math.round(m.ruzgarMs * 3.6), ruzgarYon: havaYon(m.ruzgarYon), durum: havaSembol(m.durumKod) };
  }
  o.simdi = sim;
  if (tahmin) {
    var tarihler = Object.keys(tahmin.gunler).sort();
    var gunler = [];
    for (var i = 0; i < tarihler.length && gunler.length < 4; i++) {
      var g = tarihler[i], G = tahmin.gunler[g];
      if (g < bg) continue;
      var mx = G.max;
      if (g === bg && o._liste) {
        o._liste.forEach(function (x) { if (havaYerelTarih(x.obsTime * 1e3) === bg && (mx === null || x.temp > mx)) mx = x.temp; });
      }
      gunler.push({ tarih: g, min: g === bg ? null : Math.round(G.min), max: mx == null ? null : Math.round(mx), yagis: Math.round(G.yagis * 10) / 10, durum: havaSembol(G.sem), ruzgarMaxKmh: Math.round(G.ruzgar * 3.6) });
    }
    o.gunler = gunler;
    o.gece = tahmin.gece == null ? null : Math.round(tahmin.gece);
    var ipucu = [];
    var donlu = null;
    if (o.gece != null && o.gece <= 2) donlu = { ne: "bu gece", v: o.gece };
    gunler.forEach(function (x) { if (!donlu && x.min != null && x.min <= 2) donlu = { ne: x.tarih, v: x.min }; });
    if (donlu) ipucu.push({ tur: "don", tarih: donlu.ne, deger: donlu.v });
    var yg = null;
    gunler.forEach(function (x) { if (x.yagis >= 5 && (!yg || x.yagis > yg.yagis)) yg = x; });
    if (yg) ipucu.push({ tur: "yagis", tarih: yg.tarih, deger: yg.yagis });
    var rz = null;
    gunler.forEach(function (x) { if (x.ruzgarMaxKmh >= 40 && (!rz || x.ruzgarMaxKmh > rz.ruzgarMaxKmh)) rz = x; });
    if (rz) ipucu.push({ tur: "ruzgar", tarih: rz.tarih, deger: rz.ruzgarMaxKmh });
    var sc = null;
    gunler.forEach(function (x) { if (x.max != null && x.max >= 38 && (!sc || x.max > sc.max)) sc = x; });
    if (sc) ipucu.push({ tur: "sicak", tarih: sc.tarih, deger: sc.max });
    o.ipucu = ipucu;
  }
  delete o._liste;
  return o;
}
__name(havaKur, "havaKur");
async function havaUret() {
  var simdi = Date.now();
  var istasyonlar = HAVA_SEHIRLER.filter(function (s) { return s.istasyon; }).map(function (s) { return s.istasyon; }).join(",");
  var gozP = havaGetir("https://aviationweather.gov/api/data/metar?ids=" + istasyonlar + "&format=json&hours=24", { "User-Agent": HAVA_UA }).catch(function () { return null; });
  var tahP = HAVA_SEHIRLER.map(function (s) {
    return havaGetir("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=" + s.lat.toFixed(4) + "&lon=" + s.lon.toFixed(4), { "User-Agent": HAVA_UA, "Accept": "application/json" }).then(function (js) { return havaTahmin(js, simdi); }).catch(function () { return null; });
  });
  var gozlemler = await gozP;
  var tahminler = await Promise.all(tahP);
  var sehirler = HAVA_SEHIRLER.map(function (s, i) { return havaKur(s, tahminler[i], gozlemler, simdi); });
  var ok = sehirler.filter(function (s) { return s.simdi; }).length;
  if (!ok) return null;
  return { surum: 1, uretim: simdi, saat: havaYerelSaat(simdi), tarih: havaYerelTarih(simdi), sehirler: sehirler, kaynak: { gozlem: "NOAA Aviation Weather Center (METAR)", tahmin: "MET Norway (Locationforecast, CC BY 4.0)" } };
}
__name(havaUret, "havaUret");
function havaYanit(veri, ek) {
  var h = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" };
  return new Response(JSON.stringify(Object.assign({}, veri, ek || {})), { status: 200, headers: h });
}
__name(havaYanit, "havaYanit");
async function havaIstek(istek) {
  var onb = caches.default;
  var anahtar = new Request("https://www.cukurovadefteri.com/__hava/guncel");
  var eskiAnahtar = new Request("https://www.cukurovadefteri.com/__hava/eski");
  var bulunan = await onb.match(anahtar);
  if (bulunan) {
    var v0 = await bulunan.json();
    return istek.method === "HEAD" ? new Response(null, havaYanit(v0)) : havaYanit(v0);
  }
  var veri = null;
  try { veri = await havaUret(); } catch (e) { veri = null; }
  if (veri) {
    await onb.put(anahtar, new Response(JSON.stringify(veri), { headers: { "Cache-Control": "public, max-age=" + HAVA_TTL } }));
    await onb.put(eskiAnahtar, new Response(JSON.stringify(veri), { headers: { "Cache-Control": "public, max-age=" + HAVA_ESKI_TTL } }));
    return istek.method === "HEAD" ? new Response(null, havaYanit(veri)) : havaYanit(veri);
  }
  var eski = await onb.match(eskiAnahtar);
  if (eski) {
    var v1 = await eski.json();
    return havaYanit(v1, { eski: true });
  }
  return new Response(JSON.stringify({ hata: "kaynak" }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}
__name(havaIstek, "havaIstek");
