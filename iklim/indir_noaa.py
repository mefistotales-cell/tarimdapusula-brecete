#!/usr/bin/env python3
"""NOAA GHCN-Daily: bir ülkenin bütün istasyonlarının günlük verisini indirir.

Kaynak: NOAA'nın AWS açık arşivi (https://registry.opendata.aws/noaa-ghcn/),
kova noaa-ghcn-pds. Bu arşiv toplu indirme için yayımlanmıştır; ncei.noaa.gov
sitesine istek atılmaz, o yüzden o sitenin robots.txt kuralları devreye girmez.

Değerler olduğu gibi kaydedilir: eksik gün doldurulmaz, kalite bayrağı (Q_FLAG)
taşıyan kayıtlar atılmaz. Birimler GHCN'deki gibidir (TMAX/TMIN/TAVG: 0,1 °C,
PRCP: 0,1 mm, SNWD: mm).

Kullanım: python3 indir_noaa.py --ulke TU --cikti veri/
"""
import argparse
import pathlib
import sys
import time
import urllib.request

KOVA = "https://noaa-ghcn-pds.s3.amazonaws.com"
AJAN = "iklim-arsiv-indirici/1.0 (python-urllib; GHCN-Daily AWS acik arsivi)"


def getir(yol, hedef, deneme=4):
    for i in range(deneme):
        try:
            istek = urllib.request.Request(f"{KOVA}/{yol}", headers={"User-Agent": AJAN})
            with urllib.request.urlopen(istek, timeout=120) as y:
                veri = y.read()
            hedef.write_bytes(veri)
            return len(veri)
        except Exception as e:  # ağ hatası: bekle, yeniden dene
            if i == deneme - 1:
                raise
            print(f"  yeniden deneniyor ({e})", file=sys.stderr)
            time.sleep(2 ** i)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--ulke", default="TU", help="GHCN ülke kodu (Türkiye: TU)")
    p.add_argument("--cikti", default="veri", type=pathlib.Path)
    p.add_argument("--bekle", default=0.5, type=float, help="istekler arası saniye")
    a = p.parse_args()

    (a.cikti / "istasyon").mkdir(parents=True, exist_ok=True)
    for ad in ("ghcnd-stations.txt", "ghcnd-inventory.txt", "readme.txt"):
        getir(ad, a.cikti / ad)

    kimlikler = [s[:11] for s in (a.cikti / "ghcnd-stations.txt").read_text().splitlines()
                 if s.startswith(a.ulke)]
    print(f"{len(kimlikler)} istasyon ({a.ulke})")
    for k in kimlikler:
        hedef = a.cikti / "istasyon" / f"{k}.csv"
        try:
            n = getir(f"csv/by_station/{k}.csv", hedef)
            print(f"  {k}: {n // 1024} KB")
        except Exception as e:
            print(f"  {k}: indirilemedi ({e})", file=sys.stderr)
        time.sleep(a.bekle)


if __name__ == "__main__":
    main()
