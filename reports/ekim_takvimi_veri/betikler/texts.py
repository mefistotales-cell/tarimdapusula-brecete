# -*- coding: utf-8 -*-
TAGEM = 'https://www.tarimorman.gov.tr/TAGEM/Belgeler/yayin/Tu%CC%88rkiyede%20Sulanan%20Bitkilerin%20Bitki%20Su%20Tu%CC%88ketimleri.pdf'
TTAE = 'https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId='
GKGM = 'https://www.tarimorman.gov.tr/GKGM/Belgeler/Uretici_Bilgi_Kosesi/Dokumanlar/yemeklik_baklagil.pdf'
TEPGE_P = 'https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20Durum-Tahmin%20Raporlar%C4%B1/2025%20Durum-Tahmin%20Raporlar%C4%B1/Prin%C3%A7%20Durum%20Tahmin%20Raporu%202025-426%20TEPGE.pdf'
GIEWS = 'https://www.fao.org/giews/countrybrief/country/TUR/pdf_archive/TUR_Archive.pdf'
GIEWS_C = 'https://www.fao.org/giews/countrybrief/country.jsp?code=TUR&lang=en'
KAYSERI = 'https://kayseri.tarimorman.gov.tr/Menu/36/Tarim-Takvimi'
NIGDE = 'https://nigde.tarimorman.gov.tr/Link/7/Tarim-Takvimi'
CORUM = 'https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi'
BOLU = 'https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi'
ERZINCAN = 'https://erzincan.tarimorman.gov.tr/Menu/102/Tarim-Takvimi'
MUS = 'https://mus.tarimorman.gov.tr/Menu/14/Tarim-Takvimi'
MUGLA = 'https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi'
SAMSUN = 'https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi'
BAYBURT = 'https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf'
SIRNAK = 'https://sirnak.tarimorman.gov.tr/Belgeler/%C5%9EIRNAK%20HASAT%20TAKV%C4%B0M%C4%B0-.pdf'
ADANA = 'https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId='
TEPGE_CAY = 'https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf'
ADU22 = 'https://dergipark.org.tr/tr/download/article-file/3075039'
BENGISU = 'https://dergipark.org.tr/tr/download/article-file/26253'
TTSM_H = 'https://www.tarimorman.gov.tr/BUGEM/TTSM/Belgeler/Tescil/Teknik%20Talimatlar/End%C3%BCstri%20Bitkileri/hashs.pdf'

REGION_INTRO = {
"Marmara Bölgesi": f"Marmara'da belgeden doğrulanan takvimlerin neredeyse tamamı Trakya Tarımsal Araştırma Enstitüsü'nün (TTAE) Trakya ya da Marmara geneli cümlelerinden geliyor ([TTAE buğday]({TTAE}69), [TTAE ayçiçeği]({TTAE}56), [TTAE kanola]({TTAE}67)). Bu cümleler il satırlarına uygulandı ama ile özgü değil. İle özgü belgeler yalnızca Edirne'deki ayçiçeği ekim zamanı denemesi ve çeltik hasadı makalesi, Kırklareli/Babaeski sarımsağı ve Sakarya'daki enstitü parselinin kestane kabağı kaydı. Kocaeli'nin yıllık Tarım Takvimi PDF'i var ama 401 döndü.",
"Ege Bölgesi": f"Bölgede il müdürlüğünce yayımlanmış tek aylık takvim Muğla'nınki ([Muğla Tarım Takvimi]({MUGLA})). Pamukta en güçlü veri, 8 ilçede 2020 yılında tutulmuş ekim ve hasat kayıtları ([Kaynak & Kurt 2022]({ADU22})). Bunlar tek yılın tarla kayıtları, öneri değil. Haşhaş Afyonkarahisar ve Uşak için akademik kaynakla doğrulandı. Diğer bulguların çoğu haber düzeyinde.",
"Akdeniz Bölgesi": f"Ayrıntılı resmi aylık takvim yalnızca Adana'da var: il müdürlüğünün 12 aylık Tarım Takvimi sayfaları (SayfaId 69–80) ve \"buğday ekimleri çoğunlukla 15 Kasım - 15 Aralık\" ifadesi ([Adana Kasım sayfası]({ADANA}71)). Antalya, Burdur, Hatay, Isparta, Mersin ve Osmaniye için belgeden doğrulanmış ekim tarihi yok. Brifing ve master plan dosyalarının çoğu 401/PageNotFound döndü.",
"İç Anadolu Bölgesi": f"Belgeden doğrulanan il takvimleri Kayseri ve Niğde'nin Tarım Takvimi sayfaları ([Kayseri]({KAYSERI}), [Niğde]({NIGDE})). İki sayfanın ekim/hasat cümleleri birebir aynı ve Kasım ayında çeltik ile pamuk da geçiyor. Bu, metnin Bakanlık şablonu olduğunu gösteriyor. Bölgenin en büyük tarım ili Konya için belgeden doğrulanmış tek bir tarih yok.",
"Karadeniz Bölgesi": f"Kıyı illerinde takvimi fındık ve çay belirliyor. Fındık hasat başlangıcı Trabzon, Ordu ve Giresun'da il müdürlüklerinin her yıl yayımladığı komisyon kararlarıyla, üç rakım kuşağına göre (0–250, 250–500, 500 m üstü) resmî olarak ilan ediliyor. Çay için resmi tarih yalnızca ulusal düzeyde var ([TEPGE Çay 2025]({TEPGE_CAY})). İç kesimde Çorum ve Bolu'nun takvimleri aynı şablon metin ([Çorum]({CORUM}), [Bolu]({BOLU})). Bayburt'un 2024-2025 aylık takvimi ise ile özgü görünen bağımsız bir belge ([Bayburt]({BAYBURT})).",
"Doğu Anadolu Bölgesi": f"Bölgenin 14 ilini kapsayan tek sistematik resmi kaynak TAGEM–DSİ 2017. Bu yüzden il CSV'sinde bu bölge için 196 TAGEM satırı var. İl düzeyinde hasat ayı veren resmi kaynaklar yalnızca Muş ve Erzincan'ın Tarım Takvimi sayfaları ([Muş]({MUS}), [Erzincan]({ERZINCAN})) ile Ağrı'nın 2025 demonstrasyon kaydı. Bunlara Kars ve Erzurum'dan akademik kaynaklar ekleniyor. Erzincan'ın takvimi de çeltik ve pamuk içeren şablon metin.",
"Güneydoğu Anadolu Bölgesi": f"Dokuz il müdürlüğünden yalnızca Şırnak ürün bazlı bir takvim yayımlıyor: 7 ilçe için yalnızca hasat aylarını veren \"Şırnak Hasat Takvimi\" ([Şırnak]({SIRNAK})). Ekim tarihleri bölge düzeyinde (GKGM mercimek: Kasım) ve Şanlıurfa/Diyarbakır'daki deneme ve anketlerden geliyor. GAP'ta kışlık ürünlerin hasadı \"Haziran ayı ortalarına kadar\" tamamlanıyor ([Bengisu 2011]({BENGISU})).",
}

