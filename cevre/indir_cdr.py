#!/usr/bin/env python3
"""Çevre, Şehircilik ve İklim Değişikliği Bakanlığı: 2015–2018 İl Çevre Durum Raporları.

Bakanlığın ÇED arşiv sayfalarındaki il il PDF bağlantılarını bulur, indirir ve
tek bir zip yapar. Yalnızca Python 3 standart kütüphanesi gerekir.

Nasıl davranır:
  * İstek atmadan önce her alan adının robots.txt dosyasını okur; yasaklanan
    adrese gitmez, bunu listeye "robots_yasak" diye yazar.
  * Kendini dürüstçe tanıtır ve istekler arasında bekler (varsayılan 1,5 sn).
  * Dosyaları değiştirmez; adlarını yıl ve bağlantı metninden (il adı) verir.
  * Yarıda kalırsa yeniden çalıştırıldığında indirilmiş dosyaları atlar.

Türkiye dışından ya da veri merkezlerinden gelen bağlantılar site tarafından
kesilebilir; betiği Türkiye'deki bir bilgisayarda çalıştırın.

Kullanım:  python3 indir_cdr.py            (çıktı: il_cevre_durum_raporlari/ ve .zip)
"""
import csv
import html.parser
import pathlib
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import zipfile

SAYFALAR = {
    2015: "https://ced.csb.gov.tr/2015-yili-il-cevre-durum-raporlari-i-82527",
    2016: "https://ced.csb.gov.tr/2016-yili-il-cevre-durum-raporlari-i-82529",
    2017: "https://ced.csb.gov.tr/2017-yili-il-cevre-durum-raporlari-i-85928",
    2018: "https://ced.csb.gov.tr/2018-yili-il-cevre-durum-raporlari-i-91886",
}
AJAN = "il-cevre-durum-raporu-arsivleyici/1.0 (python-urllib; kisisel arastirma arsivi)"
BEKLE = 1.5
CIKTI = pathlib.Path("il_cevre_durum_raporlari")

_robots = {}


def izinli(url):
    p = urllib.parse.urlsplit(url)
    kok = f"{p.scheme}://{p.netloc}"
    if kok not in _robots:
        rp = urllib.robotparser.RobotFileParser()
        try:
            istek = urllib.request.Request(kok + "/robots.txt", headers={"User-Agent": AJAN})
            with urllib.request.urlopen(istek, timeout=60) as y:
                rp.parse(y.read().decode("utf-8", "replace").splitlines())
            print(f"robots.txt okundu: {kok}")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                rp.disallow_all = True
            else:  # 404 vb.: robots.txt yok, kural yok
                rp.allow_all = True
            print(f"robots.txt {kok}: HTTP {e.code}")
        _robots[kok] = rp
    return _robots[kok].can_fetch(AJAN, url)


def getir(url):
    istek = urllib.request.Request(url, headers={"User-Agent": AJAN})
    for i in range(4):
        try:
            with urllib.request.urlopen(istek, timeout=180) as y:
                return y.read()
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            if i == 3:
                raise
            time.sleep(5 * (i + 1))


class Baglantilar(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.liste, self._href, self._metin = [], None, []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self._href, self._metin = dict(attrs).get("href"), []

    def handle_data(self, data):
        if self._href is not None:
            self._metin.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self._href:
            self.liste.append((self._href, " ".join("".join(self._metin).split())))
            self._href = None


def dosya_adi(metin, url):
    ad = metin or pathlib.PurePosixPath(urllib.parse.urlsplit(url).path).stem
    ad = re.sub(r"(?i)\b(20\d\d|yılı|yili|il|çevre|cevre|durum|raporu|pdf|indir)\b", " ", ad)
    ad = unicodedata.normalize("NFKD", ad.replace("ı", "i").replace("İ", "I"))
    ad = re.sub(r"[^A-Za-z0-9]+", "-", ad.encode("ascii", "ignore").decode()).strip("-").lower()
    return ad or "adsiz"


def main():
    CIKTI.mkdir(exist_ok=True)
    kayit = []
    for yil, sayfa in SAYFALAR.items():
        if not izinli(sayfa):
            print(f"{yil}: robots.txt sayfaya izin vermiyor, atlandı")
            kayit.append([yil, "", sayfa, "", 0, "robots_yasak"])
            continue
        b = Baglantilar()
        b.feed(getir(sayfa).decode("utf-8", "replace"))
        time.sleep(BEKLE)
        pdfler, gorulen = [], set()
        for href, metin in b.liste:
            url = urllib.parse.urljoin(sayfa, href)
            if re.search(r"\.pdf($|\?)", url, re.I) and url not in gorulen:
                gorulen.add(url)
                pdfler.append((url, metin))
        print(f"{yil}: {len(pdfler)} PDF bağlantısı")
        klasor = CIKTI / str(yil)
        klasor.mkdir(exist_ok=True)
        kullanilan = set()
        for url, metin in pdfler:
            ad = dosya_adi(metin, url)
            while ad in kullanilan:
                ad += "-2"
            kullanilan.add(ad)
            hedef = klasor / f"{ad}.pdf"
            if hedef.exists() and hedef.stat().st_size > 0:
                kayit.append([yil, metin, url, str(hedef), hedef.stat().st_size, "zaten_var"])
                continue
            if not izinli(url):
                kayit.append([yil, metin, url, "", 0, "robots_yasak"])
                continue
            try:
                veri = getir(url)
                durum = "tamam" if veri[:5] == b"%PDF-" else "pdf_degil"
                hedef.write_bytes(veri)
                kayit.append([yil, metin, url, str(hedef), len(veri), durum])
                print(f"  {hedef.name}  {len(veri) // 1024} KB  {durum}")
            except Exception as e:
                kayit.append([yil, metin, url, "", 0, f"hata: {e}"])
                print(f"  HATA {url}: {e}", file=sys.stderr)
            time.sleep(BEKLE)

    with (CIKTI / "liste.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["yil", "baglanti_metni", "url", "dosya", "bayt", "durum"])
        w.writerows(kayit)

    print("\nÖzet:")
    for yil in SAYFALAR:
        tamam = sum(1 for r in kayit if r[0] == yil and r[5] in ("tamam", "zaten_var"))
        print(f"  {yil}: {tamam} dosya" + ("" if tamam >= 81 else "  <- 81'den az, liste.csv'ye bakın"))

    zipyol = CIKTI.with_suffix(".zip")
    with zipfile.ZipFile(zipyol, "w", zipfile.ZIP_STORED) as z:  # PDF zaten sıkışık
        for p in sorted(CIKTI.rglob("*")):
            if p.is_file():
                z.write(p, p.relative_to(CIKTI.parent))
    print(f"\nZip: {zipyol.resolve()}")


if __name__ == "__main__":
    main()
