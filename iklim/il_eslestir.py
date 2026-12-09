#!/usr/bin/env python3
"""GHCN istasyonlarını il sınırlarıyla eşleştirir; 81 il için kapsam tablosu çıkarır.

Girdi: indir_noaa.py çıktısı ve il sınırları (GeoJSON, boylam/enlem, her
özellikte "il" alanı). Konumdan il bulunur (nokta-çokgen testi). İstasyon adı bir
ilin adıyla başlıyorsa önce o il alınır (sınır çokgenleri sadeleştirilmiş
olduğundan sınıra yakın il merkezleri yanlış ile düşebilir). Kıyıya çok
yakın olup hiçbir çokgene düşmeyen istasyon en yakın köşesi olan ile verilir
ve "yakinlik" olarak işaretlenir.

Çıktılar (cikti klasörüne):
  istasyon_il.csv  : istasyon, ad, enlem, boylam, rakım, il, yöntem, ilk/son tarih, öğe sayıları
  il_kapsam.csv    : 81 il, istasyon sayısı, en geç veri tarihi, son 365 günde TMAX/PRCP gün sayısı

Kullanım: python3 il_eslestir.py --veri veri/ --sinirlar il_sinirlari.geojson
"""
import argparse
import csv
import datetime as dt
import json
import pathlib


def icinde(x, y, halka):
    ic = False
    j = len(halka) - 1
    for i in range(len(halka)):
        xi, yi = halka[i][:2]
        xj, yj = halka[j][:2]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            ic = not ic
        j = i
    return ic


def cokgenler(geo):
    return geo["coordinates"] if geo["type"] == "MultiPolygon" else [geo["coordinates"]]


def il_bul(lon, lat, iller):
    for ad, cg in iller:
        for c in cg:
            if icinde(lon, lat, c[0]) and not any(icinde(lon, lat, d) for d in c[1:]):
                return ad, "sinir"
    en = min(((ad, min((px - lon) ** 2 + (py - lat) ** 2 for c in cg for h in c for px, py in h))
              for ad, cg in iller), key=lambda t: t[1])
    return en[0], "yakinlik"


def katla(m):
    m = m.upper().replace("İ", "I").replace("I", "I")
    for a, b in zip("ÇĞİÖŞÜÂ", "CGIOSUA"):
        m = m.replace(a, b)
    return "".join(ch for ch in m if ch.isalpha())


def ada_gore(istasyon_adi, iller):
    """İstasyon adı bir ilin adıyla başlıyorsa o il (AFYON -> Afyonkarahisar dahil)."""
    ad = katla(istasyon_adi.split("/")[0].split("(")[0])
    adaylar = [il for il, _ in iller if ad and (katla(il).startswith(ad) or ad.startswith(katla(il)))]
    return max(adaylar, key=len) if len(adaylar) >= 1 and len(ad) >= 4 else None


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--veri", default="veri", type=pathlib.Path)
    p.add_argument("--sinirlar", required=True, type=pathlib.Path)
    p.add_argument("--ulke", default="TU")
    a = p.parse_args()

    iller = [(f["properties"]["il"], cokgenler(f["geometry"]))
             for f in json.loads(a.sinirlar.read_text(encoding="utf-8"))["features"]]

    satirlar = []
    for s in (a.veri / "ghcnd-stations.txt").read_text().splitlines():
        if not s.startswith(a.ulke):
            continue
        k, lat, lon, rak, ad = s[:11], float(s[12:20]), float(s[21:30]), s[31:37].strip(), s[41:71].strip()
        il = ada_gore(ad, iller)
        yontem = "ad"
        if not il:
            il, yontem = il_bul(lon, lat, iller)
        dosya = a.veri / "istasyon" / f"{k}.csv"
        ilk = son = ""
        sayi = {}
        tarihler = {"TMAX": set(), "PRCP": set()}
        if dosya.exists():
            with dosya.open() as f:
                for r in csv.DictReader(f):
                    d = r["DATE"]
                    ilk = d if not ilk or d < ilk else ilk
                    son = d if d > son else son
                    sayi[r["ELEMENT"]] = sayi.get(r["ELEMENT"], 0) + 1
                    if r["ELEMENT"] in tarihler:
                        tarihler[r["ELEMENT"]].add(d)
        satirlar.append(dict(istasyon=k, ad=ad, enlem=lat, boylam=lon, rakim_m=rak, il=il,
                             il_yontemi=yontem, ilk_tarih=ilk, son_tarih=son,
                             TMAX_gun=sayi.get("TMAX", 0), TMIN_gun=sayi.get("TMIN", 0),
                             TAVG_gun=sayi.get("TAVG", 0), PRCP_gun=sayi.get("PRCP", 0),
                             _tmax=tarihler["TMAX"], _prcp=tarihler["PRCP"]))

    alanlar = [c for c in satirlar[0] if not c.startswith("_")]
    with (a.veri / "istasyon_il.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, alanlar, extrasaction="ignore")
        w.writeheader()
        w.writerows(sorted(satirlar, key=lambda r: (r["il"], r["istasyon"])))

    en_gec = max(r["son_tarih"] for r in satirlar if r["son_tarih"])
    bitis = dt.datetime.strptime(en_gec, "%Y%m%d").date()
    pencere = {(bitis - dt.timedelta(days=i)).strftime("%Y%m%d") for i in range(365)}
    with (a.veri / "il_kapsam.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["il", "istasyon_sayisi", "istasyonlar", "son_veri_tarihi",
                    f"son365_TMAX_gun", f"son365_PRCP_gun"])
        for ad, _ in sorted(iller, key=lambda t: t[0]):
            ist = [r for r in satirlar if r["il"] == ad]
            tmax = set().union(*[r["_tmax"] for r in ist]) & pencere if ist else set()
            prcp = set().union(*[r["_prcp"] for r in ist]) & pencere if ist else set()
            w.writerow([ad, len(ist), " ".join(r["istasyon"] for r in ist),
                        max((r["son_tarih"] for r in ist), default=""), len(tmax), len(prcp)])
    dolu = len({r["il"] for r in satirlar})
    print(f"{len(satirlar)} istasyon, {dolu}/{len(iller)} ilde en az bir istasyon. "
          f"Son 365 gün penceresi {en_gec} tarihinde biter.")


if __name__ == "__main__":
    main()