CROP_TABLE = f"""| Ürün | Ekim/dikim penceresi (kaynak, durum) | Hasat penceresi (kaynak, durum) |
|---|---|---|
| Buğday (kışlık) | Trakya 15 Ekim – 15 Kasım ([TTAE]({TTAE}69), doğrulandı). Adana \"çoğunlukla 15 Kasım - 15 Aralık\" ([Adana İl Müd.](https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor), doğrulandı). Şablon il takvimleri: Ekim ortasında başla, en geç Kasım ortasında bitir ([Kayseri]({KAYSERI}), doğrulandı). Erzurum kıraç 22 Ağustos – 3 Eylül ([Kantar ve ark. 2000](https://dergipark.org.tr/tr/download/article-file/34491), doğrulandı). Konya kuru 15 Eylül – 10 Ekim, sulu 1 – 10 Ekim (BUGEM bülteni, _doğrulanmadı: PDF 404_). GIEWS 2021: çoğu Ekim ve Kasım'da ekildi ([GIEWS arşivi]({GIEWS}), doğrulandı). | Ülke geneli Haziran – Ağustos; Çukurova'da Haziran ilk günleri başlar, Temmuz'da Trakya ve İç Anadolu'da yoğunlaşır, Ağustos'ta Doğu Anadolu'da biter ([TTAE]({TTAE}47), doğrulandı). Adana'da ilk hasat 12 Mayıs (2021), 17 Mayıs (2020, Karataş) (doğrulandı). Şablon takvim: Temmuz ortasından itibaren. GIEWS 2017: Haziran son on günü – Ağustos başı (doğrulandı). |
| Arpa (kışlık) | Buğdayla aynı şablon cümleler (Ekim ortası – Kasım ortası) ([Kayseri]({KAYSERI}), doğrulandı). | Şablon: Temmuz'un ilk haftası. Adana kıraç alanlar Mayıs 2. yarısı ([Adana]({ADANA}77)). GIEWS 2017: Mayıs ortası – Temmuz ortası (doğrulandı). |
| Mısır (ana ürün) | Trakya 25 Nisan'dan sonra, güney bölgeler Nisan başı, Orta Anadolu 25 Nisan'dan itibaren ([TTAE]({TTAE}89), doğrulandı). Adana Mart – Nisan ([Adana]({ADANA}75), doğrulandı). GIEWS: ekim Mayıs'a kadar tamamlanır (2020, 2026). | Adana: erken ekilenler Ağustos 2. yarısı, ana ürün Eylül'de tamamlanır ([Adana]({ADANA}80), doğrulandı). GIEWS 2026: Ağustos ortası; 2020: Eylül'den itibaren ([GIEWS]({GIEWS_C}), doğrulandı). |
| Mısır (II. ürün) | Güney bölgeler Haziran sonuna kadar; Trakya silajlık Haziran sonu – Temmuz başı ([TTAE]({TTAE}89), doğrulandı). Adana Haziran – Temmuz ([Adana]({ADANA}78), doğrulandı). Aydın \"Temmuz başı\" (akademik, doğrulandı). Diyarbakır silajlıkta en uygun 15 Temmuz (deneme, doğrulandı). | Adana: Kasım'da tamamlanır ([Adana]({ADANA}71), doğrulandı). Trakya silajlık en geç Eylül sonu ([TTAE]({TTAE}89)). |
| Ayçiçeği | Ege ve Güneydoğu Mart; Marmara, Orta Anadolu ve Karadeniz Nisan ([TTAE]({TTAE}56), doğrulandı). Ülke: Nisan başı – Mayıs ortası ([TTAE]({TTAE}54), doğrulandı). Şablon: Nisan 1. haftası – Mayıs 1. haftası. Doğu Anadolu Mayıs (ETAE broşürü, _doğrulanmadı_). | Ülke: Ağustos sonu ve Eylül ([TTAE]({TTAE}54), doğrulandı). Şablon: erkenciler Ağustos'ta başlar, en geç Ekim sonu biter. |
| Pamuk | Ulusal ölçekte belgeden doğrulanmış öneri yok. Ege 2020 tarla kayıtları: 22 Nisan (Akhisar) – 5 Mayıs (Sarayköy) ([ADÜ 2022]({ADU22}), doğrulandı). Şanlıurfa denemesi 3 Mayıs (doğrulandı). Çukurova Mart sonu – Nisan ortası; Ege, Antalya, GAP Nisan sonu – Mayıs başı (ders notu, _doğrulanmadı_). | Ege 2020: 2 Ekim (Akhisar) – 23 Ekim (Torbalı) ([ADÜ 2022]({ADU22})). Aydın: 15 Eylül – Kasım başı (doğrulandı). Şırnak Cizre/Silopi Eylül–Ekim, İdil Kasım–Aralık ([Şırnak]({SIRNAK}), doğrulandı). |
| Şeker pancarı | Şablon: Nisan ortası – Mayıs ortası ([Kayseri]({KAYSERI}), [Muğla]({MUGLA}), doğrulandı). Bayburt Mayıs ([Bayburt]({BAYBURT}), doğrulandı). Ülke Mart – Nisan (DergiPark özeti, _doğrulanmadı_). | Şablon: Ekim'de başla, Kasım sonuna kadar bitir. Bayburt ve Muş: Ekim – Kasım (doğrulandı). Ülke Eylül – Kasım (_doğrulanmadı_). |
| Çeltik | Marmara-Trakya ve Karadeniz Mayıs ilk yarısı; Ege ve Akdeniz Nisan ortası – Haziran sonu; Güneydoğu 20 Nisan – 15 Mayıs; İç Anadolu 10 – 20 Mayıs ([TEPGE Pirinç 2025]({TEPGE_P}), doğrulandı). Samsun il takvimi \"nisan ayının ikinci haftasından sonra\" (doğrulandı). | Edirne Eylül ortası – Ekim başı (akademik, doğrulandı). Şablon: Ekim içinde. Karacadağ (Siverek) 20 Eylül – 15 Ekim (anket, doğrulandı). Samsun harman Kasım–Aralık (doğrulandı). GIEWS 2020: Eylül ortasından itibaren. |
| Nohut | Ülke: 15 Mart – 30 Nisan ([TTAE]({TTAE}61), doğrulandı); bölgelere göre Şubat ortası – Nisan ([GKGM]({GKGM}), doğrulandı); Orta Anadolu'da ilkbaharda tarlaya girilebilen ilk tarihler (GKGM). Ege ve Batı Geçit 1–15 Mart (_doğrulanmadı_). | GKGM yalnızca \"ekimden 95–120 gün sonra\" diyor; takvim tarihi yok. Muş Ağustos (doğrulandı); Şırnak Merkez Haziran. |
| Mercimek | Kışlık: Güneydoğu Kasım (hastalığa karşı tercihen Kasım'ın ikinci haftası), Orta Anadolu ve Geçit Ekim; yazlık Şubat sonu – Mart başı ([GKGM]({GKGM}), [TTAE]({TTAE}81), doğrulandı). | GAP'ta kışlık ürünler Haziran ortasına kadar ([Bengisu 2011]({BENGISU}), doğrulandı). Şırnak Merkez Mayıs–Haziran, Cizre Mayıs. |
| Kuru fasulye | Akdeniz Şubat, Ege Mart, Orta Anadolu Nisan sonu – Mayıs başı, Doğu ve Güneydoğu 10–19 Mayıs ([GKGM]({GKGM}), doğrulandı). | Ulusal kaynak yok. Nevşehir/Derinkuyu: \"Ekim başı\" (2022 hasat töreni; doğrulandı, tek yıl). |
| Patates | Adana: Aralık sonu – Ocak ilk yarısı ([Adana]({ADANA}72)). Niğde/Nevşehir ana mevsim Nisan/Mayıs ([SDÜ 2006](https://dergipark.org.tr/en/download/article-file/308840)). Erzurum 1–15 Mayıs (akademik). Hepsi doğrulandı. | Adana turfanda Mayıs. Niğde/Nevşehir Ağustos/Eylül. Kars Eylül ([Demir 2021](https://dergipark.org.tr/tr/download/article-file/1630719)). Hepsi doğrulandı. |
| Kanola | Trakya Eylül içinde; Trakya-Marmara 15 Eylül – 15 Ekim ([TTAE]({TTAE}67), doğrulandı). | Trakya 10 Haziran'dan itibaren / 20 Haziran civarı (iki TTAE sayfası, doğrulandı). |
| Haşhaş | Sonbahar ekimi bölgelere göre Eylül ortası – Ekim sonu ([TTSM]({TTSM_H}), doğrulandı). Afyonkarahisar güzlük Ekim 1. haftası, yazlık Mart sonu – Nisan başı (doğrulandı). | Uşak: güzlük ve yazlık Haziran sonu (doğrulandı). |
| Fındık | Çok yıllık; ekim yok. | Komisyon kararları: Trabzon, Ordu, Giresun'da sahil kuşağı 1–14 Ağustos, orta 6–21 Ağustos, yüksek 13–26 Ağustos arasında (2014–2025, doğrulandı). Hasat bitiş tarihi hiçbir kaynakta yok. |
| Çay | Çok yıllık. | Mayıs – Ekim, üç sürgün ([TEPGE Çay 2025]({TEPGE_CAY}), doğrulandı). ÇAYKUR 2026: 20 Mayıs – 25 Ekim (_doğrulanmadı: haber_). |
| Kivi | Çok yıllık. | Giresun: Kasım başı – ortası; Ordu: Kasım'ın 1. veya 2. haftası (doğrulandı). |
| Baharatlık kırmızı biber / isot | Maraş biberi Mart (anket, doğrulandı). İsot fide dikimi Mayıs (_doğrulanmadı: haber_). | Maraş biberi Ağustos son haftası – Ekim ([TTDBD 2018](https://dergipark.org.tr/tr/download/article-file/555171), doğrulandı). Ulusal: Ağustos'tan itibaren (akademik, doğrulandı). |
| Yerfıstığı | Çukurova üretici uygulaması Mart ortası – Mayıs sonu ([ÇÜ deneme](https://dergipark.org.tr/en/download/article-file/963116), doğrulandı). Osmaniye 10 Nisan – 10 Mayıs (_doğrulanmadı: haber_). | Şırnak Cizre/Silopi Eylül–Ekim (doğrulandı). Osmaniye Eylül ortası (_doğrulanmadı_). |
"""

