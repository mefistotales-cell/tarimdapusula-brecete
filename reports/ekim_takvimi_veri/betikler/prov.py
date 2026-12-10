# -*- coding: utf-8 -*-
# plaka: (ad, tagem_anahtar, ana_urunler_md, eksik_md)
R = {}
def p(pl, ad, key, ana, eksik): R[pl] = (ad, key, ana, eksik)

# ---------------- MARMARA ----------------
p(10,"Balıkesir","BALIKESİR",
 "Buğday 903.780 da, silajlık mısır 329.227 da, yağlık ayçiçeği 256.453 da, arpa 245.147 da, çeltik 175.030 da (ülkede 3.), salçalık domates 7.873 ha (TÜİK 2024) ([Balıkesir İTOM 2025 Faaliyet Raporu](https://balikesir.tarimorman.gov.tr/Lists/SolMenu/Attachments/85/2025%20Yili%20Balikesir%20Il%20Tarim%20ve%20Orman%20Mud.%20Il%20Faaliyet%20Raporu.pdf)).",
 "Buğday, mısır ve ayçiçeği için il özelinde takvim yok; yalnızca Marmara geneli ayçiçeği/kanola satırları var. Çeltik (Manyas/Gönen) yalnızca haberde. Salçalık domates için kaynak bulunamadı.")
p(11,"Bilecik","BİLECİK",
 "Buğday 305.863 da, yağlık ayçiçeği 111.098 da, arpa 63.055 da, domates 17.008 da, karpuz 10.526 da ([Bilecik 2025 Faaliyet Raporu](https://bilecik.tarimorman.gov.tr/Lists/SolMenu/Attachments/72/Bilecik%20%c4%b0li%202025%20Y%c4%b1l%c4%b1%20Faaliyet%20Raporu.pdf)).",
 "İle özgü hiçbir takvim bulunamadı; Bozüyük/Söğüt rakım farkı için kaynak yok.")
p(16,"Bursa","BURSA",
 "Buğday 536.810 da, silajlık mısır 228.233 da, dane mısır 181.360 da, salçalık domates 131.125 da, yonca 103.550 da; takip edilen ayçiçeği 218.000 da, çeltik 31.000 da ([Bursa 2025 İl Faaliyet Raporu](https://bursa.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20Bursa%20%C4%B0l%20Faaliyet%20Raporu.docx)).",
 "Mısır ve buğday takvimi bulunamadı; salçalık domates tarihleri yalnızca haberde.")
p(17,"Çanakkale","ÇANAKKALE",
 "Buğday 631.692 da, yağlık ayçiçeği 297.355 da, arpa 288.514 da, yeşil ot yulaf 210.844 da, silajlık mısır 147.450 da, çeltik 96.478 da, sofralık domates 36.465 da, zeytin 330.609 da ([Çanakkale İTOM 2025 Faaliyet Raporu](https://canakkale.tarimorman.gov.tr/IcerikResimleri/SolMenuResimleri/%C3%87anakkale%20Tar%C4%B1m%20ve%20Orman%20%C4%B0l%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%202025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu.pdf)).",
 "Domates takvimi yalnızca haberde; çeltik ve buğday için il özelinde takvim yok.")
p(22,"Edirne","EDİRNE",
 "Buğday 1.412.420 da, yağlık ayçiçeği 1.266.060 da, çeltik 486.306 da, arpa 68.490 da, silajlık mısır 62.190 da, kanola 27.820 da ([Edirne İTOM 2025 Faaliyet Raporu](https://edirne.tarimorman.gov.tr/Belgeler/Edirne%20%C4%B0l%20Tar%C4%B1m%20ve%20Orman%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%202025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu.pdf)).",
 "Çeltik ekimi için yalnızca ülke geneli TTAE ifadesi (Mayıs ilk yarısı) var; ayçiçeği hasadı Trakya'ya özgü olarak yalnızca deneme/haberde. Master plan 404.")
p(34,"İstanbul","İSTANBUL",
 "Belgeden doğrulanmış ürün tablosu yok. Haber: 743 bin da içinde 210 bin da yağlık ayçiçeği, yaklaşık 297 bin da buğday (doğrulanmadı: haber) ([capital.com.tr](https://www.capital.com.tr/haberler/tum-haberler/megakent-istanbul-tarimsal-uretimiyle-ekonomiye-deger-katiyor)).",
 "İle özgü takvim yok; yalnızca Marmara geneli satırları. Yatırım rehberi 404.")
p(39,"Kırklareli","KIRKLARELİ",
 "Buğday 1.202.863 da, ayçiçeği 970.409 da, silaj mısır 58.547 da, kanola 21.052 da, dane mısır 18.886 da, çeltik 17.335 da ([Kırklareli 2025 İl Faaliyet Raporu](https://kirklareli.tarimorman.gov.tr/Belgeler/0001.2026/02.%C5%9Fubat/20260213%20K%C4%B1rklareli%202025%20Y%C4%B1l%C4%B1%20%C4%B0l%20Faaliyet%20RAporu%20-%20yay%C4%B1nlanacak.pdf)).",
 "Ayçiçeği lifleti (BelgelerArsiv) 401. Çeltik ve mısır için kaynak bulunamadı.")
p(41,"Kocaeli","KOCAELİ",
 "Fındık 97.176 da, yeşil ot yulaf 96.396 da, buğday 91.100 da, arpa 84.401 da, silajlık mısır 61.827 da ([Kocaeli İTOM 2025 Faaliyet Raporu](https://kocaeli.tarimorman.gov.tr/Belgeler/pdf_dosyalar_/Kocaeli%20%C4%B0l%20Tar%C4%B1m%20ve%20Orman%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%202025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu.pdf)).",
 "İl müdürlüğünün \"Yıllık Tarım Takvimi\" PDF'i var ama 401 döndü (https://kocaeli.tarimorman.gov.tr/BelgelerArsiv/pdf_dosyalar_/tarim_takvimi.pdf). Bölgedeki en önemli kapanmamış kaynak.")
