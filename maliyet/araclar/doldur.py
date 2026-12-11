# -*- coding: utf-8 -*-
import sys, json, copy, unicodedata
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill
from openpyxl.comments import Comment
from urun_ref import U, KAYNAK
from il import IL, URUN_IL, ORTUALTI_IL
from hayvan_ref import H, H_IL

IN = os.environ.get('SABLON_KLASORU', './')  # boş şablonların bulunduğu klasör
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(KOK, 'maliyet') + '/'
REPO_HABER = os.path.join(KOK, 'yayin', 'site', 'haber') + '/'

TARLA = {"Tahıl","Baklagil","Endüstri ve yağ","Yem"}
SULU_HUB = {"Buğday (ekmeklik)","Buğday (makarnalık)","Arpa","Tritikale","Yulaf"}
URL_GIRDI = "https://www.karekod.org/blog/yillara-gore-gubre-fiyatlari/"
URL_DESTEK = "https://www.yenisafak.com/ekonomi/ciftciye-cifte-mujde-destek-odemelerine-rekor-zam-geldi-4854032"
URL_ACB = "https://www.bloomberght.com/ciftci-2026-bugday-maliyetini-hesapladi-fiyat-beklentisini-acikladi-3777364"

# Örtüaltı referansları (TL/da/yıl, 2 dönem)
SERA = {
 "Domates":   (34000,25000,15000,20000,60000,5000,25000,3000,20000,30000, 18000,16.0),
 "Biber":     (30000,22000,14000,18000,55000,5000,25000,3000,18000,28000, 9000,25.0),
 "Patlıcan":  (26000,20000,13000,18000,50000,5000,25000,3000,16000,26000, 12000,18.0),
 "Salatalık": (24000,20000,13000,18000,48000,5000,25000,3000,16000,24000, 15000,15.0),
 "Kabak":     (16000,15000,9000,15000,38000,4000,20000,2500,12000,18000, 8000,18.0),
}

def ref_il(il_ad):
    for p, v in IL.items():
        if v[0] == il_ad:
            return p, v
    raise KeyError(il_ad)

def yetisir(kural, il_ad):
    if kural is None:
        return True
    tip, kume = kural[0], kural[1]
    if tip == "all":
        return il_ad not in kume
    if tip == "il":
        return il_ad in kume
    if tip == "none":
        return None
    return True

# --- Hal fiyatları (repo verisi): Adana ve Mersin
def norm(s):
    s = s.upper().replace('İ','I').replace('Ş','S').replace('Ğ','G').replace('Ü','U').replace('Ö','O').replace('Ç','C').replace('Â','A')
    return s
hal = {}
try:
    ad = json.load(open(REPO_HABER+'adana-hal.json', encoding='utf-8'))
    me = json.load(open(REPO_HABER+'hal.json', encoding='utf-8'))
    for il_ad, d in (("Adana", ad), ("Mersin", me)):
        for r in d['satirlar']:
            try:
                v = float(r['ort']) if r.get('ort') not in (None, '') else (float(r['enAz']) + float(r['enCok'])) / 2
            except Exception:
                continue
            hal.setdefault(il_ad, {}).setdefault(norm(r['urun']).split('(')[0].strip(), []).append(v)
        hal[il_ad]['_tarih'] = d.get('guncelleme')
except Exception as e:
    print('hal okunamadı', e)

HAL_AD = {"Domates":"DOMATES","Biber":"BIBER","Patlıcan":"PATLICAN","Salatalık":"SALATALIK","Kabak":"KABAK",
 "Patates":"PATATES","Kuru soğan":"SOGAN","Havuç":"HAVUC","Lahana":"LAHANA","Karnabahar":"KARNABAHAR",
 "Brokoli":"BROKOLI","Marul":"MARUL","Ispanak":"ISPANAK","Pırasa":"PIRASA","Limon":"LIMON","Portakal":"PORTAKAL",
 "Mandalina":"MANDALINA","Greyfurt":"GREYFURT","Elma":"ELMA","Armut":"ARMUT","Muz":"MUZ","Nar":"NAR","Kivi":"KIVI",
 "Ayva":"AYVA","Karpuz":"KARPUZ","Kavun":"KAVUN","Sarımsak":"SARIMSAK","Kereviz":"KEREVIZ","Taze fasulye":"FASULYE",
 "Trabzon hurması":"TRABZON HURMASI","Çilek":"CILEK","Turp":"TURP","Maydanoz":"MAYDANOZ","Dereotu":"DEREOTU","Roka":"ROKA"}