UNREACH = """| Kaynak | Durum | Kapatacağı boşluk |
|---|---|---|
| Kocaeli \"Yıllık Tarım Takvimi\" — kocaeli.tarimorman.gov.tr/BelgelerArsiv/pdf_dosyalar_/tarim_takvimi.pdf | 401 | Kocaeli'nin tüm ürünleri |
| Artvin aylık \"TARIM TAKVİMİ ARTVİN\" — artvin.tarimorman.gov.tr/BelgelerArsiv/{ocak…aralik}.pdf | 401 | Artvin'in tüm ürünleri |
| GAPUTAEM \"Diyarbakır İli Tarım Ürünleri Üretim Zamanları\" ve \"Tarım Takvimi\" — arastirma.tarimorman.gov.tr/gaputaem/BelgelerArsiv/... | 401 | Diyarbakır (ve GAP) ekim tarihleri |
| Adana \"Endüstri Bitkileri\" takvimi — adana.tarimorman.gov.tr/BelgelerArsiv/endustri_bitkileri_tarım_takvimi.docx | 401 | Adana pamuk, soya, II. ürün yerfıstığı |
| Aksaray TarimTakvimi.pdf (BelgelerArsiv) | 16 baytlık boş yanıt | Aksaray takvimi |
| Bayburt BelgelerArsiv: 2012–2025 çalışma raporları, 2025 faaliyet raporu | 401 | Bayburt ana ürün alanları |
| Gümüşhane BelgelerArsiv Brifing 2019–2022 | 401 | Gümüşhane |
| Tekirdağ 2015–2024 tarım raporları, domates/biber lifletleri; Kırklareli ayçiçeği lifleti | 401 | Trakya il özelinde takvim |
| Denizli broşürleri (ayçiçeği, biber, domates, karpuz, susam, pamuk hasadı); Ege TAE çiftçi broşürleri; Aydın master planı; Manisa Brifing 2018 | 401 (NTLM) | Ege'de pamuk, mısır, susam, tütün, hububat |
| Çorum ve Amasya Brifing 2024 | 401 | Orta Karadeniz alan/takvim |
| Nevşehir Genel Brifing 2023 (404) ve 2024 (401) | 404/401 | Nevşehir fasulye, patates |
| Antalya master planı, Adana yayınları (turunçgil, yem bitkileri), Osmaniye 2021 brifingi | 401 | Antalya örtüaltı, Adana turunçgil |
| Hatay, Mersin, Burdur 2024 brifingleri | PageNotFound | Akdeniz ana ürünleri ve takvim |
| TMO Ekim 2023 raporu — www.tarimorman.gov.tr/SGB/BelgelerArsiv/... | 401 | GAP mercimek hasadı |
| Tarımsal Yatırım Rehberleri (Kayseri, Konya, Sivas, Aksaray, Eskişehir, İstanbul), il master planları (sgb/belgeler/master/{il}.pdf) | 404 / HTML hata | İç Anadolu ve GAP ana ürünleri |
| Geçit Kuşağı TAE \"Buğday Kuraklık İlişkisi\" ve Bülten 2023/1; TARM Çeşit Kataloğu 2025; Bahri Dağdaş 2005 dergisi; BUGEM Buğday Mart Bülteni | 404 | Eskişehir/Konya/Ankara buğday, nohut, pancar |
| Kütahya fasulye/arpa/susam/yonca lifletleri; Aydın pamuk/susam broşürleri | 404 | Kütahya, Aydın |
| Bolu buğday rehberi, Bartın silajlık mısır rehberi, KTAE buğday ve çeltik broşürleri, TAGEM Bafra çeltik raporu, Samsun \"Tarımsal Yatırım Potansiyeli\" | 404 / HTML hata | Karadeniz hububat, çeltik |
| Fındık AE HasatHarman.pdf; BATEM yerfıstığı; Antalya yerfıstığı ders notu; ETAE ayçiçeği broşürü | PageNotFound | Fındık, yerfıstığı, ayçiçeği |
| TEPGE Pamuk ve Mısır Durum-Tahmin 2023, Mercimek Ürün Raporu 2022 | HTML hata | Pamuk/mısır/mercimek bölgesel takvim |
| Zonguldak 2024 brifing (.pptx) | Bozuk zip | Zonguldak |
| Kastamonu yayınları (.pub) | Biçim okunamadı | Kastamonu |
| istatistik.tarimorman.gov.tr (fenoloji bülteni) | Proxy 403 | Tüm illerde güncel ekim/hasat ilerlemesi |
| mgm.gov.tr (ekim zamanı makalesi, Fenoloji Atlası) | İzinli host değil | İl bazında fenoloji |
| ipad.fas.usda.gov, fas.usda.gov (GAIN), cropcalendar.apps.fao.org | DNS/Access Denied/403 | Uluslararası bölgesel takvimler |
| Google Drive (Yalova yayınları), tabtem.subu.edu.tr, ci.turkpatent.gov.tr, sanliurfa.bel.tr, haber siteleri, YouTube sayfaları, reddit.com | İzinli host değil / araç reddetti | Yalova, Sakarya mısırı, coğrafi işaret belgeleri, Şanlıurfa hububat ekimi |
| www.tuik.gov.tr, data.tuik.gov.tr, biruni.tuik.gov.tr | Bağlantı yok | İl bazında alan sıralaması |
"""

