"""İl bazında aylık yağış (CHIRPS v3.0) ve referans buharlaşma-terleme (Hobbins ETos)
alan ortalamalarını üretir.

Kullanım: python3 indir.py <il-sinirlari.geojson> <cikti.csv> [onbellek-klasoru]

Kaynaklar (Climate Hazards Center, UC Santa Barbara):
  yağış : https://data.chc.ucsb.edu/products/CHIRPS/v3.0/monthly/global/tifs/
  PET   : https://data.chc.ucsb.edu/products/Hobbins_RefET/ETos_p05_monthly_global/tifs/
İkisi de 0,05° ızgarada. Yalnızca Türkiye kutusu okunur (HTTP aralık isteği).
"""
import csv, json, os, sys, math
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import rasterio
from rasterio.windows import from_bounds
from rasterio.features import geometry_mask
from rasterio.transform import Affine

if os.path.exists("/root/.ccr/ca-bundle.crt"):  # yalnızca bulut ortamındaki vekil sunucu için
    os.environ.setdefault("CURL_CA_BUNDLE", "/root/.ccr/ca-bundle.crt")
os.environ.setdefault("GDAL_HTTP_MAX_RETRY", "5")
os.environ.setdefault("GDAL_HTTP_RETRY_DELAY", "3")

B = "https://data.chc.ucsb.edu/products"
KAYNAK = {
    "yagis": B + "/CHIRPS/v3.0/monthly/global/tifs/chirps-v3.0.{y}.{m:02d}.tif",
    "pet": B + "/Hobbins_RefET/ETos_p05_monthly_global/tifs/ETos_p05.{y}.{m:02d}.tiff",
}
KUTU = (25.5, 35.7, 45.0, 42.2)  # batı, güney, doğu, kuzey
ILK, SON = (1981, 1), (2026, 7)


def aylar():
    y, m = ILK
    while (y, m) <= SON:
        yield y, m
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)


def oku(degisken, y, m, onbellek):
    yol = os.path.join(onbellek, f"{degisken}-{y}-{m:02d}.npy")
    if os.path.exists(yol):
        return np.load(yol)
    with rasterio.open("/vsicurl/" + KAYNAK[degisken].format(y=y, m=m)) as r:
        w = from_bounds(*KUTU, transform=r.transform).round_offsets().round_lengths()
        a = r.read(1, window=w).astype("float32")
        nd = r.nodata
        if nd is not None:
            a[a == nd] = np.nan
        a[a < -1] = np.nan  # -9999 gibi eksik değer işaretleri
        t = r.window_transform(w)
    np.save(yol, a)
    np.save(os.path.join(onbellek, f"_donusum-{degisken}.npy"), np.array(t)[:6])
    return a


def main():
    geo, cikti = sys.argv[1], sys.argv[2]
    onbellek = sys.argv[3] if len(sys.argv) > 3 else "onbellek"
    os.makedirs(onbellek, exist_ok=True)
    liste = list(aylar())
    isler = [(d, y, m) for d in KAYNAK for (y, m) in liste]
    with ThreadPoolExecutor(8) as ex:
        for i, _ in enumerate(ex.map(lambda a: oku(a[0], a[1], a[2], onbellek), isler)):
            if i % 100 == 0:
                print(f"{i}/{len(isler)}", flush=True)

    iller = json.load(open(geo, encoding="utf-8"))["features"]
    maskeler = {}
    for d in KAYNAK:
        ornek = np.load(os.path.join(onbellek, f"{d}-{ILK[0]}-{ILK[1]:02d}.npy"))
        t = Affine(*np.load(os.path.join(onbellek, f"_donusum-{d}.npy")))
        satir_enlem = t.f + (np.arange(ornek.shape[0]) + 0.5) * t.e
        agirlik = np.cos(np.radians(satir_enlem))[:, None] * np.ones(ornek.shape)
        maskeler[d] = {}
        for f in iller:
            ic = ~geometry_mask([f["geometry"]], out_shape=ornek.shape, transform=t, all_touched=False)
            if ic.sum() < 4:  # küçük il: dokunan hücreleri de al
                ic = ~geometry_mask([f["geometry"]], out_shape=ornek.shape, transform=t, all_touched=True)
            maskeler[d][f["properties"]["name"]] = (ic, agirlik * ic)

    with open(cikti, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["il", "yil", "ay", "yagis_mm", "pet_mm", "yagis_hucre", "pet_hucre"])
        for (y, m) in liste:
            a = {d: np.load(os.path.join(onbellek, f"{d}-{y}-{m:02d}.npy")) for d in KAYNAK}
            for f in iller:
                ad = f["properties"]["name"]
                deger, say = [], []
                for d in KAYNAK:
                    ic, wt = maskeler[d][ad]
                    v = a[d]
                    gecerli = ic & np.isfinite(v)
                    ww = np.where(gecerli, wt, 0)
                    deger.append(round(float((np.nan_to_num(v) * ww).sum() / ww.sum()), 2) if ww.sum() > 0 else "")
                    say.append(int(gecerli.sum()))
                w.writerow([ad, y, m, deger[0], deger[1], say[0], say[1]])
    print("bitti:", cikti)


if __name__ == "__main__":
    main()