def hal_notu(il_ad, urun):
    if il_ad not in hal or urun not in HAL_AD:
        return ""
    key = HAL_AD[urun]
    vals = [v for k, lst in hal[il_ad].items() if k != '_tarih' and k.startswith(key) for v in lst]
    if not vals:
        return ""
    vals.sort(); med = vals[len(vals)//2] if len(vals) % 2 else (vals[len(vals)//2-1] + vals[len(vals)//2]) / 2
    return f" {il_ad} hali toptan medyan {med:.1f} TL/kg ({hal[il_ad]['_tarih']}, {len(vals)} kayıt; üretici fiyatı değildir)."

def doldur_urun():
    wb = openpyxl.load_workbook(IN + '1556a6bd-81_il_bos_urun_maliyet.xlsx')
    ws = wb['Maliyet Girişi']
    sayac = {"dolu":0, "uygun_degil":0, "bos":0}
    for r in range(2, ws.max_row + 1):
        grup, urun = ws.cell(r,3).value, ws.cell(r,4).value
        if not urun:
            continue
        plaka = ws.cell(r,1).value
        il_ad, tags, kira_f, isc_f, vt, vb, sulu = IL[plaka]
        kural = URUN_IL.get(urun)
        y = yetisir(kural, il_ad)
        ws.cell(r,5).value = "İl geneli"
        ws.cell(r,6).value = 2026
        if y is None or urun not in U:
            ws.cell(r,26).value = "Kullanıcı tanımlı satır; ürün belirtilince doldurulmalı."
            sayac["bos"] += 1
            continue
        if not y:
            ws.cell(r,26).value = ("Uygun değil: ilde kayda değer ticari üretim beklenmiyor (iklim/üretim deseni). "
                                   "Maliyet girilmedi; satır silinebilir.")
            sayac["uygun_degil"] += 1
            continue
        ref = U[urun]
        sistem = ref[0]
        c = list(ref[1:11]); verim, fiyat, destek, tesis, day = ref[11], ref[12], ref[13], ref[14], ref[15]
        not_ek = ""
        url = KAYNAK.get(urun, (URL_GIRDI, ""))[0] or URL_GIRDI
        kaynak_not = KAYNAK.get(urun, ("", ""))[1]
        if urun in SERA and il_ad in ORTUALTI_IL:
            s = SERA[urun]; c = list(s[:10]); verim, fiyat = s[10], s[11]; sistem = "Örtüaltı (cam/plastik sera)"
            c[4] *= isc_f; c[8] *= isc_f; c[6] *= kira_f / 1.6
            not_ek += " Örtüaltı referansı (2 dönem/yıl, ısıtmalı)."
            day = "T"
        else:
            hasat_isci = grup not in TARLA
            if urun in SULU_HUB and sulu:
                sistem = AS = "Açık tarla - sulu"
                c[1] *= 1.35; c[5] = 600; c[6] = 2000
                verim = round(480 * vt / 1.45)
                not_ek += " Hububat ağırlıkla sulu yetiştirildiğinden sulu sistem uygulandı."
            c[4] *= isc_f
            if hasat_isci:
                c[8] *= isc_f
            c[6] *= kira_f
            if verim:
                verim = round(verim * (vt if grup in TARLA else vb), 1 if verim < 10 else 0)
        # Adana buğday: kaynaktaki toplam 7.093,08 TL/da ve 480 kg/da birebir
        if il_ad == "Adana" and urun == "Buğday (ekmeklik)":
            top = sum(c); c = [x * 7093.08 / top for x in c]; verim = 480
            url = URL_ACB; day = "K+"
            not_ek += " Kalemler Adana Çiftçiler Birliği 2026 toplamına (7.093,08 TL/da brüt) ölçeklendi."
        c = [round(x, -1) if x >= 100 else round(x, 2) for x in c]
        if il_ad == "Adana" and urun == "Buğday (ekmeklik)":
            c[-1] = round(7093.08 - sum(c[:-1]), 2)
        ws.cell(r,7).value = sistem
        for i, v in enumerate(c):
            ws.cell(r, 9 + i).value = v
        ws.cell(r,19).value = f"=SUM(I{r}:R{r})"
        if verim:
            ws.cell(r,20).value = verim
            ws.cell(r,21).value = f'=IF(T{r}>0,S{r}/T{r},"")'
            ws.cell(r,22).value = fiyat
            ws.cell(r,24).value = f"=T{r}*V{r}+W{r}-S{r}"
        else:
            ws.cell(r,24).value = f"=W{r}-S{r}"
        ws.cell(r,23).value = destek
        if tesis:
            ws.cell(r,27).value = round(tesis * (kira_f ** 0.3) * isc_f, -2)
        ws.cell(r,25).value = url
        g = {"K+": "Yüksek (yerel kaynak birebir)", "K": "Orta (kaynak rakamına kalibre)", "T": "Düşük-orta (model tahmini)"}[day]
        metin = (f"Güvenilirlik: {g}. 2026 sezonu, ulusal referans x il katsayısı (kira {kira_f:.2f}, işçilik {isc_f:.2f}, "
                 f"verim {(vt if grup in TARLA else vb):.2f}).{not_ek} {kaynak_not}{hal_notu(il_ad, urun)}")
        if urun in ("Kesme çiçek","Süs bitkileri","Fidan"):
            metin += " Verim/satış adet bazlı olduğundan kg sütunları boş."
        if tesis:
            metin += " Tesis maliyeti çok yıllık bahçe kuruluşu (fidan, dikim, sulama, ilk 3-4 yıl bakımı) TL/da."
        ws.cell(r,26).value = metin.strip()
        sayac["dolu"] += 1
    # Açıklama sayfası
    wa = wb['Açıklama']
    ek = [
     ("Doldurma tarihi", "11 Aralık 2026"),
     ("Dolu satır", sayac["dolu"]),
     ("Uygun değil işaretli", sayac["uygun_degil"]),
     ("Kullanıcı tanımlı (boş)", sayac["bos"]),
     ("Yöntem", "2026 girdi fiyatları ve kaynaklı ürün maliyetleriyle ulusal referans TL/da; il kira, işçilik ve verim katsayılarıyla ölçeklendi. Ayrıntı: 'Kaynaklar ve Yöntem' sayfası."),
     ("Formüller", "S (Toplam) = I:R toplamı; U (Birim maliyet) = S/T; X (Net gelir) = T x V + W - S."),
    ]
    for i, (a, b) in enumerate(ek, start=wa.max_row + 2):
        wa.cell(i,1).value = a; wa.cell(i,2).value = b
        wa.cell(i,1).font = copy.copy(wa['A2'].font); wa.cell(i,2).font = copy.copy(wa['B2'].font)
    kaynak_sayfasi(wb, "urun")
    wb.save(OUT + '81_il_urun_maliyet_2026_dolu.xlsx')
    return sayac

def h_yetisir(tur, fa, il_ad):
    for key in ((tur, fa), (tur, None)):
        if key in H_IL:
            k = H_IL[key]
            if isinstance(k, tuple):
                return il_ad not in k[1]
            return il_ad in k
    return True

def doldur_hayvan():
    wb = openpyxl.load_workbook(IN + 'faf2b2d9-81_il_bos_hayvancilik_maliyet.xlsx')
    sayac = {"dolu":0, "uygun_degil":0}
    for ws in wb.worksheets[1:]:
        for r in range(2, ws.max_row + 1):
            tur, fa = ws.cell(r,3).value, ws.cell(r,4).value
            if not tur:
                continue
            plaka = ws.cell(r,1).value
            il_ad, tags, kira_f, isc_f, vt, vb, sulu = IL[plaka]
            ws.cell(r,5).value = "İl geneli"; ws.cell(r,6).value = 2026
            if not h_yetisir(tur, fa, il_ad):
                ws.cell(r,34).value = "Uygun değil"
                ws.cell(r,35).value = "İlde bu faaliyet için kayda değer üretim beklenmiyor (kıyı/iklim/yetiştirme bölgesi dışı). Maliyet girilmedi; satır silinebilir."
                sayac["uygun_degil"] += 1
                continue
            ref = H[(tur, fa)]
            irk, sistem, gun, adet = ref[0], ref[1], ref[2], ref[3]
            m = list(ref[4:17]); miktar, birim, fiyat, yan, destek, day, url, notu = ref[17:25]
            # verim katsayısı (süt ve canlı ağırlık artışı bölgesel)
            if tur in ("Sığır","Manda","Koyun","Keçi") and fa in ("Süt",):
                f = {"mar":1.10,"ege":1.10,"ic":1.00,"akd":1.00,"kdz_b":0.95,"kdz_d":0.85,"gdu":0.85,"dogu":0.85}
                vf = max(f[t] for t in tags if t in f)
                miktar = round(miktar * vf); m[0] = round(m[0] * (0.55 + 0.45 * vf), -3)
            else:
                vf = 1.0
            m[3] = round(m[3] * isc_f, -2)          # işçilik
            m[7] = round(m[7] * kira_f, -2)         # barınak / kira
            vals = [irk, sistem, gun, adet] + m
            for i, v in enumerate(vals):
                ws.cell(r, 7 + i).value = v
            ws.cell(r,24).value = f"=SUM(K{r}:W{r})"
            ws.cell(r,25).value = miktar
            ws.cell(r,26).value = birim
            ws.cell(r,27).value = f'=IF(Y{r}>0,X{r}/Y{r},"")'
            ws.cell(r,28).value = fiyat
            ws.cell(r,29).value = yan
            ws.cell(r,30).value = destek
            ws.cell(r,31).value = f"=Y{r}*AB{r}+AC{r}+AD{r}"
            ws.cell(r,32).value = f"=AE{r}-X{r}"
            ws.cell(r,33).value = url
            ws.cell(r,34).value = {"K": "Orta (kaynak rakamına kalibre)", "T": "Düşük-orta (model tahmini)"}[day]
            ortak = (" Birim maliyet (AA) tüm sürü/işletme giderini içerir; ortak ürün (yan ürün) geliri AC'de ayrıca gösterildi."
                     if yan and yan > 0.2 * miktar * fiyat else "")
            ws.cell(r,35).value = (f"2026 referans işletme x il katsayısı (işçilik {isc_f:.2f}, barınak {kira_f:.2f}"
                                   + (f", süt verimi {vf:.2f}" if vf != 1.0 else "") + f"). {notu}{ortak}")
            sayac["dolu"] += 1
    wk = wb['Kılavuz']
    ek = [("Doldurma tarihi", "11 Aralık 2026"), ("Dolu satır", sayac["dolu"]), ("Uygun değil işaretli", sayac["uygun_degil"]),
          ("Formüller", "X = K:W toplamı; AA = X/Y; AE = Y x AB + AC + AD; AF = AE - X."),
          ("Yöntem", "Belirtilen işletme ölçeği ve dönem için 2026 TL. Ayrıntı: 'Kaynaklar ve Yöntem' sayfası.")]
    for i, (a, b) in enumerate(ek, start=wk.max_row + 2):
        wk.cell(i,1).value = a; wk.cell(i,2).value = b
        wk.cell(i,1).font = copy.copy(wk['A2'].font); wk.cell(i,2).font = copy.copy(wk['B2'].font)
    kaynak_sayfasi(wb, "hayvan")
    wb.save(OUT + '81_il_hayvancilik_maliyet_2026_dolu.xlsx')
    return sayac

KAYNAKLAR = [
 ("Buğday maliyeti 2026 (Adana)", "Adana Çiftçiler Birliği: brüt 7.093,08 TL/da, net 5.867,08 TL/da, 480 kg/da (12.05.2026)", URL_ACB),
 ("Buğday maliyeti 2025 (Adana)", "5.083,26 TL/da, 350 kg/da, 11,85 TL/kg", "https://www.dunya.com/sektorler/ciftciler-birligi-baskani-dogrudan-bugday-icin-fiyat-cagrisi-16-tl-olmali-haberi-776293"),
 ("TMO 2026 hububat alım fiyatları", "Buğday 2. grup 16.500 TL/ton, arpa 12.750 TL/ton; destekle 19.514 / 15.764 TL/ton", "https://www.tarimorman.gov.tr/Haber/7092/2026-Yili-Hububat-Alim-Ve-Satis-Fiyatlari-Belirlendi"),
 ("2026 bitkisel destekler", "Katsayı 367 TL/da; buğday-arpa-mısır 954 TL/da; ayçiçeği-fasulye-soya-kanola 1.101 TL/da; patates-soğan-aspir-mercimek-nohut 734 TL/da", URL_DESTEK),
 ("2026 destek birim fiyatları (Bakanlık PDF)", "Resmi tablo (inceleme sırasında sunucu 503 verdi)", "https://www.tarimorman.gov.tr/BUGEM/Belgeler/Tarım%20Havzaları/2026%20Yılı%20Destekleme%20Birim%20Fiyatları.pdf"),
 ("Gübre fiyatları Eylül 2026", "Üre 29.158, DAP 48.356, 20.20.0 31.279, CAN 23.040, AS 19.282 TL/ton", URL_GIRDI),
 ("Motorin 8 Aralık 2026", "İstanbul 85,50-85,90 TL/L; sezon ortalaması 80 TL/L alındı", "https://www.dunya.com/enerji/akaryakit-fiyatlarinda-son-durum-benzin-motorin-ve-lpgye-zam-indirim-var-mi-8-aralik-2026-haberi-850212"),
 ("Tarım işçisi yevmiyesi 2026", "Çukurova 1.385 TL; Çumra net 1.200 + 150 TL; Tarsus 1.270; Malatya 1.300", "https://www.timeturk.com/ekonomi/cukurova-da-2026-tarim-iscisi-ucretleri-belli-oldu-haber-1828649"),
 ("Pamuk maliyeti", "Amik üreticisi ~15.000 TL/da; Söke 34 TL/kg; Çukobirlik ön alım 31 TL/kg", "https://www.aydinlik.com.tr/haber/amik-ovasinda-pamukcu-40-lira-taban-fiyati-istiyor-548064"),
 ("Fındık maliyeti", "Çiftçi-Sen 18.311 TL/da; 227-250 TL/kg; TMO 2026/27 245-255 TL/kg", "https://www.cumhuriyet.com.tr/ekonomi/karadeniz-de-uretici-taban-fiyatin-300-lira-olmasini-istiyor-findikta-kaygili-bekleyis-2525949"),
 ("Şeker pancarı 2026-27", "TÜRKŞEKER alım fiyatı 3.720 TL/ton", "https://www.bloomberght.com/turkseker-seker-pancari-alim-fiyatini-acikladi-3791252"),
 ("Ayçiçeği 2025/26", "Konya Şeker %44 yağ 32.000-34.000 TL/ton", "https://www.hisse.net/haber/amp/konya-seker-den-aycicegi-alim-fiyati-geldi-13816"),
 ("Yaş çay 2026", "35 TL/kg", "https://www.tarimorman.gov.tr/Haber/7069/Yas-Cay-Alim-Fiyati-Kilogram-Basina-35-Lira-Olarak-Belirlendi"),
 ("Mısır / soya borsa", "Adana TB 10.12.2026: mısır 14,60-15,40; soya 27-29 TL/kg", "https://adanatb.org.tr/bultenler/gunluk-islem/10-12-2026/"),
 ("Hal fiyatları", "Adana ve Mersin büyükşehir hal bültenleri (Aralık 2026), sitenin veri dosyalarından", "https://mersin.bel.tr/hal-fiyatlari"),
 ("Çiğ süt maliyeti", "TÜSEDAD Ekim 2026 29,92 TL/L; Eylül 29,34; USK Ağustos maliyeti 21,48 TL/L", "https://www.foreks.com/haber/detay/6ae834d3422c786f3f7aea75/FRKS/tr/tusedad-ekim-ayinda-1-litre-sicak-cig-sut-uretim-maliyeti-29-92-lira-olarak-hesaplandi-02-11-26/"),
 ("Çiğ süt fiyatı", "USK 1 Mayıs 2026: 24,30 TL/L (üretici eline net)", "https://www.cnnturk.com/ekonomi/ulusal-sut-konseyi-cig-sut-fiyatini-acikladi-2423031"),
 ("Dana karkas", "UKON 5.11.2026: 594,93 TL/kg; 2026 ilk 10 ay ort. 590,65 TL/kg", "https://www.dunya.com/sektorler/canli-hayvan-ve-karkas-makasi-kapaniyor-haberi-841199"),
 ("Küçükbaş canlı fiyat", "Dişi koyun 350, koç 450 TL/kg; Adana erkek koyun/keçi 400 TL/kg", "https://www.aydinlik.com.tr/haber/2026-kurbanlik-fiyatlari-ne-kadar-buyukbas-kucukbas-canli-hayvan-kilo-fiyati-ne-kadar-576898"),
 ("2026 hayvancılık destekleri", "Buzağı 2.000, malak 4.000, kuzu/oğlak 430, kovan 200/250, Ankara keçisi 300/500, atık 20.000/4.000 TL", "https://www.karar.com/ekonomi-haberleri/2026-yili-hayvancilik-desteklerinde-artisa-gidildi-2070572"),
 ("Bal maliyeti", "TAB: 2025 kır çiçeği balı 325 TL/kg; 2026 üretim beklentisi 97-100 bin ton", "https://www.ekonomist.com.tr/tarim/1-kilo-bal-ureticiye-ne-kadara-mal-oluyor-tab-acikladi-63512"),
 ("Su ürünleri desteği", "Alabalık 0,75 TL/kg", "https://www.tarimorman.gov.tr/Konular/Tarimsal-Destekler/Hayvancilik-Desteklemeleri/Su-Urunleri"),
 ("Yumurta üretici fiyatı", "Afyon duble 4,50 -> 3,70 TL/adet (Kasım 2026)", "https://www.ekonomigazetesi.com/sektor-haberleri/yumurtada-uretim-yuzde-20-artti-fiyat-gecen-yilin-altinda-93559"),
 ("TÜİK il düzeyi bitkisel üretim", "MEDAS il düzeyi ekim alanı/verim tabloları denenmiş, sunucu 502/oturum hatası nedeniyle indirilemedi; il yetişme listeleri aday niteliğindedir", "https://biruni.tuik.gov.tr/medas/?kn=92&locale=tr"),
]

def kaynak_sayfasi(wb, tur):
    ws = wb.create_sheet("Kaynaklar ve Yöntem")
    f = Font(name="Carlito", size=11); fb = Font(name="Carlito", size=11, bold=True)
    satir = [("KAYNAKLAR VE YÖNTEM (11 Aralık 2026)", "", "")]
    satir += [("Başlık", "Kullanılan değer", "Kaynak URL")] + KAYNAKLAR
    satir += [("", "", ""), ("YÖNTEM", "", "")]
    if tur == "urun":
        satir += [
         ("1. Ulusal referans", "Her ürün için 2026 sezonu TL/da kalemleri: girdi miktarı (tohum, gübre, ilaç, yakıt, işgücü günü) x 2026 fiyatı. Kaynak rakamı olan ürünler (buğday, arpa, mısır, pamuk, ayçiçeği, soya, şeker pancarı, fındık, çay, narenciye, patates, soğan) bu rakamlara kalibre edildi.", ""),
         ("2. İl katsayıları", "Kira, işçilik ve verim katsayıları aşağıdaki tabloda. Tarla bitkilerinde 'verim tarla', sebze-meyve-tıbbi bitkilerde 'verim bahçe' katsayısı kullanıldı.", ""),
         ("3. Sulu hububat", "Adana, Mersin, Hatay, Osmaniye'de buğday/arpa/yulaf/tritikale sulu sisteme göre (sulama 600 TL/da, gübre x1,35, 480 kg/da x verim katsayısı/1,45).", ""),
         ("4. Örtüaltı", "Antalya, Mersin, Muğla, Adana'da domates, biber, patlıcan, salatalık, kabak sera referansıyla (2 dönem/yıl).", ""),
         ("5. Uygun değil", "İlde ürünün ticari üretimi beklenmiyorsa maliyet girilmedi ve satır işaretlendi. Bu listeler iklim ve bilinen üretim desenine dayanan adaylardır; TÜİK il verileriyle doğrulanmalıdır.", ""),
         ("6. Destek", "Temel + planlı üretim desteği; fark ödemesi, mazot-gübre ek ödemeleri ve sertifikalı tohum desteği dahil edilmedi.", ""),
         ("7. Sınırlar", "Maliyetler il geneli temsili tahmindir; işletme ölçeği, sulama kaynağı (kuyu/kanal), arazi mülkiyeti (kira yerine fırsat maliyeti) ve çeşit farkları sonucu önemli ölçüde değiştirir.", ""),
        ]
    else:
        satir += [
         ("1. Referans işletme", "Her faaliyet için tipik ölçek ve dönem (ör. 50 sağmal inek / 365 gün; 20.000 yumurtacı; 100 kovan) ile 2026 TL gider kalemleri.", ""),
         ("2. İl katsayıları", "İşçilik ve barınak/kira il katsayılarıyla; süt faaliyetlerinde bölgesel süt verimi katsayısı (Marmara/Ege 1,10 ... Doğu/GD 0,85) ve yem gideri buna göre ayarlandı.", ""),
         ("3. Uygun değil", "Deniz kafesi (levrek, çipura, Türk somonu), manda, tiftik keçisi, ipek böceği vb. yetiştirme bölgeleri dışında kalan iller işaretlendi.", ""),
         ("4. Sınırlar", "Fiyatların çoğu tahmindir (Güvenilirlik sütunu). Sözleşmeli broiler üretiminde yem ve civciv entegreye aittir; tabloda tam maliyet esası gösterildi.", ""),
        ]
    satir += [("", "", ""), ("İL KATSAYILARI", "", "")]
    satir += [("İl", "kira / işçilik / verim tarla / verim bahçe", "Sulu hububat")]
    for p in sorted(IL):
        ad, tags, k, i, vt, vb, s = IL[p]
        satir.append((f"{p:02d} {ad}", f"{k:.2f} / {i:.2f} / {vt:.2f} / {vb:.2f}", "Evet" if s else ""))
    for r, (a, b, c) in enumerate(satir, start=1):
        ws.cell(r,1).value = a; ws.cell(r,2).value = b; ws.cell(r,3).value = c
        for col in (1,2,3):
            ws.cell(r,col).font = f
            ws.cell(r,col).alignment = Alignment(wrap_text=True, vertical="top")
        if a in ("Başlık","YÖNTEM","İL KATSAYILARI","İl") or r == 1:
            for col in (1,2,3):
                ws.cell(r,col).font = fb
    ws.column_dimensions['A'].width = 34; ws.column_dimensions['B'].width = 90; ws.column_dimensions['C'].width = 60

if __name__ == "__main__":
    import os
    os.makedirs(OUT, exist_ok=True)
    print("ürün", doldur_urun())
    print("hayvan", doldur_hayvan())