p(54,"Sakarya","SAKARYA",
 "Fındık 794.734 da, dane mısır 274.339 da, silajlık mısır 174.195 da, buğday 81.600 da, ayçiçeği 50.858 da ([Sakarya Faaliyet Raporu 2025](https://sakarya.tarimorman.gov.tr/Lists/KutuMenu/Attachments/12/SAKARYA%20FAAL%C4%B0YET%20RAPORU%202025%20YILI.pdf)).",
 "Mısır (ana ve II. ürün) takvimi bulunamadı; SUBÜ TABTEM izinli host değil. Fındık hasat kararı bulunamadı.")
p(59,"Tekirdağ","TEKİRDAĞ",
 "Buğday 1.917.803 da, yağlık ayçiçeği 1.702.321 da, arpa 145.850 da, silajlık mısır 42.055 da, çeltik 7.850 da ([Tekirdağ 2025 Faaliyet Raporu](https://tekirdag.tarimorman.gov.tr/Belgeler/TarimRaporlari/2025%20FAAL%C4%B0YET%20RAPORU.pdf)).",
 "Yalnızca TTAE Trakya satırları var. 2015–2024 tarım raporları ve domates/biber lifletleri 401.")
p(77,"Yalova","YALOVA",
 "Belgeden doğrulanmış tablo yok; haberde Türkiye'nin en az tarım alanlı ili (132.599 da) (doğrulanmadı: haber) ([bloomberght](https://www.bloomberght.com/turkiyenin-karasal-alaninin-yuzde-31i-tarim-sahasi-1844400)).",
 "Yayınlar yalnızca Google Drive'da (izinli host değil). İle özgü takvim yok.")

# ---------------- EGE ----------------
p(3,"Afyonkarahisar","AFYON",
 "Şeker pancarı 841.495 t, patates 688.152 t (Türkiye'nin %9,97'si), buğday 386.732 t, arpa 282.437 t, dane mısır 105.918 t, haşhaş tohumu 1.982 t (%23,48), turşuluk hıyar 80.516 t (TÜİK 2024) ([Afyonkarahisar Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Afyonkarahisar%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Haşhaş dışında doğrulanmış tarih yok. Şeker pancarı, buğday, arpa, mısır, ayçiçeği ve hıyar için kaynak bulunamadı; il sitesinde Tarım Takvimi yok. Patates yalnızca haber ve coğrafi işaret özeti.")
p(9,"Aydın","AYDIN",
 "Kütlü pamuk 246.546 t (%10,99), yonca 948.991 t, arpa 217.757 t, buğday 192.575 t, dane mısır 38.937 t; enginar ve kerevizde ülke payı yüksek ([Aydın Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Ayd%C4%B1n%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Buğday/arpa ekim tarihi, yonca-fiğ biçimi, enginar, kereviz ve çilek için kaynak yok. Pamuk ve susam broşürleri 404, master plan 401.")
p(20,"Denizli","DENİZLİ",
 "Şeker pancarı 175.922 t, arpa 156.664 t, dane mısır 143.388 t, buğday 116.285 t, pamuk 58.617 t; kavun 100.528 t ([Denizli Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Denizli%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Yalnızca Sarayköy pamuğu (2020) doğrulandı. Şeker pancarı, buğday, mısır, arpa, kavun, karpuz için kaynak yok; il broşürleri (BelgelerArsiv) 401.")
p(35,"İzmir","İZMİR",
 "Patates 478.656 t, buğday 180.356 t, pamuk 159.528 t, arpa 117.066 t; salçalık domates 918.829 t, ıspanak %23,15 pay ([İzmir Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/%C4%B0zmir%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Salçalık domates, ıspanak, hıyar, buğday ve arpa için kaynak yok. Ödemiş patatesi tarihleri haberler arasında çelişkili.")
p(43,"Kütahya","KÜTAHYA",
 "Şeker pancarı 410.108 t, buğday 275.686 t, arpa 151.211 t; arpa+buğday üretimin yaklaşık %88'i ([Kütahya Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/K%C3%BCtahya%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf); [Kütahya 2025 Faaliyet Raporu](https://kutahya.tarimorman.gov.tr/Belgeler/KUTAHYA%20IL%20FAALIYET%20RAPORU%202025.docx)).",
 "Belgeden doğrulanmış tarih yok. Fasulye/arpa/susam/yonca lifletleri 404. Buğday, arpa, nohut için kaynak bulunamadı.")
p(45,"Manisa","MANİSA",
 "2024 alanı: buğday 776.594 da, arpa 355.479 da, tütün 190.886 da, pamuk 146.791 da, silajlık mısır 139.123 da, dane mısır 135.971 da; salçalık domates 130.578 da; bağ 877.598 da ([Manisa 2025 Faaliyet Raporu](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf)).",
 "Tütün, salçalık domates ve üzüm yalnızca haberde. Buğday, arpa, mısır için kaynak yok. Manisa Brifing 2018 (401) ve 2022/2023 (404) açılamadı.")
p(48,"Muğla","MUĞLA",
 "Sofralık domates 464.064 t (sera; Seydikemer, Fethiye, Ortaca), tritikale 130.212 t, buğday 74.115 t, arpa 67.174 t ([Muğla Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Mu%C4%9Fla%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Ege'nin en kapsamlı ili. Patlıcan ve sakız kabağı için ayrı takvim yok. Not: Tarım Takvimi'ndeki hububat/ayçiçeği/pancar cümleleri Kayseri-Niğde-Çorum-Bolu şablonuyla aynı ifadeleri taşıyor.")
