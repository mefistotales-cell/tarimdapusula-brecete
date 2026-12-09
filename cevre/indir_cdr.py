#!/usr/bin/env python3
"""Çevre, Şehircilik ve İklim Değişikliği Bakanlığı: 2015–2018 İl Çevre Durum Raporları.

Bakanlığın ÇED arşiv sayfalarındaki PDF bağlantılarını bulur, indirir, tek zip yapar.

KURULUM (bir kez):   pip install truststore
ÇALIŞTIRMA:          python indir_cdr.py
                     (yalnızca bir yıl için: python indir_cdr.py 2016)
                     (deneme, ilk 40 yeni dosya: python indir_cdr.py --ilk 40)

Çıktı, betiğin çalıştığı klasörde:
  il_cevre_durum_raporlari/2015/001_Adana.pdf ...
  il_cevre_durum_raporlari/liste.csv      her bağlantı ve durumu
  il_cevre_durum_raporlari.zip

Nasıl davranır:
  * Önce robots.txt'yi okur. Okuyamazsa ya da kural yasaklıyorsa HİÇBİR ŞEY
    indirmeden durur.
  * Kendini dürüstçe tanıtır, istekler arasında 1,5 sn bekler, tek bağlantı kullanır.
  * Dosyalara dokunmaz. Gelen yanıt PDF değilse (ör. hata sayfası) .pdf_degil
    uzantısıyla ayrı saklar ve sonraki çalıştırmada yeniden dener.
  * Yarıda kalırsa yeniden çalıştırın: inmiş dosyaları atlar, kaldığı yerden sürer.
  * Bakanlık sunucusu (webdosya.csb.gov.tr) sertifika zincirini eksik gönderiyor.
    "truststore" kuruluysa Windows/macOS'un kendi sertifika doğrulaması kullanılır;
    bu doğrulama eksik ara sertifikayı kendisi tamamlar. Doğrulama hiçbir koşulda
    kapatılmaz.

Bakanlık, Türkiye dışından ve veri merkezlerinden gelen bağlantıları kesebiliyor;
betiği Türkiye'deki bir bilgisayarda çalıştırın.
"""
import csv
import html.parser
import pathlib
import re
import ssl
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import zipfile

try:
    import truststore

    truststore.inject_into_ssl()
    DOGRULAMA = "işletim sistemi (truststore)"
except ImportError:
    DOGRULAMA = "Python varsayılanı"

SAYFALAR = {
    "2015": "https://ced.csb.gov.tr/2015-yili-il-cevre-durum-raporlari-i-82527",
    "2016": "https://ced.csb.gov.tr/2016-yili-il-cevre-durum-raporlari-i-82529",
    "2017": "https://ced.csb.gov.tr/2017-yili-il-cevre-durum-raporlari-i-85928",
    "2018": "https://ced.csb.gov.tr/2018-yili-il-cevre-durum-raporlari-i-91886",
}
AJAN = "il-cevre-durum-raporu-arsivleyici/2.0 (Python; kisisel arastirma arsivi)"
BEKLE = 1.5
CIKTI = pathlib.Path("il_cevre_durum_raporlari")

_robots = {}

# webdosya.csb.gov.tr'nin sertifikasını imzalayan ara sertifika. Sunucu bunu göndermiyor;
# sertifikanın kendi "Authority Information Access" alanındaki adres budur. Tarayıcılar
# eksik zinciri aynı yoldan tamamlar. Kök sertifika doğrulaması değişmez: ara sertifika
# ancak cihazın güvendiği bir köke bağlanıyorsa kabul edilir.
ARA_SERTIFIKA = "http://crt.sectigo.com/SSL2BUYEMEARSAOrganizationValidationSecureServerCA.crt"
_zincir_tamam = False


def zinciri_tamamla():
    global _zincir_tamam
    if _zincir_tamam or DOGRULAMA.startswith("işletim"):
        return False
    with urllib.request.urlopen(ARA_SERTIFIKA, timeout=60) as y:
        der = y.read()
    ctx = ssl.create_default_context()
    ctx.load_verify_locations(cadata=ssl.DER_cert_to_PEM_cert(der))
    urllib.request.install_opener(urllib.request.build_opener(urllib.request.HTTPSHandler(context=ctx)))
    _zincir_tamam = True
    print("Eksik ara sertifika yayıncısından alındı (Sectigo); doğrulama sürüyor.")
    return True


class Sinir(Exception):
    pass


class Dur(Exception):
    pass


def getir(url, zaman=180):
    istek = urllib.request.Request(url, headers={"User-Agent": AJAN})
    son = None
    for deneme in range(4):
        try:
            with urllib.request.urlopen(istek, timeout=zaman) as y:
                return y.read()
        except urllib.error.HTTPError:
            raise
        except urllib.error.URLError as e:
            if isinstance(e.reason, ssl.SSLCertVerificationError):
                if zinciri_tamamla():
                    continue
                raise Dur(
                    f"Sertifika doğrulanamadı: {url}\n"
                    "  Çözüm: komut satırında  pip install truststore  çalıştırıp betiği yeniden başlatın."
                ) from e
            son = e
        except (TimeoutError, ConnectionError) as e:
            son = e
        time.sleep(5 * (deneme + 1))
    raise son


