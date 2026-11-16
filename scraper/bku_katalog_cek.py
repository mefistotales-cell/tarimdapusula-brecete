#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
BKÜ Veri Tabanı (bku.tarimorman.gov.tr) -> SQL katalog aktarıcı

"Ruhsat Detaylı Arama" sayfasındaki TÜM kayıtları (ruhsatlı + iptal + kısıtlı)
sayfa sayfa okur, ruhsat grubunu (İnsektisit, Fungisit ...) ekler ve
tablo + INSERT içeren bir .sql dosyası (ayrıca .csv) üretir.

Kurulum (bir kez):
    pip install playwright
    playwright install chromium

Çalıştırma:
    python bku_katalog_cek.py                      # MySQL/MariaDB biçimi
    python bku_katalog_cek.py --dialect postgres   # postgres | mssql | sqlite
    python bku_katalog_cek.py --goster             # tarayıcıyı görünür açar (sorun ayıklama)

Çıktı: bku_katalog.sql ve bku_katalog.csv (betiğin çalıştığı klasörde)
"""
import argparse
import csv
import re
import sys
import time
from datetime import datetime

URL = "https://bku.tarimorman.gov.tr/BKURuhsat/Index"
TABLO = "bku_urun"
SUTUNLAR = [
    "bku_id", "urun_adi", "ruhsat_turu", "ruhsat_durumu", "ruhsat_grubu",
    "aktif_madde", "aktif_madde_id", "firma_adi", "firma_adres", "firma_id",
    "ruhsat_tarihi", "ruhsat_no", "formulasyon_kodu", "formulasyon_adi",
]

SEMA = {
    "mysql": """CREATE TABLE IF NOT EXISTS bku_urun (
  bku_id           INT          NOT NULL PRIMARY KEY,
  urun_adi         VARCHAR(255) NOT NULL,
  ruhsat_turu      VARCHAR(10)  NULL,
  ruhsat_durumu    VARCHAR(30)  NOT NULL,
  ruhsat_grubu     VARCHAR(80)  NULL,
  aktif_madde      VARCHAR(500) NULL,
  aktif_madde_id   INT          NULL,
  firma_adi        VARCHAR(255) NULL,
  firma_adres      VARCHAR(500) NULL,
  firma_id         INT          NULL,
  ruhsat_tarihi    DATE         NULL,
  ruhsat_no        VARCHAR(20)  NULL,
  formulasyon_kodu VARCHAR(20)  NULL,
  formulasyon_adi  VARCHAR(150) NULL,
  KEY ix_bku_urun_adi (urun_adi),
  KEY ix_bku_ruhsat_no (ruhsat_no),
  KEY ix_bku_durum (ruhsat_durumu),
  KEY ix_bku_grup (ruhsat_grubu)
) DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_turkish_ci;
""",
    "generic": """CREATE TABLE bku_urun (
  bku_id           INT          NOT NULL PRIMARY KEY,
  urun_adi         {T}(255) NOT NULL,
  ruhsat_turu      {T}(10)  NULL,
  ruhsat_durumu    {T}(30)  NOT NULL,
  ruhsat_grubu     {T}(80)  NULL,
  aktif_madde      {T}(500) NULL,
  aktif_madde_id   INT          NULL,
  firma_adi        {T}(255) NULL,
  firma_adres      {T}(500) NULL,
  firma_id         INT          NULL,
  ruhsat_tarihi    DATE         NULL,
  ruhsat_no        {T}(20)  NULL,
  formulasyon_kodu {T}(20)  NULL,
  formulasyon_adi  {T}(150) NULL
);
CREATE INDEX ix_bku_urun_adi  ON bku_urun (urun_adi);
CREATE INDEX ix_bku_ruhsat_no ON bku_urun (ruhsat_no);
CREATE INDEX ix_bku_durum     ON bku_urun (ruhsat_durumu);
CREATE INDEX ix_bku_grup      ON bku_urun (ruhsat_grubu);
""",
}


# ---------------------------------------------------------------- ayrıştırma
def son_parantez(metin):
    """'AD (içerik)' -> ('AD', 'içerik'). Sondaki parantez grubunu ayırır;
    ad içinde parantez olsa bile yalnızca en sondaki dengeli grubu alır."""
    s = (metin or "").strip()
    if not s.endswith(")"):
        return s, None
    derinlik = 0
    for i in range(len(s) - 1, -1, -1):
        if s[i] == ")":
            derinlik += 1
        elif s[i] == "(":
            derinlik -= 1
            if derinlik == 0:
                return s[:i].strip(), s[i + 1:-1].strip()
    return s, None


def href_id(href):
    m = re.search(r"/Details/(\d+)", href or "")
    return int(m.group(1)) if m else None


def tarih_iso(s):
    try:
        return datetime.strptime((s or "").strip(), "%d.%m.%Y").strftime("%Y-%m-%d")
    except ValueError:
        return None


def satir_coz(h):
    """h: tarayıcıdan gelen ham hücre metinleri ve bağlantıları."""
    ad, tur = son_parantez(h["urun"])
    if tur not in ("İTHAL", "İMAL"):
        ad, tur = h["urun"].strip(), None
    firma, adres = son_parantez(h["firma"])
    fkod, fad = son_parantez(h["formulasyon"])
    if fkod.strip("- ") == "":
        fkod, fad = None, None
    return {
        "bku_id": href_id(h["urun_href"]),
        "urun_adi": ad,
        "ruhsat_turu": tur,
        "ruhsat_durumu": h["durum"].strip(),
        "ruhsat_grubu": None,
        "aktif_madde": h["aktif"].strip() or None,
        "aktif_madde_id": href_id(h["aktif_href"]),
        "firma_adi": firma or None,
        "firma_adres": adres,
        "firma_id": href_id(h["firma_href"]),
        "ruhsat_tarihi": tarih_iso(h["tarih"]),
        "ruhsat_no": h["no"].strip() or None,
        "formulasyon_kodu": fkod,
        "formulasyon_adi": fad,
    }


def bilgi_coz(metin):
    """'5.586 kayıttan 1 - 100 arası' -> (toplam, ilk, son)"""
    sayilar = [int(x.replace(".", "")) for x in re.findall(r"\d[\d.]*", metin or "")]
    if len(sayilar) >= 3:
        return sayilar[0], sayilar[1], sayilar[2]
    return 0, 0, 0


# ---------------------------------------------------------------------- SQL
def sql_deger(v, dialect):
    if v is None:
        return "NULL"
    if isinstance(v, int):
        return str(v)
    s = str(v).replace("'", "''")
    if dialect == "mysql":
        s = s.replace("\\", "\\\\")
    return ("N'" if dialect == "mssql" else "'") + s + "'"


def sql_yaz(kayitlar, yol, dialect):
    with open(yol, "w", encoding="utf-8", newline="\n") as f:
        f.write("-- BKÜ Veri Tabanı kataloğu | kaynak: %s\n" % URL)
        f.write("-- Çekim tarihi: %s | kayıt: %d\n\n" % (datetime.now().strftime("%Y-%m-%d %H:%M"), len(kayitlar)))
        if dialect == "mysql":
            f.write("SET NAMES utf8mb4;\n" + SEMA["mysql"])
        else:
            f.write(SEMA["generic"].replace("{T}", "NVARCHAR" if dialect == "mssql" else "VARCHAR"))
        f.write("\nDELETE FROM %s;\n\n" % TABLO)
        bas = "INSERT INTO %s (%s) VALUES\n" % (TABLO, ", ".join(SUTUNLAR))
        for i in range(0, len(kayitlar), 500):
            parca = kayitlar[i:i + 500]
            f.write(bas + ",\n".join(
                "(" + ", ".join(sql_deger(k[s], dialect) for s in SUTUNLAR) + ")" for k in parca) + ";\n\n")


def csv_yaz(kayitlar, yol):
    with open(yol, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=SUTUNLAR, delimiter=";")
        w.writeheader()
        w.writerows(kayitlar)


def wix_csv_yaz(kayitlar, yol):
    """Wix CMS 'tp-bku-urunler' koleksiyonunun alan anahtarlarıyla CSV.
    ID sütunu (bku-<kayıt no>) Wix'teki mevcut öğelerle aynıdır; tekrar içe
    aktarmada kayıtlar çoğalmaz, güncellenir."""
    alanlar = ["ID", "productName", "licenseType", "registrationStatus", "licenseGroup",
               "activeIngredient", "companyName", "companyAddress", "licenseDate", "licenseNo",
               "formulationCode", "formulationName", "sourceRecordId",
               "activeIngredientSourceId", "companySourceId", "sourceUrl"]
    with open(yol, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(alanlar)
        for k in kayitlar:
            if not k["bku_id"]:
                continue
            w.writerow([
                "bku-%d" % k["bku_id"], k["urun_adi"], k["ruhsat_turu"] or "", k["ruhsat_durumu"],
                k["ruhsat_grubu"] or "", k["aktif_madde"] or "", k["firma_adi"] or "",
                k["firma_adres"] or "", k["ruhsat_tarihi"] or "", k["ruhsat_no"] or "",
                k["formulasyon_kodu"] or "", k["formulasyon_adi"] or "", k["bku_id"],
                k["aktif_madde_id"] or "", k["firma_id"] or "",
                "https://bku.tarimorman.gov.tr/BKURuhsat/Details/%d" % k["bku_id"],
            ])


# ------------------------------------------------------------------ tarayıcı
JS_SATIRLAR = """() => [...document.querySelectorAll('table tbody tr')].map(tr => {
  const td = [...tr.querySelectorAll('td')];
  if (td.length < 7) return null;
  const t = i => td[i].innerText.replace(/\\s+/g, ' ').trim();
  const h = i => { const a = td[i].querySelector('a'); return a ? a.getAttribute('href') : ''; };
  return {urun: t(0), urun_href: h(0), durum: t(1), aktif: t(2), aktif_href: h(2),
          firma: t(3), firma_href: h(3), tarih: t(4), no: t(5), formulasyon: t(6)};
}).filter(Boolean)"""


class Cekici:
    def __init__(self, page, bekleme):
        self.page = page
        self.bekleme = bekleme

    def bilgi(self):
        el = self.page.locator(".dataTables_info, [role=status]").first
        return el.inner_text().strip() if el.count() else ""

    def ilk_satir(self):
        a = self.page.locator("table tbody tr td a").first
        return (a.get_attribute("href") or "") if a.count() else ""

    def degisim_bekle(self, onceki, sure=30):
        """Tablo içeriği/bilgi satırı değişene kadar bekler."""
        bitis = time.time() + sure
        while time.time() < bitis:
            time.sleep(0.4)
            try:
                if (self.bilgi(), self.ilk_satir()) != onceki:
                    break
            except Exception:
                pass
        try:
            self.page.wait_for_load_state("networkidle", timeout=15000)
        except Exception:
            pass
        time.sleep(self.bekleme)

    def durum(self):
        return (self.bilgi(), self.ilk_satir())

    def sayfa_boyutu_100(self):
        sel = self.page.locator("select[name$='_length']")
        if not sel.count():
            sel = self.page.locator("select:has(option[value='75'])")
        once = self.durum()
        sel.first.select_option("100")
        self.degisim_bekle(once)

    def grup_secici(self):
        return self.page.locator("select").filter(has_text="RUHSAT GRUBU").first

    def gruplar(self):
        return self.grup_secici().evaluate(
            "s => [...s.options].map(o => [o.value, o.textContent.trim()])")

    def grup_sec(self, deger):
        once = self.durum()
        self.grup_secici().select_option(deger)
        self.page.get_by_role("button", name=re.compile("Bul")).first.click()
        self.degisim_bekle(once, sure=12)

    def sonraki(self):
        li = self.page.locator("li.paginate_button.next, li.next, a.paginate_button.next").first
        if not li.count() or "disabled" in (li.get_attribute("class") or ""):
            return False
        once = self.durum()
        hedef = li.locator("a").first if li.locator("a").count() else li
        hedef.click()
        self.degisim_bekle(once)
        return True

    def tumunu_oku(self, etiket):
        kayitlar, gorulen = [], set()
        while True:
            toplam, _, son = bilgi_coz(self.bilgi())
            for h in self.page.evaluate(JS_SATIRLAR):
                k = satir_coz(h)
                anahtar = k["bku_id"] or (k["urun_adi"], k["ruhsat_no"])
                if anahtar not in gorulen:
                    gorulen.add(anahtar)
                    kayitlar.append(k)
            print("  %-45s %5d / %d" % (etiket[:45], len(kayitlar), toplam), flush=True)
            if toplam == 0 or son >= toplam or not self.sonraki():
                break
        return kayitlar, toplam


def calistir(args):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(headless=not args.goster)
        page = b.new_page(locale="tr-TR")
        page.goto(URL, wait_until="networkidle", timeout=90000)
        c = Cekici(page, args.bekleme)
        c.sayfa_boyutu_100()

        # 1) Filtresiz tam liste (asıl kaynak)
        print("Tam liste okunuyor...")
        hepsi, toplam = c.tumunu_oku("TÜMÜ")
        sozluk = {(k["bku_id"] or (k["urun_adi"], k["ruhsat_no"])): k for k in hepsi}

        # 2) Grup grup dolaşıp ruhsat_grubu alanını doldur
        if not args.grupsuz:
            print("Ruhsat grupları işleniyor...")
            for deger, ad in c.gruplar():
                if not deger or "SEÇİNİZ" in ad.upper():
                    continue
                c.grup_sec(deger)
                gk, _ = c.tumunu_oku(ad)
                for k in gk:
                    a = k["bku_id"] or (k["urun_adi"], k["ruhsat_no"])
                    k["ruhsat_grubu"] = ad
                    if a in sozluk:
                        sozluk[a]["ruhsat_grubu"] = ad
                    else:
                        sozluk[a] = k
        b.close()

    kayitlar = sorted(sozluk.values(), key=lambda k: (k["urun_adi"] or "", k["bku_id"] or 0))
    sql_yaz(kayitlar, args.cikti + ".sql", args.dialect)
    csv_yaz(kayitlar, args.cikti + ".csv")
    wix_csv_yaz(kayitlar, args.cikti + "_wix.csv")
    grupsuz = sum(1 for k in kayitlar if not k["ruhsat_grubu"])
    print("\nBitti: %d kayıt yazıldı (sitedeki toplam: %d, grubu boş: %d)" % (len(kayitlar), toplam, grupsuz))
    print("Dosyalar: %s.sql , %s.csv , %s_wix.csv (Wix CMS içe aktarma)" % (args.cikti, args.cikti, args.cikti))
    if len(kayitlar) < toplam:
        print("UYARI: Sitedeki toplamdan az kayıt okundu; --goster ile tekrar deneyin.", file=sys.stderr)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="BKÜ ruhsat listesini SQL kataloğuna çevirir")
    ap.add_argument("--dialect", choices=["mysql", "postgres", "mssql", "sqlite"], default="mysql")
    ap.add_argument("--cikti", default="bku_katalog", help="çıktı dosya adı (uzantısız)")
    ap.add_argument("--bekleme", type=float, default=1.0, help="sayfalar arası bekleme (sn)")
    ap.add_argument("--grupsuz", action="store_true", help="ruhsat grubu turunu atla (daha hızlı)")
    ap.add_argument("--goster", action="store_true", help="tarayıcıyı görünür aç")
    calistir(ap.parse_args())