p(64,"Uşak","UŞAK",
 "Rehber yalnızca ülke payı yüksek ürünleri listeliyor: haşhaş kapsülü 1.105 t (%17,23), tütün 9.945 t, susam 1.238 t; buğday/arpa tabloda yok ([Uşak Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/U%C5%9Fak%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Susam yalnızca coğrafi işaret özeti; tütün, buğday, arpa için kaynak yok.")

# ---------------- AKDENİZ ----------------
p(1,"Adana","ADANA",
 "Buğday 1.586.016 da (2020; Ceyhan, Sarıçam, Kozan önde) ([Adana İl Müd. haber 759](https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor)); takvim başlıkları buğday, arpa, I./II. ürün mısır, patates, sebze, silaj/yem bitkileri, turunçgil ([Adana Tarım Takvimi](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)). Haber: II. üründe ~150 bin da soya, 86 bin da yerfıstığı, 70 bin da mısır, 50 bin da pamuk (doğrulanmadı: haber) ([TRT Haber](https://www.trthaber.com/haber/turkiye/adanada-tarim-arazileri-ikinci-urunle-bulusturuluyor-864226.html)).",
 "Pamuk, soya ve II. ürün yerfıstığı resmi takvimde yok: \"Endüstri Bitkileri\" eki (docx) 401. Turunçgil takvim duyuruları okunmadı.")
p(7,"Antalya","ANTALYA",
 "Belgeden doğrulanmış il ürün sıralaması yok (master plan 401). Elmalı'da yaklaşık 9.000 da yayla seracılığı doğrulandı ([dergipark 308951](https://dergipark.org.tr/en/download/article-file/308951)).",
 "Resmi takvim yok. Örtüaltı güzlük/baharlık dikim ve turunçgil hasadı için il müdürlüğü veya BATEM kaynağı bulunamadı; yalnızca haber.")
p(15,"Burdur","BURDUR",
 "Belgeden doğrulanmış ürün listesi yok (2024 brifing erişilemedi).",
 "Buğday, arpa, haşhaş için hiçbir veri yok. Şeker pancarı sökümü haberlerde Eylül ve Ekim olarak çelişkili.")
p(31,"Hatay","HATAY",
 "Belgeden doğrulanmış tablo yok. Yatırım rehberi özetinde 2024'te 342.044 da pamuk, 175.145 t (doğrulanmadı: arama özeti).",
 "Buğday, pamuk ve mısır için resmi tarih yok; brifing ve yatırım rehberi açılamadı.")
p(32,"Isparta","ISPARTA",
 "Elma 1.019.904 t; buğday 410.363 da, arpa 395.647 da, nohut 31.812 da, haşhaş 12.632 da; şeker pancarı 115.242 t; yağlık gül 16.804 t ([Isparta 2025 Yıllık Faaliyet Raporu](https://isparta.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler/Brifingler/Y%C4%B1ll%C4%B1k%20Faaliyet%20Raporu-%20G%C3%BCncel---2025.pdf)).",
 "Hiçbir ürün için tarih yok. İl \"takvim\" sayfası yalnızca arıcılık/önemli günler. Rapordaki pestisit numune ayları hasat takvimi değildir, kullanılmadı.")
p(33,"Mersin","MERSİN",
 "Limon 835.657 t (%48,30), muz 401.467 t (%45,88), mandalina, portakal, sofralık üzüm, sofralık domates 718.849 t, hıyar, sivri biber, buğday 207.389 t ([Mersin Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Mersin%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Örtüaltı sebze, çilek dikim tarihleri yok; brifing erişilemedi. Limon/muz hasadı yalnızca haberde ve haberler kısmen çelişiyor.")
p(46,"Kahramanmaraş","KAHRAMANMARAŞ",
 "Maraş biberinin en yoğun üretildiği üç ilden biri ([TTDBD 5(4) 2018](https://dergipark.org.tr/tr/download/article-file/555171)). İl geneli ürün sıralaması doğrulanmadı.",
 "Buğday, mısır, pamuk için resmi tarih yok; buğday hasadı ve pamuk ekimi yalnızca arama özetinde.")
p(80,"Osmaniye","OSMANİYE",
 "2026 brifingi: mısır I. ürün 320.139 da / II. ürün 29.002 da; kuru buğday 227.180 da, sulu 115.891 da; yerfıstığı I. ürün 63.990 da / II. ürün 61.787 da; ayçiçeği; soya ([Osmaniye 2026 İlk 6 Ay Brifing](https://osmaniye.tarimorman.gov.tr/Belgeler/2026%20Ilk%206%20Ay%20Brifing%20(1).docx)).",
 "Brifingde ekim/hasat tarihi yok. Yerfıstığı tarihleri yalnızca haberde; II. ürün ekim tarihi ve buğday için il kaynağı yok.")

# ---------------- İÇ ANADOLU ----------------
p(6,"Ankara","ANKARA",
 "Buğday 1.033.880 t, arpa 643.498 t, nohut 92.944 t (%16,16), yulaf 46.899 t (TÜİK 2024); Polatlı başlıca buğday merkezi ([Ankara Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Ankara%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Buğday için yalnızca çeşit kataloğu özeti (PDF 404). Arpa, nohut, şeker pancarı, ayçiçeği ve tüm hasat tarihleri için kaynak bulunamadı; sitede takvim yok.")
p(18,"Çankırı","ÇANKIRI",
 "Ekmeklik buğday 888.512 da, arpa 345.736 da, durum buğday 182.365 da, nohut 48.609 da, çeltik 48.254 da (2025) ([Çankırı 2025 Faaliyet Raporu](https://cankiri.tarimorman.gov.tr/Belgeler/%C3%87ALI%C5%9EMA%20RAPORU/%C4%B0L%20FAAL%C4%B0YET%20RAPORU%20-%202025.pdf)).",
 "Tüm ekim/hasat tarihleri: kaynak bulunamadı.")
