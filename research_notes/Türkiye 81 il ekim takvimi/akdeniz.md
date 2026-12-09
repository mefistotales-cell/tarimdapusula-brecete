# Akdeniz Bölgesi (Adana, Antalya, Burdur, Hatay, Isparta, Mersin, Kahramanmaraş, Osmaniye): ekim/dikim ve hasat takvimi

Erişim tarihi: 2026-12-09. Yöntem: WebSearch (Türkçe) ve doğrudan indirme (curl/pdftotext). Her tarih değeri bir kaynaktan birebir alıntılıdır; kaynakta yazmayan başlangıç ya da bitiş "kaynak bulunamadı" olarak bırakıldı.

Doğrulama durumu: CSV'de alıntı içeren satırların hepsi doğrulandı. Her alıntı, curl ile indirilen gerçek sayfa veya PDF metniyle (pdftotext / HTML temizleme) birebir karşılaştırıldı. Yalnızca arama özetinde görülen bilgiler "doğrulanmamış" olarak ayrıldı ve CSV'ye alınmadı. "erişilemedi" olarak işaretlenen dosyalar, koordinatörün önerdiği `-A "AgroEngineResearch"` ile 2026-12-09'da yeniden denendi. Yine SharePoint PageNotFound/401 döndü; dosyalar taşınmış ya da kaldırılmış olabilir.

Erişim notu: Birçok il müdürlüğü PDF'i bu ortamdan indirildiğinde PDF yerine SharePoint "PageNotFound/401" HTML'i döndü. Bunlar **erişilemedi** olarak işaretlendi ve içerikleri tahmin edilmedi:
- https://hatay.tarimorman.gov.tr/Belgeler/2024%20BR%C4%B0F%C4%B0NG.pdf (erişilemedi)
- https://mersin.tarimorman.gov.tr/Belgeler/B%C4%B0R%C4%B0F%C4%B0NG/2024%20Y%C4%B1l%C4%B1%20Brifing.pdf (erişilemedi)
- https://burdur.tarimorman.gov.tr/Belgeler/2024%20YILI%20BR%C4%B0F%C4%B0NG.pdf (erişilemedi)
- https://adana.tarimorman.gov.tr/BelgelerArsiv/endustri_bitkileri_tarım_takvimi.docx (Adana takviminin "Endüstri Bitkileri" bölümü; pamuk, soya ve yerfıstığı burada olabilir; HTTP 401, erişilemedi)
- https://adana.tarimorman.gov.tr/Belgeler/SUBELER/bitkisel_uretim_ve_bitki_sagligi_sube_mudurlugu/hububat_yetistiriciligi_ve_mucadelesi/Mısır%20Yetiştiriciliği.pdf (PageNotFound, erişilemedi)
- https://arastirma.tarimorman.gov.tr/batem/Belgeler/Kutuphane/Teknik%20Bilgiler/yerfistigi%20yetistiriciligi.pdf (BATEM yerfıstığı; erişilemedi)
- https://antalya.tarimorman.gov.tr/Belgeler/Yerf%C4%B1st%C4%B1%C4%9F%C4%B1%20Yeti%C5%9Ftiricili%C4%9Fi%20Ders%20Notlar%C4%B1.pdf (erişilemedi)
- https://arastirma.tarimorman.gov.tr/alata/BelgelerArsiv/Belgeler/alatarim/AlatarimHaziran2021.pdf (erişilemedi)
- Hatay ve Mersin Tarımsal Yatırım Rehberi 2025 (www.tarimorman.gov.tr/TRGM/TARYAT/...): yalnızca arama sonucunda göründü, indirilmedi.

## 1. Her ilin ana ürünleri hangileri? (resmi veya akademik kaynak)

### Takeaway
Ana ürünleri resmi bir kaynaktan doğrulayabildiğim iller Isparta ve Adana. Isparta için il müdürlüğünün 2025 faaliyet raporu var (TÜİK 2024). Adana'da buğday ekim alanları ilçe bazında il müdürlüğü haberinden alındı. Osmaniye (yerfıstığı) ve Kahramanmaraş (Maraş biberi) için yalnızca tek ürünlük kaynak bulundu. Antalya, Mersin, Hatay ve Burdur için ana ürün listesi doğrulanamadı.

