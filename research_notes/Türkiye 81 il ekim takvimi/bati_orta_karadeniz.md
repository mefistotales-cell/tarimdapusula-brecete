# Batı ve Orta Karadeniz (11 il) ekim/dikim ve hasat takvimi — 05 Amasya, 14 Bolu, 19 Çorum, 37 Kastamonu, 55 Samsun, 57 Sinop, 60 Tokat, 67 Zonguldak, 74 Bartın, 78 Karabük, 81 Düzce

Erişim tarihi (CSV): 2026-12-09. Bu sürüm 2. turdur: koordinatör/kullanıcı isteğiyle doğrulanmamış bulgular da CSV'ye eklendi. CSV'ye iki sütun daha geldi: `kaynak_turu` ve `dogrulama`.

**Yöntem notları (rapor yazarı için)**
- WebFetch `*.tarimorman.gov.tr` alan adlarını çözemedi. Tüm resmi belgeler `curl -A "AgroEngineResearch"` ile indirildi. PDF'ler `pdftotext`, HTML sayfaları `python3 -I` ile etiketlerinden arındırıldı. `belgeden_dogrulandi` olarak işaretlenen her satırdaki alıntı, indirilen metinde birebir bulundu.
- Arama motorlarının dizinindeki eski il müdürlüğü PDF URL'leri (`/Belgeler/...`) 404 ("File Not Found") veriyor. Güncel bağlantılar sitelerin menülerinden bulundu (Tarım Takvimi, Brifing, Faaliyet Raporu). Çoğu belge `/BelgelerArsiv/` altına taşınmış. Hâlâ erişilemeyenler:
  - KTAE buğday broşürü
  - Bolu buğday rehberi
  - Bartın silajlık mısır rehberi
  - Samsun "Tarımsal Yatırım Potansiyeli"
  - TAGEM Bafra çeltik raporu
  - Çorum Brifing 2024 ve Amasya Brifing 2024. Bu ikisi `/BelgelerArsiv/` altında bulundu ama "401 UNAUTHORIZED" döndü.
  - Zonguldak 2024 brifing .pptx dosyası indi, ancak bozuk zip olduğu için açılamadı.
- **"Tarım Takvimi" sayfaları:** Bolu (Menu/40), Çorum (Menu/34), Samsun (Link/7) ve Bartın (Menu/47) sitelerinde var. Bartın'daki takvim yalnızca fındık ve ceviz için. Amasya, Kastamonu, Sinop, Tokat, Zonguldak, Karabük ve Düzce ana sayfa menülerinde "Tarım Takvimi" bağlantısı bulunamadı.
- **Önemli uyarı:** Bolu ve Çorum'un Tarım Takvimi metinleri **birebir aynı**. Metin, Bakanlık genelinde kullanılan bir şablon gibi görünüyor: Bolu ve Çorum'da yetişmeyen "pamuk" geçiyor, Bolu'da yaygın olmayan "çeltik" geçiyor. Yani bu tarihler il yönetiminin yayımladığı resmi tarihler, ama ile özgü agronomik ayar yapılmış olmayabilir. Bolu sayfasında ay sekmeleri HTML'de etiketlenmemiş. Cümle sırası Çorum'unkiyle aynı olduğu için Bolu satırlarındaki ay eşlemesi Çorum sayfasındaki ay başlıklarından yapıldı.
- **Haber ve video:** Haber siteleri, YouTube ve Reddit izinli hostlar arasında değil. Bunlardan gelen her satır `arama_ozeti_dogrulanmadi` olarak işaretlendi. Özetteki URL–alıntı eşlemesi arama aracına ait, sayfa açılmadı.
- **YouTube, Reddit, Ekşi Sözlük:** Hedefli aramalarda YouTube, Reddit ya da Ekşi Sözlük sonucu çıkmadı. Yalnızca haber sitelerinin "video" sayfaları geldi (aksam.com.tr/video, haberler.com/izle).

## 1. İllerin ana ürünleri nelerdir (alan/üretim bakımından, resmi ya da akademik kaynağa göre)?

### Özet
11 ilin 8'inde ana ürünler il müdürlüğü belgelerinden doğrulandı: Amasya, Bolu, Çorum, Samsun, Tokat, Düzce, Karabük ve Bartın (Bartın'da tablo şüpheli). Genel tablo şöyle:
- İç kesimdeki iller (Çorum, Tokat, Amasya, Bolu, Karabük) buğday ve arpa ağırlıklı. Bunlara ayçiçeği, mısır, şeker pancarı, nohut ve yem bitkileri ekleniyor.
- Kıyıdaki Düzce mısır (silaj ve dane) ile fındık ağırlıklı.
- Samsun buğday ve çeltik ağırlıklı.
- Kastamonu, Sinop ve Zonguldak için ürün tablosu okunamadı.