p(26,"Eskişehir","ESKİŞEHİR",
 "Şeker pancarı rekoltesi yıllık 1.433.458 t (yatırım rehberi arama özeti, doğrulanmadı).",
 "Buğday, arpa, nohut yalnızca arama özeti (GKTAE PDF'leri 404). Şeker pancarı için Eskişehir'e özgü tarih yok (yanlış atıf düzeltildi, bkz. Çelişkiler).")
p(38,"Kayseri","KAYSERİ",
 "Patates %12,35 (704.041 t), şeker pancarı 1.258.429 t, arpa 388.561 t, buğday 577.817 t (TÜİK 2023; rehber arama özeti, PDF 404).",
 "Patates (ilin ana ürünü) için tarih yok. Tarım Takvimi Niğde, Çorum, Bolu, Erzincan ile aynı şablon metin.")
p(40,"Kırşehir","KIRŞEHİR",
 "Arpa 1.232.581 da, buğday 781.154 da, nohut 354.836 da, yeşil mercimek 130.823 da, ayçiçeği 92.340 da, şeker pancarı 34.432 da, patates 33.967 da ([Kırşehir 2025 Faaliyet Raporu](https://kirsehir.tarimorman.gov.tr/Belgeler/2026/FAL%C4%B0YET%20RAPORU/K%C4%B1r%C5%9Fehir%20%C4%B0l%20Tar%C4%B1m%20ve%20Oman%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%202025%20Y%C4%B1l%C4%B1%20%C4%B0l%20Faaliyet%20Raporu.pdf)).",
 "Takvim tarihi bulunamadı; yalnızca tarihi görülemeyen hububat hasadı haberi.")
p(42,"Konya","KONYA",
 "Buğday 6.378.828 da, arpa 3.517.522 da, dane mısır 1.589.939 da, şeker pancarı 850.642 da (Türkiye üretiminin %30,31'i), ayçiçeği 534.303 da, nohut 394.403 da, yeşil mercimek 219.030 da, patates 187.849 da (2024) ([Konya Ocak 2026 kitapçığı](https://konya.tarimorman.gov.tr/Belgeler/kitap/%C4%B0l_Tar%C4%B1m_ve_Orman_Ocak_26_4DonemV2.pdf)).",
 "Ülkenin en büyük tarla ili için belgeden doğrulanmış tek tarih yok. Buğday kuru/sulu ekim tarihi yalnızca BUGEM bülteni özetinde (404). Mısır, ayçiçeği, nohut, mercimek, patates için kaynak bulunamadı.")
p(50,"Nevşehir","NEVŞEHİR",
 "Kuru fasulyede ülkede 4. (Türkiye üretiminin %11'i, il üretiminin %55'i Derinkuyu) ([Nevşehir İl TOM Haber/909](https://nevsehir.tarimorman.gov.tr/Haber/909/Nevsehirde-Kuru-Fasulye-Hasadi-Basladi)); patates (Kaymaklı çevresinde ~90 bin da karantina) ([Haber/1005](https://nevsehir.tarimorman.gov.tr/Haber/1005/Patates-Karantinasi-Uygulanan-Alanlarda-Dayanikli-Cesit-Patates-Dikim-Programi-Duzenlendi)).",
 "Genel Brifing 2023 (404) ve 2024 (401) açılamadı; fasulye ekim tarihi yalnızca arama özetinde.")
p(51,"Niğde","NİĞDE",
 "Patates (Kayseri, Niğde, Nevşehir yüksek patates alanları) ([SDÜ ZFD 2006](https://dergipark.org.tr/en/download/article-file/308840)); il alan tablosu okunmadı.",
 "İlçe/rakım farkı için kaynak yok. Takvim Kayseri ile birebir aynı şablon.")
p(58,"Sivas","SİVAS",
 "Alan/üretim tablosu okunamadı (yatırım rehberi 404).",
 "Tarım takvimi yok. Yalnızca 2022 ayçiçeği hasat töreni (doğrulandı) ve 2025 hububat hasadı haberi.")
p(66,"Yozgat","YOZGAT",
 "Buğday 2.984.989 da, arpa 656.515 da, nohut 572.816 da, yeşil mercimek 223.288 da (Türkiye üretiminin %37,95'i), şeker pancarı 189.284 da (2025) ([Yozgat 2025 İl Birim Faaliyet Raporu](https://yozgat.tarimorman.gov.tr/Lists/Duyuru/Attachments/526/2025%20Y%C4%B1l%C4%B1%20Yozgat%20%C4%B0li%20%C4%B0l%20Birim%20Faaliyet%20Raporu%20(1).pdf)).",
 "Tüm tarihler: kaynak bulunamadı.")
p(68,"Aksaray","AKSARAY",
 "Ürün tablosu bulunamadı (yatırım rehberi 404).",
 "İl sitesindeki TarimTakvimi.pdf 16 baytlık boş yanıt döndü. Yalnızca tarihi görülemeyen arpa hasadı haberi.")
p(70,"Karaman","KARAMAN",
 "Şeker pancarı 536.682 t, dane mısır 445.774 t, arpa 274.049 t, buğday 181.093 t, nohut 32.934 t, kuru fasulye 21.396 t (TÜİK 2024) ([Karaman Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Karaman%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Tüm tarihler: kaynak bulunamadı.")
p(71,"Kırıkkale","KIRIKKALE",
 "Buğday 1.271.444 da, arpa 427.777 da, nohut 200.175 da, dane mısır 17.269 da (2025) ([Kırıkkale 2025 Faaliyet Raporu](https://kirikkale.tarimorman.gov.tr/Belgeler/K%C4%B1r%C4%B1kkale%20Tarim%20ve%20Orman%20Il%20Mudurlugu%202025%20Yili%20%20%20Faaliyet%20Raporu%20(3).pdf)).",
 "Tüm tarihler: kaynak bulunamadı.")

