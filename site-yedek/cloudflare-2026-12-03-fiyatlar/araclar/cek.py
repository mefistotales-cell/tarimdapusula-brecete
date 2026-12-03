#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Çukurova Defteri borsa ve hal fiyatı çekici.

Kullanım:  python3 cek.py [YYYY-MM-DD]      (varsayılan: bugün, İstanbul saati)
Çıktı:     /workspace/fiyatlar/<tarih>/borsa.json, hal.json, ham/ (ham kaynaklar)
Kural:     Hiçbir sayı tahmin edilmez. Kaynak açılmazsa 'alinamadi' yazılır ve sayfada
           "bu gün alınamadı" gösterilir. Bültenin kendi tarihi her zaman kaydedilir.
Kaynaklar: Adana TB (PDF), Mersin TB (teslim fiyatları + salon bülteni), Konya TB
           (manuel/konya-*.json; yoksa Polatlı TB 'TR Hububat Bülteni' Konya sütunu),
           Gaziantep TB (salon satış fiyatları), Adana/Mersin/Antalya büyükşehir hal listeleri.
"""
import sys, os, re, json, subprocess, datetime, html as ihtml, glob
import requests
from bs4 import BeautifulSoup

KOK = os.path.dirname(os.path.abspath(__file__))
TZ = datetime.timezone(datetime.timedelta(hours=3))
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
AYLAR = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"]

BUGUN = datetime.datetime.now(TZ).date() if len(sys.argv) < 2 else datetime.date.fromisoformat(sys.argv[1])
CIKTI = os.path.join(KOK, BUGUN.isoformat())
HAM = os.path.join(CIKTI, "ham")
os.makedirs(HAM, exist_ok=True)
S = requests.Session(); S.headers["User-Agent"] = UA
ALINAMAYAN = []

def tarih_metni(d):
    return f"{d.day} {AYLAR[d.month-1]} {d.year}"

def get(url, ad=None, **kw):
    r = S.get(url, timeout=40, **kw); r.raise_for_status()
    if ad:
        with open(os.path.join(HAM, ad), "wb") as f: f.write(r.content)
    return r

def post(url, ad=None, **kw):
    r = S.post(url, timeout=40, **kw); r.raise_for_status()
    if ad:
        with open(os.path.join(HAM, ad), "wb") as f: f.write(r.content)
    return r

def say(s):
    """Kaynaktaki sayıyı kanonik 'nokta ondalık' metne çevirir; en az 2 ondalık, gereksiz sıfırlar atılır."""
    s = s.replace("TL", "").replace("₺", "").strip()
    if "," in s: s = s.replace(".", "").replace(",", ".")
    v = float(s)
    t = f"{v:.4f}".rstrip("0")
    if len(t.split(".")[1]) < 2: t = f"{v:.2f}"
    return t

def aralik(s):
    """'27,000 – 28,000' gibi aralıklar da olduğu gibi korunur."""
    parts = [p.strip() for p in re.split(r"[–-]", s) if p.strip()]
    return "–".join(say(p) for p in parts)

def tr_lower(s):
    return s.replace("I", "ı").replace("İ", "i").lower()

def tr_ust(c):
    return {"i": "İ", "ı": "I"}.get(c, c.upper())

def tr_cumle(s):
    s = tr_lower(re.sub(r"(\w)\(", r"\1 (", s.strip()))
    return (tr_ust(s[0]) + s[1:]) if s else s

def tr_baslik(s):
    s = tr_lower(re.sub(r"\s*\(\s*", " (", re.sub(r"\s*\)", ")", s.strip())))
    return re.sub(r"(?<![\wçğıöşü])(\w)", lambda m: tr_ust(m.group(1)), s)

def katla(s):
    return (s.replace("İ","i").replace("I","ı").lower().replace("ı","i").replace("ş","s").replace("ğ","g")
             .replace("ü","u").replace("ö","o").replace("ç","c").replace("â","a"))

GRUP_RE = [("bugday", r"bugday"), ("arpa", r"\barpa"), ("misir", r"misir"), ("cavdar", r"cavdar"),
           ("yulaf", r"yulaf"), ("soya", r"soya")]
def grup(ad):
    k = katla(ad)
    for g, rx in GRUP_RE:
        if re.search(rx, k): return g
    return None

def pdf_metin(yol):
    return subprocess.run(["pdftotext", "-layout", yol, "-"], capture_output=True, text=True, check=True).stdout

def kaydet_hata(kaynak, e):
    ALINAMAYAN.append({"kaynak": kaynak, "hata": f"{type(e).__name__}: {e}"[:300]})

# ---------------------------------------------------------------- ADANA TB
def adana_bulten_tablosu(g, sayfa_html=None):
    if sayfa_html is None:
        r = S.get(f"https://adanatb.org.tr/bultenler/gunluk-islem/{g:%d-%m-%Y}/", timeout=40)
        if r.status_code != 200: return None
        sayfa_html = r.text
    gb = re.findall(r'https://adanatb\.org\.tr/bultenler/gunluk-bulten/%s-\d+/' % g.strftime("%d-%m-%Y"), sayfa_html)
    if not gb: return None
    r2 = get(gb[0], f"adana_bulten_{g:%d%m%Y}.html")
    pd2 = re.findall(r'href="(https://adanatb\.org\.tr/wp-content/uploads/\d{4}/\d{2}/[^"]+\.pdf)"', r2.text)
    pd2 = [p for p in pd2 if g.strftime("%d%m%Y") in p.replace(".", "")]
    if not pd2: return None
    get(pd2[0], f"adana_bulten_{g:%d%m%Y}.pdf")
    sat = adana_bulten_satirlari(pdf_metin(os.path.join(HAM, f"adana_bulten_{g:%d%m%Y}.pdf")))
    return {"baslik": "Günlük bülten, gerçekleşen işlemler", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
            "kaynak": gb[0], "belge": pd2[0], "birim": "TL/kg", "satirlar": sat}

def adana_tb():
    ad = "Adana Ticaret Borsası"; tablolar = []
    d = BUGUN
    for geri in range(0, 6):
        g = BUGUN - datetime.timedelta(days=geri)
        url = f"https://adanatb.org.tr/bultenler/gunluk-islem/{g:%d-%m-%Y}/"
        r = S.get(url, timeout=40)
        if r.status_code != 200: continue
        with open(os.path.join(HAM, f"adana_islem_{g:%d%m%Y}.html"), "wb") as f: f.write(r.content)
        h = r.text
        pdfs = re.findall(r'href="(https://adanatb\.org\.tr/wp-content/uploads/\d{4}/\d{2}/[^"]+\.pdf)"', h)
        pdfs = [p for p in pdfs if g.strftime("%d%m%Y") in p.replace(".", "")]
        if not pdfs: continue
        p = get(pdfs[0], f"adana_islem_{g:%d%m%Y}.pdf"); yol = os.path.join(HAM, f"adana_islem_{g:%d%m%Y}.pdf")
        metin = pdf_metin(yol)
        satirlar = adana_islem_satirlari(metin)
        tablolar.append({"baslik": "Günlük işlem fiyatları", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
                         "kaynak": url, "belge": pdfs[0], "birim": "TL/kg", "satirlar": satirlar})
        # gerçekleşen işlemler (günlük bülten): aynı gün yoksa en son yayımlananı kendi tarihiyle ver
        for gg in range(0, 4):
            g2 = g - datetime.timedelta(days=gg)
            try:
                tb = adana_bulten_tablosu(g2, h if gg == 0 else None)
            except Exception as e:
                kaydet_hata(f"adanatb gunluk-bulten {g2}", e); tb = None
            if tb:
                tablolar.append(tb); break
        return {"id": "adana", "ad": ad, "durum": "ok" if g == BUGUN else "eski", "tablolar": tablolar,
                "not": None if g == BUGUN else f"{tarih_metni(BUGUN)} bülteni henüz yayımlanmadı; son yayımlanan bülten ({tarih_metni(g)}) gösteriliyor."}
    raise RuntimeError("Adana TB: son 6 günde bülten bulunamadı")

DEGER = r"(?:\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?|İşlem gerçekleşmemiştir)"
def adana_islem_satirlari(metin):
    sat = []; bekleyen = ""; bolum = ""
    for ln in metin.splitlines():
        if not ln.strip(): continue
        if "GÜNLÜK İŞLEM FİYATLARI" in ln or "En Düşük" in ln: continue
        if "TMO BUĞDAY" in ln: bolum = "TMO"; bekleyen = ""; continue
        m = re.match(r"^\s*(.*?)\s{2,}(%s)\s{2,}(%s)\s*$" % (DEGER, DEGER), ln)
        if m:
            ad = (bekleyen + " " + m.group(1)).strip(); bekleyen = ""
            if not ad: continue
            if bolum == "TMO": ad = "TMO " + ad
            def v(x): return "İşlem yok" if x.startswith("İşlem") else aralik(x)
            sat.append({"urun": re.sub(r"\s+", " ", ad), "grup": grup(ad) or "diger", "enAz": v(m.group(2)), "enCok": v(m.group(3)), "ort": None})
            continue
        if sat and re.match(r"^\s*(Fiyatı|\()", ln) and not re.search(r"\d,\d", ln):
            sat[-1]["urun"] = re.sub(r"\s+", " ", sat[-1]["urun"] + " " + ln.strip()); sat[-1]["grup"] = grup(sat[-1]["urun"]) or "diger"; continue
        m2 = re.match(r"^\s*(%s)\s{2,}(%s)\s*$" % (DEGER, DEGER), ln)   # adı bir önceki satırda kalmış değer satırı
        if m2 and bekleyen:
            ad = bekleyen; bekleyen = ""
            sat.append({"urun": re.sub(r"\s+", " ", ad), "grup": grup(ad) or "diger", "enAz": aralik(m2.group(1)), "enCok": aralik(m2.group(2)), "ort": None}); continue
        bekleyen = (bekleyen + " " + ln.strip()).strip()
    return sat

def adana_bulten_satirlari(metin):
    sat = []; ust = None
    for ln in metin.splitlines():
        if "EN AZ" in ln and "EN ÇOK" in ln:
            ust = {"az": ln.index("EN AZ") + 2, "cok": ln.index("EN ÇOK") + 3, "ort": ln.index("ORTALAMA") + 4}; continue
        if ust is None or not re.match(r"^\s{2,}\S", ln): continue
        ad = re.match(r"^\s+(.*?)\s{2,}", ln)
        if not ad: continue
        ad = ad.group(1)
        if not re.search(r"buğday|mısır|arpa|soya|çavdar|yulaf|ayçiçeği", ad, re.I) or re.search(r"toplam", ad, re.I): continue
        fiy = [(m.start() + m.end()) // 2 for m in re.finditer(r"(?<![\d.,])\d{1,3},\d{4}(?![\d])", ln)]
        txt = re.findall(r"(?<![\d.,])\d{1,3},\d{4}(?![\d])", ln)
        d = {"az": None, "cok": None, "ort": None}
        for pos, t in zip(fiy, txt):
            k = min(ust, key=lambda c: abs(ust[c] - pos)); d[k] = say(t)
        mk = re.search(r"(\d{1,3}(?:\.\d{3})+)\s+Kg", ln)
        sat.append({"urun": ad, "grup": grup(ad) or ("diger" if "ayçiçeği" in ad.lower() else None), "enAz": d["az"], "enCok": d["cok"], "ort": d["ort"],
                    "miktarKg": int(mk.group(1).replace(".", "")) if mk else None})
    return sat

# ---------------------------------------------------------------- MERSIN TB
def mersin_tb():
    ad = "Mersin Ticaret Borsası"; tablolar = []; notlar = []
    # 1) Mersin teslimi fiyatlar (ana sayfa)
    try:
        r = get("https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI", "mersin_teslim.html")
        t = BeautifulSoup(r.text, "lxml").get_text("\n")
        t = re.sub(r"[ \t\xa0]+", " ", t)
        m = re.search(r"Mersin Teslimi Fiyatlar\s*(\d{2})/(\d{2})/(\d{4})(.*?)BEL[İI]RT[İI]LEN", t, re.S)
        g = datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
        sat = []
        for k, v in re.findall(r"([A-Za-zÇĞİÖŞÜçğıöşü ]+?)\s*:\s*([\d.]+)", m.group(4)):
            k = k.strip(); kg = say(str(float(v.replace('.', '')) / 1000))
            if k in ("Konya malları", "Doğu malları"):
                sat.append({"urun": f"Buğday ({k})", "grup": "bugday", "enAz": kg, "enCok": kg, "ort": None, "not": "Kaynakta ton başına yazılı; kg'a çevrildi"})
            else:
                sat.append({"urun": tr_cumle(k).replace("Fasülye", "Fasulye"), "grup": "diger", "enAz": kg, "enCok": kg, "ort": None, "not": "Kaynakta ton başına yazılı; kg'a çevrildi"})
        tablolar.append({"baslik": "Teslim fiyatları", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
                         "kaynak": "https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI", "birim": "TL/kg", "satirlar": sat})
        if g != BUGUN: notlar.append(f"Teslim fiyatları listesi {tarih_metni(g)} tarihli; {tarih_metni(BUGUN)} için henüz güncellenmedi.")
    except Exception as e:
        kaydet_hata("https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI", e)
    # 2) salon bülteni (gerçekleşen işlemler)
    ilk_bos = None
    for geri in range(0, 6):
        g = BUGUN - datetime.timedelta(days=geri)
        try:
            r = post(f"https://mersintb.org.tr/SecilenTarih/{g:%d-%m-%Y}", f"mersin_salon_{g:%d%m%Y}.html", data="",
                     headers={"X-Requested-With": "XMLHttpRequest"})
        except Exception as e:
            kaydet_hata(f"https://mersintb.org.tr/bulten/GUNLUK_BULTEN ({g})", e); break
        s = BeautifulSoup(r.text, "lxml"); sat = []
        for tr in s.find_all("tr"):
            c = [x.get_text(" ", strip=True) for x in tr.find_all(["td", "th"])]
            if len(c) < 9 or not c[5]: continue          # alt kalem satırları: birim dolu
            gr = grup(c[0])
            if not gr: continue
            kg = re.sub(r"[^\d,]", "", c[4]).replace(",", ".")
            sat.append({"urun": tr_cumle(c[0]), "grup": gr, "enAz": say(c[1]), "enCok": say(c[2]), "ort": say(c[3]),
                        "miktarKg": int(float(kg)) if kg else None, "not": c[7] or None})
        if sat or "GENEL TOPLAM" in r.text and re.search(r"[1-9]", re.sub(r"\D", "", s.get_text())[:0] or "1"):
            pass
        if not sat:
            if geri == 0: ilk_bos = g
            continue
        tablolar.append({"baslik": "Günlük bülten, salon satışları", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
                         "kaynak": "https://mersintb.org.tr/bulten/GUNLUK_BULTEN", "birim": "TL/kg", "satirlar": sat})
        if g != BUGUN: notlar.append(f"Salon bülteninde {tarih_metni(BUGUN)} için henüz işlem yok; son bülten {tarih_metni(g)}.")
        break
    if not tablolar: raise RuntimeError("Mersin TB: hiçbir tablo alınamadı")
    return {"id": "mersin", "ad": ad, "durum": "ok" if all(t["tarih"] == BUGUN.isoformat() for t in tablolar) else "eski", "tablolar": tablolar,
            "not": " ".join(notlar) or None}

# ---------------------------------------------------------------- KONYA TB
def konya_tb():
    ad = "Konya Ticaret Borsası"
    adaylar = []
    for f in sorted(glob.glob(os.path.join(KOK, "manuel", "konya-*.json"))):
        j = json.load(open(f, encoding="utf-8")); adaylar.append(j)
    manuel = max(adaylar, key=lambda j: j["tarih"]) if adaylar else None
    polatli = None
    try:
        polatli = konya_polatli()
    except Exception as e:
        kaydet_hata("https://www.polatliborsa.org.tr/tr-hububat-bulteni/", e)
    secim = None
    if manuel and (polatli is None or manuel["tarih"] >= polatli["tarih"]):
        g = datetime.date.fromisoformat(manuel["tarih"])
        secim = {"baslik": manuel["baslik"], "tarih": manuel["tarih"], "tarihMetni": manuel["tarihMetni"], "kaynak": manuel["kaynak"],
                 "birim": "TL/kg", "satirlar": manuel["satirlar"], "okuma": "ktb.org.tr (manuel)", "not": manuel.get("not")}
    elif polatli:
        secim = polatli
    if not secim: raise RuntimeError("Konya TB: kaynak alınamadı")
    g = datetime.date.fromisoformat(secim["tarih"])
    return {"id": "konya", "ad": ad, "durum": "ok" if g == BUGUN else "eski", "tablolar": [secim],
            "not": secim.pop("not", None) if g == BUGUN else (f"{tarih_metni(BUGUN)} bülteni henüz alınamadı; son bülten {tarih_metni(g)}. " + (secim.pop("not", None) or ""))}

def konya_polatli():
    url = "https://www.polatliborsa.org.tr/tr-hububat-bulteni/"
    r = get(url, "polatli_tr_hububat.html"); s = BeautifulSoup(r.text, "lxml")
    t = re.sub(r"\s+", " ", s.get_text(" "))
    m = re.search(r"Tarih\s*:\s*(\d{1,2})\s+(\w+)\s+(\d{4})", t)
    g = datetime.date(int(m.group(3)), AYLAR.index(m.group(2).capitalize()) + 1, int(m.group(1)))
    sat = []
    for tr in s.find_all("table")[0].find_all("tr"):
        c = []
        for x in tr.find_all(["td", "th"]):
            c += [x.get_text(" ", strip=True)] * int(x.get("colspan", 1) or 1)
        if len(c) < 17: continue
        az, cok, ort, mik = c[9], c[10], c[11], c[12]
        if not cok: continue
        if not az:   # kaynakta tek işlemde En Az hücresi boş kalıyor; yalnız ortalama = en çok ise tek fiyat sayılır
            if ort and abs(float(ort.replace(",", ".")) - float(cok.replace(",", "."))) < 0.0005: az = cok
            else: continue
        gr = grup(c[0])
        if not gr: continue
        sat.append({"urun": c[0], "grup": gr, "enAz": say(az), "enCok": say(cok), "ort": say(ort), "miktarKg": int(mik) * 1000 if mik.isdigit() else None})
    return {"baslik": "TR Hububat Bülteni (Konya sütunu)", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g), "kaynak": url,
            "birim": "TL/kg", "satirlar": sat, "okuma": "polatliborsa.org.tr", "not": "Konya Ticaret Borsası sitesine erişilemediğinde Polatlı Borsası'nın yayımladığı TR Hububat Bülteni'ndeki Konya sütunu kullanılır."}

# ---------------------------------------------------------------- GAZIANTEP TB
def gaziantep_tb():
    ad = "Gaziantep Ticaret Borsası"
    url = "https://www.gtb.org.tr/salon-satis-fiyatlari"
    r = get(url, "gaziantep_salon.html"); s = BeautifulSoup(r.text, "lxml")
    t = s.get_text(" ")
    m = re.search(r"(\d{2})\.(\d{2})\.(\d{4})\s*-\s*Salon Satış Fiyatları", t)
    g = datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
    sat = []
    for tr in s.find_all("tr"):
        c = [x.get_text(" ", strip=True) for x in tr.find_all(["td", "th"])]
        if len(c) < 3 or not re.search(r"\d", c[1]): continue
        gr = grup(c[0])
        if gr: sat.append({"urun": tr_cumle(c[0]).replace("güneydoğu", "Güneydoğu").replace("iç anadolu", "İç Anadolu").replace("çakir", "çakır").replace("baklavalik", "baklavalık"), "grup": gr, "enAz": say(c[1]), "enCok": say(c[2]), "ort": None})
    notlar = []
    # TÜRİB sayfası güncel mi?
    try:
        r2 = get("https://www.gtb.org.tr/turib-fiyatlari", "gaziantep_turib.html")
        mt = re.search(r"(\d{2})\.(\d{2})\.(\d{4})\s*-\s*TÜRİB Fiyatları", BeautifulSoup(r2.text, "lxml").get_text(" "))
        gt = datetime.date(int(mt.group(3)), int(mt.group(2)), int(mt.group(1)))
        if (BUGUN - gt).days > 7:
            notlar.append(f"Borsanın TÜRİB fiyatları sayfasındaki son bülten {tarih_metni(gt)} tarihli olduğu için kullanılmadı.")
    except Exception as e:
        kaydet_hata("https://www.gtb.org.tr/turib-fiyatlari", e)
    tb = {"baslik": "Salon satış fiyatları", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g), "kaynak": url, "birim": "TL/kg", "satirlar": sat}
    return {"id": "gaziantep", "ad": ad, "durum": "ok" if g == BUGUN else "eski", "tablolar": [tb],
            "not": " ".join(([] if g == BUGUN else [f"{tarih_metni(BUGUN)} listesi henüz yayımlanmadı; son liste {tarih_metni(g)}."]) + notlar) or None}

ISTENEN = ["bugday", "arpa", "misir", "cavdar", "yulaf", "soya"]
ISIM = {"bugday": "buğday", "arpa": "arpa", "misir": "mısır", "cavdar": "çavdar", "yulaf": "yulaf", "soya": "soya"}

def borsalar():
    sonuc = []
    for fn, kimlik, ad, url in [(adana_tb, "adana", "Adana Ticaret Borsası", "https://adanatb.org.tr/bultenler/gunluk-islem/"),
                                (mersin_tb, "mersin", "Mersin Ticaret Borsası", "https://mersintb.org.tr/bulten/GUNLUK_BULTEN"),
                                (konya_tb, "konya", "Konya Ticaret Borsası", "https://www.ktb.org.tr/gunlukfiyat"),
                                (gaziantep_tb, "gaziantep", "Gaziantep Ticaret Borsası", "https://www.gtb.org.tr/salon-satis-fiyatlari")]:
        try:
            b = fn()
        except Exception as e:
            kaydet_hata(url, e)
            b = {"id": kimlik, "ad": ad, "durum": "alinamadi", "tablolar": [], "not": "Bu gün alınamadı.", "kaynak": url}
        gruplar = {s["grup"] for t in b["tablolar"] for s in t["satirlar"] if s.get("grup")}
        b["bulteteYok"] = [ISIM[g] for g in ISTENEN if g not in gruplar] if b["tablolar"] else []
        sonuc.append(b)
    return sonuc

# ---------------------------------------------------------------- HALLER
def hal_adana():
    taban = 2795
    adaylar = []
    for i in range(taban - 3, taban + 12):
        try:
            r = S.get(f"https://www.adana.bel.tr/tr/hal-detay/{i}", timeout=40)
        except Exception: continue
        if r.status_code != 200: continue
        m = re.search(r"(\d{2})/(\d{2})/(\d{4}) Tarihli Günlük Raiç Bedeli", r.text)
        if m: adaylar.append((datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1))), i, r))
    if not adaylar: raise RuntimeError("Adana hal: bülten bulunamadı")
    g, i, r = max(adaylar, key=lambda x: (x[0], x[1]))
    with open(os.path.join(HAM, f"hal_adana_{g:%d%m%Y}.html"), "wb") as f: f.write(r.content)
    s = BeautifulSoup(r.text, "lxml"); sat = []
    for k, tb in zip(["Sebze", "Meyve"], s.find_all("table")):
        for tr in tb.find_all("tr"):
            c = [x.get_text(" ", strip=True) for x in tr.find_all(["td", "th"])]
            if len(c) != 4 or c[2] in ("En Düşük",): continue
            if float(c[2]) == 0 and float(c[3]) == 0: continue     # fiyat girilmemiş satırlar
            sat.append({"urun": tr_baslik(c[0]), "kategori": k, "enAz": say(c[2]), "enCok": say(c[3]), "ort": None, "birim": c[1].replace("KĞ", "KG")})
    return {"id": "adana", "ad": "Adana", "idler": "Adana Büyükşehir Belediyesi", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
            "kaynak": f"https://www.adana.bel.tr/tr/hal-detay/{i}", "liste": "https://www.adana.bel.tr/tr/hal-fiyat-listesi", "satirlar": sat,
            "durum": "ok" if g == BUGUN else "eski"}

def hal_mersin():
    for geri in range(0, 6):
        g = BUGUN - datetime.timedelta(days=geri); sat = []
        for kod, k in (("4", "Sebze"), ("3", "Meyve")):
            r = post("https://www.mersin.bel.tr/hal-fiyatlari-day", f"hal_mersin_{g.isoformat()}_{kod}.html",
                     data={"published": g.isoformat(), "product_category": kod}, headers={"X-Requested-With": "XMLHttpRequest"})
            s = BeautifulSoup(r.text, "lxml")
            for tr in s.find_all("tr")[1:]:
                c = [x.get_text(" ", strip=True) for x in tr.find_all(["td", "th"])]
                if len(c) < 8: continue
                ad = tr_baslik(c[1])
                cins = tr_baslik(c[2])
                tur = "" if c[3].startswith("GELENEK") else " (iyi tarım)" if c[3].startswith("İYİ") else f" ({tr_lower(c[3])})"
                etiket = ad if tr_lower(cins) == tr_lower(ad) or tr_lower(cins) == "diğer" else f"{ad} ({cins})"
                if c[0] != "MERKEZ": etiket += f" – {tr_baslik(c[0])}"
                sat.append({"urun": etiket + tur, "kategori": k, "enAz": say(c[4]), "enCok": say(c[5]), "ort": say(c[6]),
                            "birim": {"KİLOGRAM": "KG", "ADET": "ADET", "BAĞ": "BAĞ"}.get(c[7], c[7]), "sube": tr_baslik(c[0]), "ham": c[1]})
        if sat:
            return {"id": "mersin", "ad": "Mersin", "idler": "Mersin Büyükşehir Belediyesi", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
                    "kaynak": "https://www.mersin.bel.tr/hal-fiyatlari", "satirlar": sat, "durum": "ok" if g == BUGUN else "eski"}
    raise RuntimeError("Mersin hal: son 6 günde liste yok")

def hal_antalya():
    for geri in range(0, 6):
        g = BUGUN - datetime.timedelta(days=geri)
        r = post("https://gezipanel.antalya.bel.tr/Methods.aspx/GetGunlukHalFiyatPdf", None, json={"tarih": g.isoformat()})
        d = r.json().get("d") or {}
        if not d.get("PdfUrl"): continue
        pdf = "https://gezipanel.antalya.bel.tr" + d["PdfUrl"]
        ad = f"hal_antalya_{g:%d%m%Y}.pdf"; get(pdf, ad)
        metin = pdf_metin(os.path.join(HAM, ad)); sat = []; meyve0 = None; ithal0 = None; ithal_gordu = False
        eslesme = []
        for ln in metin.splitlines():
            if "İTHAL ÜRÜNLER" in ln: ithal_gordu = True
            for m in re.finditer(r"(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü][^\d]*?)\s+(Kg|Adet|Bağ)\s+([\d.,]+)\s+([\d.,]+)", ln):
                eslesme.append((int(m.group(1)), m, m.start() > 90, ithal_gordu))
        sag = [n for n, m, sagda, ith in eslesme if sagda]
        meyve0 = min(sag) if sag else 999
        ithal0 = min([n for n, m, sagda, ith in eslesme if ith and sagda] or [999])
        for n, m, sagda, ith in sorted(eslesme, key=lambda x: x[0]):
            kat = "Sebze" if n < meyve0 else ("İthal ürün" if n >= ithal0 else "Meyve")
            sat.append({"urun": re.sub(r"(\w)\(", r"\1 (", re.sub(r"\s+", " ", m.group(2)).strip()), "kategori": kat, "enAz": say(m.group(4)), "enCok": say(m.group(5)), "ort": None,
                        "birim": m.group(3).upper()})
        if sat:
            return {"id": "antalya", "ad": "Antalya", "idler": "Antalya Büyükşehir Belediyesi", "tarih": g.isoformat(), "tarihMetni": tarih_metni(g),
                    "kaynak": pdf, "liste": "https://www.antalya.bel.tr/tr/halden-gunluk-fiyatlar", "satirlar": sat, "durum": "ok" if g == BUGUN else "eski"}
    raise RuntimeError("Antalya hal: son 6 günde liste yok")

def haller():
    sonuc = []
    for fn, kimlik, ad, url in [(hal_mersin, "mersin", "Mersin", "https://www.mersin.bel.tr/hal-fiyatlari"),
                                (hal_adana, "adana", "Adana", "https://www.adana.bel.tr/tr/hal-fiyat-listesi"),
                                (hal_antalya, "antalya", "Antalya", "https://www.antalya.bel.tr/tr/halden-gunluk-fiyatlar")]:
        try: sonuc.append(fn())
        except Exception as e:
            kaydet_hata(url, e)
            sonuc.append({"id": kimlik, "ad": ad, "durum": "alinamadi", "kaynak": url, "satirlar": [], "tarih": None})
    return sonuc

def main():
    simdi = datetime.datetime.now(TZ).isoformat(timespec="seconds")
    b = borsalar(); h = haller()
    json.dump({"olusturma": simdi, "gun": BUGUN.isoformat(), "birim": "TL/kg", "borsalar": b,
               "alinamayan": [a for a in ALINAMAYAN]}, open(os.path.join(CIKTI, "borsa.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"olusturma": simdi, "gun": BUGUN.isoformat(), "haller": h,
               "alinamayan": [a for a in ALINAMAYAN]}, open(os.path.join(CIKTI, "hal.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for x in b: print("BORSA", x["id"], x["durum"], [(t["tarih"], len(t["satirlar"])) for t in x["tablolar"]], "yok:", x.get("bulteteYok"))
    for x in h: print("HAL", x["id"], x["durum"], x.get("tarih"), len(x["satirlar"]))
    for a in ALINAMAYAN: print("ALINAMADI", a)

if __name__ == "__main__":
    main()