### Cited Findings
- **Isparta (2024, TÜİK verisi, il müdürlüğü raporu):** Raporda "ilimizde meyve üretiminde elma 1.019.904 ton ile açık ara en yüksek üretim miktarına sahip ürün olmuştur" deniyor. Elmayı kayısı (45.341 t) ve kiraz (39.128 t) izliyor. Tarla bitkileri için: "tarla bitkileri üretiminde buğday (99.785 ton) ve arpa (89.050 ton)…"; şeker pancarı 115.242 t, yonca (yeşil ot) 99.419 t, yağlık gül 16.804 t. Hasat alanları: buğday 410.363 da, arpa 395.647 da, nohut 31.812 da, haşhaş 12.632 da. Sebzede "sofralık domates 54.374 ton ile en yüksek" (6.642 da); salçalık domates 5.305 t. — [Isparta İl Müd. 2025 Yıllık Faaliyet Raporu](https://isparta.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler/Brifingler/Y%C4%B1ll%C4%B1k%20Faaliyet%20Raporu-%20G%C3%BCncel---2025.pdf)
- **Isparta, kendi tanımıyla:** İl kendini şöyle tanıtıyor: "gül çiçeği, lavanta ve elma üretiminde Türkiye birincisi". — aynı rapor
- **Adana, buğday:** İlde 2020'de "1.586.016 da alanda 621.724 ton üretim" yapıldı. İlçe sıralaması: "267 bin da ile Ceyhan … 255 bin ile Sarıçam, 249 bin ile Kozan, 181 bin ile İmamoğlu 100 bin ile Karataş". Çeşitler: "Adana 99, Ceyhan 99, Özkan, Tekira, Sagittario, Osmaniyem, Tekfen 1003, Pandas" (ekmeklik). — [Adana İl Müd. haber, 24.05.2021](https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor)
- **Adana, ürün grupları:** İl müdürlüğünün aylık tarım takvimi şu başlıklarla düzenlenmiş: Sebzecilik (patates, açık tarla ve sera sebzeleri), Hububat (buğday, arpa, I. ve II. ürün mısır), Endüstri bitkileri, Çayır-mera/yem bitkileri (silajlık mısır, sorgum-sudan otu, yonca), Turunçgil. — [Adana Tarım Takvimi sayfaları SayfaId=69–80](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
- **Osmaniye, yerfıstığı:** "bu yıl 100.000 dekar alanda gerçekleştirilen üretimin 47 bin ton rekolte ile tamamlanmasının beklendiğini", "Türkiye'de üretilen yer fıstığının %90'ının Osmaniye'de işlenip". Ürün coğrafi işaretli ve AB tescilli. — [Osmaniye İl Müd. haber, 10.09.2024](https://osmaniye.tarimorman.gov.tr/Haber/1107/%E2%80%8Bcografi-Isaretli-Ve-Ab-Tescilli-Osmaniye-Yer-Fistiginin-Hasat-Programi-Yapildi)
- **Kahramanmaraş, Maraş biberi:** Kaynak Kahramanmaraş, Gaziantep ve Kilis'i "Maraş Biberi üretiminin en yoğun olduğu iller" olarak sayıyor. — [Türk Tarım ve Doğa Bilimleri Dergisi 5(4):455–464, 2018](https://dergipark.org.tr/tr/download/article-file/555171)
- **Doğrulanmamış arama özetleri (indirilmedi; CSV'ye alınmadı):**
  - Hatay: 2024'te "342.044 dekar alanda pamuk ekilişi … 175.145 ton" (Hatay Tarımsal Yatırım Rehberi 2025, arama özeti).
  - Mersin: "175.975 dekar alanda 1.7 milyon ton örtüaltı sebze ve meyve" (Mersin 2024 Brifing, arama özeti; PDF erişilemedi).
  - Antalya: "Türkiye örtü altı tarım alanı varlığının %36'sı Antalya'da" (dergipark arama özeti).

### Inferences
- Isparta ve Burdur'da (göller yöresi, yüksek rakım) kışlık tahıl, şeker pancarı, haşhaş ve elma öne çıkıyor. Kıyı illerinde (Adana, Mersin, Antalya, Hatay, Osmaniye) buğday, mısır (I./II. ürün), pamuk, yerfıstığı, turunçgil ve örtüaltı sebze baskın. Bu genel tablo kaynakların bütününden çıkarılmıştır; Burdur, Antalya, Mersin ve Hatay için il bazında resmi sıralama doğrulanamadı.

### Gaps
- Antalya, Mersin, Hatay, Burdur ve Kahramanmaraş'ın il geneli ürün sıralaması (alan/üretim) doğrulanmadı, çünkü brifing PDF'leri erişilemedi. TÜİK il bazlı tabloları da bu oturumda sorgulanmadı.

## 2. İl × ürün: ekim/dikim ve hasat pencereleri (kaynakta yazıldığı gibi)

### Takeaway
Ayrıntılı ve resmi bir aylık takvim yalnızca Adana için bulundu: il müdürlüğünün 12 aylık "Tarım Takvimi" sayfaları. Bu sayfalar buğday, arpa, I. ve II. ürün mısır, patates, açık tarla ve sera sebzesi, silajlık mısır/sorgum ve yem bitkilerini kapsıyor. Buğday ekimi için il müdürlüğünün açık ifadesi "15 Kasım - 15 Aralık". Adana için ayrıca yerfıstığı (Çukurova, ÇÜ deneme), Kahramanmaraş için Maraş biberi (anket) ve Osmaniye için yerfıstığı hasat etkinliği tarihi var. Diğer illerde bulunamadı.

### Cited Findings
Adana aylık takvim sayfaları: SayfaId=69 Eylül, 70 Ekim, 71 Kasım, 72 Aralık, 73 Ocak, 74 Şubat, 75 Mart, 76 Nisan, 77 Mayıs, 78 Haziran, 79 Temmuz, 80 Ağustos. URL: `https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=NN`

- **Adana, buğday:** "İlimizde Buğday ekimleri çoğunlukla 15 Kasım - 15 Aralık tarihleri arasında yapılmaktadır." İlk hasat için: "ilk buğday hasadı … erken ekim yapılan ve sulanan kesimlerde 12 Mayıs'ta başlamıştır" (2021). Önceki yıl için: "Türkiye'nin ilk buğday hasadı 17 Mayıs tarihinde Adana ili Karataş ilçesinde yapılmış" (2020). — [Adana haber 759](https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor)
- **Adana, buğday (takvim):**
  - Kasım: "Ayın 2. yarısından itibaren buğday ekimlerine başlanır." — [SayfaId=71](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
  - Aralık: "Tahıllarda ayın sonuna kadar ekim işleri tamamlanır." — [SayfaId=72](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=72)
  - Ekim: "Bazı kesimlerde ekim yapılabilir." — [SayfaId=70](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70)
  - Mayıs: "Mayısın 2. yarısından itibaren kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına başlanır." — [SayfaId=77](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77)
  - Haziran: "Tahıllarda hasat tamamlanır." — [SayfaId=78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
- **Adana, I. ürün (ana ürün) mısır:**
  - Mart: "Havalar uygun giderse Mısır ekimine başlanır." — [SayfaId=75](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75)
  - Nisan: "Mısır: Ekime devam edilir." — [SayfaId=76](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=76)
  - Ağustos: "Erken ekilmiş olan mısırlar ayın ikinci yarısından itibaren hasat edilmeye başlanır." — [SayfaId=80](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=80)
  - Eylül: "Ana ürün olarak ekilen mısırın hasadına devam edilir ve tamamlanır." — [SayfaId=69](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=69)
- **Adana, II. ürün mısır:**
  - Haziran: "2.Ürün Mısır ekilişleri yapılır." — [SayfaId=78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
  - Temmuz: "2. ürün mısır ekimi gecikilen yerlerde ekime devam edilir." — [SayfaId=79](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=79)
  - Eylül: "Eylül ayı başlarında geç ekilen 2. Ürünün son suyu verilir." — [SayfaId=69](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=69)
  - Kasım: "II. Ürün Mısır: Hasat tamamlanır" — [SayfaId=71](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
  - Hasadın başlangıcı yazmıyor.
- **Adana, patates:**
  - Aralık: "Patates: Dikimlere ay sonuna doğru başlanır." — [72](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=72)
  - Ocak: "Patates: Bu ayın ilk yarısında dikim tamamlanır." — [73](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=73)
  - Mayıs: "Turfanda patates hasadı bu ay içerisinde tamamlanır." — [77](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77)
- **Adana, açık tarla domates/biber/patlıcan:**
  - Mart: "Açık tarla yetiştiriciliği için … ay sonuna doğru domates, biber, patlıcan bideleri [sic] tarlaya aktarılmalıdır." — [75](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75)
  - Haziran: "(Fasulye, domates, biber, patlıcan hasadı)" — [78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
  - Ağustos: "Domates, biber, patlıcan hasadı devam eder." — [80](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=80)
- **Adana, seracılık (turfanda):**
  - Ocak: "Fide yetiştiriciliği için sıcak yastıklara domates, biber, kabak, karpuz, hıyar, patlıcan tohumları ekilir." — [73](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=73)
  - Şubat: "Turfanda sebzecilik için daha önce kasalara ekilen domates, biber, kabak, patlıcan fideleri ile karpuz, hıyar tohumları 10x10 cm ebattaki naylon torbalara dikilir." — [74](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=74)
  - Haziran: "Seracılık: Hasat işlemleri bitirilir." — [78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
  - Ekim: "Turfandacılık için tohum ekimi yapılır." — [70](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70)
- **Adana, kışlık ve ilkbahar sebzeleri:**
  - Ekim: "Bakla,ıspanak ve enginar ekimi yapılır." — [70](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70)
  - Kasım: "Çilek, enginar, bakla, bezelye ekimleri yapılır." — [71](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
  - Mart: "Bezelye, bakla, soğan, fasulye, bamya tohumları ekilir." — [75](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75)
  - Haziran: "kışlık karnabahar, lahana tohumları ekilir." — [78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
- **Adana, silajlık mısır ve sorgum-sudan otu:**
  - Mart ve Nisan: "Silajlık mısır ekimi yapılır." / "Sorgum Sudan otu ekimi yapılır." — [75](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75), [76](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=76)
  - Ağustos: "1. Ürün Silajlık mısır ve Sorgum Sudan otu hasadı yapılır." — [80](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=80)
  - Haziran: "2. Ürün Silajlık mısır, sorgum, sudan otu veya sorgum-sudan otu melezi ekimi yapılır." — [78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
  - Eylül: "2. Ürün Silajlık hasadı yapılır." — [69](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=69)
- **Adana, yem bitkileri:**
  - Ekim ve Kasım: "Tek yıllık yem bitkilerinin (adi fiğ, iskenderiye üçgülü, yem şalgamı, tek yıllık çim, tritikale) saf veya karışım olarak ekimi yapılır." — [70](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70), [71](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
  - Kasım: "Yonca ekimi yapılır." — [71](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71)
  - Mayıs: "Sonbaharda tesis edilen yoncalarda ilk hasat işlemi yapılır." — [77](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77)
- **Adana / Çukurova, yerfıstığı (ÇÜ Ziraat Fak. denemesi, Adana 2018):**
  - Üretici uygulaması: "Çukurova bölgesinde genelde üreticiler … Mart ayının ortasından Mayıs ayının sonuna kadar ekimlerini yapmaktadırlar."
  - Ana ürün koşulu: "Ana ürün ekimlerinde toprak sıcaklığının 13-15 °C üzerine çıkması gerekmektedir."
  - Deneme sonucu: "en yüksek meyve verimi 673.4 kg/da ile 8 Mayıs tarihinde yapılan ekimlerden elde edildiği"
  - Deneme hasadı: "(…150 gün sonra) 10 Eylül tarihinden başlamak üzere hasatlar elle yapılmıştır."
  - Ekim tarihleri 28 Mart ile 28 Mayıs arasında, 10 gün arayla. — [Arıoğlu, Bakal, Onat, ÇÜ Ziraat Fak. Dergisi](https://dergipark.org.tr/en/download/article-file/963116)
- **Kahramanmaraş (Gaziantep ve Kilis ile birlikte anket), Maraş biberi:** Çizelge 8'de "Ekim Mart" (elle veya mibzerle doğrudan tohum ekimi) ve "Hasat Ağustos-Eylül-Ekim" yazıyor. Metin: "hasat Ağustos ayının son haftasında başlayıp Ekim ayı içerinde son bulmakta, ortalama 3 hasat yapılmaktadır." Sulamalı yetiştiricilik; anket 2016. — [TTDBD 5(4) 2018](https://dergipark.org.tr/tr/download/article-file/555171)
- **Osmaniye, yerfıstığı:** Tek bulgu bir hasat etkinliği tarihi: "Osmaniye merkeze bağlı Cevdetiye Kasabasında yer fıstığı hasat programı gerçekleştirildi" (10.09.2024). Ekim penceresi yok. — [Osmaniye haber 1107](https://osmaniye.tarimorman.gov.tr/Haber/1107/%E2%80%8Bcografi-Isaretli-Ve-Ab-Tescilli-Osmaniye-Yer-Fistiginin-Hasat-Programi-Yapildi)
- **Isparta, dolaylı veri:** "Hasat Öncesi Ürün Pestisit Denetimi Planı" (Tablo 61) numune aylarını veriyor: domates Ağustos; elma Eylül–Ekim; kayısı ve kiraz Haziran–Temmuz; şeftali Temmuz–Ağustos; üzüm Ağustos; ayva Eylül. Bu bir numune planıdır, hasat takvimi değildir; CSV'ye hasat penceresi olarak alınmadı. — [Isparta 2025 Faaliyet Raporu](https://isparta.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler/Brifingler/Y%C4%B1ll%C4%B1k%20Faaliyet%20Raporu-%20G%C3%BCncel---2025.pdf)
- **Doğrulanmamış arama özetleri (birebir alıntı alınamadı; CSV'ye girmedi):**
  - Hatay Amik: bir çalışmada ana ürün mısır için uygun ekim "25 Şubat ve 14 Mart", ikinci ürün denemesi "6 Mayıs".
  - Kahramanmaraş pamuk: bir üniversite çalışmasında "Nisan sonu ile Mayıs ortası" ekim.
  - Çukurova ikinci ürün mısır: "haziranın ilk yarısından itibaren başlar ve ay sonuna kadar devam eder" (dergipark arama özeti).
  - Yerfıstığı genel: "ikinci ürün ekimi … haziranın ikinci yarısına bırakılmamalı".
  - Antalya güzlük fide dikimi: Eylül 2025'te başladı (haber, izin verilen host dışında).

### Inferences
- Adana'da II. ürün mısır Haziran–Temmuz'da ekiliyor ve hasadı Kasım'da tamamlanıyor. Buğday hasadının Mayıs 2. yarısı–Haziran'da bitmesi bu ekim penceresini açan koşul. Bu ilişki, aynı takvimin iki sayfasının birlikte okunmasından çıkarıldı.

### Gaps
- Pamuk (Adana, Hatay, Kahramanmaraş, Osmaniye), soya ve II. ürün yerfıstığı: Adana takviminin "Endüstri Bitkileri" ekinde olabilir, ancak dosya erişilemedi (401). Resmi tarih bulunamadı.
- Antalya: örtüaltı domates, biber, hıyar, patlıcan güzlük/baharlık dikim ve hasat ile turunçgil hasadı için il müdürlüğü veya BATEM kaynağı bulunamadı.
- Mersin: örtüaltı sebze, çilek, muz, limon ve erkenci üzüm için tarih bulunamadı (brifing erişilemedi).
- Hatay: buğday, pamuk ve mısır için resmi tarih bulunamadı. Haberler (haberler.com, cumhuriyet vb.) izin verilen host dışında.
- Burdur ve Isparta: buğday, arpa, şeker pancarı, haşhaş ve elma için ekim/hasat tarihi bulunamadı.
- Kahramanmaraş: buğday, mısır ve pamuk için resmi tarih bulunamadı.
- Osmaniye: yerfıstığı ekim penceresi, ana/ikinci ürün ayrımı ve buğday için il kaynağı bulunamadı.

## 3. İlçe, sera ve rakım farkları kaynakta belirtilmiş mi?

### Takeaway
Bu konuda kaynakta açıkça yazan bilgi yalnızca Adana'da bulundu.

### Cited Findings
- **Sulama ve erken ekim farkı:** İlk buğday hasadı "erken ekim yapılan ve sulanan kesimlerde" yapılıyor. Bir önceki yılın ilk hasadı Karataş ilçesinde. — [Adana haber 759](https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor)
- **Kıraç alanlar:** "kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına" Mayıs 2. yarısında başlanıyor. — [SayfaId=77](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77)
- **Ova ve dağ ilçeleri (mera otlatma takvimi; ekim takvimi değil, rakım farkının göstergesi):**
  - "15 Ekimde Ceyhan, Çukurova, İmamoğlu, Karataş, Sarıçam, Seyhan, Yumurtalık, Yüreğir ilçelerinde çayır ve meralarda otlatma başlar."
  - "15 Ekimde Aladağ, Feke, Pozantı, Saimbeyli ve Tufanbeyli İlçelerinde otlatma biter." — [SayfaId=70](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70)
  - Haziran: "Aladağ, Feke, Pozantı, Saimbeyli, Tufanbeyli çayır ve meralarda otlatma mevsimi başlar." — [SayfaId=78](https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78)
- **Sera ve açık tarla ayrımı:** Seracılık takvimi (Ocak'ta tohum, Şubat'ta torbaya dikim, Haziran'da hasat sonu) ile açık tarla fide aktarımı (Mart sonu) ayrı veriliyor. — Adana SayfaId=73, 74, 75, 78

### Inferences
- Adana'nın kuzey dağlık ilçelerinde (Aladağ, Feke, Pozantı, Saimbeyli, Tufanbeyli) vejetasyon ovadan yaklaşık 2–8 ay farklı işliyor. Ancak takvim bu farkı yalnızca mera için veriyor; tarla bitkisi ekim tarihleri için ilçe ayrımı yapmıyor.

### Gaps
- Antalya (sahil ve Elmalı/Korkuteli yaylası), Mersin (sahil ve yayla domatesi) ve Isparta yayla domatesi için rakım farkını tarihle veren resmi kaynak bulunamadı.

### CSV (UTF-8; tırnaklı alanlar)
```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi
1,Adana,Buğday (ekmeklik),kışlık,15 Kasım,15 Aralık,12 Mayıs (2021 ilk hasat),kaynak bulunamadı,"il geneli; ilk hasat erken ekilen ve sulanan kesimlerde; 2020 ilk hasat 17 Mayıs Karataş",https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor,Adana İl Tarım ve Orman Müdürlüğü,"İlimizde Buğday ekimleri çoğunlukla 15 Kasım - 15 Aralık tarihleri arasında yapılmaktadır. ... erken ekim yapılan ve sulanan kesimlerde 12 Mayıs'ta başlamıştır.",2026-12-09
1,Adana,Buğday,kışlık,Kasım 2. yarısı,Aralık sonu,Mayıs 2. yarısı (erken ekilen),Haziran,"Ekim ayında bazı kesimlerde ekim yapılabilir; kıraç bölgelerde hasat Mayıs 2. yarısı",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Kasım/Aralık/Mayıs/Haziran: SayfaId 71/72/77/78),"Ayın 2. yarısından itibaren buğday ekimlerine başlanır. | Tahıllarda ayın sonuna kadar ekim işleri tamamlanır. | Mayısın 2. yarısından itibaren kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına başlanır. | Tahıllarda hasat tamamlanır.",2026-12-09
1,Adana,Arpa,kışlık,kaynak bulunamadı,kaynak bulunamadı,Mayıs 2. yarısı,Haziran,kıraç bölgeler,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mayıs),"Mayısın 2. yarısından itibaren kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına başlanır.",2026-12-09
1,Adana,Mısır (I. ürün / ana ürün),yazlık ana ürün,Mart,Nisan,Ağustos 2. yarısı,Eylül,"Mart: havalar uygun giderse",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mart/Nisan/Ağustos/Eylül: SayfaId 75/76/80/69),"Havalar uygun giderse Mısır ekimine başlanır. | Mısır: Ekime devam edilir. | Erken ekilmiş olan mısırlar ayın ikinci yarısından itibaren hasat edilmeye başlanır. | Ana ürün olarak ekilen mısırın hasadına devam edilir ve tamamlanır.",2026-12-09
1,Adana,Mısır (II. ürün),ikinci ürün (buğday sonrası),Haziran,Temmuz (gecikilen yerler),kaynak bulunamadı,Kasım,"Temmuz: ekimi gecikilen yerlerde devam; Eylül başı geç ekilenlere son su",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Haziran/Temmuz/Kasım: SayfaId 78/79/71),"2.Ürün Mısır ekilişleri yapılır. | 2. ürün mısır ekimi gecikilen yerlerde ekime devam edilir. | II. Ürün Mısır: Hasat tamamlanır",2026-12-09
1,Adana,Patates (turfanda),kışlık dikim,Aralık sonu,Ocak 1. yarısı,kaynak bulunamadı,Mayıs,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=72,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Aralık/Ocak/Mayıs: SayfaId 72/73/77),"Patates: Dikimlere ay sonuna doğru başlanır. | Patates: Bu ayın ilk yarısında dikim tamamlanır. | Turfanda patates hasadı bu ay içerisinde tamamlanır.",2026-12-09
1,Adana,"Domates, biber, patlıcan (açık tarla)",yazlık fide dikimi,Mart sonu,kaynak bulunamadı,Haziran,kaynak bulunamadı (Ağustos'ta devam ediyor),açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mart/Haziran/Ağustos: SayfaId 75/78/80),"ay sonuna doğru domates, biber, patlıcan bideleri tarlaya aktarılmalıdır. | (Fasulye, domates, biber, patlıcan hasadı) | Domates, biber, patlıcan hasadı devam eder.",2026-12-09
1,Adana,"Sera sebzeleri (domates, biber, kabak, patlıcan, karpuz, hıyar) turfanda",örtüaltı,Ocak (yastığa tohum); Şubat (torbaya dikim),kaynak bulunamadı,kaynak bulunamadı,Haziran,"sera/turfanda; Ekim ayında turfandacılık için tohum ekimi de anılıyor",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=73,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Ocak/Şubat/Haziran/Ekim: SayfaId 73/74/78/70),"sıcak yastıklara domates, biber, kabak, karpuz, hıyar, patlıcan tohumları ekilir. | ...10x10 cm ebattaki naylon torbalara dikilir. | Seracılık: Hasat işlemleri bitirilir. | Turfandacılık için tohum ekimi yapılır.",2026-12-09
1,Adana,"Bakla, ıspanak, enginar",kışlık sebze,Ekim,Kasım,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Ekim/Kasım: SayfaId 70/71),"Bakla,ıspanak ve enginar ekimi yapılır. | Çilek, enginar, bakla, bezelye ekimleri yapılır.",2026-12-09
1,Adana,"Çilek, bezelye",kışlık,Kasım,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Kasım),"Çilek, enginar, bakla, bezelye ekimleri yapılır.",2026-12-09
1,Adana,"Bezelye, bakla, soğan, fasulye, bamya",ilkbahar ekimi,Mart,kaynak bulunamadı,kaynak bulunamadı (fasulye hasadı Haziran'da anılıyor),kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mart),"Bezelye, bakla, soğan, fasulye, bamya tohumları ekilir.",2026-12-09
1,Adana,"Karnabahar, lahana (kışlık)",tohum ekimi,Haziran,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Haziran),"kışlık karnabahar, lahana tohumları ekilir.",2026-12-09
1,Adana,"Silajlık mısır, sorgum-sudan otu (I. ürün)",yazlık ana ürün,Mart,Nisan,Ağustos,kaynak bulunamadı,yem bitkisi,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=80,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mart/Nisan/Ağustos: SayfaId 75/76/80),"Silajlık mısır ekimi yapılır. | Sorgum Sudan otu ekimi yapılır. | 1. Ürün Silajlık mısır ve Sorgum Sudan otu hasadı yapılır.",2026-12-09
1,Adana,"Silajlık mısır, sorgum, sudan otu (II. ürün)",ikinci ürün,Haziran,kaynak bulunamadı,Eylül,kaynak bulunamadı,yem bitkisi,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Haziran/Eylül: SayfaId 78/69),"2. Ürün Silajlık mısır, sorgum, sudan otu veya sorgum-sudan otu melezi ekimi yapılır. | 2. Ürün Silajlık hasadı yapılır.",2026-12-09
1,Adana,"Tek yıllık yem bitkileri (adi fiğ, iskenderiye üçgülü, yem şalgamı, tek yıllık çim, tritikale)",kışlık,Ekim,Kasım,kaynak bulunamadı,kaynak bulunamadı,saf veya karışım,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Ekim/Kasım),"Tek yıllık yem bitkilerinin (adi fiğ, iskenderiye üçgülü, yem şalgamı, tek yıllık çim, tritikale) saf veya karışım olarak ekimi yapılır.",2026-12-09
1,Adana,Yonca,sonbahar tesisi,Kasım,kaynak bulunamadı,Mayıs (ilk biçim),kaynak bulunamadı,sonbaharda tesis edilen yonca,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Kasım/Mayıs: SayfaId 71/77),"Yonca ekimi yapılır. | Sonbaharda tesis edilen yoncalarda ilk hasat işlemi yapılır.",2026-12-09
1,Adana,Yerfıstığı (ana ürün),ana ürün,Mart ortası,Mayıs sonu,10 Eylül (deneme; ekimden ~150 gün sonra),kaynak bulunamadı,"Çukurova üretici uygulaması; toprak sıcaklığı 13-15 °C üstü; denemede en yüksek verim 8 Mayıs ekimi",https://dergipark.org.tr/en/download/article-file/963116,Çukurova Üniv. Ziraat Fak. (Arıoğlu ve ark.; Adana 2018 denemesi),"Çukurova bölgesinde genelde üreticiler ... Mart ayının ortasından Mayıs ayının sonuna kadar ekimlerini yapmaktadırlar. | 10 Eylül tarihinden başlamak üzere hasatlar elle yapılmıştır.",2026-12-09
1,Adana,Pamuk,yazlık,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Endüstri bitkileri takvimi erişilemedi (401)",https://adana.tarimorman.gov.tr/BelgelerArsiv/endustri_bitkileri_tarım_takvimi.docx,Adana İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
1,Adana,"Soya, yerfıstığı (II. ürün)",ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Endüstri bitkileri takvimi erişilemedi",https://adana.tarimorman.gov.tr/BelgelerArsiv/endustri_bitkileri_tarım_takvimi.docx,Adana İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
7,Antalya,"Örtüaltı domates, biber, hıyar, patlıcan (güzlük/baharlık)",örtüaltı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,kaynak bulunamadı,2026-12-09
7,Antalya,"Buğday, mısır, pamuk, yerfıstığı, turunçgil",tarla/bahçe,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"BATEM ve Antalya yerfıstığı PDF'leri erişilemedi",https://antalya.tarimorman.gov.tr/Belgeler/Yerf%C4%B1st%C4%B1%C4%9F%C4%B1%20Yeti%C5%9Ftiricili%C4%9Fi%20Ders%20Notlar%C4%B1.pdf,Antalya İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
15,Burdur,"Buğday, arpa, şeker pancarı, haşhaş, mısır (silajlık)",tarla,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2024 brifing erişilemedi,https://burdur.tarimorman.gov.tr/Belgeler/2024%20YILI%20BR%C4%B0F%C4%B0NG.pdf,Burdur İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
31,Hatay,"Buğday, pamuk, mısır (ana/II. ürün), turunçgil, örtüaltı",tarla/bahçe,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2024 brifing erişilemedi,https://hatay.tarimorman.gov.tr/Belgeler/2024%20BR%C4%B0F%C4%B0NG.pdf,Hatay İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
32,Isparta,"Buğday, arpa, şeker pancarı, haşhaş, nohut, yağlık gül, elma, sofralık domates",tarla/bahçe,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"ana ürünler raporla doğrulandı; ekim/hasat tarihi raporda yok",https://isparta.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler/Brifingler/Y%C4%B1ll%C4%B1k%20Faaliyet%20Raporu-%20G%C3%BCncel---2025.pdf,Isparta İl Tarım ve Orman Müdürlüğü,"tarla bitkileri üretiminde buğday (99.785 ton) ve arpa (89.050 ton) en yüksek üretim miktarına sahip ürünlerdir",2026-12-09
33,Mersin,"Örtüaltı sebze, çilek, muz, limon, erkenci üzüm",örtüaltı/bahçe,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2024 brifing erişilemedi,https://mersin.tarimorman.gov.tr/Belgeler/B%C4%B0R%C4%B0F%C4%B0NG/2024%20Y%C4%B1l%C4%B1%20Brifing.pdf,Mersin İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
46,Kahramanmaraş,Maraş biberi (baharatlık kırmızıbiber),yazlık (sulu; doğrudan tohum ekimi),Mart,kaynak bulunamadı,Ağustos son haftası,Ekim,"anket bölgesi Gaziantep, Kahramanmaraş ve Kilis birlikte; ortalama 3 hasat; elle veya mibzerle ekim",https://dergipark.org.tr/tr/download/article-file/555171,Türk Tarım ve Doğa Bilimleri Dergisi 5(4):455-464 (2018),"Ekim Mart | Hasat Ağustos-Eylül-Ekim | hasat Ağustos ayının son haftasında başlayıp Ekim ayı içerinde son bulmakta, ortalama 3 hasat yapılmaktadır.",2026-12-09
46,Kahramanmaraş,"Buğday, mısır, pamuk",tarla,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,kaynak bulunamadı,2026-12-09
80,Osmaniye,Yerfıstığı,ana/ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı (10.09.2024 Cevdetiye'de hasat programı yapıldı),kaynak bulunamadı,"100.000 da, 47 bin ton beklenen rekolte (2024)",https://osmaniye.tarimorman.gov.tr/Haber/1107/%E2%80%8Bcografi-Isaretli-Ve-Ab-Tescilli-Osmaniye-Yer-Fistiginin-Hasat-Programi-Yapildi,Osmaniye İl Tarım ve Orman Müdürlüğü,"Osmaniye merkeze bağlı Cevdetiye Kasabasında yer fıstığı hasat programı gerçekleştirildi.",2026-12-09
80,Osmaniye,"Buğday, mısır, soya",tarla,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,kaynak bulunamadı,2026-12-09
```

### İl bazında boşluk listesi
- **Adana (1):** Pamuk, soya ve II. ürün yerfıstığı ekim/hasat tarihi yok; Endüstri bitkileri takvimi erişilemedi. Turunçgil hasat penceresi aranmadı. II. ürün mısır hasat başlangıcı ve sebze hasat bitişleri yok. İlçe bazında ekim farkı yok (yalnız mera otlatma takvimi var).
- **Antalya (7):** Hiçbir ürün için kaynaklı tarih yok. Eksik olanlar: örtüaltı güzlük/baharlık takvimi, yayla (Elmalı/Korkuteli) farkı, turunçgil, buğday, mısır, yerfıstığı, pamuk. BATEM ve il müdürlüğü PDF'leri erişilemedi.
- **Burdur (15):** Hiçbir ürün için tarih yok; ana ürün listesi doğrulanamadı (brifing erişilemedi).
- **Hatay (31):** Hiçbir ürün için resmi tarih yok. Amik mısır ekim tarihi yalnızca arama özetinde göründü (25 Şubat–14 Mart); pamuk alanı da arama özetinde (342.044 da); ikisi de doğrulanamadı.
- **Isparta (32):** Ana ürünler doğrulandı (elma, buğday, arpa, şeker pancarı, yağlık gül, sofralık domates, haşhaş, nohut). Hiçbir ürün için ekim/hasat tarihi yok. Pestisit numune planındaki aylar yalnızca dolaylı veri.
- **Mersin (33):** Hiçbir ürün için tarih yok (örtüaltı sebze, çilek, muz, limon, erkenci üzüm, yayla domatesi). Brifing ve Alata PDF'leri erişilemedi.
- **Kahramanmaraş (46):** Yalnızca Maraş biberi var (Mart ekim; Ağustos son haftası–Ekim hasat; Gaziantep ve Kilis ile ortak anket). Buğday, mısır ve pamuk için resmi tarih yok.
- **Osmaniye (80):** Yerfıstığı için yalnızca hasat etkinliği tarihi var (10.09.2024). Ana/ikinci ürün ekim penceresi ile buğday, mısır ve soya için kaynak yok. En yakın veri Adana/Çukurova yerfıstığı satırı; o satır Osmaniye'ye özgü değildir.