# ---------------- KARADENİZ ----------------
p(5,"Amasya","AMASYA",
 "Buğday 976.703 da, arpa 338.026 da, yağlık ayçiçeği 224.039 da, kuru soğan 79.500 da, dane mısır 77.137 da, silaj mısır 51.070 da ([Amasya 2025 Faaliyet Raporu](https://amasya.tarimorman.gov.tr/Belgeler/BRİFİNG/2025%20YILI%20AMASYA%20İL%20TARIM%20VE%20ORMAN%20MÜDÜRLÜĞÜ%20FAALİYET%20RAPORU.pdf)).",
 "Resmi takvim yok, sitede Tarım Takvimi menüsü yok. Pancar yalnızca tez/haber özeti. Brifing 2024 (BelgelerArsiv) 401.")
p(8,"Artvin","ARTVİN",
 "Mısır 10.493 da, patates 4.980 da, arpa 2.270 da, kuru fasulye 2.129 da; çay ve fındık tablosunda başlık sorunu var (bkz. Çelişkiler) ([Artvin 2025 idari Faaliyet Raporu](https://artvin.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20idari%20Faaliyet%20Raporu.docx)).",
 "Aylık \"TARIM TAKVİMİ ARTVİN\" PDF'leri (ocak…aralik.pdf) 401. Fındık hasat kararı bulunamadı. Çay için yalnızca ulusal Mayıs–Ekim.")
p(14,"Bolu","BOLU",
 "Buğday kuru 438.805 da + sulu 54.420 da, arpa 187.050 da, ayçiçeği kuru 38.181 + sulu 2.150 da, silaj mısır 37.080 da, patates 27.579 da ([Bolu Yıllık Faaliyet Raporu](https://bolu.tarimorman.gov.tr/Lists/SolMenu/Attachments/110/BOLU%20%c4%b0L%c4%b0%20YILLIK%20FAAL%c4%b0YET%20RAPORU.docx)).",
 "Takvim Çorum ile birebir aynı şablon (pamuk, çeltik içeriyor); Gerede/Mudurnu yaylaları ayrılmamış. Patates ve mısır için tarih yok.")
p(19,"Çorum","ÇORUM",
 "Buğday 1.681.105 da, arpa 1.024.900 da, ayçiçeği 492.141 da, nohut 271.809 da, çeltik 70.436 da (Dodurga, Laçin, Osmancık, Kargı) ([Çorum Eylül 2026 Faaliyet Raporu](https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf)).",
 "Bölgenin en iyi kapsanan ili. Osmancık çeltiğine özel tarih yalnızca haberde; nohut ekimi yalnızca şablonun \"Mayıs\" ifadesi.")
p(28,"Giresun","GİRESUN",
 "Fındık 1.177.290 da, buğday 70.053 da, arpa 61.458 da, mısır 17.437 da, çay 16.650 da, kivi 680 da ([Giresun 2025 Faaliyet Raporu](https://giresun.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler%20%C5%9Eube%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC/GIRESUN-2025_FAALIYET_RAPORU(1)(2).pdf)).",
 "Mısır, buğday, arpa, patates, fasulye için tarih yok. Fındık 2026 yalnızca Ziraat Odası haberi.")
p(29,"Gümüşhane","GÜMÜŞHANE",
 "Çayır otu 274.498 da, buğday ~223.890 da, arpa 71.517 da, yonca 47.585 da, kuru fasulye 18.175 da, şeker pancarı ~17.430 da; meyvede ceviz, elma ([Gümüşhane 2025 Faaliyet Raporu](https://gumushane.tarimorman.gov.tr/Belgeler/2025/2025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu%20.pdf)).",
 "Hiçbir ürün için tarih yok; Brifing 2019–2022 PDF'leri 401.")
p(37,"Kastamonu","KASTAMONU",
 "Resmi ürün tablosu bulunamadı. Haber: İhsangazi'de ~12 bin da siyez, Taşköprü sarımsağı (doğrulanmadı: haber).",
 "Brifingler sayfası boş; yayınlar .pub biçiminde okunamadı. Resmi takvim yok.")
p(52,"Ordu","ORDU",
 "Fındık tarım alanının %87'si; mısır 58.856 da, buğday 42.125 da, arpa 19.950 da, patates 18.311 da, kuru fasulye 11.750 da; sahil/orta kuşakta mısır-fasulye-patates polikültürü, yüksek ilçelerde patates ve hububat ([Ordu 2025 Faaliyet Raporu](https://ordu.tarimorman.gov.tr/Belgeler/Koordinasyon/Ordu%20Tarim%20ve%20Orman%20Il%20Mudurlugu%202025%20Yili%20Faaliyet%20Raporu%20G%C3%BCncel.pdf)).",
 "Fındık 2024 resmi kararı bulunamadı; 2025–2026 yalnızca haber. Mısır, fasulye, patates için tarih yok.")
p(53,"Rize","RİZE",
 "Yaş çay 530.831 da (880.032 t), fındık 17.350 da, kivi 2.809 da, dane mısır 1.827 da ([Rize 2025 İl Faaliyet Raporu](https://rize.tarimorman.gov.tr/Belgeler/2026%20FAAL%C4%B0YET%20K%C4%B0TABI/2025%20KITAP%20-%20Il%20Faaliyet%20Raporu.docx)).",
 "Çayda il düzeyi sürgün tarihleri yalnızca haber/video; resmi olan ulusal Mayıs–Ekim. Fındık ve kivi tarihi yok.")
