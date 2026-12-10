"""İl ve Türkiye için aylık SPI ve SPEI (1, 3, 6, 12 aylık) hesaplar.

Kullanım: python3 hesapla.py <il-aylik.csv> <il-sinirlari.geojson> <cikti.csv> [ozet.json]

Yöntem kısaca (ayrıntı: YONTEM.md):
- Kalibrasyon dönemi 1991-2020 (WMO standart normali); dağılım her il x ölçek x takvim ayı için
  ayrı kurulur, bütün yıllar bu dağılımla dönüştürülür.
- SPI: sıfır yağış olasılığı (q) ayrı tutulan karışık gamma. H = q + (1-q) G(x).
- SPEI: D = yağış - PET. Önce 3 parametreli log-lojistik (L-momentler, Vicente-Serrano 2010).
  Uyum zayıfsa (KS p < 0,05) ya da bir değer dağılımın tanım aralığı dışında kalıyorsa
  Pearson III ve GEV denenir; en iyi uyan seçilir.
- Bütün indeksler -3,09 / +3,09 arasına kırpılır (olasılık 0,001 / 0,999); kırpılanlar işaretlenir.
  Hiçbir değer boş bırakılmaz (yalnızca biriktirme penceresi dolmayan ilk aylar boştur).
- Türkiye değeri: il yağış ve PET'leri alan ağırlıklı toplanır, indeks bu ulusal seriden hesaplanır.
- Son 3 ay "gecici" işaretlidir: kaynaklar bu ayları sonradan güncelleyebilir.
"""
import csv, json, math, sys
from collections import defaultdict
import numpy as np
from scipy import stats
from scipy.special import gamma as G

KAL = (1991, 2020)
OLCEKLER = (1, 3, 6, 12)
SINIR = 3.09
P_ESIK = 0.05


# ---------- SPI ----------
def spi_kur(x):
    x = x[np.isfinite(x)]
    q = np.mean(x <= 0)
    poz = x[x > 0]
    if len(poz) < 10 or np.ptp(poz) == 0:
        return None
    a, _, s = stats.gamma.fit(poz, floc=0)
    p = stats.kstest(poz, "gamma", args=(a, 0, s)).pvalue
    return {"q": q, "a": a, "s": s, "p": p}


def spi_donustur(x, k):
    h = k["q"] + (1 - k["q"]) * stats.gamma.cdf(np.maximum(x, 0), k["a"], 0, k["s"])
    # sıfır yağışta H = q; q sıfırsa ve x=0 ise H=0 → kırpma
    if k["q"] > 0:
        h = np.where(x <= 0, k["q"] / 2 + 0 * h, h)  # sıfır aylar: q'nun ortası (Stagge vd. 2015)
    return stats.norm.ppf(np.clip(h, 1e-9, 1 - 1e-9))


# ---------- SPEI: log-lojistik (L-moment) ----------
def pwm(x):
    x = np.sort(x)
    n = len(x)
    i = np.arange(1, n + 1)
    w0 = x.mean()
    w1 = np.sum((n - i) * x) / (n * (n - 1))
    w2 = np.sum((n - i) * (n - i - 1) * x) / (n * (n - 1) * (n - 2))
    return w0, w1, w2


def llogis_kur(x):
    w0, w1, w2 = pwm(x)
    b = (2 * w1 - w0) / (6 * w1 - w0 - 6 * w2)
    if not (0 < 1 / b < 1e6) or b <= 1:
        return None
    a = (w0 - 2 * w1) * b / (G(1 + 1 / b) * G(1 - 1 / b))
    g = w0 - a * G(1 + 1 / b) * G(1 - 1 / b)
    return {"a": a, "b": b, "g": g}


def llogis_cdf(x, k):
    z = np.where(x > k["g"], (k["a"] / np.maximum(x - k["g"], 1e-12)) ** k["b"], np.inf)
    return 1 / (1 + z)


def spei_kur(x):
    x = x[np.isfinite(x)]
    adaylar = []
    k = llogis_kur(x)
    if k:
        cdf = lambda v, k=k: llogis_cdf(v, k)
        adaylar.append(("log-lojistik", cdf, stats.kstest(x, cdf).pvalue, k["g"]))
    for ad, dag in (("pearson3", stats.pearson3), ("gev", stats.genextreme)):
        try:
            prm = dag.fit(x)
        except Exception:
            continue
        cdf = lambda v, d=dag, p=prm: d.cdf(v, *p)
        alt = dag.support(*prm)[0]
        adaylar.append((ad, cdf, stats.kstest(x, cdf).pvalue, alt))
    return adaylar


def spei_sec(adaylar, tum):
    """Önce log-lojistik; uyumu zayıfsa ya da tanım aralığı dışında değer varsa en iyi uyan."""
    gecerli = tum[np.isfinite(tum)]
    def kapsar(a):
        return not np.any(gecerli <= a[3]) if np.isfinite(a[3]) else True
    if adaylar and adaylar[0][0] == "log-lojistik" and adaylar[0][2] >= P_ESIK and kapsar(adaylar[0]):
        return adaylar[0]
    uygun = [a for a in adaylar if kapsar(a)] or adaylar
    return max(uygun, key=lambda a: a[2])


def biriktir(x, k):
    out = np.full_like(x, np.nan)
    for i in range(k - 1, len(x)):
        w = x[i - k + 1 : i + 1]
        if np.all(np.isfinite(w)):
            out[i] = w.sum()
    return out