CONFLICTS = f"""**Samsun çeltik ekim başlangıcı.** İl takvimi \"nisan ayının ikinci haftasından sonra çeltik ekimine başlanır\" diyor ([Samsun Tarım Takvimi]({SAMSUN})). Sirat ve ark. (2012) ise en uygun zamanı Mayıs'ın ilk yarısı olarak veriyor ve fiili ekimin Haziran ortasına kadar geciktiğini, hasat ve harmanın Kasım sonuna kadar sarktığını yazıyor ([Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)). Ulusal TEPGE metni de Karadeniz için Mayıs ilk yarısı diyor. Üç ifade CSV'de ayrı satırlarda duruyor. Çeltik hasadının başlangıcı için Samsun'da yalnızca haber özetleri (Eylül) var; Çorum-Bolu şablonu Ekim diyor.

**Burdur şeker pancarı sökümü.** İki haber farklı ay veriyor: Gölhisar için Eylül, diğeri Ekim. İkisi de tarihsiz ve doğrulanmamış; hangisinin doğru olduğu belirlenemedi.

**Eskişehir şeker pancarı (yanlış atıf, çıkarıldı).** Bir arama özeti \"Ekim ayının ikinci yarısı\" hasat ifadesini Eskişehir'e bağlamıştı. Belge açıldığında bunun Erzurum'da yapılmış bir çalışmadaki literatür alıntısı (Sağlam 1996) olduğu, Eskişehir adının geçmediği görüldü ([dergipark 263594](https://dergipark.org.tr/en/download/article-file/263594)). Eskişehir'e özgü pancar tarihi yok. CSV'de satır \"BELGEYLE ÇELİŞİYOR\" uyarısıyla doğrulanmamış olarak duruyor.

**Artvin çay/fındık tablosu.** 2025 faaliyet raporunun meyve tablosunda sütun başlığı \"Üretim (Ton) | Meyvelik Alanı (da)\" sırasında. Değerlerin büyüklüğü bunun tersini düşündürüyor (çay için 92.474 da ve 152.726 t daha makul). Değerler kaynakta yazdığı gibi bırakıldı ([Artvin 2025](https://artvin.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20idari%20Faaliyet%20Raporu.docx)).

**Bartın tarla bitkileri tablosu.** Faaliyet raporundaki \"Tablo 8: Bartın İli Tarla Bitkileri Verileri (TÜİK)\" buğday için 943.598–1.036.949 da veriyor. Bu, ilin yüzölçümünün yaklaşık yarısı demek; tablo büyük olasılıkla başka bir ilden kopyalanmış. Rakamlar kullanılmadı.

**Bakanlık şablon takvimi.** Kayseri ve Niğde, Çorum ve Bolu ile Erzincan'ın Tarım Takvimi sayfaları hububat, ayçiçeği, pancar ve çeltik cümlelerinde birebir aynı ifadeleri taşıyor. Muğla'nın takvimindeki hububat ve ayçiçeği cümleleri de aynı. Metinlerde bu illerde yetişmeyen pamuk ve çeltik geçiyor. Bu takvimler il müdürlüklerinde resmi olarak yayımlandığı için ile atfedildi, ama ile göre ayarlanmış agronomik takvim olarak okunmamalı. Bolu sayfasında ay sekmeleri etiketsiz olduğundan ay eşlemesi Çorum'daki aynı metinden yapıldı.

**Edirne çeltik hasadı.** Arama özeti \"Eylül ortasından Ekim sonuna\" diyordu. Belgede \"Eylül ortalarından Ekim ayı başlarına kadar\" yazıyor; belge esas alındı ([Oğuzhan & Özalp 2005](https://dergipark.org.tr/en/download/article-file/321799)).

**Kanola \"20 Eylül – 10 Ekim\".** Bu ifade TTAE'nin kanola sayfalarında bulunamadı; sayfalarda \"eylül ayı içersinde\" ve \"15 Eylül-15 Ekim\" var. Hasat için de iki TTAE sayfası farklı: \"20 haziran civarında\" ve \"10 Haziran … itibaren\". İkisi de CSV'de.

**Sakarya \"Nisan ayında tohumluk ekimi\".** Arama özeti bunu mısıra bağlamıştı. Mısır Araştırma Enstitüsü sayfasında cümle kestane kabağı için yazılmış; mısır için tarih yok.

**Bayburt takviminde iç tekrar.** \"Arpa, şeker pancarı, ayçiçeği ve yazlık buğday ekimleri tamamlanır\" cümlesi hem Mayıs'ta hem Haziran'da geçiyor ve Nisan'daki \"yazlık ekimleri tamamlanır\" ifadesiyle çelişiyor. Üçü de kaynakta yazdığı gibi bırakıldı.

**Kars buğdayı \"mart ayında\" ekim.** Demir (2021) buğday ekiminin Mart'ta yapıldığını yazıyor. Bu büyük olasılıkla yazlık ekimi anlatıyor, ama kaynakta açık değil; yorum yapılmadan aktarıldı.

**TAGEM BLG_12/BLG_13 etiketleri.** TAGEM istasyon çizelgesinde BLG_13'ün yanında \"Doğu -1\", BLG_12'nin yanında \"Doğu -2\" yazıyor; bölge listesi ve ürün tabloları ise tersini söylüyor. Eşlemede kod numarası esas alındı (istasyon sayıları bunu destekliyor).

**Kivi SÇKM ve Giresun ifadesi.** Ordu il müdürlüğünün iki sayfası farklı üst sınır veriyor (%6,5–7,5 ve %6,5–7,0). Giresun için ilk taslaktaki \"Kasım'ın ilk yarısı\" ifadesi belgedeki \"Kasım ayı başı ile ortası arasında\" ile düzeltildi.

**TMO mercimek hasadı.** Arama özetine göre aynı TMO belgesi hasat başlangıcını bir yerde 20 Mayıs 2023, başka yerde 20 Haziran olarak veriyor; belge 401 olduğu için çözülemedi.

**Nohut \"15 Mart – 30 Nisan\".** Bu ifade GKGM broşüründe bulunamadı; TTAE nohut sayfasında var ([TTAE]({TTAE}61)). Atıf buna göre düzeltildi.

**Diğer.** Manisa buğday üretimi faaliyet raporunda 196.893 t, yatırım rehberinde 216.293 t (açıklanmamış fark). Önceki taslakta Uşak'a atfedilen bir DergiPark makalesinin dil çalışması olduğu anlaşıldı ve kaldırıldı. Trabzon fındığında yılı belirsiz bir haber yüksek kuşağı \"500-750 m\" olarak veriyor; resmi kararlar 500 m üstü diyor. Ödemiş patatesi için haberler birbiriyle çelişiyor. Konya şeker pancarı satırının Konya'ya ait olduğu iki arama özeti arasında tartışmalı.
"""

