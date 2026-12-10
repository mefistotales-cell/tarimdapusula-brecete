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

### Ek bulgular: ikinci tur (2026-12-10)
Bu turda üç şey yapıldı: il müdürlüğü sitelerinde "Tarım Takvimi", "Yayınlar" ve "Brifing" bağlantıları curl ile tarandı; site: ve YouTube/forum aramaları yapıldı; mümkün olan alıntılar belgeden doğrulandı.

**Site taraması:**
- Tarım takvimi sayfası yalnızca Adana'da (SayfaId 69–80) ve Isparta'da (Link/10) var. Isparta'nınki yalnızca arıcılık ve önemli günler takvimi; bitkisel ekim tarihi içermiyor. Sayfalar: https://isparta.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70 ve SayfaId=69.
- Adana ana sayfasında ayrıca "Ekim/Kasım/Aralık Ayı Turunçgil Tarım Takvimi" duyuruları (Duyuru/766, 771, 775) bağlantılı. Bunlar bu turda okunmadı.
- Adana endüstri bitkileri takvimi (docx) yine HTTP 401 döndü.
- Antalya master planı (antmasterplan.pdf, master_kitap.pdf), Adana yayınları (turuncgil_yetistiriciligi.pdf, yem_bitkileri.pdf) ve Osmaniye 2021 brifingi yine 401 döndü.
- Hatay, Mersin ve Burdur'un ana sayfalarında takvim bağlantısı yok.

**Belgeden doğrulananlar (kaynak_turu=resmi/akademik, dogrulama=belgeden_dogrulandi):**
- **Osmaniye, 2026 ilk 6 ay brifingi:** İlçelere göre tarla ürünleri alan tablosu (da, toplamlar): Buğday sulu 115.891, kuru 227.180; Mısır I. ürün 320.139, II. ürün 29.002; Yerfıstığı I. ürün 63.990, II. ürün 61.787; Yağlık ayçiçeği I. ürün kuru 33.590, I. ürün sulu 92.302; Soya I. ürün 6.300, II. ürün 19.418; Arpa sulu 8.555, kuru 30.560. Tabloda Kadirli öne çıkıyor (ör. mısır I. ürün 158.750 da). Brifingde ekim/hasat tarihi yok. Hasat bölümünde şu yazıyor: "İlimizde biçerdöverle Buğday ve Arpa hasadı tamamlanmış olup" (ilk altı ay raporu). — https://osmaniye.tarimorman.gov.tr/Belgeler/2026%20Ilk%206%20Ay%20Brifing%20(1).docx
- **Mersin, Tarımsal Yatırım Rehberi 2025 (TARYAT, TÜİK):** Türkiye üretimindeki pay: limon 835.657 t (%48,30), muz 401.467 t (%45,88), mandalina 324.479 t (%16,32), portakal 248.353 t (%15,42), sofralık çekirdekli üzüm 246.165 t (%17,47), sofralık domates 718.849 t (%8,86), sofralık hıyar 221.757 t (%15,10), sivri biber 173.482 t (%18,59), karpuz 187.084 t, buğday 207.389 t (%0,98). Ekim/hasat tarihi yok. — https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Mersin%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf
- **Adana, II. ürün mısır denemesi (Doğu Akdeniz TAE dergisi 2(2), 2019):** "ön bitkisi buğday olan deneme tarlasında … 28 Haziran 2014 tarihinde deneme ekim mibzeri ile ekilmiştir. Bitki çıkışları 2-3 Temmuz 2014 … Hasat, 28 Ekim 2014 tarihinde yapılmıştır." — https://dergipark.org.tr/en/download/article-file/892911
- **Adana, pamuk ekim zamanı denemesi (Türk. entomol. bült. 7(2), 2017; ÇÜ, Adana 2008–2009):** "Cotton was planted at 15-days intervals in March-April period." Sonuç: "(nisan sonu) verim en düşük bulunmuştur". — https://dergipark.org.tr/download/article-file/381187
- **Antalya, Elmalı yayla seracılığı (dergipark 308951):** "Antalya ili Elmalı ilçesi 9 000 da alan ile yayla…" Yayla seracılığı ile domates üretimi doğrulandı; makalede dikim tarihi bulunamadı. — https://dergipark.org.tr/en/download/article-file/308951