p(55,"Samsun","SAMSUN",
 "Yaklaşık 105.000 ha buğday ([SAMTİM 69](https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf)); çeltik Bafra ve Çarşamba ovalarında ([Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)); 2025'te 231.044 da çeltik (doğrulanmadı: haber).",
 "İl takviminde Temmuz–Ekim dönemi yok, bu yüzden hasat ayları eksik. Çeltik hasat başlangıcı yalnızca haberde. \"Tarımsal Yatırım Potansiyeli\" ve TAGEM Bafra çeltik raporu 404.")
p(57,"Sinop","SİNOP",
 "Resmi tablo yok. Haber: çeltik Boyabat, Durağan, Saraydüzü ve merkezde 946 çiftçi, ülkede 6. sıra (doğrulanmadı: haber).",
 "Brifing sayfası boş, Tarım Takvimi menüsü yok.")
p(60,"Tokat","TOKAT",
 "Buğday 1.491.382 da, arpa 306.625 da, ayçiçeği 241.279 da, yonca 145.025 da, dane mısır 117.456 da, şeker pancarı 80.047 da, kuru soğan 44.784 da (2024) ([Tokat 2025 Yıllık Faaliyet Raporu](https://tokat.tarimorman.gov.tr/Belgeler/FAALİYETLER/TOKAT%202025%20YILLIK%20FAALİYET%20RAPORU.pdf)).",
 "Buğday dışındaki ürünler (domates, şeker pancarı, ayçiçeği, mısır, soğan) için kaynak bulunamadı.")
p(61,"Trabzon","TRABZON",
 "Fındık 652.399 da, çay 170.004 da, dane mısır 72.392 da, patates 25.998 da, kuru fasulye 7.426 da; tarım arazisinin %60'ı fındık, %15'i çay ([Trabzon Bitkisel Üretim sayfası](https://trabzon.tarimorman.gov.tr/Menu/53/Bitkisel-Uretim)).",
 "Fındık 2025–2026 yalnızca haber. Mısır, patates, fasulye ve kivi için tarih yok.")
p(67,"Zonguldak","ZONGULDAK",
 "Resmi ürün tablosu okunamadı (2024 brifing .pptx bozuk indi).",
 "Hiçbir ürün için ne ana ürün ne takvim kaynağı bulundu. 2013–2023 brifingleri denenmedi.")
p(69,"Bayburt","BAYBURT",
 "Buğday 64.792 t, arpa 22.248 t (2025; arama özeti, faaliyet raporu 401); havza ürünleri arpa, buğday, çavdar, kuru fasulye, mercimek, tritikale, yem bitkileri, patates ([3190 sayılı CK](https://www.tarimorman.gov.tr/BUGEM/Belgeler/Tar%C4%B1m%20Havzalar%C4%B1/20.5.3190.pdf)).",
 "Takvimde patates dikim ayı ve kuru fasulye yok. Ana ürün alanları doğrulanamadı (BelgelerArsiv 401).")
p(74,"Bartın","BARTIN",
 "Fındık öne çıkan ürün; yem bitkisi olarak silajlık mısır, yulaf, yonca, sorgum ([Bartın 2025 Faaliyet Raporu](https://bartin.tarimorman.gov.tr/Belgeler/SolMenu/2025%20%20Faaliyet%20Raporu.docx)). Aynı belgedeki tarla bitkileri tablosu kullanılamaz (bkz. Çelişkiler).",
 "Tarım Takvimi yalnızca fındık ve ceviz bakımı için. Silajlık mısır rehberi 404.")
p(78,"Karabük","KARABÜK",
 "Hububat başta, ardından yem bitkileri, sebze, baklagil; hububat 193.988 da (Eskipazar 88.220 da) ([Karabük Brifing Raporu](https://karabuk.tarimorman.gov.tr/Menu/97/Brifing-Raporu)).",
 "Tüm tarihler: kaynak bulunamadı.")
p(81,"Düzce","DÜZCE",
 "Mısır (silaj ve dane) baskın; fındık 632.465 da (2023); çeltik, patates, şeker pancarı çeşitlilik ürünleri ([Düzce 2025 Faaliyet Raporu](https://duzce.tarimorman.gov.tr/Belgeler/PLANVERAPOR/Duzce_Faaliyet_Raporu-2025.pdf)).",
 "Konuralp çeltiği ve II. ürün mısır yalnızca haberde. Fındık hasat kararı bulunamadı.")

# ---------------- DOĞU ANADOLU ----------------
p(4,"Ağrı","AĞRI",
 "Buğday 1.010.466 da, arpa 657.835 da, yonca 201.222 da, korunga 66.418 da, şeker pancarı 41.670 da, ayçiçeği çerezlik 24.462 + yağlık 16.330 da (2025) ([Ağrı 2025 Faaliyet Raporu](https://agri.tarimorman.gov.tr/Belgeler/A%C4%9Fr%C4%B1%20%C4%B0li%202025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu.pdf)).",
 "İl geneli şeker pancarı, yonca, korunga hasat tarihi yok; tarım takvimi yok.")
p(12,"Bingöl","BİNGÖL",
 "Çayır otu 1.064.493 da, buğday 87.625 da, yonca 77.718 da, silajlık mısır 20.870 da, arpa 19.633 da; üretim yem bitkisi ağırlıklı ([Bingöl 2025 Faaliyet Raporu](https://bingol.tarimorman.gov.tr/Belgeler/2026-belgeler/Bing%C3%B6l%20%C4%B0l%20Tar%C4%B1m%20ve%20Orman%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%202025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu%20(Son).pdf)).",
 "Yalnızca TAGEM ekim dönemleri; hasat: kaynak bulunamadı.")
p(13,"Bitlis","BİTLİS",
 "Patates 310.937 t (%4,51), şeker pancarı 271.052 t, buğday 109.525 t, arpa 20.714 t (TÜİK 2024) ([Bitlis Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Bitlis%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Ahlat patatesi dikim/hasat ayı yok. 2019 brifing indirilemedi.")