### Kaynaklı bulgular
- **Amasya:** "Buğday, arpa, mısır, yağlık ayçiçeği, şeker pancarı, nohut, patates ve yem bitkileri ön plana çıkmaktadır." Tablo 11'den ekiliş alanları (da):
  - Buğday 976.703
  - Arpa 338.026
  - Ayçiçeği (yağlık) 224.039
  - Mısır (dane) 77.137
  - Mısır (silaj) 51.070
  - Kuru soğan 79.500 (sebze tablosu)
  - Nohut 22.046
  - Patates 21.756
  - Domates 12.164
  - Tütün 4.980
  - Not: Tabloya "2. ürün ekilişleri dâhildir".
  - Kaynak: [Amasya İl Tarım ve Orman Müdürlüğü 2025 Faaliyet Raporu](https://amasya.tarimorman.gov.tr/Belgeler/BRİFİNG/2025%20YILI%20AMASYA%20İL%20TARIM%20VE%20ORMAN%20MÜDÜRLÜĞÜ%20FAALİYET%20RAPORU.pdf)
- **Tokat:** Tablo 10'dan 2024 alanları (da):
  - Buğday 1.491.382
  - Arpa 306.625
  - Ayçiçeği 241.279
  - Yonca 145.025
  - Mısır (dane) 117.456
  - Fiğ 104.558
  - Şeker pancarı 80.047
  - Sebze tarafında: "Açıkta en fazla üretilen ürün kuru soğan, domates, taze fasulye, biber, marul, sarımsak, karpuz ve kavundur". Kuru soğan 44.784 da.
  - Kaynak: [Tokat İl Tarım ve Orman Müdürlüğü 2025 Yıllık Faaliyet Raporu](https://tokat.tarimorman.gov.tr/Belgeler/FAALİYETLER/TOKAT%202025%20YILLIK%20FAALİYET%20RAPORU.pdf)
- **Çorum:** Rapordaki başlık "İlimizde Ekonomik Değeriyle Öne Çıkan 5 Üründe Fenolojik Gözlem": buğday, arpa, ayçiçeği, çeltik, nohut. 2025 alanları (da):
  - Buğday 1.681.105
  - Arpa 1.024.900
  - Ayçiçeği 492.141
  - Nohut 271.809
  - Çeltik 70.436
  - Çeltik ilçeleri: "Dodurga, Laçin, Osmancık ve Kargı".
  - Kaynak: [Çorum İl Müdürlüğü 2026 Eylül Ayı Faaliyet Raporu](https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf)
- **Bolu:** 2025 alanları (da):
  - Buğday kuru 438.805, sulu 54.420
  - Arpa 187.050
  - Ayçiçeği kuru 38.181, sulu 2.150
  - Mısır (silaj) 37.080
  - Patates 27.579
  - Mısır (dane) 23.006
  - Yem bitkisi ekilişleri: "Yulaf başta olmak üzere yonca, Macar fiği, yem bezelyesi, silajlık mısır".
  - Kaynak: [Bolu İl Müdürlüğü Yıllık Faaliyet Raporu (.docx)](https://bolu.tarimorman.gov.tr/Lists/SolMenu/Attachments/110/BOLU%20%c4%b0L%c4%b0%20YILLIK%20FAAL%c4%b0YET%20RAPORU.docx)
- **Düzce:** "Tablo 8: Düzce İli Tarla Bitkileri Verileri" mısırın (silaj ve dane) baskın olduğunu gösteriyor. Rapordaki ifade: "çeltik, patates ve şeker pancarı gibi ürünler ise bitkisel üretimde çeşitlilik sağlayan tarla bitkileri". Fındık alanı 632.465 da (2023).
  - Uyarı: pdftotext tablo hücrelerini dağıttı. Mısırın yıllara göre alan sayılarını kesin olarak eşleyemedim.
  - Kaynak: [Düzce 2025 Faaliyet Raporu](https://duzce.tarimorman.gov.tr/Belgeler/PLANVERAPOR/Duzce_Faaliyet_Raporu-2025.pdf)
- **Karabük:** "Karabük'te kuru ve sulu tarım koşullarında yetiştirilen en önemli ürünler başta hububat olmak üzere sırasıyla yem bitkileri, sebze ve baklagillerdir." İlçe bazında alanlar (da):
  - Hububat toplam 193.988; en büyük Eskipazar 88.220 ve Eflani 49.450
  - Nadas 185.905
  - Kaynak: [Karabük İl Müdürlüğü Brifing Raporu sayfası](https://karabuk.tarimorman.gov.tr/Menu/97/Brifing-Raporu)
- **Bartın:** Rapordaki ifadeler: "Meyvecilikte fındık tarımı öne çıkan ürünümüz"; "çoğunlukla yem bitkileri olarak silajlık mısır, yulaf, yonca ve sorgum ekilişi yapılmaktadır."
  - **Şüpheli veri:** Aynı belgedeki "Tablo 8: Bartın İli Tarla Bitkileri Verileri (TÜİK)" buğday için 943.598 ile 1.036.949 da arası alan veriyor. Bu, ilin tüm yüzölçümünün yaklaşık yarısı demek; büyük olasılıkla tablo başka bir ilden kopyalanmış. Rakamlar kullanılmamalı.
  - Kaynak: [Bartın 2025 Faaliyet Raporu (.docx)](https://bartin.tarimorman.gov.tr/Belgeler/SolMenu/2025%20%20Faaliyet%20Raporu.docx)
- **Samsun:** "Samsun ilimizde yaklaşık 105.000 ha buğday ekilişinin % 80'i biçerdöverle hasat edilmektedir." — [SAMTİM 69](https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf). Çeltik Bafra ve Çarşamba ovalarında: [Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)

### Doğrulanmamış bulgular (arama özetleri)
- **Sinop:** Çeltik "Boyabat, Durağan, Saraydüzü ve merkez"de 946 çiftçi tarafından üretiliyor; il Türkiye'de 6. sırada. Kaynak: haber (ekonomim.com), doğrulanmadı.
- **Kastamonu:** İhsangazi'de yaklaşık 12 bin da siyez, Taşköprü'de sarımsak var. Kaynak: haber, doğrulanmadı.
- **Samsun:** 2025'te 231.044 da çeltik. Kaynak: haber, doğrulanmadı.

### Çıkarımlar
- Çorum, Tokat ve Amasya'da tahıl ağırlığı açık. Takvim açısından önemli yazlık ürünler:
  - Çorum: ayçiçeği, nohut, çeltik
  - Tokat: ayçiçeği, şeker pancarı, mısır, soğan ve domates
  - Amasya: ayçiçeği, mısır, soğan

### Eksikler
- Kastamonu, Sinop ve Zonguldak için resmi ürün alanı tablosu bulunamadı.
  - Kastamonu'nun Brifingler sayfasında belge bağlantısı yok.
  - Sinop'un Brifing sayfası boş.
  - Zonguldak'ın .pptx dosyası bozuk.
- TÜİK (data.tuik.gov.tr) yanıt vermedi.

## 2. Her il ve ürün için ekim/dikim ve hasat penceresi (kaynakta yazdığı biçimde)

### Özet
Resmi ay-ay takvim bulunan iller: **Çorum ve Bolu** (aynı şablon metin) ve **Samsun** (ikişer aylık dönemler; Temmuz–Ekim dönemi sayfada yok). Bunlara ek olarak:
- Çorum'un 2026 aylık faaliyet raporları gerçekleşen hasat durumunu veriyor. Buğday hasadı Ağustos sonunda yaklaşık %100'e ulaşmış. Çeltik, ayçiçeği ve nohut Ekim raporunda "hasat edilmiş".
- Samsun çeltiği ve Tokat buğdayı için akademik kaynaklar var.

Diğer iller (Amasya, Kastamonu, Sinop, Zonguldak, Bartın, Karabük, Düzce) için yalnızca haber özetleri ya da hiçbir kaynak yok.

### Kaynaklı bulgular (belgeden doğrulanan)
- **Çorum ve Bolu Tarım Takvimi** (aynı metin):
  - Soğan ve sarımsak: "Şubat ayının ikinci yarısından sonra soğan ve sarımsak ekilebilir."
  - Ayçiçeği: Nisan'da "Bu ayın ilk haftasında ayçiçeği ekimine başlanmalıdır". Mayıs'ta "Bu ayın ilk haftasında ayçiçeği ekim tamamlanmalıdır". Ağustos'ta "Erken ekilen veya erkenci ayçiçeği çeşitlerinde hasada başlanmalıdır".
  - Şeker pancarı: Nisan'da "Bu ayın ortasından itibaren pancar ekimine başlanmalıdır". Mayıs'ta "Bu ayın ortalarına kadar pancar ekimi tamamlanmalıdır".
  - Çeltik: Mayıs'ta "ay sonuna kadar ekim tamamlanmalıdır". Ekim'de "Çeltik hasadına başlanıp en geç ay sonuna kadar hasat tamamlanmalıdır".
  - Güzlük hububat: Ekim'de "Güzlük hububat ekimi başlar ve ay boyunca devam eder" ve "Buğday ve arpa ekimine bu ayın ortalarında başlanmalıdır". Kasım'da "Buğday arpa ekimi en geç bu arın [ayın] ortalarında bitirilmelidir".
  - Sebze fideleri: Mayıs'ta "Fideliklerde yetiştirilen sebze fideleri ay sonuna kadar tarlaya dikilir". Temmuz'da "Mayıs ayı içersinde tarlaya dikilen sebze fidelerinin hasadına başlanır".
  - Kaynaklar: [Çorum](https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi), [Bolu](https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi)
- **Çorum 2026 gerçekleşen durum:**
  - Buğday: "Buğday hasadı başlamış olup, Ağustos ayı sonu itibarıyla hasat oranı yaklaşık %100 seviyesine ulaşmıştır." (Eylül raporu)
  - Çeltik: Eylül sonunda "Ürünler fenolojik olarak hasat evresinde bulunmaktadır." Ekim raporunda "Ürün hasat edilmiş".
  - Nohut: Eylül sonunda "Ürün hasat evresini tamamlamış".
  - Ayçiçeği: Eylül sonunda "tabla arkası sarı döneminde". Ekim raporunda "Ürün hasat edilmiş".
  - Kaynaklar: [Eylül 2026 raporu](https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf), [Ekim 2026 raporu](https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20EKİM%20AYI%20fAALİYET%20RAPORU.pdf)
- **Samsun Tarım Takvimi:**
  - Çeltik: "Çeltiklerin havuzları hazırlanarak nisan ayının ikinci haftasından sonra çeltik ekimine başlanır." Mayıs–Haziran döneminde "Çeltik ve mısır ekimine devam edilmesi". Kasım–Aralık döneminde "Çeltikte harmanlama yapılır."
  - Tütün: Mart–Nisan "Tütünde fidelik hazırlığı ve tohum ekimi". Mayıs–Haziran "Tütün fidelerinin dikimine başlanılması".
  - Yazlık sebze: "şubat ayında fideliklere tohum ekiminin yapılması" ve "Mart ayı içerisinde yazlık sebzelerin tohum ekimine başlanması". Nisan'da "doğrudan tohum ekimi". Mayıs–Haziran'da "fidelerin tarlaya aktarılması işleminin tamamlanması".
  - Kışlık sebze: "Haziran ayının ikinci yarısından sonra kışlık sebzelerde fide elde etmek için tohum ekilmesi".
  - Kışlık hububat: "Yapılamayan kışlık hububat ekilişlerinin Aralık ayının ilk yarısında tamamlanması". Mayıs–Haziran'da "buğday hasadı için hazırlıkların yapılması".
  - Kaynak: [Samsun Tarım Takvimi](https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi)
- **Samsun (akademik):**
  - Çeltik: "en uygun tarih Mayıs ayının ilk yarısı olduğu halde ekimler Mayıs sonu ve Haziran ayının ortalarına kadar gecikmektedir ... Kasım ayı sonuna kadar hasat ve harman da yapılamamaktadır." — [Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)
  - Buğday: "Biçerdöverle buğday hasat sezonu Bafra Asar Köyünde 23 Haziran 2020 Salı günü itibariyle başladı." — [SAMTİM 69](https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf)
- **Tokat:** "Tokat-Kazova bölgesi için en uygun ekim zamanının 1-30 Ekim tarihleri arası olduğu söylenebilir." — [Kıral ve Çelik 2012](https://dergipark.org.tr/tr/download/article-file/82171)

### Çelişkiler ve uyarılar
- **Samsun çeltik ekim başlangıcı:** İl takvimi "nisan ayının ikinci haftasından sonra" diyor. Akademik kaynak (Sirat ve ark.) "en uygun" zamanı Mayıs'ın ilk yarısı veriyor ve fiili ekimin Haziran ortasına kadar uzadığını söylüyor. İkisi de CSV'de ayrı satır olarak duruyor.
- **Hasat takvimleri:** Çorum ve Bolu şablonuna göre çeltik hasadı Ekim'de başlayıp Ekim sonunda bitiyor. Samsun için haber özetleri hasadın Eylül'de başladığını söylüyor. Akademik kaynak Kızılırmak Deltası'nda hasat ve harmanın Kasım sonuna kadar sarktığını belirtiyor.

### Eksikler
- Amasya, Kastamonu, Sinop, Zonguldak, Bartın, Karabük ve Düzce için resmi ya da akademik ekim-hasat tarihi: kaynak bulunamadı.
- Tokat'ta buğday dışındaki ürünler: kaynak bulunamadı.
- Samsun takvim sayfasında Temmuz–Ekim dönemi yok.

## 3. İlçe ya da rakım farkları belirtilmiş mi?

### Özet
Doğrulanan farklar sınırlı:
- **Samsun:** Kızılırmak Deltası'ndaki çeltik tarlalarının yaklaşık ¾'ü denizden 2 metreden alçak. Drenaj sorunu ekimi geciktiriyor.
- **Karabük:** Kıyıdan içeride olduğu için karasal iklim baskın. "Yüksek yerlerde karasal iklim görülürken, vadi tabanlarında iklim nispeten yumuşamaktadır."
- **Çorum:** Çeltik Dodurga, Laçin, Osmancık ve Kargı ilçelerinde. 2025'te Obruk Barajı'ndan gelen tuzlu ve soğuk su verimi düşürdü.
- **Bolu:** Buğday ve ayçiçeği kuru/sulu olarak ayrı ayrı veriliyor (alan farkı var, tarih farkı yok).

Hiçbir belgede ilçe ya da rakıma göre ayrı tarih verilmiyor.

### Kaynaklı bulgular
- [Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)
- [Karabük Brifing](https://karabuk.tarimorman.gov.tr/Menu/97/Brifing-Raporu)
- [Çorum Eylül 2026](https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf)

### Eksikler
- İlçe ya da rakım bazlı tarih farkı: kaynak bulunamadı. Örnekler: Kastamonu kıyısı ile Taşköprü, Tokat Kazova ile Zile ve Erbaa, Bolu ovası ile Gerede ve Mudurnu yaylaları.

### CSV

`kaynak_turu`: resmi / akademik / haber / video / forum / diger. `dogrulama`: belgeden_dogrulandi / arama_ozeti_dogrulanmadi.

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi,kaynak_turu,dogrulama
19,Çorum,soğan ve sarımsak,ilkbahar,Şubat 2. yarı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; Bakanlık şablon takvim metni,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Şubat ayının ikinci yarısından sonra soğan ve sarımsak ekilebilir.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,yazlık hububat,yazlık,Mart (devam eder),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"MART: Yazlık hububat ekimi devam eder.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,ayçiçeği,yazlık,Nisan 1. hafta,Mayıs 1. hafta,Ağustos (erken ekilen/erkenci çeşitler),kaynak bulunamadı,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"NİSAN: Bu ayın ilk haftasında ayçiçeği ekimine başlanmalıdır. MAYIS: Bu ayın ilk haftasında ayçiçeği ekim tamamlanmalıdır. AĞUSTOS: Erken ekilen veya erkenci ayçiçeği çeşitlerinde hasada başlanmalıdır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,şeker pancarı,yazlık,Nisan ortası,Mayıs ortası,kaynak bulunamadı,Kasım (geç kalınmış hasat),il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"NİSAN: Bu ayın ortasından itibaren pancar ekimine başlanmalıdır. MAYIS: Bu ayın ortalarına kadar pancar ekimi tamamlanmalıdır. KASIM: Geç kalınmış harman işleri ile endüstri bitkileri hasadı (Pancar, pamuk, çeltik, v.s.) yapılır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,çeltik,yazlık sulu,kaynak bulunamadı,Mayıs sonu,Ekim,Ekim sonu (en geç); geç harman Kasım,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"MAYIS: Çeltik ekim öncesi kompoze alt gübresi bu ayın ortasına kadar verilerek ay sonuna kadar ekim tamamlanmalıdır. EKİM: Çeltik hasadına başlanıp en geç ay sonuna kadar hasat tamamlanmalıdır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,fasulye ve nohut,yazlık,Mayıs,Mayıs,kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"MAYIS: Fasulye, nohut gibi baklagillerin ekimleri yapılır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,sebze (fideden),yazlık,kaynak bulunamadı,Mayıs sonu (tarlaya dikim),Temmuz,kaynak bulunamadı,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"MAYIS: Fideliklerde yetiştirilen sebze fideleri ay sonuna kadar tarlaya dikilir. TEMMUZ: Mayıs ayı içersinde tarlaya dikilen sebze fidelerinin hasadına başlanır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,son turfanda sebze,sonbahar,Ağustos,kaynak bulunamadı,kaynak bulunamadı,Kasım,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"AĞUSTOS: Son turfanda sebze tohumları ekilir, fideleri dikilir. KASIM: Son turfanda sebzeler hasat edilerek ambalajlanır",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,buğday ve arpa,kışlık (güzlük),Ekim ortası,Kasım ortası (en geç),kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://corum.tarimorman.gov.tr/Menu/34/Tarim-Takvimi,Çorum İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"EKİM: Güzlük hububat ekimi başlar ve ay boyunca devam eder. ... Buğday ve arpa ekimine bu ayın ortalarında başlanmalıdır. KASIM: Buğday arpa ekimi en geç bu arın ortalarında bitirilmelidir.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,buğday,kışlık (2026 gerçekleşen),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı (başlamış),Ağustos sonu (~%100),2026 sezonu; il geneli 1.254.754 da,https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf,Çorum İl Tarım ve Orman Müdürlüğü - 2026 Eylül Faaliyet Raporu,"Buğday hasadı başlamış olup, Ağustos ayı sonu itibarıyla hasat oranı yaklaşık %100 seviyesine ulaşmıştır.",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,çeltik,yazlık sulu (2026 gerçekleşen),kaynak bulunamadı,kaynak bulunamadı,Eylül sonu (hasat evresi),Ekim raporu itibarıyla hasat edilmiş,"2026; Dodurga, Laçin, Osmancık, Kargı ilçeleri (çeltik bölgesi)",https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20EKİM%20AYI%20fAALİYET%20RAPORU.pdf,Çorum İl Tarım ve Orman Müdürlüğü - 2026 Eylül ve Ekim Faaliyet Raporları,"[Eylül] Ürünler fenolojik olarak hasat evresinde bulunmaktadır. [Ekim] çeltik ekim alanı 70.435 dekar olarak gerçekleşmiştir. Ürün hasat edilmiş olup",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,nohut,yazlık (2026 gerçekleşen),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Eylül sonu itibarıyla tamamlanmış,2026; il geneli,https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20YILI%20EYLÜL%20AYI%20FAALIYET%20RAPORU.pdf,Çorum İl Tarım ve Orman Müdürlüğü - 2026 Eylül Faaliyet Raporu,"Ürün hasat evresini tamamlamış olup",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,ayçiçeği,yazlık (2026 gerçekleşen),kaynak bulunamadı,kaynak bulunamadı,Eylül sonu tabla arkası sarı,Ekim raporu itibarıyla hasat edilmiş,2026; il geneli,https://corum.tarimorman.gov.tr/Belgeler/FAALİYET%20RAPORU%202026/2026%20EKİM%20AYI%20fAALİYET%20RAPORU.pdf,Çorum İl Tarım ve Orman Müdürlüğü - 2026 Eylül ve Ekim Faaliyet Raporları,"[Eylül] Ürün fenolojik olarak tabla arkası sarı döneminde bulunmakta [Ekim] ayçiçeği ekim alanı 319.655 dekar olarak gerçekleşmiştir. Ürün hasat edilmiş",2026-12-09,resmi,belgeden_dogrulandi
19,Çorum,çeltik,yazlık sulu,Mayıs,kaynak bulunamadı,Ekim,kaynak bulunamadı,Osmancık; üretici beyanı,URL teyit edilemedi (haber),haber,"çeltik mayıs ayı içinde ekilir, ekim ayı içinde hasadı yapılır",2026-12-09,haber,arama_ozeti_dogrulanmadi
19,Çorum,çeltik,yazlık sulu,Haziran (o yıl gecikmeli),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Osmancık; yağış nedeniyle ~1 ay gecikme (yıl belirsiz),https://www.gazetebirlik.com/yasam/sofralarin-bas-taci-pirincte-yeni-donem-osmancikta-celtik-mesaisi-haziran-ayina-sarkti/1011697,Yeni Birlik Gazetesi,"Osmancık'ta çeltik mesaisi haziran ayına sarktı (başlık)",2026-12-09,haber,arama_ozeti_dogrulanmadi
14,Bolu,buğday ve arpa,kışlık (güzlük),Ekim ortası,Kasım ortası (en geç),kaynak bulunamadı,kaynak bulunamadı,il geneli; Çorum ile birebir aynı şablon metin; ay eşlemesi Çorum'dan,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Güzlük hububat ekimi başlar ve ay boyunca devam eder. ... Buğday ve arpa ekimine bu ayın ortalarında başlanmalıdır. ... Buğday arpa ekimi en geç bu arın ortalarında bitirilmelidir.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,ayçiçeği,yazlık,Nisan 1. hafta,Mayıs 1. hafta,Ağustos (erken/erkenci),kaynak bulunamadı,il geneli; şablon metin; ay eşlemesi Çorum'dan,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Bu ayın ilk haftasında ayçiçeği ekimine başlanmalıdır. ... Bu ayın ilk haftasında ayçiçeği ekim tamamlanmalıdır. ... Erken ekilen veya erkenci ayçiçeği çeşitlerinde hasada başlanmalıdır.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,şeker pancarı,yazlık,Nisan ortası,Mayıs ortası,kaynak bulunamadı,Kasım (geç kalınmış),il geneli; şablon metin; ay eşlemesi Çorum'dan,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Bu ayın ortasından itibaren pancar ekimine başlanmalıdır. ... Bu ayın ortalarına kadar pancar ekimi tamamlanmalıdır.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,soğan ve sarımsak,ilkbahar,Şubat 2. yarı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Şubat ayının ikinci yarısından sonra soğan ve sarımsak ekilebilir.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,yazlık hububat,yazlık,Mart (devam eder),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Yazlık hububat ekimi devam eder.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,fasulye ve nohut,yazlık,Mayıs,Mayıs,kaynak bulunamadı,kaynak bulunamadı,il geneli; şablon metin,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Fasulye, nohut gibi baklagillerin ekimleri yapılır.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,sebze (fideden),yazlık,kaynak bulunamadı,Mayıs sonu (tarlaya dikim),Temmuz,kaynak bulunamadı,il geneli; şablon metin,https://bolu.tarimorman.gov.tr/Menu/40/Tarim-Takvimi,Bolu İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Fideliklerde yetiştirilen sebze fideleri ay sonuna kadar tarlaya dikilir. ... Mayıs ayı içersinde tarlaya dikilen sebze fidelerinin hasadına başlanır.",2026-12-09,resmi,belgeden_dogrulandi
14,Bolu,buğday,kışlık,Ekim başı,Aralık sonu,Haziran (İç Anadolu için),Ağustos (İç Anadolu için),genel rehber; PDF 404 - Bolu'ya özgü değil,https://bolu.tarimorman.gov.tr/Belgeler/agroekoloji/BUĞDAY%20YETİŞTİRİCİLİĞİ%20YENİ.pdf,Bolu İl Tarım ve Orman Müdürlüğü (erişilemedi),"Ekim zamanı, Ekim başından Aralık sonuna kadar uzayabilir ... genellikle İç Anadolu Bölgesi için Haziran-Ağustos ayları arasında",2026-12-09,resmi,arama_ozeti_dogrulanmadi
55,Samsun,çeltik,yazlık sulu,Nisan 2. haftasından sonra,Mayıs-Haziran (ekime devam),kaynak bulunamadı,Kasım-Aralık (harmanlama),il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Çeltiklerin havuzları hazırlanarak nisan ayının ikinci haftasından sonra çeltik ekimine başlanır. [Mayıs-Haziran] Çeltik ve mısır ekimine devam edilmesi [Kasım-Aralık] Çeltikte harmanlama yapılır.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,çeltik,yazlık sulu (en uygun),Mayıs 1. yarı,Mayıs 1. yarı,kaynak bulunamadı,kaynak bulunamadı,Kızılırmak Deltası (Bafra),https://dergipark.org.tr/en/download/article-file/84022,"Sirat, Sezer, Akay 2012 GÜFBED 2(2):76-92","Çeltik ekim için en uygun tarih Mayıs ayının ilk yarısı olduğu halde",2026-12-09,akademik,belgeden_dogrulandi
55,Samsun,çeltik,yazlık sulu (fiili),Mayıs sonu,Haziran ortası,kaynak bulunamadı,Kasım sonu,Kızılırmak Deltası; tarlaların ~¾'ü denizden <2 m; drenaj sorunu,https://dergipark.org.tr/en/download/article-file/84022,"Sirat, Sezer, Akay 2012 GÜFBED 2(2):76-92","ekimler Mayıs sonu ve Haziran ayının ortalarına kadar gecikmektedir. Bu nedenden dolayı Kasım ayı sonuna kadar hasat ve harman da yapılamamaktadır.",2026-12-09,akademik,belgeden_dogrulandi
55,Samsun,mısır,yazlık,Mayıs-Haziran (ekime devam),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; Kasım-Aralık kurutma/muhafaza,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Çeltik ve mısır ekimine devam edilmesi ... [Kasım-Aralık] Mısır ve çeltiğin kurutma, muhafaza ve değerlendirilmesi için çalışmalara devam edilmesi.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,tütün,yazlık (fideden),Mart-Nisan (fidelik tohum ekimi),Mayıs-Haziran (fide dikimine başlanır),kaynak bulunamadı,kaynak bulunamadı,il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"[Mart-Nisan] Tütünde fidelik hazırlığı ve tohum ekimi. [Mayıs-Haziran] Tütün fidelerinin dikimine başlanılması.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,yazlık sebze,yazlık,Şubat (fidelik) / Mart (tohum) / Nisan (doğrudan ekim),Mayıs-Haziran (fide aktarımı tamamlanır),kaynak bulunamadı,kaynak bulunamadı,il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"şubat ayında fideliklere tohum ekiminin yapılması ... Mart ayı içerisinde yazlık sebzelerin tohum ekimine başlanması ... Nisan ayı itibarıyla yazlık sebze üretiminde, doğrudan tohum ekimi ... Yazlık sebzelerde fidelerin tarlaya aktarılması işleminin tamamlanması.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,sera sebzesi (ilkbahar),örtüaltı,Şubat (tohum),Mart sonu (fide dikimi tamamlanır),Mayıs-Haziran (hasada devam),kaynak bulunamadı,plastik sera,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Şubat ayı içerisinde serada sebze yetiştiriciliği için tohum ekimine başlanılması. ... Plastik seralarda, ilkbahar yetiştiriciliğinde Mart ayının sonunda fidelerin dikiminin tamamlanması",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,kışlık sebze,kışlık,Haziran 2. yarısı (fide tohumu),kaynak bulunamadı,Kasım-Aralık (hasada devam),Ocak-Şubat (hasada devam),il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Haziran ayının ikinci yarısından sonra kışlık sebzelerde fide elde etmek için tohum ekilmesi. ... Kışlık sebzelerde bakım işlerine ve hasada devam edilmesi. ... Kışlık sebzelerin hasadına devam edilmesi.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,kışlık hububat (buğday),kışlık,kaynak bulunamadı,Kasım-Aralık (tamamlanır; en geç Aralık 1. yarısı),Mayıs-Haziran (hasat hazırlığı),kaynak bulunamadı,il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Hububat ekimlerinin tamamlanması. ... Yapılamayan kışlık hububat ekilişlerinin Aralık ayının ilk yarısında tamamlanması. ... Biçerdöver kontrolleri ve buğday hasadı için hazırlıkların yapılması.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,buğday,kışlık,kaynak bulunamadı,kaynak bulunamadı,23 Haziran (2020),kaynak bulunamadı,Bafra Asar Köyü; tek yıl olayı; il ~105.000 ha,https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf,Samsun İl Tarım ve Orman Müdürlüğü - SAMTİM 69,"Biçerdöverle buğday hasat sezonu Bafra Asar Köyünde 23 Haziran 2020 Salı günü itibariyle başladı.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,fasulye ve nohut,yazlık,Mayıs-Haziran (ekime devam),kaynak bulunamadı,kaynak bulunamadı,Kasım-Aralık (kurutma/muhafaza),il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Fasulye, nohut ve diğer yemeklik baklagillerin ekimine devam edilmesi.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,kavun ve karpuz,yazlık (fideden),Mayıs-Haziran (fide şaşırtma),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Kavun, karpuz fidelerinin tarlaya şaşırtılması.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,yonca/korunga/fiğ,yem bitkisi,Mart-Nisan,Mayıs-Haziran (gecikmiş yonca tamamlanır),Mayıs-Haziran (hasada devam),kaynak bulunamadı,il geneli; Kasım-Aralık kışlık Macar fiği ekimi,https://samsun.tarimorman.gov.tr/Link/7/Tarim-Takvimi,Samsun İl Tarım ve Orman Müdürlüğü - Tarım Takvimi,"Yonca, korunga ve fiğ için toprak hazırlığı ve ekimi. ... Gecikmiş yonca ekimlerinin tamamlanması. ... Kışlık Macar fiği ekimine devam edilmesi.",2026-12-09,resmi,belgeden_dogrulandi
55,Samsun,çeltik,yazlık sulu,kaynak bulunamadı,kaynak bulunamadı,Eylül,Ekim sonu,Bafra; Ziraat Odası Başkanı beyanı (yıl belirsiz),URL teyit edilemedi (ntv/dunya/gazetevatan haberleri aday),haber,"hasadın eylül ayında başladığını ve ekim sonuna kadar süreceğini belirtti",2026-12-09,haber,arama_ozeti_dogrulanmadi
55,Samsun,çeltik,yazlık sulu,kaynak bulunamadı,kaynak bulunamadı,Eylül son haftası,Ekim sonu - Kasım başı,Bafra; üretici beyanı,URL teyit edilemedi (haber),haber,"Hasadın eylül ayının son haftasında başlayıp, ekim ayının sonu veya kasım ayının başında tamamlanacağını düşünüyoruz.",2026-12-09,haber,arama_ozeti_dogrulanmadi
55,Samsun,çeltik,yazlık sulu,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Ekim sonu,Çarşamba Ovası,URL teyit edilemedi (haber),haber,"Çarşamba Ovası'nda çeltik hasadının ekim ayı sonuna kadar sürmesi bekleniyor.",2026-12-09,haber,arama_ozeti_dogrulanmadi
55,Samsun,çeltik,yazlık sulu,Mayıs,kaynak bulunamadı,15-20 gün gecikmeli (yıl belirsiz),kaynak bulunamadı,Bafra; yüksek sıcaklık etkisi,https://www.ekonomigazetesi.com/sehirler/yuksek-sicaklar-celtik-hasadini-geciktirdi-57293,Ekonomi Gazetesi,"Bafra Ovası'nda mayıs ayında ekimi yapılan çeltiğin hasadının bu yıl, yüksek sıcaklıklar nedeniyle 15-20 gün gecikmeli olarak yapılacağı belirtildi.",2026-12-09,haber,arama_ozeti_dogrulanmadi
55,Samsun,çeltik,yazlık sulu (en uygun),Mayıs 2. hafta,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Karadeniz Bölgesi; deneme ekimleri 17 Mayıs 1995 ve 7 Mayıs 1996,dergipark (makale kimliği teyit edilemedi; aday article-file/1448754 veya /950078),akademik,"Karadeniz Bölgesi'nde çeltik için en uygun ekim zamanının Mayıs ayının ikinci haftası olduğunu işaret etmektedir",2026-12-09,akademik,arama_ozeti_dogrulanmadi
60,Tokat,buğday (ekmeklik),kışlık,1 Ekim,30 Ekim,kaynak bulunamadı,kaynak bulunamadı,Kazova; deneme (11 Ekim / 31 Ekim / 20 Kasım),https://dergipark.org.tr/tr/download/article-file/82171,"Kıral ve Çelik 2012, GOÜ Ziraat Fak. Derg. 29(1):75-79","Tokat-Kazova bölgesi için en uygun ekim zamanının 1-30 Ekim tarihleri arası olduğu söylenebilir.",2026-12-09,akademik,belgeden_dogrulandi
60,Tokat,buğday (kışlık),kışlık,05.11.2013 / 16.11.2014 (deneme ekim tarihleri),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Zile; deneme tarihleri - öneri değil,dergipark (makale kimliği teyit edilemedi),akademik,"kışlık buğday ekimi 05.11.2013 ve 16.11.2014 tarihlerinde yapılmış",2026-12-09,akademik,arama_ozeti_dogrulanmadi
60,Tokat,domates,yazlık,kaynak bulunamadı,kaynak bulunamadı,Ağustos sonu,kaynak bulunamadı,Tokat geneli; yıl belirsiz,https://www.benguturk.com/ekonomi/tokattaki-tarlalarda-domates-hasadi-suruyor-236596h,Bengütürk (haber),"domates hasadı ağustos sonunda başladı (özet)",2026-12-09,haber,arama_ozeti_dogrulanmadi
60,Tokat,patates (Resy),yazlık,Nisan 1. haftası başı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Kazova ve Niksar; tez denemesi,https://acikbilim.yok.gov.tr/handle/20.500.12812/618958,YÖK Açık Bilim - tez (erişilemedi),"Resy çeşidinin Tokat-Kazova ve Niksar'da Nisan ayının ilk haftasının başlarında dikilmesinin uygun olduğu",2026-12-09,akademik,arama_ozeti_dogrulanmadi
05,Amasya,şeker pancarı,yazlık,30 Mart (en yüksek kök verimi tarihi),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Suluova (Ladik'te Nisan ortası şeker oranı en iyi); 1995 tezi,https://acikbilim.yok.gov.tr/handle/20.500.12812/385528,YÖK Açık Bilim - tez (erişilemedi; URL arama sonucundan),"Suluova'da en yüksek kök verimi 30 Mart ekiminden (özet)",2026-12-09,akademik,arama_ozeti_dogrulanmadi
05,Amasya,şeker pancarı,yazlık,kaynak bulunamadı,kaynak bulunamadı,11 Eylül 2023 (fabrika alım kampanyası başlangıcı),kaynak bulunamadı,Suluova Amasya Şeker Fabrikası; kampanya ≠ tarla hasadı,https://www.haberturk.com/amasya-haberleri/39301844-amasya-seker-fabrikasinda-72-pancar-alim-kampanyasi-icin-toren-duzenlendi,haber,"70. pancar alım kampanyası 11 Eylül 2023'te başlayacak (özet)",2026-12-09,haber,arama_ozeti_dogrulanmadi
05,Amasya,diğer tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2025 Faaliyet Raporunda takvim yok; Tarım Takvimi menüsü yok,https://amasya.tarimorman.gov.tr/Belgeler/BRİFİNG/2025%20YILI%20AMASYA%20İL%20TARIM%20VE%20ORMAN%20MÜDÜRLÜĞÜ%20FAALİYET%20RAPORU.pdf,Amasya İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
37,Kastamonu,siyez buğdayı,kışlık (sonbahar),Ekim,kaynak bulunamadı,Temmuz,Ağustos,İhsangazi,https://www.haberturk.com/kastamonu-haberleri/115547596-ciftcilerin-ekim-mesaisi-basladi-12-bin-yillik-siyez-toprakla-bulustu,haber (Habertürk; halktv; ensonhaber),"daha erken hasat yapabilmek ve nemden faydalanmak için sonbaharda ekim ... Temmuz ya da Ağustos ayları içerisinde hasadını",2026-12-09,haber,arama_ozeti_dogrulanmadi
37,Kastamonu,sarımsak (Taşköprü),ilkbahar,Şubat sonu - Mart,Mart,Temmuz başı,10-15 Temmuz,Taşköprü; Çetmi köyü; Taşköprü Sarımsak Üreticileri Birliği beyanı,https://www.haberturk.com/taskopru-sarimsaginda-hasat-basladi-3896632,haber (Habertürk; cumhuriyet.com.tr),"Mart ayında dikilip Temmuz ayında hasat ... hasadın 10-15 Temmuz arasında tamamlanması (özet)",2026-12-09,haber,arama_ozeti_dogrulanmadi
37,Kastamonu,sarımsak (Taşköprü),ilkbahar,Şubat sonu (o yıl erken),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Taşköprü; sıcak ve az karlı kış (2025),https://www.cumhuriyet.com.tr/yasam/taskoprude-4-bin-ailenin-gecim-kapisi-bu-yil-ekim-erken-basladi-2178944,Cumhuriyet (haber),"bu yıl ekim erken başladı (başlık)",2026-12-09,haber,arama_ozeti_dogrulanmadi
57,Sinop,çeltik,yazlık sulu,Mayıs,kaynak bulunamadı,kaynak bulunamadı,Ekim 1. haftası (tamamlanması beklenen),"Boyabat (27 köy); Durağan, Saraydüzü, merkez",https://www.ekonomigazetesi.com/sinop/sinopta-celtik-hasadi-basladi-60259,Ekonomi Gazetesi / Habertürk / TRT Haber,"Boyabat'ta 27 köyde hasat başladı; hasadın ekim ayının ilk haftasında tamamlanması bekleniyor (özet); Mertoğlu köyünde mayıs ayında ekilen çeltik",2026-12-09,haber,arama_ozeti_dogrulanmadi
57,Sinop,çeltik,yazlık sulu,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,video sayfası; tarih yok,https://www.aksam.com.tr/video/guncel/sinopta-celtik-hasadi-basladi/69390,Akşam (video),"Sinop'ta çeltik hasadı başladı (başlık)",2026-12-09,video,arama_ozeti_dogrulanmadi
57,Sinop,diğer tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Brifing sayfası boş; Tarım Takvimi menüsü yok,https://sinop.tarimorman.gov.tr/Menu/74/Brifing-Raporu,Sinop İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
67,Zonguldak,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2024 brifing .pptx bozuk/okunamadı,https://zonguldak.tarimorman.gov.tr/Lists/KutuMenu/Attachments/10/2024%20Y%c4%b1l%c4%b1%20%c4%b0l%20Brifingi.pptx,Zonguldak İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09,resmi,arama_ozeti_dogrulanmadi
74,Bartın,silajlık mısır,ikinci ürün,Haziran son yarısı (buğday hasadından sonra),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,genel rehber; PDF 404,https://bartin.tarimorman.gov.tr/Belgeler/SolMenu/Yetiştiricilik%20Bilgileri/Bitkisel%20Üretim/silajlık%20mısır%20tarımı.pdf,Bartın İl Tarım ve Orman Müdürlüğü (erişilemedi),"ikinci ürün mısır buğday hasadından sonra haziran ayının son yarısında (özet; birebir değil)",2026-12-09,resmi,arama_ozeti_dogrulanmadi
74,Bartın,tarla bitkileri,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Tarım Takvimi sayfası yalnızca fındık ve ceviz içeriyor,https://bartin.tarimorman.gov.tr/Menu/47/Tarim-Takvimi,Bartın İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
78,Karabük,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Brifing: hububat başta; yüksek yerlerde karasal iklim / vadi tabanlarında yumuşak iklim; tarih yok,https://karabuk.tarimorman.gov.tr/Menu/97/Brifing-Raporu,Karabük İl Tarım ve Orman Müdürlüğü,"Yüksek yerlerde karasal iklim görülürken, vadi tabanlarında iklim nispeten yumuşamaktadır.",2026-12-09,resmi,belgeden_dogrulandi
81,Düzce,çeltik (Konuralp pirinci),yazlık sulu,Mayıs,kaynak bulunamadı,Eylül (2024'te başladı),kaynak bulunamadı,Konuralp; ~2.100 dönüm; üretim süresi ~120 gün,https://www.cumhuriyet.com.tr/yasam/osmanli-saray-mutfaginin-gizli-recetesiydi-tadini-bilen-baskasini-yemiyor-uretimi-120-gun-suruyor-2508161,haber (Cumhuriyet; NTV; TRT Haber),"Bölgede mayıs ayında sulak alanda çeltik ekimi yapan üreticiler ... hasadına başladı; üretimi 120 gün sürüyor",2026-12-09,haber,arama_ozeti_dogrulanmadi
81,Düzce,mısır (silajlık ikinci ürün),ikinci ürün,kaynak bulunamadı (fiğ/arpa/yulaf hasadından hemen sonra),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; birinci ürün mısır hasadı ikinci üründen önce biter,https://www.trthaber.com/haber/guncel/silajlik-misir-hasadi-suruyor-801173.html,TRT Haber (İl Müdürü beyanı),"çiftçi fiğ, arpa, yulaf gibi ürünler ekip, o ürünleri toplayıp silaj yapabiliyor. Daha sonra hemen ardından mısır ekip ikinci ürünü bölgemizde rahat elde edebiliyor",2026-12-09,haber,arama_ozeti_dogrulanmadi
81,Düzce,diğer tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2025 Faaliyet Raporunda takvim yok; Tarım Takvimi menüsü yok,https://duzce.tarimorman.gov.tr/Belgeler/PLANVERAPOR/Duzce_Faaliyet_Raporu-2025.pdf,Düzce İl Tarım ve Orman Müdürlüğü,,2026-12-09,resmi,belgeden_dogrulandi
```

### İl bazında eksik listesi
- **05 Amasya:** 2025 Faaliyet Raporu'ndan ana ürünler doğrulandı. Hiçbir ürün için resmi takvim yok; sitede Tarım Takvimi menüsü de yok. Pancar için yalnızca tez ve haber özeti var. Buğday, mısır, ayçiçeği, soğan ve domates için takvim: kaynak bulunamadı.
- **14 Bolu:** Resmi Tarım Takvimi var, ama Çorum ile aynı şablon metin. İlçe ve rakım farkı yok (Gerede ve Mudurnu yaylaları ayrılmamış). Patates ve mısır için tarih: kaynak bulunamadı.
- **19 Çorum:** En iyi kapsanan il: şablon takvim ve 2026'da gerçekleşen hasat durumu. Osmancık çeltiğine özel tarih yalnızca haberde. Nohutun ekim tarihi yalnızca şablondaki "Mayıs" ifadesi.
- **37 Kastamonu:** Resmi kaynak bulunamadı. Brifingler sayfasında belge yok; yayınlar .pub biçiminde (yalnızca PATATES.pub ilgili, okunamadı). Siyez ve Taşköprü sarımsağı için yalnızca haber var.
- **55 Samsun:** İl takviminde Temmuz–Ekim dönemi yok, bu yüzden hasat ayları eksik. Çeltik hasat başlangıcı yalnızca haberde. Ayçiçeği ve şeker pancarı için yalnızca bakım işleri geçiyor, ekim tarihi yok.
- **57 Sinop:** Resmi kaynak bulunamadı (brifing sayfası boş). Boyabat çeltiği için yalnızca haber ve video var.
- **60 Tokat:** Ana ürünler doğrulandı (2025 raporu). Takvim için yalnızca Kazova buğday denemesi var. Domates, şeker pancarı, ayçiçeği, mısır ve soğan için resmi tarih: kaynak bulunamadı.
- **67 Zonguldak:** Hiçbir şey bulunamadı. Brifing .pptx dosyaları var, ancak 2024 dosyası bozuk indi; 2013–2023 dosyaları denenmedi.
- **74 Bartın:** Tarım Takvimi yalnızca fındık ve ceviz için. Faaliyet raporundaki tarla bitkileri tablosu şüpheli. Silajlık mısır rehberi 404.
- **78 Karabük:** Ana ürünler ve iklim farkı doğrulandı. Tarih: kaynak bulunamadı.
- **81 Düzce:** Ana ürünler doğrulandı (mısır ve fındık). Konuralp çeltiği ve ikinci ürün mısır için yalnızca haber var.

**Önerilen sonraki adımlar**
- Zonguldak'ın 2023 ve daha eski .pptx brifinglerini denemek.
- Çorum ve Amasya'nın 2024 brifingleri "401" döndü; yetki gerektiriyor olabilir.
- Kastamonu'nun .pub yayınlarını dönüştürmek (libmspub gerekir).
- Çorum'un 2026 Mart–Ağustos aylık raporlarını taramak. Bunlar fenolojik gözlemle ekim ve hasat ilerlemesini verebilir.