def indeksler(tarih, P, PET):
    """tarih: [(y,m)], P, PET: dizi. Satır sözlükleri döndürür."""
    yil = np.array([t[0] for t in tarih])
    ay = np.array([t[1] for t in tarih])
    kal = (yil >= KAL[0]) & (yil <= KAL[1])
    satirlar = []
    sonuc = {}
    for olc in OLCEKLER:
        p = biriktir(P, olc)
        d = biriktir(P - PET, olc)
        spi = np.full_like(p, np.nan); spei = np.full_like(p, np.nan)
        spi_is = [""] * len(p); spei_is = [""] * len(p); dag = [""] * len(p)
        for m in range(1, 13):
            s = ay == m
            # SPI
            k = spi_kur(p[s & kal])
            if k:
                z = spi_donustur(p[s], k)
                z[~np.isfinite(p[s])] = np.nan
                spi[s] = z
                if k["p"] < P_ESIK:
                    for i in np.where(s)[0]:
                        spi_is[i] = "uyum_zayif"
            # SPEI
            ad = spei_kur(d[s & kal])
            if ad:
                sec = spei_sec(ad, d[s])
                h = np.clip(sec[1](d[s]), 1e-9, 1 - 1e-9)
                z = stats.norm.ppf(h)
                z[~np.isfinite(d[s])] = np.nan
                spei[s] = z
                for i in np.where(s)[0]:
                    dag[i] = sec[0]
                    if sec[2] < P_ESIK:
                        spei_is[i] = "uyum_zayif"
        for arr, isr in ((spi, spi_is), (spei, spei_is)):
            asim = np.isfinite(arr) & (np.abs(arr) > SINIR)
            for i in np.where(asim)[0]:
                isr[i] = ";".join(filter(None, [isr[i], "kirpildi"]))
            arr[asim] = np.sign(arr[asim]) * SINIR
        sonuc[olc] = (spi, spei, spi_is, spei_is, dag)
    return sonuc


def alan_km2(geom):
    from shapely.geometry import shape
    g = shape(geom)
    lat = g.centroid.y
    return g.area * (111.32 ** 2) * math.cos(math.radians(lat))


def main():
    girdi, geo, cikti = sys.argv[1:4]
    ozet_yol = sys.argv[4] if len(sys.argv) > 4 else None
    veri = defaultdict(list)
    for r in csv.DictReader(open(girdi, encoding="utf-8")):
        veri[r["il"]].append((int(r["yil"]), int(r["ay"]),
                              float(r["yagis_mm"]) if r["yagis_mm"] else np.nan,
                              float(r["pet_mm"]) if r["pet_mm"] else np.nan))
    alan = {f["properties"]["name"]: alan_km2(f["geometry"])
            for f in json.load(open(geo, encoding="utf-8"))["features"]}

    seriler = {}
    for il, rs in veri.items():
        rs.sort()
        seriler[il] = ([(y, m) for y, m, _, _ in rs], np.array([r[2] for r in rs]), np.array([r[3] for r in rs]))
    tarih = seriler[next(iter(seriler))][0]
    toplam = sum(alan[il] for il in seriler)
    Pn = sum(seriler[il][1] * alan[il] for il in seriler) / toplam
    En = sum(seriler[il][2] * alan[il] for il in seriler) / toplam
    seriler["Türkiye"] = (tarih, Pn, En)

    son = tarih[-1]
    gecici = set(tarih[-3:])
    satir_say = 0
    ozet = {"son_ay": f"{son[0]}-{son[1]:02d}", "kalibrasyon": f"{KAL[0]}-{KAL[1]}", "isaret": defaultdict(int)}
    with open(cikti, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["il", "yil", "ay", "olcek_ay", "spi", "spei",
                    "spi_isaret", "spei_isaret", "spei_dagilim", "gecici"])
        for il in sorted(seriler, key=lambda s: (s == "Türkiye", s)):
            t, P, E = seriler[il]
            sn = indeksler(t, P, E)
            for olc in OLCEKLER:
                spi, spei, spi_is, spei_is, dag = sn[olc]
                for i, (y, m) in enumerate(t):
                    if not (np.isfinite(spi[i]) or np.isfinite(spei[i])):
                        continue
                    f = lambda v: "" if not np.isfinite(v) else f"{v:.2f}"
                    w.writerow([il, y, m, olc, f(spi[i]), f(spei[i]),
                                spi_is[i], spei_is[i], dag[i], "evet" if (y, m) in gecici else ""])
                    satir_say += 1
                    for s in (spi_is[i] + ";" + spei_is[i]).split(";"):
                        if s:
                            ozet["isaret"][s] += 1
                    if il == "Türkiye" and olc == 12 and m == 12:
                        ozet.setdefault("turkiye_spei12_aralik", {})[y] = round(float(spei[i]), 2)
                        ozet.setdefault("turkiye_spi12_aralik", {})[y] = round(float(spi[i]), 2)
    ozet["satir"] = satir_say
    k = ozet.get("turkiye_spei12_aralik", {})
    ozet["en_kurak_5_yil_spei12_aralik"] = sorted(k.items(), key=lambda a: a[1])[:5]
    print(json.dumps(ozet, ensure_ascii=False, indent=1, default=dict))
    if ozet_yol:
        json.dump(ozet, open(ozet_yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=dict)


if __name__ == "__main__":
    main()
