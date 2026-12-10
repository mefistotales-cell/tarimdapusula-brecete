# Doğu Karadeniz (8 Artvin, 28 Giresun, 29 Gümüşhane, 52 Ordu, 53 Rize, 61 Trabzon, 69 Bayburt) ekim/dikim ve hasat takvimi

> **Yöntem ve doğrulama durumu (önce okuyun)**
> - WebFetch bu oturumda Türk hostlarını çözemedi. Kaynak belgeler bu yüzden Bash `curl` (proxy üzerinden) ile indirildi; metinler `pdftotext`, HTML etiket temizleme veya docx XML ile çıkarıldı.
> - **"belgeden_dogrulandi"** işaretli tüm satırların alıntısı, indirilen belgenin metninden birebir kopyalandı.
> - **"arama_ozeti_dogrulanmadi"** işaretli satırlar yalnızca WebSearch özetinden geliyor. Bunlar haber, YouTube veya erişilemeyen sayfalardır.
> - Kullanıcı isteği üzerine bu satırlar da CSV'de tutuldu. Tarihleri olduğu gibi alındı; hiçbir tarih tahmin edilmedi.
> - **401 UNAUTHORIZED verenler:**
>   - bayburt.tarimorman.gov.tr altındaki tüm `/BelgelerArsiv/` PDF'leri: 2012–2025 çalışma raporları, 2025 faaliyet raporu, bayburt.pdf.
>   - artvin.tarimorman.gov.tr `/BelgelerArsiv/{ay}.pdf`: Artvin aylık tarım takvimi, 12 dosya.
>   - gumushane `/BelgelerArsiv/2025/Brifing_20xx.pdf`.
>   - arastirma.tarimorman.gov.tr/findik `HasatHarman.pdf` (PageNotFound).
> - reddit.com arama aracına kapalı (400 hatası). YouTube araması çalıştı.

## 1. Her ilde ana ürünler hangileri (resmi kaynağa göre, alan/üretim)?

### Özet
Altı il için il müdürlüğünün kendi tablosu okundu: Ordu, Giresun, Rize ve Artvin'de 2025 faaliyet raporları, Trabzon'da TÜİK kaynaklı "Bitkisel Üretim" sayfası, Gümüşhane'de 2025 faaliyet raporu. Bayburt'un raporlarına erişilemedi; Bayburt için yalnızca arama özetinden gelen rakamlar var.

Kıyı illerinde fındık ve çay baskın; tarla bitkilerinde mısır, fasulye ve patates öne çıkıyor. İç kesimdeki Gümüşhane ve Bayburt'ta buğday, arpa, yem bitkileri, kuru fasulye ve patates önde.