**Doğrulanmamış arama özetleri (dogrulama=arama_ozeti_dogrulanmadi):** CSV'de ayrı satırlarda; ilgili kaynak türüyle.
- YouTube ve Reddit/Ekşi/forum aramaları (4 sorgu) hiçbir video veya forum sonucu döndürmedi. Yalnızca dha.com.tr'de tarih bilgisi olmayan bir video haber çıktı: "misir ureticisine ton basina 688 lira ek destek video" (https://www.dha.com.tr/video/misir-ureticisine-ton-basina-688-lira-ek-destek-video-2704379). Bu yüzden CSV'de video/forum satırı yok.
- Adana'da planlanan II. ürün alanları (TRT Haber özeti): "yaklaşık 150 bin dekar soya fasulyesi, 86 bin dekar yer fıstığı, 70 bin dekar mısır, 50 bin dekar pamuk, 28 bin dekar karpuz, 14 bin dekar kavun". — https://www.trthaber.com/haber/turkiye/adanada-tarim-arazileri-ikinci-urunle-bulusturuluyor-864226.html (haber, doğrulanmadı)
- Osmaniye'de mısır (resmi kişi alıntısı, arama özeti): "404 bin dekarda mısır ekimi yapıldığını", bunun 54 bin dekarı II. ürün dane mısır. Kaynak URL'si arama özetinde belirsiz.

### İl bazında boşluk listesi (güncel)
- **Adana (1):** Resmi kaynakta pamuk, soya ve II. ürün yerfıstığı takvimi yok (docx 401). Pamuk ve II. ürün mısır için yalnızca akademik deneme ve haber verisi var. Turunçgil takvimi duyuruları okunmadı.
- **Antalya (7):** Resmi kaynak yok (master plan 401). Güzlük domates için yalnız haber verisi var: dikim Ağustos ortası–Eylül ortası, hasat 15 Kasım'da başlıyor. Baharlık dikim ve yayla dikim tarihi bulunamadı.
- **Burdur (15):** Resmi kaynak yok. Şeker pancarı sökümü için haberler çelişkili (Eylül / Ekim). Buğday, arpa ve haşhaş için hiçbir veri yok.
- **Hatay (31):** Resmi kaynak yok (brifing ve yatırım rehberi 401). Mısır ve buğday için yalnız arama özetleri var; pamuk ekim tarihi yok.
- **Isparta (32):** Ana ürünler doğrulandı, tarih yok. Takvim sayfası yalnız arıcılıkla ilgili.
- **Mersin (33):** Ana ürünler TARYAT ile doğrulandı. Tarih olarak yalnız haberler var: limon hasadı Eylül/Aralık'tan Mart'a, muz hasadı Aralık'ta yoğun. Örtüaltı sebze ve çilek dikim tarihleri yok.
- **Kahramanmaraş (46):** Maraş biberi akademik kaynaktan doğrulandı. Buğday hasadı (Haziran başı; Elbistan yaklaşık 15 gün sonra) ve pamuk ekimi yalnız arama özetinde.
- **Osmaniye (80):** Alanlar 2026 brifinginden doğrulandı. Yerfıstığı tarihleri (10 Nisan–10 Mayıs ekim, Eylül ortası hasat) yalnız haberde. II. ürün ekim tarihi yok.