def build(ST, PROV, REG0, U1T, TAGT, OVER):
    return f"""# Türkiye 81 il ekim takvimi: resmi kaynaklar neyi gösteriyor, neyi göstermiyor

**Kısa cevap:** Türkiye'nin 81 ili için tek ve doğrulanmış bir \"il il ekim–hasat takvimi\" yok. 81 ilin tamamını kapsayan tek resmi katman TAGEM ve DSİ'nin 2017 tarihli \"Türkiye'de Sulanan Bitkilerin Bitki Su Tüketimleri\" yayını ([TAGEM/DSİ 2017]({TAGEM})). Bu yayın her ili 29 iklim bölgesinden birine bağlıyor ve her ürün için tek bir temsili ekim on günlüğü veriyor. Ama bu tarih sulu tarımda su tüketimi hesabı için seçilmiş; bir ekim penceresi değil, hasat tarihi de içermiyor. İl müdürlüklerinin kendi aylık takvimleri yalnızca bir avuç ilde var, ve bunların önemli bir kısmı (Kayseri, Niğde, Çorum, Bolu, Erzincan; kısmen Muğla) aynı Bakanlık şablon metnini tekrar ediyor. Derlenen 682 il satırına göre **{ST['ver']} ilde en az bir belgeden doğrulanmış ekim veya hasat tarihi** var (TAGEM satırları hariç). Bunların {ST['local']}'inde tarih ile özgü bir belgeden geliyor; {ST['regonly']}'inde yalnızca bölge veya ülke geneli bir cümle ile uygulanmış. Kalan **{ST['nover']} ilde belgeden doğrulanmış tek bir tarih yok**: {ST['tagemonly']} ilde yalnızca TAGEM satırları, {ST['none']} ilde TAGEM bölge katmanı dışında hiçbir doğrulanmış tarih bulunamadı. Bu boşluğun büyük kısmı bilginin yokluğundan değil erişimden kaynaklanıyor: il müdürlüklerinin `BelgelerArsiv` yollarındaki takvim ve brifing dosyaları dışarıya 401 döndürüyor. Aşağıdaki rapor her tarihi kaynağına ve doğrulama durumuna bağlıyor; boşlukları tahminle doldurmuyor.

## Yönetici özeti: elimizde ne var, ne yok

Elde olan en sağlam il düzeyi kanıtlar şunlar. **Adana** il müdürlüğünün 12 aylık tarım takvimi buğday, arpa, I. ve II. ürün mısır, patates, sebze ve yem bitkilerini kapsıyor ve buğday ekimini \"çoğunlukla 15 Kasım - 15 Aralık\" olarak veriyor ([Adana]({ADANA}71)). **Muğla**'nın aylık takvimi Ege'deki tek il takvimi ([Muğla]({MUGLA})). **Bayburt**'un 2024-2025 aylık takvimi ([Bayburt]({BAYBURT})) ve **Şırnak**'ın 7 ilçelik hasat takvimi ([Şırnak]({SIRNAK})) ile özgü görünen bağımsız belgeler. **Samsun**'un takvimi iki aylık dönemlerle yazılmış ama Temmuz–Ekim dönemi sayfada yok ([Samsun]({SAMSUN})). **Trabzon, Ordu ve Giresun** il müdürlükleri her yıl fındık hasat başlangıcını üç rakım kuşağı için ilan ediyor; bunlar raporun en kesin tarihli resmi kayıtları. **Muş** ve **Erzincan**'ın takvim sayfaları Doğu Anadolu'da hasat ayı veren tek resmi il kaynakları.

Elde olmayanlar daha belirleyici. **Konya**, **Ankara**, **Şanlıurfa** ve **Diyarbakır** gibi büyük tarım illerinin il müdürlüğü takvimi yok ya da açılamadı. Pamuk, şeker pancarı ve patates için bölge bazında tarih veren ve indirilip doğrulanabilen bir Bakanlık metni bulunamadı (TAGEM tablosu hariç). Güneydoğu'da 9 ilin hiçbiri için buğday ve arpa **ekim** tarihi doğrulanamadı. Hasat tarihleri ekim tarihlerinden de seyrek: çoğu il için hasat ancak ulusal TTAE ifadesinden (\"Haziran, Temmuz ve Ağustos\") ya da tek yıllık haberlerden biliniyor.

Bu yüzden raporun il bölümleri bir \"takvim\" değil, **kanıt envanteri** olarak okunmalı: her il için hangi kaynak hangi tarihi söylüyor, ne kadar güvenilir, nerede hiçbir şey yok.

## Yöntem ve kaynak katmanları: altı katman, üç doğrulama etiketi

Kaynaklar altı katmanda toplandı. Her katmanın kapsamı ve güvenilirliği farklı.

**(a) İl tarım ve orman müdürlüklerinin takvimleri ve belgeleri.** Bunlar aylık \"Tarım Takvimi\" sayfaları (Adana, Muğla, Kayseri, Niğde, Çorum, Bolu, Samsun, Bayburt, Muş, Erzincan; Şırnak hasat takvimi), fındık hasat komisyonu kararları (Trabzon, Ordu, Giresun), il haberleri ve faaliyet raporları. Faaliyet raporları ve TRGM Tarımsal Yatırım Rehberleri 2025, ana ürünlerin belirlenmesinde kullanıldı; bunlarda takvim cümlesi hemen hiç yok. Önemli uyarı: birçok takvim sayfası **ortak Bakanlık şablonu**. Kayseri ve Niğde ([Kayseri]({KAYSERI}), [Niğde]({NIGDE})), Çorum ve Bolu ([Çorum]({CORUM}), [Bolu]({BOLU})) ile Erzincan ([Erzincan]({ERZINCAN})) aynı cümleleri taşıyor ve bu illerde yetişmeyen pamuk ve çeltik de içeriyor.

**(b) TAGEM–DSİ 2017 iklim bölgesi ekim dönemleri.** 81 ilin tamamını kapsayan tek resmi katman ([TAGEM/DSİ 2017]({TAGEM})). Bölüm 8, 29 iklim bölgesinin her biri için yaklaşık 70 ürünün ekim-dikim zamanını on günlük dönem olarak (I = ayın 1'i, II = 11'i, III = 21'i; kaynağın kendi tanımı) ve gelişme dönemi uzunluklarını gün olarak veriyor. Kaynağın amacı: \"Kc' ye esas ekim-dikim tarihleri ile gelişme dönemi uzunlukları\" belirlemek. Yani tarih **sulu tarımda su tüketimi hesabı için seçilmiş tek bir temsili tarih**; ekim penceresi, kuru tarım takvimi ya da hasat tarihi değil. Yayının istasyon çizelgesi 259 MGM istasyonunu il ve bölge koduyla eşliyor; il → bölge eşlemesi buradan yapıldı (birden çok bölgeye düşen illerde istasyon sayısı parantez içinde). **Bu raporda vejetasyon süresinden hasat tarihi türetilmedi**; \"ekim + gün sayısı\" bir hesap olur, kaynak değeri olmaz.

**(c) Bölgesel araştırma enstitüleri, GKGM ve TEPGE.** Trakya TAE (buğday, ayçiçeği, kanola, mısır, nohut, mercimek), GKGM yemeklik baklagil broşürü ([GKGM]({GKGM})), TEPGE pirinç ve çay raporları ([TEPGE Pirinç]({TEPGE_P}), [TEPGE Çay]({TEPGE_CAY})), TTSM haşhaş talimatı. Bunlar bölge düzeyinde tarih veriyor; il satırlarına uygulandığında \"ilçe/koşul\" sütununda bölge geneli olduğu belirtildi.

**(d) FAO GIEWS ulusal değerlendirmeleri.** GIEWS ülke özetleri her sezonun gerçekleşen ekim ve hasat zamanlarını ulusal düzeyde anlatıyor ([GIEWS arşivi]({GIEWS})). İl ayrımı yok. USDA IPAD takvimi, GAIN raporları ve FAO Crop Calendar veritabanına erişilemedi.

**(e) Akademik kaynaklar.** DergiPark makaleleri, deneme ve anketler (ör. Ege pamuğu 2020 tarla kayıtları, Şanlıurfa pamuk denemesi, Karacadağ çeltiği anketi). Deneme tarihleri bir yılın ve bir lokasyonun uygulamasıdır, öneri değildir; tablolarda \"deneme\" veya \"tek yıl\" diye işaretlendi.

**(f) Haber, video ve forum (doğrulanmamış).** Kullanıcı isteği üzerine haber ve YouTube kaynaklı tarihler de alındı. Haber siteleri, YouTube ve Reddit izinli host olmadığı için bu satırlar yalnızca arama motoru özetine dayanıyor; özetteki URL–alıntı eşleşmesi bile kesin değil. Reddit ve Ekşi Sözlük aramaları hiçbir bölgede tarih içeren sonuç döndürmedi.

**Doğrulama etiketleri.** CSV'deki `dogrulama` sütunu üç değer alıyor. **`belgeden_dogrulandi`**: belge curl ile indirildi, pdftotext veya HTML temizleme ile okundu ve alıntı belge metninde birebir bulundu. **`arama_ozeti_dogrulanmadi`**: yalnızca arama motoru özetinde görüldü; sayfa açılamadı (izinsiz host, 401/404) veya okunmadı. Raporda _doğrulanmadı: haber_ gibi italik etiketle gösteriliyor. **`erisilemedi`**: kaynak var ama indirilemedi; içerik tahmin edilmedi. Tablolarda \"–\" işareti kaynakta o alanın yazmadığını (\"kaynak bulunamadı\") gösteriyor; \"a … –\" yalnızca başlangıcın, \"– … b\" yalnızca bitişin kaynakta olduğunu anlatıyor. Alıntılar tabloda kısaltıldı; tam metinleri CSV'de.

**Hiçbir tarih çıkarımla üretilmedi.** Bölge geneli bir cümle bir ile uygulandığında bu açıkça yazıldı; boş bırakılan hücreler doldurulmadı.

## Ulusal ve bölgesel çerçeve: ürün bazında ne biliniyor

Aşağıdaki tablo ulusal ve bölgesel kaynakları ve il kaynaklarından öne çıkanları ürün bazında topluyor. Tüm satırlar CSV'lerdeki kayıtlara dayanıyor.

{CROP_TABLE}

Tablodan iki sonuç çıkıyor. Birincisi, **kışlık tahıllarda ekim penceresi güneyden kuzeye ve alçaktan yükseğe doğru belirgin biçimde öne çekiliyor**: Adana'da Kasım ortası – Aralık ortası, Trakya'da Ekim ortası – Kasım ortası, Erzurum kıraçta Ağustos sonu – Eylül başı. TAGEM tabloları aynı eğilimi gösteriyor (Akdeniz Bölgesi kışlık buğday Ekim-III, Erzurum-Kars Yaylası Eylül-II). İkincisi, **hasat tarafında il düzeyi kanıt çok zayıf**: buğday hasadı için güneyden kuzeydoğuya ilerleyen ulusal sıra (TTAE) var, ama il bazında yalnızca Adana, Diyarbakır, Şanlıurfa, Ağrı, Kars, Çorum ve Şırnak'tan doğrulanmış kayıt var.

### TAGEM–DSİ 2017: 29 iklim bölgesinin ekim dönemleri

Hücreler \"ekim-dikim on günlüğü / vejetasyon süresi (gün)\" biçiminde; boş hücre o ürünün o bölge tablosunda olmadığı anlamına geliyor ([TAGEM/DSİ 2017]({TAGEM})). Bu tarihler sulu tarım içindir. Tüm 325 satır `ekim_takvimi_ulusal_2.csv` dosyasında.

{TAGT}

### Ulusal ve bölgesel kaynak satırları (ulusal_1 CSV, 49 satır)

{U1T}

### İl ayrımı olmayan bölge satırları (il CSV'sinde plaka 00)

{REG0}

## 81 il: kanıt envanteri

Önce özet tablo, sonra coğrafi bölgelere göre her il. Özet tabloda \"doğrulanmış tarihli satır\" TAGEM dışındaki, en az bir tarih içeren ve belgeden doğrulanmış satır sayısı; parantez içi bölge veya ülke geneli cümleler çıkarıldığında kalan ile özgü satır sayısı.

{OVER}

Her il bölümünde sırasıyla ana ürünler (kaynaklı), TAGEM iklim bölgesi ve o bölgenin seçili ürünlerdeki ekim on günlüğü, il CSV'sindeki kaynaklı satırlar ve eksikler var. Ana ürün rakamları TÜİK verisine dayanan il raporlarından ve yatırım rehberlerinden alındı; yıllar ve birimler (da/ton) kaynakta yazdığı gibi.

{PROV}

## Çelişkiler ve düzeltmeler

{CONFLICTS}

## Boşluk raporu: hangi iller karanlıkta, hangi dosyalar açılırsa aydınlanır

**İl düzeyinde durum.** Belgeden doğrulanmış ve ile özgü en az bir tarihi olan iller ({ST['local']}): {ST['local_names']}. Yalnızca bölge veya ülke geneli doğrulanmış cümlesi olan iller ({ST['regonly']}): {ST['regonly_names']}. Belgeden doğrulanmış tarihi yalnızca TAGEM satırlarından gelen iller ({ST['tagemonly']}): {ST['tagemonly_names']}. TAGEM bölge katmanı dışında hiçbir belgeden doğrulanmış tarihi olmayan iller ({ST['none']}): {ST['none_names']}. Her ilin ayrıntılı eksik listesi il bölümlerinin sonunda.

**Ürün düzeyinde en büyük boşluklar.** Birincisi, **buğday ve arpa ekim tarihi** Güneydoğu'nun 9 ilinin hiçbirinde, İç Anadolu'da Kayseri ve Niğde (şablon) dışında hiçbir ilde doğrulanmadı. İkincisi, **pamuk** için il müdürlüğü düzeyinde hiçbir ekim takvimi yok; veriler Ege 2020 kayıtları, Şanlıurfa denemesi ve Şırnak hasat takviminden ibaret. Üçüncüsü, **şeker pancarının** en büyük üreticileri Konya, Eskişehir, Afyonkarahisar ve Kayseri için ile özgü tarih yok (Kayseri'de yalnızca şablon). Dördüncüsü, **ikinci ürün dane mısır** için GAP'ta doğrulanmış ekim tarihi yok. Beşincisi, **kıyı Karadeniz'de mısır, fasulye ve patates** için hiçbir ilde tarih bulunamadı. Altıncısı, **örtüaltı sebze** (Antalya, Mersin) için resmi dikim takvimi bulunamadı.

**Erişilemeyen kaynaklar.** Aşağıdaki dosyalar açılsaydı boşlukların önemli kısmı kapanabilirdi. Hepsi 2026-12-09/10 tarihlerinde denendi.

{UNREACH}

## Kaynakça

Raporda bağlantı verilen tüm kaynaklar ilk geçiş sırasıyla numaralandı ve tekrarlar ayıklandı (@@NKAYNAK@@ kaynak). \"Doğrulama durumu\" CSV'deki ilk eşleşen satırdan alındı; CSV'de olmayan ve yalnızca araştırma notlarından gelen kaynaklar \"metin içi\" olarak işaretlendi. Erişim tarihleri 2026-12-09 (CSV) ve 2026-12-10 (ikinci tur notlar).

@@KAYNAKCA@@

## Veri dosyaları

Tüm satırlar, tam alıntılarıyla birlikte, şu dosyalarda:
`reports/ekim_takvimi_veri/ekim_takvimi_il_satirlari.csv` (682 il satırı; 196'sı Doğu Anadolu için TAGEM satırı; sütunlar arasında `kaynak_turu` ve `dogrulama`),
`reports/ekim_takvimi_veri/ekim_takvimi_ulusal_1.csv` (49 ulusal/bölgesel satır),
`reports/ekim_takvimi_veri/ekim_takvimi_ulusal_2.csv` (TAGEM–DSİ 2017'nin 325 iklim bölgesi satırı).
İl → TAGEM iklim bölgesi eşlemesi ve TAGEM ekim dönemlerinin ham tablosu `research_notes/Türkiye 81 il ekim takvimi/` klasöründe (`tagem_2017_il_iklim_bolgesi.txt`, `tagem_2017_ekim_donemleri.csv`).

## Sonuç

Türkiye'de \"il ekim takvimi\" sorusunun dürüst cevabı, takvimin bilgisinin aslında var olduğu ama yayımlanmadığı ya da kilitli tutulduğudur. Mardin il müdürlüğü ilçe bazlı aylık ekim ve çıkış tablolarını Bakanlığa gönderdiğini yazıyor ama yayımlamıyor; Kocaeli, Artvin ve GAPUTAEM'in takvim dosyaları var ama 401 döndürüyor; Bakanlık istatistik sitesinin fenoloji bülteni dışarıdan açılmıyor. Açıkça yayımlanan takvimlerin bir kısmı ise ile göre ayarlanmamış ortak bir şablon. Bu, kullanıcıya şunu söylüyor: il bazında güvenilir bir takvim için en verimli yol yeni arama değil, bu kilitli dosyaların il müdürlüklerinden doğrudan istenmesi.

Pratik kullanım için en savunulabilir yaklaşım katmanlı okumadır. İlin kendi belgesinde tarih varsa o esas alınmalı; yoksa ilgili bölge enstitüsünün (TTAE, GKGM, TEPGE) bölge cümlesi; o da yoksa TAGEM'in iklim bölgesi tarihi, ama yalnızca sulu tarım için temsili bir ekim günü olarak. Hasat için TAGEM'den tarih türetmek, haberlerdeki tek yıllık \"hasat başladı\" tarihlerini takvim saymak ve şablon metni ile özgü bilgi sanmak bu veri setinin en kolay yapılabilecek üç hatası.
"""