p(23,"Elazığ","ELAZIĞ",
 "Arpa 499.077 da, buğday 428.525 da, fiğ 49.738 da, şeker pancarı 41.884 da, nohut 25.743 da, kırmızı mercimek 13.055 da; kayısı ([Elazığ 2025 Faaliyet Raporu](https://elazig.tarimorman.gov.tr/Belgeler/2025%20ELAZI%C4%9E%20%C4%B0L%C4%B0%20%20%20YILI%20%20FAAL%C4%B0YET%20RAPORU.docx)).",
 "Resmi hasat takvimi yok; hasat bilgisi yalnızca haberde.")
p(24,"Erzincan","ERZİNCAN",
 "Buğday 464.762 da, arpa 270.174 da, yonca 78.769 da, şeker pancarı 44.762 da, kuru fasulye 11.033 da ([Erzincan İl TOM Brifingi](https://erzincan.tarimorman.gov.tr/Lists/SolMenu/Attachments/104/ERZ%c4%b0NCAN%20%c4%b0L%20TARIM%20VE%20ORMAN%20M%c3%9cD%c3%9cRL%c3%9c%c4%9e%c3%9c%20BR%c4%b0F%c4%b0NG%c4%b0%2007.12.2026.pdf)).",
 "Takvim Kayseri/Niğde/Çorum/Bolu ile aynı şablon (çeltik, pamuk içeriyor). Yonca biçim zamanları yok.")
p(25,"Erzurum","ERZURUM",
 "Buğday 952.245 da, arpa 390.808 da, yonca 265.286 da, yulaf 240.755 da, korunga 120.795 da (ülkede 1.) (2025) ([Erzurum 2026 Brifing Raporu](https://erzurum.tarimorman.gov.tr/Belgeler/Brifing%20Raporlar%C4%B1/2026%20YILI%20BR%C4%B0F%C4%B0NG%20RAPORU.pdf)).",
 "Arpa, yonca, korunga hasat ayı yok; il tarım takvimi yok.")
p(30,"Hakkari","HAKKARİ",
 "Çayır otu 216.546 da, yonca 72.220 da, buğday 47.339 da, arpa 6.526 da (2025; üretim sütunu birim tutarsız) ([Hakkari 2025 Tarımsal Faaliyet Raporu](https://hakkari.tarimorman.gov.tr/Belgeler/Hakkari%202025%20Y%C4%B1l%C4%B1%20Tar%C4%B1msal%20Faaliyet%20Raporu.pdf)).",
 "Yalnızca TAGEM; hasat: kaynak bulunamadı. Yüksekova haberleri ay vermiyor.")
p(36,"Kars","KARS",
 "Arpa 1.243.034 da, buğday 738.750 da, yulaf 395.505 da, çayır otu 197.750 da, korunga 46.546 da (2025) ([Kars 2025 Faaliyet Raporu](https://kars.tarimorman.gov.tr/Belgeler/2026%20genel/2025%20y%C4%B1l%C4%B1%20%C4%B0l%20Faaliyet%20Raporu.pdf)).",
 "Yulaf, korunga ve fiğ hasadı yok; il tarım takvimi yok.")
p(44,"Malatya","MALATYA",
 "Kayısı 690.730 t (%54,43); arpa 123.872 t, buğday 115.900 t, şeker pancarı 52.181 t, patates 12.534 t (TÜİK 2024) ([Malatya Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Malatya%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Yalnızca TAGEM; hasat: kaynak bulunamadı. Kayısı hasadı aranmadı (kapsam dışı).")
p(49,"Muş","MUŞ",
 "Buğday 1.351.970 da, çayır otu 889.110 da, arpa 472.885 da, yonca 225.033 da, şeker pancarı 112.820 da (2024) ([Muş 2025 İl Faaliyet Raporları](https://mus.tarimorman.gov.tr/Lists/SolMenu/Attachments/106/2025%20Y%c4%b1l%c4%b1%20%c4%b0l%20Faalliyet%20Raporlar%c4%b1.pdf)).",
 "Kışlık buğday hasat ayı takvimde açık yazmıyor (yalnızca Temmuz'da \"biçerdöver dane kaybı kontrolü\").")