### CSV (UTF-8; tırnaklı alanlar)
```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi,kaynak_turu,dogrulama
1,Adana,Buğday (ekmeklik),kışlık,15 Kasım,15 Aralık,12 Mayıs (2021 ilk hasat),kaynak bulunamadı,"il geneli; ilk hasat erken ekilen ve sulanan kesimlerde; 2020 ilk hasat 17 Mayıs Karataş",https://adana.tarimorman.gov.tr/Haber/759/Cukurovanin-Verimli-Arazilerinde-Bugday-Hasadi-Devam-Ediyor,Adana İl Tarım ve Orman Müdürlüğü,"İlimizde Buğday ekimleri çoğunlukla 15 Kasım - 15 Aralık tarihleri arasında yapılmaktadır. ... erken ekim yapılan ve sulanan kesimlerde 12 Mayıs'ta başlamıştır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Buğday,kışlık,Kasım 2. yarısı,Aralık sonu,Mayıs 2. yarısı (erken ekilen),Haziran,"Ekim ayında bazı kesimlerde ekim yapılabilir; kıraç bölgelerde hasat Mayıs 2. yarısı",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 71/72/77/78),"Ayın 2. yarısından itibaren buğday ekimlerine başlanır. | Tahıllarda ayın sonuna kadar ekim işleri tamamlanır. | Mayısın 2. yarısından itibaren kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına başlanır. | Tahıllarda hasat tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Arpa,kışlık,kaynak bulunamadı,kaynak bulunamadı,Mayıs 2. yarısı,Haziran,kıraç bölgeler,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mayıs),"Mayısın 2. yarısından itibaren kıraç bölgelerde arpa ve erken ekilen buğdayların hasadına başlanır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Mısır (I. ürün / ana ürün),yazlık ana ürün,Mart,Nisan,Ağustos 2. yarısı,Eylül,"Mart: havalar uygun giderse",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 75/76/80/69),"Havalar uygun giderse Mısır ekimine başlanır. | Mısır: Ekime devam edilir. | Erken ekilmiş olan mısırlar ayın ikinci yarısından itibaren hasat edilmeye başlanır. | Ana ürün olarak ekilen mısırın hasadına devam edilir ve tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Mısır (II. ürün),ikinci ürün (buğday sonrası),Haziran,Temmuz (gecikilen yerler),kaynak bulunamadı,Kasım,"Temmuz: ekimi gecikilen yerlerde devam; Eylül başı geç ekilenlere son su",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 78/79/71),"2.Ürün Mısır ekilişleri yapılır. | 2. ürün mısır ekimi gecikilen yerlerde ekime devam edilir. | II. Ürün Mısır: Hasat tamamlanır",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Mısır (II. ürün; dane),ikinci ürün deneme,28 Haziran 2014,28 Haziran 2014,28 Ekim 2014,28 Ekim 2014,"tek yıllık deneme; ön bitki buğday; çıkış 2-3 Temmuz",https://dergipark.org.tr/en/download/article-file/892911,Uluslararası Doğu Akdeniz Tarımsal Araştırma Enstitüsü Dergisi 2(2):166-175 (2019),"28 Haziran 2014 tarihinde deneme ekim mibzeri ile ekilmiştir. ... Hasat, 28 Ekim 2014 tarihinde yapılmıştır.",2026-12-10,akademik,belgeden_dogrulandi
1,Adana,Mısır (II. ürün),ikinci ürün,Haziran ilk yarısı,Haziran sonu,kaynak bulunamadı,kaynak bulunamadı,"Çukurova; ön bitkinin tarlayı terk edişine bağlı",https://dergipark.org.tr (arama özeti; makale URL'si belirsiz),dergipark makalesi (belirsiz),"ikinci ürün mısır ekimi ise ön bitkinin tarlayı terk edişi ve haziranın ilk yarısından itibaren başlar ve ay sonuna kadar devam eder",2026-12-10,akademik,arama_ozeti_dogrulanmadi
1,Adana,Pamuk,yazlık ana ürün (deneme),Mart,Nisan,kaynak bulunamadı,kaynak bulunamadı,"Adana 2008-2009 denemesi; 15 gün aralıklı ekim; nisan sonu ekimde verim en düşük",https://dergipark.org.tr/download/article-file/381187,Türkiye Entomoloji Bülteni 7(2):143-156 (2017),"Cotton was planted at 15-days intervals in March-April period. | (nisan sonu) verim en düşük bulunmuştur",2026-12-10,akademik,belgeden_dogrulandi
1,Adana,Pamuk,yazlık ana ürün,Mart sonu,Nisan ortası,kaynak bulunamadı,kaynak bulunamadı,"Çukurova bölgesi; 5 cm toprak sıcaklığı 15 °C",https://acikders.ankara.edu.tr/mod/resource/view.php?id=50659,Ankara Üniv. ders notu (arama özeti; id 50659/52562 hangisi belirsiz),"Çukurova bölgesinde Mart sonu-Nisan ortası, Ege, Antalya ve GAP bölgesinde Nisan sonu-Mayıs başı dönemlerinde yapılır.",2026-12-10,akademik,arama_ozeti_dogrulanmadi
1,Adana,Patates (turfanda),kışlık dikim,Aralık sonu,Ocak 1. yarısı,kaynak bulunamadı,Mayıs,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=72,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 72/73/77),"Patates: Dikimlere ay sonuna doğru başlanır. | Patates: Bu ayın ilk yarısında dikim tamamlanır. | Turfanda patates hasadı bu ay içerisinde tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Domates, biber, patlıcan (açık tarla)",yazlık fide dikimi,Mart sonu,kaynak bulunamadı,Haziran,kaynak bulunamadı (Ağustos'ta devam ediyor),açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 75/78/80),"ay sonuna doğru domates, biber, patlıcan bideleri tarlaya aktarılmalıdır. | (Fasulye, domates, biber, patlıcan hasadı) | Domates, biber, patlıcan hasadı devam eder.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Sera sebzeleri (domates, biber, kabak, patlıcan, karpuz, hıyar) turfanda",örtüaltı,Ocak (yastığa tohum); Şubat (torbaya dikim),kaynak bulunamadı,kaynak bulunamadı,Haziran,"sera/turfanda; Ekim ayında turfandacılık için tohum ekimi de anılıyor",https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=73,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 73/74/78/70),"sıcak yastıklara domates, biber, kabak, karpuz, hıyar, patlıcan tohumları ekilir. | ...10x10 cm ebattaki naylon torbalara dikilir. | Seracılık: Hasat işlemleri bitirilir. | Turfandacılık için tohum ekimi yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Bakla, ıspanak, enginar",kışlık sebze,Ekim,Kasım,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 70/71),"Bakla,ıspanak ve enginar ekimi yapılır. | Çilek, enginar, bakla, bezelye ekimleri yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Çilek, bezelye",kışlık,Kasım,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=71,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Kasım),"Çilek, enginar, bakla, bezelye ekimleri yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Bezelye, bakla, soğan, fasulye, bamya",ilkbahar ekimi,Mart,kaynak bulunamadı,kaynak bulunamadı (fasulye hasadı Haziran'da anılıyor),kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=75,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Mart),"Bezelye, bakla, soğan, fasulye, bamya tohumları ekilir.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Karnabahar, lahana (kışlık)",tohum ekimi,Haziran,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,açık tarla,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Haziran),"kışlık karnabahar, lahana tohumları ekilir.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Silajlık mısır, sorgum-sudan otu (I. ürün)",yazlık ana ürün,Mart,Nisan,Ağustos,kaynak bulunamadı,yem bitkisi,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=80,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 75/76/80),"Silajlık mısır ekimi yapılır. | Sorgum Sudan otu ekimi yapılır. | 1. Ürün Silajlık mısır ve Sorgum Sudan otu hasadı yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Silajlık mısır, sorgum, sudan otu (II. ürün)",ikinci ürün,Haziran,kaynak bulunamadı,Eylül,kaynak bulunamadı,yem bitkisi,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=78,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 78/69),"2. Ürün Silajlık mısır, sorgum, sudan otu veya sorgum-sudan otu melezi ekimi yapılır. | 2. Ürün Silajlık hasadı yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,"Tek yıllık yem bitkileri (adi fiğ, iskenderiye üçgülü, yem şalgamı, tek yıllık çim, tritikale)",kışlık,Ekim,Kasım,kaynak bulunamadı,kaynak bulunamadı,saf veya karışım,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=70,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi Ekim/Kasım),"Tek yıllık yem bitkilerinin (adi fiğ, iskenderiye üçgülü, yem şalgamı, tek yıllık çim, tritikale) saf veya karışım olarak ekimi yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Yonca,sonbahar tesisi,Kasım,kaynak bulunamadı,Mayıs (ilk biçim),kaynak bulunamadı,sonbaharda tesis edilen yonca,https://adana.tarimorman.gov.tr/Sayfalar/Detay.aspx?SayfaId=77,Adana İl Tarım ve Orman Müdürlüğü (Tarım Takvimi SayfaId 71/77),"Yonca ekimi yapılır. | Sonbaharda tesis edilen yoncalarda ilk hasat işlemi yapılır.",2026-12-09,resmi,belgeden_dogrulandi
1,Adana,Yerfıstığı (ana ürün),ana ürün,Mart ortası,Mayıs sonu,10 Eylül (deneme; ekimden ~150 gün sonra),kaynak bulunamadı,"Çukurova üretici uygulaması; toprak sıcaklığı 13-15 °C üstü; denemede en yüksek verim 8 Mayıs ekimi",https://dergipark.org.tr/en/download/article-file/963116,Çukurova Üniv. Ziraat Fak. (Arıoğlu ve ark.; Adana 2018 denemesi),"Çukurova bölgesinde genelde üreticiler ... Mart ayının ortasından Mayıs ayının sonuna kadar ekimlerini yapmaktadırlar. | 10 Eylül tarihinden başlamak üzere hasatlar elle yapılmıştır.",2026-12-09,akademik,belgeden_dogrulandi
1,Adana,"Soya, yerfıstığı, pamuk (II. ürün)",ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Endüstri bitkileri takvimi erişilemedi (401, iki kez denendi)",https://adana.tarimorman.gov.tr/BelgelerArsiv/endustri_bitkileri_tarım_takvimi.docx,Adana İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-10,resmi,erisilemedi
7,Antalya,Domates (örtüaltı; güzlük),örtüaltı güzlük,kaynak bulunamadı (başladı),Eylül ortası,15 Kasım (planlanan),kaynak bulunamadı,"Kumluca seraları",https://www.mynet.com/guz-donemi-domates-fideleri-toprakla-bulusuyor-180103688455,Yurthaber/Mynet (tarih belirsiz),"ekim çalışmalarının eylül ortasına kadar sürmesi bekleniyor; hasadın 15 Kasım'da başlaması planlanıyor (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
7,Antalya,Domates (örtüaltı; güzlük),örtüaltı güzlük,Ağustos ortası,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Kumluca; bir üreticinin beyanı; ağustos ekimleri olgunlaşmaya başladı",https://www.mynet.com/domates-fideleri-rusya-icin-toprakla-bulustu-180103742580,Mynet (tarih belirsiz),"ağustos ayı ortalarında ekim yaptığını (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
7,Antalya,"Örtüaltı domates, biber, patlıcan, kabak (güzlük)",örtüaltı güzlük,Eylül (2025),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Aksu; yaklaşık 50 bin da örtüaltı","https://www.ntv.com.tr/turkiye/galeri-fideler-toprakla-bulustu-her-gun-6-saat-calisiyorlar,c2FmOYAdU0uqypuK1A8Nkg",NTV (2025),"güzlük fide dikimleri Eylül 2025'te başlamış (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
7,Antalya,Pamuk,yazlık ana ürün,Nisan sonu,Mayıs başı,kaynak bulunamadı,kaynak bulunamadı,"Ege, Antalya ve GAP için verilen genel pencere",https://acikders.ankara.edu.tr/mod/resource/view.php?id=50659,Ankara Üniv. ders notu (arama özeti),"Ege, Antalya ve GAP bölgesinde Nisan sonu-Mayıs başı dönemlerinde yapılır.",2026-12-10,akademik,arama_ozeti_dogrulanmadi
7,Antalya,Domates (yayla serası),yayla örtüaltı,kaynak bulunamadı,kaynak bulunamadı,Temmuz (pazara giriş),Eylül (pazara giriş),"Elmalı, Korkuteli (yayla); pazara giriş ayları, hasat tarihi değil",https://dergipark.org.tr/en/download/article-file/308951,Işıkhan & Sönmez (dergipark),"yayla ürünleri Temmuz, Ağustos ve Eylül aylarında Antalya hal ve pazarlarına (arama özeti; PDF'te bu ifade bulunamadı)",2026-12-10,akademik,arama_ozeti_dogrulanmadi
15,Burdur,Şeker pancarı,yazlık,kaynak bulunamadı,kaynak bulunamadı,Eylül,kaynak bulunamadı,"Gölhisar; ÇELİŞKİLİ: başka bir haber sökümün Ekim'de başladığını söylüyor",https://www.sondakika.com/ekonomi/haber-burdur-da-pancar-hasadi-devam-ediyor-17940040/,Sondakika/İHA (tarih belirsiz),"söküm işlemlerine geçmiş yıllarda olduğu gibi eylül ayında başlandı (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
15,Burdur,Şeker pancarı,yazlık,kaynak bulunamadı,kaynak bulunamadı,Ekim,kaynak bulunamadı,"ÇELİŞKİLİ: önceki satır Eylül diyor",https://www.haberler.com/burdur-da-pancar-alim-kampanyasi-basladi-5103801-haberi/,Haberler.com (tarih belirsiz),"geçmiş yıllarda olduğu gibi ekim ayı itibariyle sökümü başladı (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
15,Burdur,"Buğday, arpa, haşhaş, mısır (silajlık)",tarla,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2024 brifing erişilemedi,https://burdur.tarimorman.gov.tr/Belgeler/2024%20YILI%20BR%C4%B0F%C4%B0NG.pdf,Burdur İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-10,resmi,erisilemedi
31,Hatay,Mısır (ana ürün),ana ürün,25 Şubat,14 Mart,kaynak bulunamadı,kaynak bulunamadı,"Amik Ovası; en uygun ekim zamanı olarak belirlenmiş",https://openaccess.mku.edu.tr/items/f21f34c3-5d9d-46f9-b7c7-320ae1070dea/full,MKÜ (arama özeti; kesin çalışma belirsiz),"ana ürün mısır için en uygun ekim zamanının 25 Şubat ve 14 Mart olduğu belirlenmiş (arama özeti)",2026-12-10,akademik,arama_ozeti_dogrulanmadi
31,Hatay,Mısır (ikinci ürün),ikinci ürün deneme,6 Mayıs,6 Mayıs,kaynak bulunamadı,kaynak bulunamadı,"Amik; tek denemenin ekim tarihi",https://dergipark.org.tr/en/download/article-file/1958120,dergipark (arama özeti; kesin makale belirsiz),"ekim 6 Mayıs tarihinde yapılmıştı (arama özeti)",2026-12-10,akademik,arama_ozeti_dogrulanmadi
31,Hatay,Buğday,kışlık,kaynak bulunamadı,kaynak bulunamadı,Haziran (2026 haberi),kaynak bulunamadı,"Amik Ovası; haber tarihleri ve yıl tutarsız",https://www.dunya.com/foto-galeri/gundem/hatayda-bugday-hasadi-basladi-verim-geriledi-maliyetler-artti-galeri-827335,Dünya (haber),"Hatay'da buğday hasadı başladı (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
31,Hatay,Pamuk,yazlık,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Amik Ovası'ndan Samandağ'a kadar 290 bin da; ~140 bin t beklenen rekolte",https://www.milligazete.com.tr/hatayda-pamuk-mesaisi-basladi-140-bin-ton-rekolte-bekleniyor,Milli Gazete (haber),"290 bin dekar alanda pamuk ekildiği (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
32,Isparta,"Buğday, arpa, şeker pancarı, haşhaş, nohut, yağlık gül, elma, sofralık domates",tarla/bahçe,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"ana ürünler raporla doğrulandı; il takvim sayfası yalnız arıcılık",https://isparta.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler/Brifingler/Y%C4%B1ll%C4%B1k%20Faaliyet%20Raporu-%20G%C3%BCncel---2025.pdf,Isparta İl Tarım ve Orman Müdürlüğü,"tarla bitkileri üretiminde buğday (99.785 ton) ve arpa (89.050 ton) en yüksek üretim miktarına sahip ürünlerdir",2026-12-09,resmi,belgeden_dogrulandi
33,Mersin,Limon,bahçe (çok yıllık),-,-,Eylül,Mart,"Erdemli; bir haber",https://www.cumhuriyet.com.tr/yasam/mersin-de-hasadin-sonuna-gelindi-sifa-deposunu-kilosu-35-liradan-basliyor-2487093,Cumhuriyet (haber),"hasadın Eylül ayıyla beraber başladığı, Mart ayında sezonun sonuna yaklaşıldığı (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
33,Mersin,Limon,bahçe (çok yıllık),-,-,Aralık,Mart,"başka bir haber; önceki satırla kısmen çelişiyor",https://www.ntv.com.tr/yerel-haberler/galeri-limon-deposunda-hasadin-sonuna-gelindi-kilosu-35-liradan-basliyor-1715919,NTV (haber),"Aralık ve mart ayları arasında yapılan hasadın ardından (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
33,Mersin,Muz,örtüaltı/açık (çok yıllık),-,-,Aralık (yoğun hasat; 2023),kaynak bulunamadı,"Anamur, Silifke",https://www.cumhuriyet.com.tr/yasam/mersinde-hasat-basladi-60-ulkeye-ihracat-ediliyor-bahcede-5-tl-2154157,Cumhuriyet (haber; Aralık 2023),"Mersin'de yoğun hasat dönemi başladı (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
33,Mersin,"Limon, muz, mandalina, portakal, sofralık üzüm, domates, hıyar, sivri biber",ana ürünler,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"limon %48,30 ve muz %45,88 Türkiye payı",https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Mersin%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf,TKB TRGM Mersin Tarımsal Yatırım Rehberi 2025 (TÜİK),"Limon 1.730.000 835.657 48,30 | Muz 875.000 401.467 45,88",2026-12-10,resmi,belgeden_dogrulandi
33,Mersin,"Örtüaltı sebze, çilek",örtüaltı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Anamur'da çilek hasadı kış boyunca sürüyor (haber; tarih yok)",https://mersin.tarimorman.gov.tr/Belgeler/B%C4%B0R%C4%B0F%C4%B0NG/2024%20Y%C4%B1l%C4%B1%20Brifing.pdf,Mersin İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-10,resmi,erisilemedi
46,Kahramanmaraş,Maraş biberi (baharatlık kırmızıbiber),yazlık (sulu; doğrudan tohum ekimi),Mart,kaynak bulunamadı,Ağustos son haftası,Ekim,"anket bölgesi Gaziantep, Kahramanmaraş ve Kilis birlikte; ortalama 3 hasat",https://dergipark.org.tr/tr/download/article-file/555171,Türk Tarım ve Doğa Bilimleri Dergisi 5(4):455-464 (2018),"Ekim Mart | Hasat Ağustos-Eylül-Ekim | hasat Ağustos ayının son haftasında başlayıp Ekim ayı içerinde son bulmakta, ortalama 3 hasat yapılmaktadır.",2026-12-09,akademik,belgeden_dogrulandi
46,Kahramanmaraş,Buğday,kışlık,kaynak bulunamadı,kaynak bulunamadı,Haziran ilk günleri,kaynak bulunamadı,"alt bölgeler; Elbistan Ovası ~15 gün sonra; ardından II. ürün mısır tercih ediliyor",https://www.benguturk.com/ekonomi/kahramanmarasta-arpa-ve-bugday-hasadi-basladi-109956h,Bengütürk (haber; il gıda tarım yetkilisi alıntısı),"haziranın ilk günlerinde başlayan buğday hasadının şehrin alt bölgelerinde tamamlandığını (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
46,Kahramanmaraş,Pamuk,yazlık,Nisan sonu,Mayıs ortası,kaynak bulunamadı,kaynak bulunamadı,"bir üniversite çalışmasının esas aldığı ekim dönemi",https://dergipark.org.tr/tr/download/article-file/227475,dergipark (arama özeti; makale eşleşmesi belirsiz),"Nisan sonu ile Mayıs ortası arasında ekim (arama özeti)",2026-12-10,akademik,arama_ozeti_dogrulanmadi
80,Osmaniye,Yerfıstığı,ana ürün,10 Nisan civarı,kaynak bulunamadı,Eylül ortası,kaynak bulunamadı,"ekimden ~5 ay sonra hasat",https://www.ekonomim.com/sektorler/tarim/osmaniye-bu-yil-52-bin-ton-yer-fistigi-uretimi-bekliyor-haberi-843576,Ekonomim (haber; il müdürü alıntısı),"Yer fıstığı ekimi nisan ayının 10'u gibi başlar, 5 ay beklendikten sonra eylül ayının ortası gibi hasat edilir. (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
80,Osmaniye,Yerfıstığı,ana ürün,kaynak bulunamadı,10 Mayıs,kaynak bulunamadı,kaynak bulunamadı,,https://www.karar.com/ciftci-bu-yildan-umitli-458237,Karar (haber),"Üreticilerimiz fıstık ekimine başladı, ekim 10 Mayıs'a kadar sürecek. (arama özeti)",2026-12-10,haber,arama_ozeti_dogrulanmadi
80,Osmaniye,Yerfıstığı,ana/ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı (10.09.2024 Cevdetiye'de hasat programı),kaynak bulunamadı,"100.000 da, 47 bin t beklenen rekolte (2024)",https://osmaniye.tarimorman.gov.tr/Haber/1107/%E2%80%8Bcografi-Isaretli-Ve-Ab-Tescilli-Osmaniye-Yer-Fistiginin-Hasat-Programi-Yapildi,Osmaniye İl Tarım ve Orman Müdürlüğü,"Osmaniye merkeze bağlı Cevdetiye Kasabasında yer fıstığı hasat programı gerçekleştirildi.",2026-12-09,resmi,belgeden_dogrulandi
80,Osmaniye,"Yerfıstığı I./II. ürün, mısır I./II. ürün, soya I./II. ürün, buğday sulu/kuru, ayçiçeği",alan tablosu,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"da: yerfıstığı I 63.990 / II 61.787; mısır I 320.139 / II 29.002; soya I 6.300 / II 19.418; buğday sulu 115.891 / kuru 227.180",https://osmaniye.tarimorman.gov.tr/Belgeler/2026%20Ilk%206%20Ay%20Brifing%20(1).docx,Osmaniye İl Tarım ve Orman Müdürlüğü (2026 İlk 6 Ay Brifing),"Yerfıstığı (I. Ürün) ... 63990 | Yerfıstığı (II. Ürün) ... 61787 | İlimizde biçerdöverle Buğday ve Arpa hasadı tamamlanmış olup",2026-12-10,resmi,belgeden_dogrulandi
80,Osmaniye,Pamuk,yazlık,Mart sonu,Nisan ortası,kaynak bulunamadı,kaynak bulunamadı,"Çukurova bölgesi genel penceresi (Osmaniye'ye özgü değil)",https://acikders.ankara.edu.tr/mod/resource/view.php?id=50659,Ankara Üniv. ders notu (arama özeti),"Çukurova bölgesinde Mart sonu-Nisan ortası",2026-12-10,akademik,arama_ozeti_dogrulanmadi
```
Not: dogrulama sütununda istenen iki değere ek olarak "erisilemedi" kullanıldı; bu, kaynağın resmi olduğu ama dosyanın indirilemediği satırları gösterir. Çok yıllık bahçe ürünlerinde (limon, muz) ekim sütunları "-" olarak bırakıldı.