### Kaynaklı bulgular
- **Ordu (2025 Faaliyet Raporu, doğrulandı):**
  - Fındık "ilimiz tarım alanlarının %87'sini oluşturan" üründür. Tarla tarımı yaklaşık "%9'luk (241.000 da)" dilimde yapılıyor.
  - Kuşak farkı: "Sahil ve Orta Kuşak bölgelerde ... 'karışık ekim' (polikültür) metoduyla üretim yapılmaktadır. Mısır, fasulye ve patates bu kuşağın temel ürünleridir. Yüksek Rakımlı bölgelerde (Akkuş, Mesudiye, Korgan, Gölköy): Patates ve hububat üretimi ağırlıktadır."
  - 2025 alanları (Tablo 8): mısır 58.856 da, buğday 42.125 da, arpa 19.950 da, patates 18.311 da, kuru fasulye 11.750 da.
  - Coğrafi işaretli ürünler: Akkuş Şeker Fasulyesi ve Gürgentepe Çoban Fasulyesi.
  - Kaynak: [Ordu İl TOM 2025 Faaliyet Raporu](https://ordu.tarimorman.gov.tr/Belgeler/Koordinasyon/Ordu%20Tarim%20ve%20Orman%20Il%20Mudurlugu%202025%20Yili%20Faaliyet%20Raporu%20G%C3%BCncel.pdf)
- **Giresun (2025 Faaliyet Raporu, doğrulandı):**
  - Tarla bitkileri, 2025 (Tablo 8): buğday 70.053 da, arpa 61.458 da, mısır 17.437 da, patates 2.823 da.
  - Meyve, 2025 (Tablo 9): fındık 1.177.290 da (65.735 t), çay 16.650 da, kivi 680 da.
  - Sebze, 2025 (Tablo 10): karalahana 7.766 da, fasulye 7.158 da.
  - Kaynak: [Giresun 2025 Faaliyet Raporu](https://giresun.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler%20%C5%9Eube%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC/GIRESUN-2025_FAALIYET_RAPORU(1)(2).pdf)
- **Trabzon (il sitesi "Bitkisel Üretim" sayfası, kaynak TÜİK, doğrulandı):**
  - 2024 tarla bitkileri: dane mısır 72.392 da, patates 25.998 da, kuru fasulye 7.426 da.
  - 2024 meyve: fındık 652.399 da, çay 170.004 da, kivi 1.039 da.
  - Sebze: taze fasulye 6.353 da, kara lahana 5.477 da.
  - Sayfadan alıntı: "Toplam tarım arazisinin % 60'ında fındık ve %15'inde çay tarımı yapılmaktadır."
  - Kaynak: [trabzon.tarimorman.gov.tr/Menu/53/Bitkisel-Uretim](https://trabzon.tarimorman.gov.tr/Menu/53/Bitkisel-Uretim)
- **Rize (2025 Faaliyet Raporu, docx, doğrulandı):**
  - Rapordan alıntı: "Rize'de tarımsal üretim, başta çay olmak üzere kivi, fındık, mısır ve çeşitli sebze-meyve türleri ile şekillenmektedir."
  - 2025 alanları: yaş çay 530.831 da (880.032 t), fındık 17.350 da, kivi 2.809 da, dane mısır 1.827 da, kuru fasulye 98 da, patates 48 da.
  - Kaynak: [Rize 2025 İl Faaliyet Raporu](https://rize.tarimorman.gov.tr/Belgeler/2026%20FAAL%C4%B0YET%20K%C4%B0TABI/2025%20KITAP%20-%20Il%20Faaliyet%20Raporu.docx)
- **Artvin (2025 idari Faaliyet Raporu, docx, doğrulandı):**
  - Tarla bitkileri, 2024: mısır 10.493 da, patates 4.980 da, arpa 2.270 da, kuru fasulye 2.129 da.
  - Meyve tablosu: çay 91.928/92.474, fındık 80.532/80.848, kivi 218/204.
  - **Uyarı:** Meyve tablosunun sütun başlığı "Üretim (Ton) | Meyvelik Alanı (da)" sırasında. Değerler ise büyüklük olarak tersini düşündürüyor (çay için 92.474 da ve 152.726 t daha makul). Hangisinin doğru olduğu belirsiz; değerler kaynakta yazdığı gibi bırakıldı.
  - Sebze: taze fasulye 3.181 da.
  - Kaynak: [Artvin 2025 idari Faaliyet Raporu](https://artvin.tarimorman.gov.tr/Belgeler/2025%20Y%C4%B1l%C4%B1%20idari%20Faaliyet%20Raporu.docx)
- **Gümüşhane (2025 Faaliyet Raporu, doğrulandı):**
  - Tarla bitkileri, 2024 (Tablo 8): çayır otu 274.498 da, buğday 223.89[0] da, arpa 71.517 da, yonca 47.585 da, kuru fasulye 18.175 da, şeker pancarı 17.43[0] da, patates 8.13[0] da.
  - Meyve sıralaması: "ilk beş meyve çeşidimiz ceviz, elma, armut, dut, vişnedir". Fındık 8.24[0] da.
  - Sebze: taze fasulye 2.783 da.
  - Kaynak: [Gümüşhane 2025 Faaliyet Raporu](https://gumushane.tarimorman.gov.tr/Belgeler/2025/2025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu%20.pdf)
- **Bayburt (doğrulanmadı, arama özeti):**
  - 2025 faaliyet raporunda buğday ve arpa en geniş alanlı ürünler: buğday 64.792 t, arpa 22.248 t (2025).
  - 2014 raporunda patates 9.760 da.
  - Havza listesi: "Bayburt-Merkez Arpa, Buğday, Çavdar, Kuru Fasulye, Mercimek, Tritikale, Yem Bitkileri, Patates".
  - Kaynaklar: [Bayburt 2025 Faaliyet Raporu (401)](https://bayburt.tarimorman.gov.tr/BelgelerArsiv/FAAL%C4%B0YET%20RAPORLARI/Il%20Faaliyet%20Raporu%202025.pdf); [3190 sayılı CK](https://www.tarimorman.gov.tr/BUGEM/Belgeler/Tar%C4%B1m%20Havzalar%C4%B1/20.5.3190.pdf)
- **Çayın iller arası dağılımı (doğrulanmadı, arama özeti):** Rize %64, Trabzon %23, Artvin %11, Giresun %2. — [trabzon.tarimorman.gov.tr Haber/553](https://trabzon.tarimorman.gov.tr/Haber/553/Cumhurbaskani-Erdogandan-Cay-Ureticilerine-Mujde)

### Çıkarımlar
- Kıyı illerinde yıllık tarla alanı çok küçük. Rize'de tarla bitkileri toplamı 1.998 da, Artvin'de yaklaşık 33.500 da. Bu illerde takvim açısından fındık ve çay, ayrıca Ordu, Giresun ve Rize'de kivi belirleyici.

### Boşluklar
- Bayburt'un güncel resmi tablosu okunamadı (BelgelerArsiv 401).

## 2. İl × ürün ekim/dikim ve hasat pencereleri

### Özet
**Belgeden doğrulanmış takvimler:**
- **Bayburt İl TOM 2024-2025 Tarım Takvimi (aylık):**
  - Yazlık buğday/arpa ekimi Mart'ta başlıyor, Nisan'da tamamlanıyor.
  - Güzlük hububat ekimi Eylül/Ekim.
  - Hububat hasadı Ağustos'ta başlıyor.
  - Şeker pancarı Mayıs'ta ekiliyor, Ekim–Kasım'da sökülüyor.
  - Patates, lahana, kuru soğan, turp ve havuç sökümleri Kasım'da tamamlanıyor.
- **Fındık hasat başlangıçları (il müdürlüklerinin komisyon kararları):**
  - Trabzon: 2015, 2022, 2024.
  - Ordu: 2014, 2016, 2023.
  - Giresun: 2020, 2022, 2024, 2025.
- **Kivi:**
  - Giresun: "Kasım ayı başı ile ortası arasında".
  - Ordu: "genelde Kasım ayının bir veya ikinci haftasında"; 2024'te "Kasım ayının ilk haftası itibarı ile" hasat başladı.
- **Çay:** TEPGE 2025 ulusal raporu: "Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir."

**Hiç tarih bulunamayanlar:**
- Kıyı illerinde (Artvin, Giresun, Ordu, Rize, Trabzon) mısır, fasulye ve patates için ekim veya hasat tarihi yok.
- Gümüşhane'de hiçbir ürün için tarih yok.

### Kaynaklı bulgular — Bayburt Tarım Takvimi (doğrulandı)
Kaynak: [2024-2025 TARIM TAKVİMİ.pdf](https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf). Belge 9 sayfa, aylık "TARLA BİTKİLERİ / SEBZECİLİK / MEKANİZASYON" başlıklarından oluşuyor.

- **Mart:** "Buğday ve arpa yazlık ekimleri başlar."
- **Nisan:**
  - "Buğday arpa yazlık ekimleri tamamlanır. Kışlık hububatta nitratlı gübrelemenin birincisi yapılır. Mercimek nohut ekimi yapılır."
  - Sebzecilik: "Domates, biber, patlıcan gibi yazlık sebzelerin tohumlarının ekimine başlanır" (sera içinde fide için).
- **Mayıs:**
  - "Şekerpancarı ekim işleri yapılır. Ayçiçeği, kuru soğan ekimi gerçekleştirilir."
  - Sebze: "fide ve tohum yatağı hazırlanır, fideler dikilir."
  - Mekanizasyon: "Arpa, şeker pancarı, ayçiçeği ve yazlık buğday ekimleri tamamlanır".
  - **Çelişki:** Bu cümle Haziran'da birebir tekrar ediyor ve Nisan'daki "tamamlanır" ifadesiyle çelişiyor. İkisi de kaynakta yazıldığı haliyle bırakıldı.
- **Haziran:** "Sebzelerde hasat işlemi yapılır."
- **Temmuz:** Sebzelerde hasat sürüyor.
- **Ağustos:**
  - "Hububat ve diğer tarla bitkilerinin hasadı başlanır. Harman işleri yürütülür."
  - Sebze: "Hasat ay boyunca devam eder."
- **Eylül:** "Hububatta ekim başlar ve hasat harman işleri yürütülür."
- **Ekim:**
  - "Güzlük hububat ekimi başlar ve ay boyunca devam eder ... Şekerpancarı sökümü başlar."
  - Sebze: "Sebzelerin son hasadı başlar."
- **Kasım:**
  - Sebzecilik: "Lahana, patates, kuru soğan, turp, havuç sökümleri tamamlanır."
  - Tarla: "Pancar sökümü tamamlanır."
- **Ocak–Şubat:** "Toprağın karla kaplı olması nedeniyle tarla şartlarında yapılacak işlem yoktur."
- **Eksik:** Takvimde patatesin dikim zamanı yok. Kuru fasulye için hiçbir satır yok.

### Kaynaklı bulgular — Fındık hasat başlangıcı (il müdürlüğü komisyon kararları, doğrulandı)
**Trabzon**
- 2024 (yayın 26.07.2024): "Sahil kesiminde (0-250 metre arası rakım) 10/08/2024 Orta Kesiminde (251-500 metre arası rakım) 17/08/2024 Yüksek kesiminde (500 metre ve üzeri rakım) 24/08/2024 tarihlerinde fındık hasadının yapılması kararlaştırılmıştır." — [trabzon Detay 873](https://trabzon.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=79f2f663-7aec-4bc1-b40a-56e75866bfb3&TermId=edd3ebad-7b98-490d-a10a-55785a9924e2&UrlSuffix=873/Trabzon-Ili-2024-Yili-Icin-Findik-Hasat-Tarihine-Iliskin-Karar-Alindi). Aynı tarihler [Haber/878](https://trabzon.tarimorman.gov.tr/Haber/878/Findik-Yetistiriciliginde-Hasat-Ne-Zaman-Yapilmali-Ve-Uygun-Hasat-Kriterleri) sayfasında da geçiyor.
- 2022 (yayın 27.07.2022): "0-250 rakımın hasat tarihinin 13 Ağustos, 250-500 rakımın hasat tarihinin 18 Ağustos, 500 rakım ve üzerinin hasat tarihinin ise 25 Ağustos olduğu tespit edildi." — [Haber/669](https://trabzon.tarimorman.gov.tr/Haber/669/Ilimizde-Findik-Hasat-Tarihleri-Belirlendi)
- 2015 (komisyon toplantısı 29.07.2015): "Sahil Kesiminde (0-250 metre arası rakım) : 07.08.2015 Orta Kesiminde (250-500 metre arası rakım) : 14.08.2015 Yüksek Kesiminde (500 metre ve üzeri rakım) : 21.08.2015". — [Haber/106](https://trabzon.tarimorman.gov.tr/Haber/106/Findik-Toplama-Tarihleri-Belirlendi)

**Ordu**
- 2023 (yayın 7.08.2023): "Sahil Kesim için 12.08.2023 Orta Kesim için 17.08.2023 Yüksek Kesim için 25.08.2023' dir." — [Haber/1375](https://ordu.tarimorman.gov.tr/Haber/1375/Findikta-Verim-Ve-Kalite-Icin-Erken-Hasattan-Kacinalim)
- 2016 (yayın 22.07.2016): "Sahil kesim (0-250 rakım) : 02/08/2016 Orta kesim (250-500 rakım) : 08/08/2016 Yüksek kesim (500 fakım ve üzeri) : 15/08/2016". İhracat izni "Her kol için belirlenen hasat tarihinden 7(yedi) gün sonra". — [Haber/517](https://ordu.tarimorman.gov.tr/Haber/517/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi)
- 2014 (yayın 24.07.2014): "Sahil kesimi (0-250 metre arası rakım) : 01/08/2014 Orta kesim (250-500 metre arası rakım) : 06/08/2014 Yüksek kesim (500 metre ve üzeri rakım) : 13/08/2014". — [Haber/92](https://ordu.tarimorman.gov.tr/Haber/92/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi)
- Ordu Haber/1375'te hasat olgunluk ölçütleri de var: "Zurufların (yeşil kabuğun) iyice sararıp kızarmaları ... dalların sallandığı zaman meyvelerin ¾'ünün daldan dökülmesi".

**Giresun**
- 2025 (yayın 29.07.2025): "Sahil kol (rakım 0-250 m) : 3 Ağustos, Orta kol (rakım 250-500 m) : 9 Ağustos, Yüksek kol (rakım 500 m üzeri) : 15 Ağustos'tan itibaren başlayacaktır." — [Duyuru/589](https://giresun.tarimorman.gov.tr/Duyuru/589/Findik-Ureticilerimizin-Dikkatine-_2025-Yili-Icin-Belirlenen-Hasat-Zamani_)
  - **Düzeltme:** İlk taslakta NTV haberindeki "3 Ağustos" tarihinin yılı belirsiz görünüyordu. Bu sayfayla 2025'e ait olduğu doğrulandı.
- 2024 (yayın 25.07.2024): "Sahil Kol (rakım 0-250 m) : 4 Ağustos, Orta Kol (rakım 250-500 m) : 10 Ağustos, Yüksek Kol (rakım 500 m üzeri) : 17 Ağustos'tan itibaren". — [Duyuru OgeId=526](https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?OgeId=526&Liste=Duyuru)
- 2022 (yayın 29.07.2022): "Sahil Kol (0-250 m) 14 Ağustos, Orta Kol (250-500 m) 21 Ağustos ve Yüksek Kol (500 m üzeri) 26 Ağustos'tan itibaren". — [Duyuru/393](https://giresun.tarimorman.gov.tr/Duyuru/393/Giresun-Ilimizde-2022-Yili-Findik-Hasat-Zamani)
- 2020 (yayın 25.07.2020): "Sahil kesiminde (0-250 m) : 8 Ağustos 2020 Orta kesimde (251-500 m) : 13 Ağustos 2020 Yüksek kesimde (500 m üzeri) : 20 Ağustos 2020". — [Duyuru/275](https://giresun.tarimorman.gov.tr/Duyuru/275/Giresun-Merkez-Ve-Ilceleri-Findik-Hasat-Tarihleri-Belli-Oldu)
- İlgili 2026 duyurusu hasat değil külleme ilaçlaması hakkında: "Sahil kolda 13 Mayıs 2026, Orta kolda 16 Mayıs 2026, Yüksek kolda 19 Mayıs 2026". Rakım kuşağı sisteminin hasat dışında da kullanıldığını gösteriyor. — [Haber/941](https://giresun.tarimorman.gov.tr/Haber/941/Findik-Yetistiricilerine-Duyuru)

### Kaynaklı bulgular — Fındık (haber ve video, doğrulanmadı)
- **Trabzon:**
  - 2026: 8, 15 ve 24 Ağustos (0-250 / 251-500 / ≥500 m). — [gzt.com](https://www.gzt.com/ekonomi/findik-hasadi-ne-zaman-basliyor-trabzonda-2026-findik-hasadi-tarihleri-aciklandi-4245328)
  - 2025: 3, 8 ve 14 Ağustos. — [gzt.com](https://www.gzt.com/gundem/findik-ureticilerine-kritik-uyari-sakin-acele-etmeyin-bir-yillik-emeginiz-heba-olmasin-4245264)
  - Yılı belirsiz bir habere göre "500-750 metre için 15 Ağustos" (arama özeti). Bu kaynakta kuşak sınırı 500-750 m olarak farklı veriliyor.
- **Ordu:**
  - 2026: 10, 17 ve 24 Ağustos; ihraç 15, 22 ve 29 Ağustos. — [haberler.com](https://www.haberler.com/ekonomi/ordu-da-findik-hasat-tarihleri-aciklandi-sahil-20116943-haberi/)
  - 2025: 4, 11 ve 18 Ağustos. — [dunya.com](https://www.dunya.com/ekonomi/findik-toplama-tarihleri-aciklandi-zirai-don-kaynakli-rekolte-kaybinin-ardindan-erken-hasat-uyarisi-haberi-787263)
- **Giresun 2026:** 8, 15 ve 22 Ağustos (Ziraat Odası açıklaması). — [dunya.com](https://www.dunya.com/ekonomi/giresunda-findik-hasadi-icin-tarih-belli-oldu-haberi-833982); [halktv.com.tr](https://halktv.com.tr/turkiye/findik-icin-kritik-tarih-o-gune-isaret-etti-1045332h)
- **YouTube:**
  - "Giresun'da fındık hasat tarihleri belirlendi": sahil 12, orta 17, yüksek 24 Ağustos. Video yaklaşık 3 yıl önce yayımlanmış; yılı belirsiz. — [youtube NGvfoJbrG0Y](https://www.youtube.com/watch?v=NGvfoJbrG0Y)
  - Ordu: bir videoda "sahil kesimi için 13 Ağustos", başka bir videoda "6 Ağustos olarak belirlenen" tarih geçiyor; yılları belirsiz. — [youtube ONi5cze5OHU](https://www.youtube.com/watch?v=ONi5cze5OHU), [youtube w7lYgXitDkk](https://www.youtube.com/watch?v=w7lYgXitDkk)
- **Artvin, Rize, Gümüşhane:** Fındık hasat tarihi kaynağı bulunamadı. Bu illerin il sitelerinde komisyon kararı görülmedi.

### Kaynaklı bulgular — Çay
- **TEPGE Çay Ürün Raporu 2025 (doğrulandı):** "Türkiye'de çay Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir." — [TEPGE 2025-414](https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf)
- **Artvin İl TOM (doğrulandı, yayın yılı 2014):** "çay hasadının başlamasıyla ... 3 dönem süren hasat süresince denetimlere devam edilmektedir." Haberde ay belirtilmemiş. — [artvin Haber/116](https://artvin.tarimorman.gov.tr/Haber/116/Cay-Hasadi-Basladi-Cay-Fabrikalari-Denetlendi)
- **ÇAYKUR 2026 (haber, doğrulanmadı):**
  - Sezon 20 Mayıs – 25 Ekim. — [rizedeyiz.com](https://www.rizedeyiz.com/caykur-2026-yilinda-kac-ton-yas-cay-alimi-yapti)
  - 2. sürgün 8 Temmuz – 28 Ağustos. — [mevzurize.com](https://www.mevzurize.com/ekonomi/caykur-ikinci-surgunu-tamamladi-ucuncu-surgun-icin-tarih-aciklandi/71073)
  - 3. sürgün 1 Eylül'den itibaren. — [trabzonhabermerkezi.com](https://www.trabzonhabermerkezi.com/caykur-3-surgun-alimlarina-ne-zaman-baslayacak-tarih-aciklandi-3656845)
  - 1. sürgün soğuk nedeniyle yaklaşık 10-12 gün gecikti. — [dha.com.tr](https://www.dha.com.tr/foto-galeri/ilk-surgun-gecikti-cay-ureticisi-10-gun-sonra-hasada-basladi-2877442)
- **YouTube (doğrulanmadı):**
  - "2025 Yaş Çay Alımı Başlangıç Tarihi Belli Oldu": arama özetine göre 2025 kampanyası 15 Mayıs 2025'te başlıyor. — [youtube WkfJh-AiB_4](https://www.youtube.com/watch?v=WkfJh-AiB_4)
  - "ÇAYKUR Genel Müdürü Alim: 10-20 Mayıs Tarihleri Arasında Yaş Çay Sezonunu Açacağız". Hangi yıla ait olduğu belirsiz. — [youtube AdlShSWFT98](https://www.youtube.com/watch?v=AdlShSWFT98)
- **Ticari blog (doğrulanmadı, ÇAYKUR kurs notuna atıfla):** 1. sürgün Mayıs-Haziran, 3. sürgün Eylül-Ekim. — [caysafilizcay.com](https://www.caysafilizcay.com/mayis-cayi)

### Kaynaklı bulgular — Kivi (doğrulandı)
- **Giresun:** "Kivi meyvesi bölgemizde her yıl Kasım ayı başı ile ortası arasında hasat edilmektedir." Ölçüt: "SÇKM değeri refraktometrede 6,5-7 aralığında görüldüğünde hasat zamanı gelmiş demektir". — [giresun Detay 620](https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=16f240ef-b1ab-4dad-baf4-0f0e0bae6e34&TermId=8eba1cb5-9955-461f-8f14-a8b16674fa4b&UrlSuffix=620/Kivide-Hasat-Uyarisi)
  - **Düzeltme:** İlk taslakta "Kasım ayının ilk yarısı" yazıyordu; sayfadaki asıl ifade yukarıdaki gibi.
- **Ordu, genel dönem:** "İlimizde kivi hasadı iklim şartlarına göre genelde Kasım ayının bir veya ikinci haftasında olmaktadır". SÇKM ölçütü "% 6,5 ile 7,5 arasında". — [ordu Detay 1204](https://ordu.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=8c4aec0f-8638-4eb8-a5b4-5a03b38e5b96&TermId=516cff23-7eff-45a1-8cf5-fe055d4fe1b4&UrlSuffix=1204/Erken-Hasat-Ordu-Kivisinin-Marka-Degerine-Zarar-Verir-Erken-Hasattan-Kacinalim)
- **Ordu, 2024 (yayın 6.11.2024):** "'Ordu Kivisi'nde hasat Kasım ayının ilk haftası itibarı ile ... gerçekleştirildi". Bu sayfada SÇKM "% 6,5 ile 7,0 arasında" olarak veriliyor; aynı müdürlüğün iki sayfası farklı üst sınır veriyor. — [ordu Haber/1490](https://ordu.tarimorman.gov.tr/Haber/1490/Cografi-Isaretli-Ordu-Kivisinde-Hasat-Basladi)
- **Ordu 2025 (haber, doğrulanmadı):** "Ordu'da kivi hasadı 11 Kasım'da başlıyor". — [unyekent.com](https://www.unyekent.com/haber/orduda_kivi_hasadi_11_kasimda_basliyor-63575.html)
- **Rize (haber, doğrulanmadı):** SÇKM "6.5-7 aralığında" olmalı; tarih verilmemiş. — [olay53.com](https://www.olay53.com/haber/rizede-kivi-hasadi-basladi-kalite-icin-kritik-kurallar-vurgulandi-1516695.htm)

### Kaynaklı bulgular — Diğer (doğrulanmadı)
- **Bayburt patates:** Çayıryolu köyünde "hasat sona yaklaşırken" yaklaşık 1.500 da alanda yaklaşık 7 bin ton ürün bekleniyor. Haber tarihi görünmüyor. — [mynet](https://finans.mynet.com/haber/detay/kobi/iran-dan-turist-izni-ile-gelip-calisiyorlar-oyle-bir-sorun-var-ki-uretim-durabilir/521460/); [benguturk](https://www.benguturk.com/ekonomi/bayburtta-patates-hasadi-yuz-guldurdu-242798h)
- **Mısır, ulusal (TTAE):** ekim "Nisan ayının 25'inden sonra" başlar, "Mayıs ayının ilk haftası sonuna ... II. haftası ortalarına kadar" bitirilir. Bölgeye özgü değil. — [TTAE SayfaId=89](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=89)
- **Patates ve fasulye ekimi (genel YouTube videoları):** Bölgeye özgü değil; CSV'ye eklenmedi. — [youtube -9mySj75h74](https://www.youtube.com/watch?v=-9mySj75h74)

### Çıkarımlar
- Resmi fındık kararlarında hasat başlangıcı her yıl 1 Ağustos ile 26 Ağustos arasında. Kuşaklar arası fark yaklaşık 5-8 gün.
- Kuşak sınırları resmi sayfalarda tutarlı: 0-250 m, 250-500 m ve 500 m üzeri.
- Hiçbir kaynak hasat **bitiş** tarihi vermiyor.

### Boşluklar
- Kıyı illerinde mısır, fasulye, patates ve sebzelerin ekim/hasat tarihleri bulunamadı. Artvin'in aylık takvim PDF'leri 401 verdi; içerikleri bilinmiyor.
- Gümüşhane için hiçbir takvim bulunamadı. Brifing PDF'leri 401 verdi.
- Bayburt takviminde patatesin dikim zamanı ve kuru fasulye yok.
- Fındık için 2025 ve 2026 resmi kararları yalnızca Giresun 2025 için bulundu. Ordu ve Trabzon'un 2025-2026 kararları il sitelerinde bulunamadı.

## 3. İlçe veya rakım farkları belirtilmiş mi?

### Özet
Evet:
- **Fındık:** Üç rakım kolu var (0-250, 250-500, >500 m). Trabzon, Ordu ve Giresun'da resmi.
- **Ordu tarla tarımı:** Sahil ve orta kuşakta mısır, fasulye ve patates polikültürü; yüksek rakımlı Akkuş, Mesudiye, Korgan ve Gölköy'de patates ve hububat.
- **Bayburt:** Takvimde ilçe ayrımı yok.

### Kaynaklı bulgular
- Ordu kuşak ve ilçe ifadesi (doğrulandı). — [Ordu 2025 Faaliyet Raporu](https://ordu.tarimorman.gov.tr/Belgeler/Koordinasyon/Ordu%20Tarim%20ve%20Orman%20Il%20Mudurlugu%202025%20Yili%20Faaliyet%20Raporu%20G%C3%BCncel.pdf)
- Trabzon, Ordu ve Giresun fındık kuşakları (doğrulandı). Kaynaklar Bölüm 2'deki URL'ler.
- Giresun il raporunda: "Meyvecilik daha ılıman ve rakımın düşük olduğu kuzey ilçelerinde"; sebze için "Daha ılıman ve rakımın düşük olduğu kuzey ilçelerinde örtü altı yetiştiricilikle birlikte sebze tarımı daha yoğun yapılmaktadır" (doğrulandı). — [Giresun 2025 Faaliyet Raporu](https://giresun.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler%20%C5%9Eube%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC/GIRESUN-2025_FAALIYET_RAPORU(1)(2).pdf)

### Boşluklar
- Yaylalara özgü ekim tarihi hiçbir ilde bulunamadı.

---

### CSV (erisim_tarihi 2026-12-09)

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi,kaynak_turu,dogrulama
69,Bayburt,buğday (yazlık),ekim,Mart,Nisan (Mekanizasyon bölümü: Mayıs/Haziran'da tamamlanır),,,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Mart: Buğday ve arpa yazlık ekimleri başlar. / Nisan: Buğday arpa yazlık ekimleri tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,arpa (yazlık),ekim,Mart,Nisan (Mekanizasyon bölümü: Mayıs/Haziran'da tamamlanır),,,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Mayıs (Mekanizasyon): Arpa, şeker pancarı, ayçiçeği ve yazlık buğday ekimleri tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,hububat (güzlük buğday/arpa),ekim,Eylül,Ekim (ay boyunca),,,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Eylül: Hububatta ekim başlar ... / Ekim: Güzlük hububat ekimi başlar ve ay boyunca devam eder",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,hububat,hasat,,,Ağustos,Eylül (hasat harman sürer),il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Ağustos: Hububat ve diğer tarla bitkilerinin hasadı başlanır. / Eylül: ... hasat harman işleri yürütülür.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,mercimek,ekim,Nisan,Nisan,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Nisan: Mercimek nohut ekimi yapılır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,nohut,ekim,Nisan,Nisan,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Nisan: Mercimek nohut ekimi yapılır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,şeker pancarı,ekim+söküm,Mayıs,Mayıs (Mekanizasyon: Haziran'da tamamlanır),Ekim,Kasım,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Mayıs: Şekerpancarı ekim işleri yapılır. / Ekim: Şekerpancarı sökümü başlar. / Kasım: Pancar sökümü tamamlanır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,ayçiçeği,ekim,Mayıs,Mayıs (Mekanizasyon: Haziran'da tamamlanır),kaynak bulunamadı,kaynak bulunamadı,il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Mayıs: Ayçiçeği, kuru soğan ekimi gerçekleştirilir.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,kuru soğan,ekim+söküm,Mayıs,Mayıs,kaynak bulunamadı,Kasım (söküm tamamlanır),il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Mayıs: Ayçiçeği, kuru soğan ekimi gerçekleştirilir. / Kasım: Lahana, patates, kuru soğan, turp, havuç sökümleri tamamlanır",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,patates,dikim+söküm,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Kasım (söküm tamamlanır),il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Kasım: Lahana, patates, kuru soğan, turp, havuç sökümleri tamamlanır ve pazara sevki yapılır.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,lahana/turp/havuç,söküm,,,kaynak bulunamadı,Kasım (söküm tamamlanır),il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Kasım: Lahana, patates, kuru soğan, turp, havuç sökümleri tamamlanır",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,yazlık sebze (domates/biber/patlıcan),fide tohum ekimi (sera) + tarlaya dikim + hasat,Nisan (serada tohum),Mayıs (fide dikimi),Haziran,Ekim (son hasat başlar),il geneli,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,"Nisan: Domates, biber, patlıcan gibi yazlık sebzelerin tohumlarının ekimine başlanır. / Mayıs: ... fideler dikilir. / Haziran: Sebzelerde hasat işlemi yapılır. / Ekim: Sebzelerin son hasadı başlar.",2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,kuru fasulye,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,takvimde geçmiyor,https://bayburt.tarimorman.gov.tr/Lists/SolMenu/Attachments/44/2024-2025%20TARIM%20TAKV%c4%b0M%c4%b0.pdf,Bayburt İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
69,Bayburt,patates,hasat (haber; tarih yok),,,kaynak bulunamadı,kaynak bulunamadı,Merkez/Çayıryolu köyü,https://finans.mynet.com/haber/detay/kobi/iran-dan-turist-izni-ile-gelip-calisiyorlar-oyle-bir-sorun-var-ki-uretim-durabilir/521460/,mynet (haber),"hasat sona yaklaşırken ... yaklaşık 1.500 dekar alanda patates",2026-12-09,haber,arama_ozeti_dogrulanmadi
29,Gümüşhane,buğday/arpa/kuru fasulye/patates/şeker pancarı/elma/ceviz,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,faaliyet raporunda tarih yok,https://gumushane.tarimorman.gov.tr/Belgeler/2025/2025%20Y%C4%B1l%C4%B1%20Faaliyet%20Raporu%20.pdf,Gümüşhane İl Tarım ve Orman Müdürlüğü,"Elma, ceviz, patates, domates, fındık ürünleri için sürvey programı yürütülmüş",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2024,,,2024-08-10,kaynak bulunamadı,sahil 0-250 m,https://trabzon.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=79f2f663-7aec-4bc1-b40a-56e75866bfb3&TermId=edd3ebad-7b98-490d-a10a-55785a9924e2&UrlSuffix=873/Trabzon-Ili-2024-Yili-Icin-Findik-Hasat-Tarihine-Iliskin-Karar-Alindi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Sahil kesiminde (0-250 metre arası rakım) 10/08/2024",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2024,,,2024-08-17,kaynak bulunamadı,orta 251-500 m,https://trabzon.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=79f2f663-7aec-4bc1-b40a-56e75866bfb3&TermId=edd3ebad-7b98-490d-a10a-55785a9924e2&UrlSuffix=873/Trabzon-Ili-2024-Yili-Icin-Findik-Hasat-Tarihine-Iliskin-Karar-Alindi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Orta Kesiminde (251-500 metre arası rakım) 17/08/2024",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2024,,,2024-08-24,kaynak bulunamadı,yüksek ≥500 m,https://trabzon.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=79f2f663-7aec-4bc1-b40a-56e75866bfb3&TermId=edd3ebad-7b98-490d-a10a-55785a9924e2&UrlSuffix=873/Trabzon-Ili-2024-Yili-Icin-Findik-Hasat-Tarihine-Iliskin-Karar-Alindi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Yüksek kesiminde (500 metre ve üzeri rakım) 24/08/2024",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2022,,,2022-08-13,kaynak bulunamadı,0-250 m,https://trabzon.tarimorman.gov.tr/Haber/669/Ilimizde-Findik-Hasat-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü,"0-250 rakımın hasat tarihinin 13 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2022,,,2022-08-18,kaynak bulunamadı,250-500 m,https://trabzon.tarimorman.gov.tr/Haber/669/Ilimizde-Findik-Hasat-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü,"250-500 rakımın hasat tarihinin 18 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2022,,,2022-08-25,kaynak bulunamadı,≥500 m,https://trabzon.tarimorman.gov.tr/Haber/669/Ilimizde-Findik-Hasat-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü,"500 rakım ve üzerinin hasat tarihinin ise 25 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2015,,,2015-08-07,kaynak bulunamadı,sahil 0-250 m,https://trabzon.tarimorman.gov.tr/Haber/106/Findik-Toplama-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Sahil Kesiminde (0-250 metre arası rakım) : 07.08.2015",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2015,,,2015-08-14,kaynak bulunamadı,orta 250-500 m,https://trabzon.tarimorman.gov.tr/Haber/106/Findik-Toplama-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Orta Kesiminde (250-500 metre arası rakım) : 14.08.2015",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2015,,,2015-08-21,kaynak bulunamadı,yüksek ≥500 m,https://trabzon.tarimorman.gov.tr/Haber/106/Findik-Toplama-Tarihleri-Belirlendi,Trabzon İl Tarım ve Orman Müdürlüğü (komisyon),"Yüksek Kesiminde (500 metre ve üzeri rakım) : 21.08.2015",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,fındık,hasat_baslangic_2026,,,2026-08-08,kaynak bulunamadı,sahil 0-250 m,https://www.gzt.com/ekonomi/findik-hasadi-ne-zaman-basliyor-trabzonda-2026-findik-hasadi-tarihleri-aciklandi-4245328,gzt.com,"Sahil kesiminde (0-250 metre arası rakım) 8 Ağustos 2026",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,fındık,hasat_baslangic_2026,,,2026-08-15,kaynak bulunamadı,orta 251-500 m,https://www.gzt.com/ekonomi/findik-hasadi-ne-zaman-basliyor-trabzonda-2026-findik-hasadi-tarihleri-aciklandi-4245328,gzt.com,"orta kesiminde (251-500 metre arası rakım) 15 Ağustos 2026",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,fındık,hasat_baslangic_2026,,,2026-08-24,kaynak bulunamadı,yüksek ≥500 m,https://www.gzt.com/ekonomi/findik-hasadi-ne-zaman-basliyor-trabzonda-2026-findik-hasadi-tarihleri-aciklandi-4245328,gzt.com,"yüksek kesiminde (500 metre ve üzeri rakım) 24 Ağustos 2026",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,fındık,hasat_baslangic_2025,,,2025-08-03,kaynak bulunamadı,sahil ≤250 m,https://www.gzt.com/gundem/findik-ureticilerine-kritik-uyari-sakin-acele-etmeyin-bir-yillik-emeginiz-heba-olmasin-4245264,gzt.com / ntv.com.tr,"250 metre rakıma kadar olan sahil kesiminde 3 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,fındık,hasat_baslangic_2025,,,2025-08-08,kaynak bulunamadı,orta ≤500 m,https://www.gzt.com/gundem/findik-ureticilerine-kritik-uyari-sakin-acele-etmeyin-bir-yillik-emeginiz-heba-olmasin-4245264,gzt.com / ntv.com.tr,"500 metre rakıma kadar olan orta kesimde 8 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,fındık,hasat_baslangic_2025,,,2025-08-14,kaynak bulunamadı,yüksek ≥500 m,https://www.gzt.com/gundem/findik-ureticilerine-kritik-uyari-sakin-acele-etmeyin-bir-yillik-emeginiz-heba-olmasin-4245264,gzt.com / ntv.com.tr,"500 metre ve üzerinde rakıma sahip olan kesimlerde ise 14 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
61,Trabzon,çay,hasat_donemi (ulusal),,,Mayıs,Ekim,Türkiye geneli (3 sürgün),https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf,TEPGE (Tarım ve Orman Bakanlığı),"Türkiye'de çay Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
61,Trabzon,mısır/patates/kuru fasulye/kivi,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,yalnızca alan verisi var (TÜİK),https://trabzon.tarimorman.gov.tr/Menu/53/Bitkisel-Uretim,Trabzon İl TOM (TÜİK),"Toplam tarım arazisinin % 60'ında fındık ve %15'inde çay tarımı yapılmaktadır.",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2023,,,2023-08-12,kaynak bulunamadı,sahil kesim,https://ordu.tarimorman.gov.tr/Haber/1375/Findikta-Verim-Ve-Kalite-Icin-Erken-Hasattan-Kacinalim,Ordu İl Tarım ve Orman Müdürlüğü,"Sahil Kesim için 12.08.2023",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2023,,,2023-08-17,kaynak bulunamadı,orta kesim,https://ordu.tarimorman.gov.tr/Haber/1375/Findikta-Verim-Ve-Kalite-Icin-Erken-Hasattan-Kacinalim,Ordu İl Tarım ve Orman Müdürlüğü,"Orta Kesim için 17.08.2023",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2023,,,2023-08-25,kaynak bulunamadı,yüksek kesim,https://ordu.tarimorman.gov.tr/Haber/1375/Findikta-Verim-Ve-Kalite-Icin-Erken-Hasattan-Kacinalim,Ordu İl Tarım ve Orman Müdürlüğü,"Yüksek Kesim için 25.08.2023",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2016,,,2016-08-02,kaynak bulunamadı,sahil 0-250 m,https://ordu.tarimorman.gov.tr/Haber/517/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Sahil kesim (0-250 rakım) : 02/08/2016",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2016,,,2016-08-08,kaynak bulunamadı,orta 250-500 m,https://ordu.tarimorman.gov.tr/Haber/517/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Orta kesim (250-500 rakım) : 08/08/2016",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2016,,,2016-08-15,kaynak bulunamadı,yüksek ≥500 m,https://ordu.tarimorman.gov.tr/Haber/517/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Yüksek kesim (500 fakım ve üzeri) : 15/08/2016",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2014,,,2014-08-01,kaynak bulunamadı,sahil 0-250 m,https://ordu.tarimorman.gov.tr/Haber/92/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Sahil kesimi (0-250 metre arası rakım) : 01/08/2014",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2014,,,2014-08-06,kaynak bulunamadı,orta 250-500 m,https://ordu.tarimorman.gov.tr/Haber/92/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Orta kesim (250-500 metre arası rakım) : 06/08/2014",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2014,,,2014-08-13,kaynak bulunamadı,yüksek ≥500 m,https://ordu.tarimorman.gov.tr/Haber/92/Ilimizde-Findik-Hasat-Ve-Ihrac-Tarihleri-Belirlendi,Ordu İl Tarım ve Orman Müdürlüğü (komisyon),"Yüksek kesim (500 metre ve üzeri rakım) : 13/08/2014",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,fındık,hasat_baslangic_2026,,,2026-08-10,kaynak bulunamadı,sahil kesimi,https://www.haberler.com/ekonomi/ordu-da-findik-hasat-tarihleri-aciklandi-sahil-20116943-haberi/,haberler.com,"Ordu'da 2026 yılı fındık hasat tarihleri sahil kesiminde 10 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_2026,,,2026-08-17,kaynak bulunamadı,orta kesim,https://www.haberler.com/ekonomi/ordu-da-findik-hasat-tarihleri-aciklandi-sahil-20116943-haberi/,haberler.com,"orta kesimde 17 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_2026,,,2026-08-24,kaynak bulunamadı,yüksek kesimler,https://www.haberler.com/ekonomi/ordu-da-findik-hasat-tarihleri-aciklandi-sahil-20116943-haberi/,haberler.com,"yüksek kesimlerde ise 24 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_2025,,,2025-08-04,kaynak bulunamadı,sahil kesimi,https://www.dunya.com/ekonomi/findik-toplama-tarihleri-aciklandi-zirai-don-kaynakli-rekolte-kaybinin-ardindan-erken-hasat-uyarisi-haberi-787263,dunya.com,"sahil kesimleri için 4, orta kesimler için 11 ve yüksek kesimler için 18 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_2025,,,2025-08-11,kaynak bulunamadı,orta kesim,https://www.dunya.com/ekonomi/findik-toplama-tarihleri-aciklandi-zirai-don-kaynakli-rekolte-kaybinin-ardindan-erken-hasat-uyarisi-haberi-787263,dunya.com,"orta kesimler için 11",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_2025,,,2025-08-18,kaynak bulunamadı,yüksek kesim,https://www.dunya.com/ekonomi/findik-toplama-tarihleri-aciklandi-zirai-don-kaynakli-rekolte-kaybinin-ardindan-erken-hasat-uyarisi-haberi-787263,dunya.com,"yüksek kesimler için 18 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_yil_belirsiz,,,08-13 (yıl belirsiz),kaynak bulunamadı,sahil kesimi,https://www.youtube.com/watch?v=ONi5cze5OHU,YouTube haber videosu,"sahil kesimi için 13 Ağustos olarak belirlenen fındık hasat tarihi",2026-12-09,video,arama_ozeti_dogrulanmadi
52,Ordu,fındık,hasat_baslangic_yil_belirsiz,,,08-06 (yıl belirsiz),kaynak bulunamadı,belirtilmemiş,https://www.youtube.com/watch?v=w7lYgXitDkk,YouTube haber videosu,"6 Ağustos olarak belirlenen fındık hasat tarihi",2026-12-09,video,arama_ozeti_dogrulanmadi
52,Ordu,kivi,hasat_donemi,,,Kasım 1.-2. hafta,Kasım 1.-2. hafta,il geneli; SÇKM %6.5-7.5,https://ordu.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=8c4aec0f-8638-4eb8-a5b4-5a03b38e5b96&TermId=516cff23-7eff-45a1-8cf5-fe055d4fe1b4&UrlSuffix=1204/Erken-Hasat-Ordu-Kivisinin-Marka-Degerine-Zarar-Verir-Erken-Hasattan-Kacinalim,Ordu İl Tarım ve Orman Müdürlüğü,"İlimizde kivi hasadı iklim şartlarına göre genelde Kasım ayının bir veya ikinci haftasında olmaktadır",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,kivi,hasat_baslangic_2024,,,Kasım 2024 1. hafta,kaynak bulunamadı,il geneli; SÇKM %6.5-7.0,https://ordu.tarimorman.gov.tr/Haber/1490/Cografi-Isaretli-Ordu-Kivisinde-Hasat-Basladi,Ordu İl Tarım ve Orman Müdürlüğü,"Ordu Kivisi'nde hasat Kasım ayının ilk haftası itibarı ile ... gerçekleştirildi",2026-12-09,resmi,belgeden_dogrulandi
52,Ordu,kivi,hasat_baslangic_2025,,,2025-11-11,kaynak bulunamadı,il geneli,https://www.unyekent.com/haber/orduda_kivi_hasadi_11_kasimda_basliyor-63575.html,unyekent.com,"Ordu'da kivi hasadı 11 Kasım'da başlıyor",2026-12-09,haber,arama_ozeti_dogrulanmadi
52,Ordu,mısır/fasulye/patates/hububat,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,sahil+orta kuşak: mısır/fasulye/patates; yüksek (Akkuş/Mesudiye/Korgan/Gölköy): patates+hububat,https://ordu.tarimorman.gov.tr/Belgeler/Koordinasyon/Ordu%20Tarim%20ve%20Orman%20Il%20Mudurlugu%202025%20Yili%20Faaliyet%20Raporu%20G%C3%BCncel.pdf,Ordu İl Tarım ve Orman Müdürlüğü,"Mısır, fasulye ve patates bu kuşağın temel ürünleridir. Yüksek Rakımlı bölgelerde (Akkuş, Mesudiye, Korgan, Gölköy): Patates ve hububat üretimi ağırlıktadır.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2025,,,2025-08-03,kaynak bulunamadı,sahil kol 0-250 m,https://giresun.tarimorman.gov.tr/Duyuru/589/Findik-Ureticilerimizin-Dikkatine-_2025-Yili-Icin-Belirlenen-Hasat-Zamani_,Giresun İl Tarım ve Orman Müdürlüğü (komisyon),"Sahil kol (rakım 0-250 m) : 3 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2025,,,2025-08-09,kaynak bulunamadı,orta kol 250-500 m,https://giresun.tarimorman.gov.tr/Duyuru/589/Findik-Ureticilerimizin-Dikkatine-_2025-Yili-Icin-Belirlenen-Hasat-Zamani_,Giresun İl Tarım ve Orman Müdürlüğü (komisyon),"Orta kol (rakım 250-500 m) : 9 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2025,,,2025-08-15,kaynak bulunamadı,yüksek kol >500 m,https://giresun.tarimorman.gov.tr/Duyuru/589/Findik-Ureticilerimizin-Dikkatine-_2025-Yili-Icin-Belirlenen-Hasat-Zamani_,Giresun İl Tarım ve Orman Müdürlüğü (komisyon),"Yüksek kol (rakım 500 m üzeri) : 15 Ağustos'tan itibaren başlayacaktır.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2024,,,2024-08-04,kaynak bulunamadı,sahil kol 0-250 m,https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?OgeId=526&Liste=Duyuru,Giresun İl Tarım ve Orman Müdürlüğü,"Sahil Kol (rakım 0-250 m) : 4 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2024,,,2024-08-10,kaynak bulunamadı,orta kol 250-500 m,https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?OgeId=526&Liste=Duyuru,Giresun İl Tarım ve Orman Müdürlüğü,"Orta Kol (rakım 250-500 m) : 10 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2024,,,2024-08-17,kaynak bulunamadı,yüksek kol >500 m,https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?OgeId=526&Liste=Duyuru,Giresun İl Tarım ve Orman Müdürlüğü,"Yüksek Kol (rakım 500 m üzeri) : 17 Ağustos'tan itibaren başlayacaktır.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2022,,,2022-08-14,kaynak bulunamadı,sahil kol 0-250 m,https://giresun.tarimorman.gov.tr/Duyuru/393/Giresun-Ilimizde-2022-Yili-Findik-Hasat-Zamani,Giresun İl Tarım ve Orman Müdürlüğü,"Sahil Kol (0-250 m) 14 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2022,,,2022-08-21,kaynak bulunamadı,orta kol 250-500 m,https://giresun.tarimorman.gov.tr/Duyuru/393/Giresun-Ilimizde-2022-Yili-Findik-Hasat-Zamani,Giresun İl Tarım ve Orman Müdürlüğü,"Orta Kol (250-500 m) 21 Ağustos",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2022,,,2022-08-26,kaynak bulunamadı,yüksek kol >500 m,https://giresun.tarimorman.gov.tr/Duyuru/393/Giresun-Ilimizde-2022-Yili-Findik-Hasat-Zamani,Giresun İl Tarım ve Orman Müdürlüğü,"Yüksek Kol (500 m üzeri) 26 Ağustos'tan itibaren başlayacaktır.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2020,,,2020-08-08,kaynak bulunamadı,sahil 0-250 m,https://giresun.tarimorman.gov.tr/Duyuru/275/Giresun-Merkez-Ve-Ilceleri-Findik-Hasat-Tarihleri-Belli-Oldu,Giresun İl Tarım ve Orman Müdürlüğü,"Sahil kesiminde (0-250 m) : 8 Ağustos 2020",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2020,,,2020-08-13,kaynak bulunamadı,orta 251-500 m,https://giresun.tarimorman.gov.tr/Duyuru/275/Giresun-Merkez-Ve-Ilceleri-Findik-Hasat-Tarihleri-Belli-Oldu,Giresun İl Tarım ve Orman Müdürlüğü,"Orta kesimde (251-500 m) : 13 Ağustos 2020",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2020,,,2020-08-20,kaynak bulunamadı,yüksek >500 m,https://giresun.tarimorman.gov.tr/Duyuru/275/Giresun-Merkez-Ve-Ilceleri-Findik-Hasat-Tarihleri-Belli-Oldu,Giresun İl Tarım ve Orman Müdürlüğü,"Yüksek kesimde (500 m üzeri) : 20 Ağustos 2020",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,fındık,hasat_baslangic_2026,,,2026-08-08,kaynak bulunamadı,sahil (~250 m'ye kadar),https://www.dunya.com/ekonomi/giresunda-findik-hasadi-icin-tarih-belli-oldu-haberi-833982,dunya.com (Giresun Ziraat Odası),"rakıma göre 8, 15 ve 22 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
28,Giresun,fındık,hasat_baslangic_2026,,,2026-08-15,kaynak bulunamadı,orta,https://www.dunya.com/ekonomi/giresunda-findik-hasadi-icin-tarih-belli-oldu-haberi-833982,dunya.com (Giresun Ziraat Odası),"rakıma göre 8, 15 ve 22 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
28,Giresun,fındık,hasat_baslangic_2026,,,2026-08-22,kaynak bulunamadı,yüksek,https://www.dunya.com/ekonomi/giresunda-findik-hasadi-icin-tarih-belli-oldu-haberi-833982,dunya.com (Giresun Ziraat Odası),"rakıma göre 8, 15 ve 22 Ağustos",2026-12-09,haber,arama_ozeti_dogrulanmadi
28,Giresun,fındık,hasat_baslangic_yil_belirsiz,,,08-12 / 08-17 / 08-24 (yıl belirsiz),kaynak bulunamadı,sahil/orta/yüksek,https://www.youtube.com/watch?v=NGvfoJbrG0Y,YouTube haber videosu,"sahil kesimi için 12 Ağustos, orta kesim için 17 Ağustos ve yüksek kesim için 24 Ağustos",2026-12-09,video,arama_ozeti_dogrulanmadi
28,Giresun,kivi,hasat_donemi,,,Kasım başı,Kasım ortası,il geneli; SÇKM 6.5-7,https://giresun.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&TermSetId=16f240ef-b1ab-4dad-baf4-0f0e0bae6e34&TermId=8eba1cb5-9955-461f-8f14-a8b16674fa4b&UrlSuffix=620/Kivide-Hasat-Uyarisi,Giresun İl Tarım ve Orman Müdürlüğü,"Kivi meyvesi bölgemizde her yıl Kasım ayı başı ile ortası arasında hasat edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,çay,hasat_donemi (ulusal),,,Mayıs,Ekim,Türkiye geneli (3 sürgün),https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf,TEPGE,"Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
28,Giresun,buğday/arpa/mısır/patates/fasulye,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,yalnızca alan verisi,https://giresun.tarimorman.gov.tr/Belgeler/Koordinasyon%20ve%20Tar%C4%B1msal%20Veriler%20%C5%9Eube%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC/GIRESUN-2025_FAALIYET_RAPORU(1)(2).pdf,Giresun İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
53,Rize,çay,hasat_donemi (ulusal),,,Mayıs,Ekim,Türkiye geneli (3 sürgün),https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf,TEPGE,"Türkiye'de çay Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
53,Rize,çay,sezon_2026 (ÇAYKUR alım),,,2026-05-20,2026-10-25,ÇAYKUR ortak kampanya (Rize/Trabzon/Artvin/Giresun),https://www.rizedeyiz.com/caykur-2026-yilinda-kac-ton-yas-cay-alimi-yapti,rizedeyiz.com,"kampanya 20 Mayıs'ta açıldı ve üç sürgün döneminin ardından 25 Ekim'de sona erdi",2026-12-09,haber,arama_ozeti_dogrulanmadi
53,Rize,çay,2._sürgün_2026,,,2026-07-08,2026-08-28,ÇAYKUR ortak kampanya,https://www.mevzurize.com/ekonomi/caykur-ikinci-surgunu-tamamladi-ucuncu-surgun-icin-tarih-aciklandi/71073,mevzurize.com,"8 Temmuz 2026'da başlayan ikinci sürgün alımları 28 Ağustos itibarıyla tamamlandı",2026-12-09,haber,arama_ozeti_dogrulanmadi
53,Rize,çay,3._sürgün_2026,,,2026-09-01,2026-10-25,ÇAYKUR ortak kampanya,https://www.trabzonhabermerkezi.com/caykur-3-surgun-alimlarina-ne-zaman-baslayacak-tarih-aciklandi-3656845,trabzonhabermerkezi.com,"üçüncü sürgün alımları 1 Eylül'de başlayacak",2026-12-09,haber,arama_ozeti_dogrulanmadi
53,Rize,çay,1._sürgün_2025,,,2025-05-15,kaynak bulunamadı,ÇAYKUR ortak kampanya,https://www.youtube.com/watch?v=WkfJh-AiB_4,YouTube video,"2025 Yaş Çay Alımı Başlangıç Tarihi Belli Oldu (kampanya 15 Mayıs 2025'te başlayacak)",2026-12-09,video,arama_ozeti_dogrulanmadi
53,Rize,çay,1._sürgün_yil_belirsiz,,,10-20 Mayıs arası,kaynak bulunamadı,ÇAYKUR ortak kampanya,https://www.youtube.com/watch?v=AdlShSWFT98,YouTube video (ÇAYKUR Genel Müdürü açıklaması),"10-20 Mayıs Tarihleri Arasında Yaş Çay Sezonunu Açacağız",2026-12-09,video,arama_ozeti_dogrulanmadi
53,Rize,çay,sürgün_takvimi_genel,,,Mayıs (1. sürgün),Ekim (3. sürgün),genel,https://www.caysafilizcay.com/mayis-cayi,ticari blog (ÇAYKUR kurs notuna atıfla),"birinci sürgün Mayıs-Haziran ... üçüncü sürgün Eylül-Ekim",2026-12-09,diger,arama_ozeti_dogrulanmadi
53,Rize,kivi,hasat_kriteri,,,kaynak bulunamadı,kaynak bulunamadı,SÇKM 6.5-7,https://www.olay53.com/haber/rizede-kivi-hasadi-basladi-kalite-icin-kritik-kurallar-vurgulandi-1516695.htm,olay53.com (Rize İl TOM açıklaması),"suda çözünür kuru madde miktarının 6.5-7 aralığında olması",2026-12-09,haber,arama_ozeti_dogrulanmadi
53,Rize,fındık/mısır/fasulye/patates,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,yalnızca alan verisi (mısır 1.827 da),https://rize.tarimorman.gov.tr/Belgeler/2026%20FAAL%C4%B0YET%20K%C4%B0TABI/2025%20KITAP%20-%20Il%20Faaliyet%20Raporu.docx,Rize İl Tarım ve Orman Müdürlüğü,"Tarla bitkileri tarımı, çay tarımının gölgesinde, daha çok ikincil ve tamamlayıcı bir faaliyettir.",2026-12-09,resmi,belgeden_dogrulandi
8,Artvin,çay,hasat_donemi (ulusal),,,Mayıs,Ekim,Türkiye geneli (3 sürgün),https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20%C3%9Cr%C3%BCn%20Raporlar%C4%B1/2025%20%C3%9Cr%C3%BCn%20Raporu/%C3%87ay%20%C3%9Cr%C3%BCn%20Raporu%202025-414%20TEPGE.pdf,TEPGE,"Mayıs-Ekim ayları arasındaki 6 aylık süre içerisinde üç sürgün şeklinde hasat edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
8,Artvin,çay,hasat (3 dönem; ay yok),,,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://artvin.tarimorman.gov.tr/Haber/116/Cay-Hasadi-Basladi-Cay-Fabrikalari-Denetlendi,Artvin İl Tarım ve Orman Müdürlüğü,"3 dönem süren hasat süresince denetimlere devam edilmektedir.",2026-12-09,resmi,belgeden_dogrulandi
8,Artvin,çay,sezon_2026 (ÇAYKUR alım),,,2026-05-20,2026-10-25,ÇAYKUR ortak kampanya,https://www.rizedeyiz.com/caykur-2026-yilinda-kac-ton-yas-cay-alimi-yapti,rizedeyiz.com,"kampanya 20 Mayıs'ta açıldı ... 25 Ekim'de sona erdi",2026-12-09,haber,arama_ozeti_dogrulanmadi
8,Artvin,fındık/mısır/patates/fasulye/kivi,tümü,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,aylık tarım takvimi PDF'leri 401,https://artvin.tarimorman.gov.tr/Menu/24/Tarim-Takvimi-Artvin,Artvin İl Tarım ve Orman Müdürlüğü (erişilemedi),,2026-12-09,resmi,arama_ozeti_dogrulanmadi
```

### İl bazında boşluklar
- **8 Artvin:**
  - Ekim/hasat tarihi hiç yok. Çay için yalnızca "3 dönem" ifadesi ve ulusal Mayıs–Ekim aralığı var.
  - Aylık "TARIM TAKVİMİ ARTVİN" PDF'leri (ocak.pdf … aralik.pdf) 401 verdi. Yeniden denenmeli: https://artvin.tarimorman.gov.tr/Menu/24/Tarim-Takvimi-Artvin
  - Fındık hasat kararı bulunamadı.
- **28 Giresun:**
  - Fındık 2020, 2022, 2024 ve 2025 resmi ve doğrulandı. 2026 için yalnızca Ziraat Odası haberi var.
  - Kivi doğrulandı.
  - Mısır, buğday, arpa, patates ve fasulye için tarih yok.
- **29 Gümüşhane:**
  - Hiçbir ürün için tarih yok. Brifing 2019–2022 PDF'leri 401 verdi.
  - Fındık 8.240 da ama hasat tarihi kaynağı yok.
- **52 Ordu:**
  - Fındık 2014, 2016 ve 2023 resmi. 2024 için resmi karar bulunamadı; 2025 ve 2026 yalnızca haber.
  - Kivi doğrulandı.
  - Mısır, fasulye ve patates için tarih yok; yalnızca kuşak tarifi var.
- **53 Rize:**
  - Çayda il düzeyi sürgün tarihleri yalnızca haber ve video kaynaklı; resmi olan ulusal Mayıs–Ekim.
  - Fındık ve kivi için tarih yok; kivide yalnızca SÇKM ölçütü var.
- **61 Trabzon:**
  - Fındık 2015, 2022 ve 2024 resmi. 2025 ve 2026 yalnızca haber.
  - Mısır, patates, fasulye ve kivi için tarih yok.
- **69 Bayburt:**
  - Aylık takvim doğrulandı.
  - Patates dikim ayı ve kuru fasulye takvimde yok.
  - Ana ürün alanları doğrulanamadı; BelgelerArsiv 401.

### Erişilemeyen kaynaklar
- **401:**
  - bayburt.tarimorman.gov.tr/BelgelerArsiv/*: 2012–2025 çalışma raporları, Il Faaliyet Raporu 2025, bayburt.pdf.
  - artvin.tarimorman.gov.tr/BelgelerArsiv/{ocak…aralik}.pdf.
  - gumushane.tarimorman.gov.tr/BelgelerArsiv/2025/Brifing_20xx.pdf.
- **PageNotFound:** arastirma.tarimorman.gov.tr/findik/.../HasatHarman.pdf.
- **Arama aracında engelli:** reddit.com. Forumlardan kaynak elde edilemedi.