p(62,"Tunceli","TUNCELİ",
 "Arpa 40.501 t, buğday 23.848 t, nohut 1.132 t, kuru fasulye 522 t (TÜİK 2024) ([Tunceli Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Tunceli%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "Yalnızca TAGEM; hasat: kaynak bulunamadı. 2025 faaliyet raporu indirilemedi.")
p(65,"Van","VAN",
 "Yonca 938.615 t, korunga 327.017 t (ülke payı %22,26), buğday 134.604 t, arpa 93.997 t (TÜİK 2024) ([Van Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Van%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "TAGEM dışında yalnızca ders notu özeti; hasat: kaynak bulunamadı.")
p(75,"Ardahan","ARDAHAN",
 "Çayır otu 296.212 da, buğday 166.215 da, arpa 148.068 da, yulaf 115.731 da (2025; tablo başlığı tutarsız) ([Ardahan 2025 Faaliyet Raporu](https://ardahan.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu.pdf)).",
 "Yalnızca TAGEM; hasat: kaynak bulunamadı.")
p(76,"Iğdır","IĞDIR",
 "Silajlık mısır 202.180 t, buğday 58.309 t, korunga 33.000 t, arpa 12.376 t, kayısı 39.534 t, sofralık domates 36.733 t (TÜİK 2024) ([Iğdır Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/I%C4%9Fd%C4%B1r%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)). Pamuk TÜİK seçilmiş tablosunda yok.",
 "Pamuk hasadı, silajlık mısır hasadı, kayısı: kaynak bulunamadı.")

# ---------------- GÜNEYDOĞU ----------------
p(2,"Adıyaman","ADIYAMAN",
 "Buğday 665.755 da, arpa 413.351 da, nohut 245.271 da, tütün 137.192 da, pamuk 47.437 da, dane mısır 47.760 da (2025) ([Adıyaman Faaliyet Raporu](https://adiyaman.tarimorman.gov.tr/Belgeler/Faaliyet_Raporu/Faaliyet_Raporu.pdf)).",
 "Hiçbir ürün için doğrulanmış tarih yok; master plan erişilemedi; Yayınlar sayfası boş.")
p(21,"Diyarbakır","DİYARBAKIR",
 "Buğday 1.145.006 t, arpa 232.673 t, kırmızı mercimek 110.252 t (%27,22), pamuk 388.470 t (%17,32), dane mısır 230.664 t (TÜİK 2024) ([Diyarbakır Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Diyarbak%C4%B1r%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)); ~7.500 da Karacadağ çeltiği.",
 "Buğday/arpa ekimi, mercimek, pamuk, II. ürün dane mısır tarihi yok. GAPUTAEM \"Diyarbakır İli Tarım Ürünleri Üretim Zamanları\" ve \"Tarım Takvimi\" PDF'leri 401.")
p(27,"Gaziantep","GAZİANTEP",
 "Tarla alanının %58'i buğday, %19 arpa, %6 nohut; kırmızıbiber 48.959 da (ülke üretiminin %28'i) ([Gaziantep 2024 brifing](https://gaziantep.tarimorman.gov.tr/Belgeler/2026/Kordinasyon%20%C5%9Eubesi/2024%20y%C4%B1l%C4%B1%20brifing.pdf)).",
 "İle özgü hiçbir tarih bulunamadı (Maraş biberi anketi Gaziantep'i de kapsıyor).")
p(47,"Mardin","MARDİN",
 "Buğday 2.062.771 da, mısır 347.274 da, arpa 298.235 da, mercimek 129.495 da, pamuk 59.044 da (2024) ([Mardin 2025 Faaliyet Raporu](https://mardin.tarimorman.gov.tr/Belgeler/%C4%B0l%20Faaliyet%20Raporu%202025.pdf)).",
 "İl müdürlüğü ilçe bazlı aylık \"ekim zamanı, çıkış\" tablolarını Bakanlığa gönderiyor ama yayımlamıyor. Pamuk, buğday, mercimek tarihi yok.")
p(56,"Siirt","SİİRT",
 "Buğday 350.020 da, kırmızı mercimek 130.585 da, arpa 38.120 da, yonca 12.930 da (2025) ([Siirt 2025 Faaliyet Raporu](https://siirt.tarimorman.gov.tr/Lists/SolMenu/Attachments/23/2025%20YILI.pdf)).",
 "Tarih bulunamadı; yalnızca ay vermeyen mercimek hasadı videosu.")
p(63,"Şanlıurfa","ŞANLIURFA",
 "Pamuk 922.012 t (%41,10), buğday 1.505.887 t, dane mısır 898.766 t, arpa 431.402 t, baharatlık kırmızı biber 154.267 t (%44,54) (TÜİK 2024) ([Şanlıurfa Tarımsal Yatırım Rehberi 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/%C5%9Eanl%C4%B1urfa%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)).",
 "İl müdürlüğü takvimi yok. Buğday ekimi yalnızca belediye PDF'i özeti (erişilemedi); II. ürün mısır, isot dikimi ve mercimek il düzeyinde tarihsiz.")
p(72,"Batman","BATMAN",
 "Buğday 387.133 da, kırmızı mercimek 168.780 da, arpa 71.776 da, dane mısır 62.022 da, tütün 29.609 da (2024) ([Batman Brifing 2025](https://batman.tarimorman.gov.tr/Belgeler/Brifing%20ve%20Faaliyet%20raporlar%C4%B1/Brifing%202025.pdf)).",
 "Hiçbir tarih bulunamadı; Tarım Bülteni PDF'leri erişilemedi.")
p(73,"Şırnak","ŞIRNAK",
 "Durum buğdayı 289.630 da, diğer buğday 244.935 da, arpa 126.717 da, yerfıstığı 84.900 da, kırmızı mercimek 40.735 da, pamuk 36.370 da; ağırlık Silopi ve Cizre ovalarında ([Şırnak 2025 Faaliyet Raporu](https://sirnak.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20%C4%B0l%20Faaliyet%20Raporu.pdf)).",
 "7 ilçe için resmi hasat takvimi var; tüm ürünler için ekim tarihleri yok.")
p(79,"Kilis","KİLİS",
 "Buğday 223.790 da, arpa 89.234 da, kırmızı mercimek 32.441 da, baharatlık kırmızı biber 24.400 da (ülkede 3.), salçalık biber 29.539 da ([Kilis Faaliyet Raporu](https://kilis.tarimorman.gov.tr/Belgeler/Faaliyet%20Raporu.pdf)).",
 "Tarih yalnızca haberde (biber hasadı Ağustos).")

REGIONS = [
 ("Marmara Bölgesi",[10,11,16,17,22,34,39,41,54,59,77]),
 ("Ege Bölgesi",[3,9,20,35,43,45,48,64]),
 ("Akdeniz Bölgesi",[1,7,15,31,32,33,46,80]),
 ("İç Anadolu Bölgesi",[6,18,26,38,40,42,50,51,58,66,68,70,71]),
 ("Karadeniz Bölgesi",[5,8,14,19,28,29,37,52,53,55,57,60,61,67,69,74,78,81]),
 ("Doğu Anadolu Bölgesi",[4,12,13,23,24,25,30,36,44,49,62,65,75,76]),
 ("Güneydoğu Anadolu Bölgesi",[2,21,27,47,56,63,72,73,79]),
]