def izinli(url):
    p = urllib.parse.urlsplit(url)
    kok = f"{p.scheme}://{p.netloc}"
    if kok not in _robots:
        rp = urllib.robotparser.RobotFileParser()
        try:
            rp.parse(getir(kok + "/robots.txt", 60).decode("utf-8", "replace").splitlines())
            print(f"robots.txt okundu: {kok}")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                rp.disallow_all = True
            elif 400 <= e.code < 500:  # 404 vb.: robots.txt yok, kural yok
                rp.allow_all = True
            else:
                raise Dur(f"{kok}/robots.txt okunamadı (HTTP {e.code}). Hiçbir şey indirilmedi.")
            print(f"robots.txt {kok}: HTTP {e.code}")
        except Dur:
            raise
        except Exception as e:
            raise Dur(f"{kok} sitesine bağlanılamadı ({e}). Durdu; yeniden çalıştırınca kaldığı yerden sürer.")
        _robots[kok] = rp
    return _robots[kok].can_fetch(AJAN, url)


def guvenli(url):
    """Bakanlık sayfasındaki http:// bağlantıları https:// yapar.

    Sayfada bazı PDF'ler düz http ile verilmiş; sunucu düz http'ye yanıt vermiyor
    (zaman aşımı), aynı dosyayı https ile veriyor.
    """
    p = urllib.parse.urlsplit(url)
    if p.scheme == "http" and (p.hostname or "").endswith("csb.gov.tr"):
        return urllib.parse.urlunsplit(("https",) + tuple(p[1:]))
    return url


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


def ad_yap(metin, url):
    ad = metin or urllib.parse.unquote(pathlib.PurePosixPath(urllib.parse.urlsplit(url).path).stem)
    ad = unicodedata.normalize("NFKD", ad.replace("ı", "i").replace("İ", "I"))
    ad = re.sub(r"[^A-Za-z0-9]+", "_", ad.encode("ascii", "ignore").decode()).strip("_")
    return (ad or "adsiz")[:60]


def main():
    argv = sys.argv[1:]
    ilk = None
    if "--ilk" in argv:
        i = argv.index("--ilk")
        ilk = int(argv[i + 1])
        del argv[i:i + 2]
    yillar = argv or list(SAYFALAR)
    indirilen = 0
    print(f"Sertifika doğrulaması: {DOGRULAMA}")
    CIKTI.mkdir(exist_ok=True)
    kayit = []
    try:
        for yil in yillar:
            sayfa = SAYFALAR[yil]
            if not izinli(sayfa):
                print(f"{yil}: robots.txt bu sayfaya izin vermiyor, atlandı")
                kayit.append([yil, "", sayfa, "", 0, "robots_yasak"])
                continue
            b = Baglantilar()
            b.feed(getir(sayfa).decode("utf-8", "replace"))
            time.sleep(BEKLE)
            pdfler, gorulen = [], set()
            for href, metin in b.liste:
                url = guvenli(urllib.parse.urljoin(sayfa, href.strip()))
                if re.search(r"\.pdf($|[?#])", url, re.I) and url not in gorulen:
                    gorulen.add(url)
                    pdfler.append((url, metin))
            print(f"{yil}: {len(pdfler)} PDF bağlantısı")
            klasor = CIKTI / yil
            klasor.mkdir(exist_ok=True)
            for i, (url, metin) in enumerate(pdfler, 1):
                hedef = klasor / f"{i:03d}_{ad_yap(metin, url)}.pdf"
                if hedef.exists() and hedef.read_bytes()[:5] == b"%PDF-":
                    kayit.append([yil, metin, url, str(hedef), hedef.stat().st_size, "zaten_var"])
                    continue
                if not izinli(url):
                    kayit.append([yil, metin, url, "", 0, "robots_yasak"])
                    continue
                if ilk is not None and indirilen >= ilk:
                    raise Sinir
                indirilen += 1
                print(f"  [{i}/{len(pdfler)}] {hedef.name}", end="", flush=True)
                try:
                    veri = getir(url)
                    if veri[:5] == b"%PDF-":
                        durum, yaz = "tamam", hedef
                    else:  # hata sayfası vb.: .pdf sayılmasın, sonraki çalıştırmada yeniden denensin
                        durum, yaz = "pdf_degil", hedef.with_suffix(".pdf_degil")
                    yaz.write_bytes(veri)
                    kayit.append([yil, metin, url, str(yaz), len(veri), durum])
                    print(f"  {len(veri) // 1024} KB  {durum}")
                except Dur:
                    raise
                except Exception as e:
                    kayit.append([yil, metin, url, "", 0, f"hata: {e}"])
                    print(f"  HATA: {e}")
                time.sleep(BEKLE)
    except Sinir:
        print(f"\n{ilk} dosyalık deneme sınırına ulaşıldı. Devam için sınırı kaldırıp yeniden çalıştırın;"
              " inmiş dosyalar atlanır.")
    except Dur as e:
        print(f"\nDURDU: {e}")
    except KeyboardInterrupt:
        print("\nKullanıcı durdurdu. Yeniden çalıştırınca kaldığı yerden sürer.")

    if kayit:
        with (CIKTI / "liste.csv").open("w", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f)
            w.writerow(["yil", "baglanti_metni", "url", "dosya", "bayt", "durum"])
            w.writerows(kayit)

    print("\nÖzet:")
    for yil in SAYFALAR:
        d = CIKTI / yil
        n = len(list(d.glob("*.pdf"))) if d.exists() else 0
        hata = sum(1 for r in kayit if r[0] == yil and r[5] not in ("tamam", "zaten_var"))
        print(f"  {yil}: {n} PDF" + (f", {hata} sorunlu (liste.csv)" if hata else ""))

    pdfs = sorted(CIKTI.rglob("*.pdf"))
    if pdfs:
        zipyol = CIKTI.with_suffix(".zip")
        with zipfile.ZipFile(zipyol, "w", zipfile.ZIP_STORED) as z:  # PDF zaten sıkışık
            for p in pdfs + [CIKTI / "liste.csv"]:
                if p.exists():
                    z.write(p, p.relative_to(CIKTI.parent))
        print(f"\nZip: {zipyol.resolve()}")


if __name__ == "__main__":
    main()
