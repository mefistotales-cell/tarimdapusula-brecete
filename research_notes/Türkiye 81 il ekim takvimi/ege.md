# Ege Bölgesi (8 il) ekim/dikim ve hasat takvimi: kaynak araştırması

Kapsam: 3 Afyonkarahisar, 9 Aydın, 20 Denizli, 35 İzmir, 43 Kütahya, 45 Manisa, 48 Muğla, 64 Uşak. Belgeler 2026-12-09/10 tarihinde indirildi.

**Yöntem ve erişim notu.**
- WebFetch hiçbir tarimorman alt alan adını çözemedi. Bu yüzden belgeler `curl` (proxy üzerinden) ve `pdftotext` ile okundu.
- `dogrulama=belgeden_dogrulandi` olan her alıntı indirilen tam metinde birebir bulundu.
- `arama_ozeti_dogrulanmadi` satırları yalnızca WebSearch özetinden geliyor. Bunlarda URL ile alıntı eşleşmesi kesin değil. Haberler resmi kaynak değildir.
- **SharePoint `BelgelerArsiv/...` yolları NTLM kimlik doğrulaması istiyor (HTTP 401).** Bu yüzden şu belgeler herkese kapalı:
  - Denizli broşürleri (Ayçiçeği, Biber, Domates, Karpuz, Susam, Pamuk Hasadı, Lavanta vb.)
  - Ege TAE (Menemen) çiftçi broşürleri (Buğday 91, Mısır 99, Susam 135, Tütün fidesi 85, Arpa 125, Nohut 90, Fasulye 71 vb.)
  - Aydın master planı
  - Manisa Brifing 2018
- `Belgeler/...` altındaki bazı dosyalar artık 404 veriyor: Aydın pamuk ve susam broşürleri, Kütahya fasulye/arpa/susam/yonca leaflet'leri, Manisa Brifing 2022/2023.
- `ci.turkpatent.gov.tr` (coğrafi işaret belgeleri) indirme izni verilmedi. `itb.org.tr` atlandı. YouTube ve Reddit hostları erişilemez.
- **Düzeltme:** Önceki sürümde Uşak'a atfedilen `dergipark 2524920` aslında Ege ağızlarındaki tarım aletleri üzerine bir dil çalışması. Uşak ile ilgili değil, kaldırıldı.

## 1. Her ilin ana tarla ve sebze ürünleri hangileri (alan/üretim, resmi kaynak)?

### Takeaway
Sekiz ilin tamamı için ana ürünler Bakanlık (TRGM) **Tarımsal Yatırım Rehberi 2025** tablolarından doğrulandı. Tabloların kaynağı TÜİK 2024 verisi. Manisa için il müdürlüğü 2025 Faaliyet Raporu'ndaki alan tablosu, Kütahya için 2025 Faaliyet Raporu ayrıca okundu.

### Cited Findings
Rehberdeki Tablo 3 (seçilmiş tarla bitkileri, ton) ve Tablo 5 (seçilmiş sebzeler, ton), kaynak "TÜİK 2024". Bu tablolar ilin önemli ürünlerinden bir seçki, tam sıralama değil.
- **Afyonkarahisar** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Afyonkarahisar%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: şeker pancarı 841.495 t; patates 688.152 t (Türkiye'nin %9,97'si); buğday 386.732 t; arpa 282.437 t; dane mısır 105.918 t; ayçiçeği 33.394 t; haşhaş tohumu 1.982 t (Türkiye'nin %23,48'i); lavanta 612 t.
  - Sebze: turşuluk hıyar 80.516 t (%29,33); kuru soğan 42.514 t; sivri biber 21.732 t; balkabağı 15.935 t; taze fasulye 15.973 t.
- **Aydın** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Ayd%C4%B1n%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: kütlü pamuk 246.546 t (Türkiye'nin %10,99'u); yonca (yeşil ot) 948.991 t; buğday 192.575 t; arpa 217.757 t; adi fiğ 157.285 t; dane mısır 38.937 t.
  - Sebze: sofralık domates 69.578 t; enginar 6.615 t (%17,37); sap kereviz 848 t (%90,21); pırasa 4.172 t.
  - Rehberde ayrıca: "Aydın İlinde 2022 yılında 24.400 dekar alanda çilek dikimi yapılarak..."
- **Denizli** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Denizli%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: şeker pancarı 175.922 t; arpa 156.664 t; dane mısır 143.388 t; buğday 116.285 t; kütlü pamuk 58.617 t.
  - Sebze: kavun 100.528 t; sofralık domates 97.908 t; karpuz 81.761 t; salçalık biber 48.001 t.
- **İzmir** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/%C4%B0zmir%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: patates 478.656 t (%6,94); buğday 180.356 t; kütlü pamuk 159.528 t; arpa 117.066 t; dane mısır 61.007 t.
  - Sebze: salçalık domates 918.829 t; turşuluk hıyar 80.295 t (%29,25); salçalık biber 79.141 t; ıspanak 54.913 t (%23,15).
  - Ödemiş ayrıca "İzmir'deki patates ekim alanının %80'ni" karşılıyor ([Ceylan ve ark. 2016](https://dergipark.org.tr/en/download/article-file/418999)).
- **Kütahya** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/K%C3%BCtahya%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: şeker pancarı 410.108 t; buğday 275.686 t; arpa 151.211 t; nohut 4.867 t; kuru fasulye 2.185 t.
  - Sebze: sofralık domates 62.352 t; sivri biber 11.386 t; kavun 7.999 t.
  - [Kütahya 2025 Faaliyet Raporu](https://kutahya.tarimorman.gov.tr/Belgeler/KUTAHYA%20IL%20FAALIYET%20RAPORU%202025.docx): "Altıntaş ve Aslanapa ilçelerimizin ağırlıklı üretim yaptığı arpa ve buğday ürünleri, yaklaşık % 88'lik oranla en çok üretimi yapılan ürünler". Raporda "İlimiz geçiş bölgesi özelliklerini taşıdığından dolayı ekiliş yoğunlukları bölgesel farklılıklar göstermektedir" ifadesi de geçiyor. Başlıca ürünler listesinde şekerpancarı, kenevir, haşhaş, patates ve soğan da var.
- **Manisa** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Manisa%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: buğday 216.293 t; dane mısır 151.830 t; arpa 139.024 t; kütlü pamuk 81.684 t; tütün 13.497 t (%12,50).
  - Sebze: salçalık domates 1.120.064 t (%17,21); karpuz 125.038 t; salçalık biber 115.903 t; kavun 69.521 t; turşuluk hıyar 39.746 t.
  - [Manisa 2025 Faaliyet Raporu, Tablo 9](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf), 2024 alanları (da): Buğday (Diğer) 776.594; Arpa 355.479; Tütün 190.886; Pamuk 146.791; Silajlık mısır 139.123; Dane mısır 135.971; Susam 35.876.
  - Bağ alanı 877.598 da, bunun 658.424 da'ı çekirdeksiz kurutmalık.
  - Sebze alanı (da): salçalık domates 130.578; salçalık biber 29.930; kavun 26.624; karpuz 25.391.
  - Raporda ayrıca: "Daha ılıman ve rakımın düşük olduğu kuzey ilçelerinde örtü altı yetiştiricilik ile birlikte sebze tarımı daha yoğun yapılmaktadır."
  - **Çelişki:** Buğday üretimi faaliyet raporunda "Buğday (Diğer)" 196.893 t, rehberde 216.293 t. Fark muhtemelen makarnalık buğdayın dahil edilip edilmemesinden kaynaklanıyor, kaynakta açıklanmıyor.
- **Muğla** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/Mu%C4%9Fla%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tarla: tritikale (yeşil ot) 130.212 t (%10,22); buğday 74.115 t; arpa 67.174 t; patates 13.938 t; dane mısır 10.452 t.
  - Sebze: sofralık domates 464.064 t (%5,72); patlıcan 39.402 t; sakız kabağı 19.312 t; karpuz 21.055 t.
  - Seralarda: "Muğla'nın Seydikemer (%48.95), Fethiye (%32.75) ve Ortaca (%14.69)" ([Örük & Engindeniz 2019](https://dergipark.org.tr/en/download/article-file/816629)).
- **Uşak** — [Rehber 2025](https://www.tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tar%C4%B1msal%20yat%C4%B1r%C4%B1m%20rehberi/U%C5%9Fak%20Tar%C4%B1msal%20Yat%C4%B1r%C4%B1m%20Rehberi-2025.pdf)
  - Tablo yalnız Türkiye payı yüksek ürünleri veriyor: haşhaş kapsülü 1.105 t (%17,23); tütün 9.945 t (%9,21); susam 1.238 t (%8,57); hayvan pancarı 1.776 t; adaçayı 210 t.
  - Sebze: sofralık domates 34.575 t; kavun 16.804 t; karpuz 8.363 t.
  - Buğday ve arpa tabloda yok, bu yüzden Uşak'ta alan bakımından birinci ürün bu belgeden belirlenemiyor.

### Inferences
- Pamuk Aydın, İzmir, Manisa ve Denizli için; haşhaş Afyonkarahisar ve Uşak için; şeker pancarı Afyonkarahisar, Kütahya ve Denizli için; sebzede salçalık domates Manisa ve İzmir, sera domatesi Muğla için takvim önceliği taşıyor.

### Gaps
- Uşak için buğday ve arpa alan/üretim değeri bu kaynakta yok. TÜİK il tablosu çekilmedi.
- Aydın master planı (2019) NTLM 401, erişilemedi.

## 2. Her il × ürün için kaynakta yazan ekim/dikim ve hasat penceresi nedir?

### Takeaway
- Bölgede il müdürlüğünce yayımlanmış tek gerçek aylık takvim **Muğla İl Tarım ve Orman Müdürlüğü "Tarım Takvimi"** sayfası. Bu sayfa doğrulandı. Diğer yedi ilin sitelerinde "Tarım Takvimi" sayfası yok; İzmir'de yalnız turunçgil aylık takvimi var.
- Pamukta il ve ilçe bazında belgeye dayalı tarihler iki akademik kaynaktan geliyor:
  - ADÜ 2022 çalışması: 2020 yılında 8 ilçede kayıtlı ekim ve hasat tarihleri.
  - ADÜ 2015 makalesi: Aydın'da pamuk hasadı 15 Eylül – Kasım başı.
- Haşhaş (Afyonkarahisar, Uşak) akademik kaynaklarla doğrulandı.
- Diğer bulguların çoğu haber ve arama özeti düzeyinde.

### Cited Findings
- **Muğla (resmi, doğrulandı)** — [Tarım Takvimi](https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi):
  - Buğday ve arpa: "Buğday ve arpa ekimine bu ayın ortalarında başlanmalıdır" (Ekim), "Buğday arpa ekimi en geç bu a[y]ın ortalarında bitirilmelidir" (Kasım).
  - Ayçiçeği: ekim Nisan'ın ilk haftasında başlar, Mayıs'ın ilk haftasında tamamlanır. Erken ekilen çeşitlerde hasat Ağustos'ta başlar.
  - Pancar: ekim Nisan ortasından Mayıs ortasına.
  - Çeltik: ekim Mayıs sonuna kadar tamamlanır, hasat Ekim ayında ve en geç ay sonunda biter.
  - Fasulye ve nohut ekimi Mayıs'ta.
  - Soğan ve sarımsak Şubat'ın ikinci yarısından sonra ekilir.
  - Mart'ta tütün fidelikleri kurulur ve yazlık hububat ekimi devam eder.
  - Sebze fideleri Mayıs sonuna kadar tarlaya dikilir, hasadı Temmuz'da başlar.
  - İkinci mahsul ekimi Temmuz ve Ağustos'ta.
  - Hububat hasadı Temmuz–Ağustos.
  - Örtü altında Ekim ayında sonbahar ekim ve dikimi yapılır.
- **Muğla enginar (resmi, doğrulandı)**: "Mayıs ayında dikimi yapılan fidelerin, Eylül ayından itibaren hasat edilmeye başlandığını". Rakım farkı nedeniyle "il genelinde 12 ay boyunca enginar hasadı yapılabildiğini" — [İl Müdürlüğü haberi 24.04.2025](https://mugla.tarimorman.gov.tr/Haber/1227/Muglada-Enginar-Tarla-Gunu-Duzenlendi).
- **Muğla sera domatesi (akademik, doğrulandı)**: Seydikemer, Fethiye ve Ortaca'da 4 sezon var: "kışlık (Eylül-Ekim), baharlık (Kasım-Aralık), yazlık (Nisan-Mayıs) ve güzlük (Ağustos-Temmuz)". Dikimlerin %82'si kışlık — [Kor & Dinler 2022](https://dergipark.org.tr/en/download/article-file/2074534).
- **Pamuk 2020 ilçe kayıtları (akademik, doğrulandı)** — [Kaynak & Kurt, ADÜ 2022](https://dergipark.org.tr/tr/download/article-file/3075039), Çizelge 1, ekim / hasat:

  | İl | İlçe | Ekim | Hasat |
  |---|---|---|---|
  | Aydın | Efeler | 30 Nisan | 20 Ekim |
  | Aydın | Söke | 3 Mayıs | 18 Ekim |
  | İzmir | Torbalı | 24 Nisan | 23 Ekim |
  | İzmir | Menemen | 3 Mayıs | 21 Ekim |
  | İzmir | Bergama | 30 Nisan | 10 Ekim |
  | Denizli | Sarayköy | 5 Mayıs | 16 Ekim |
  | Manisa | Akhisar | 22 Nisan | 2 Ekim |
  | Muğla | Milas | 2 Mayıs | 8 Ekim |

  Bunlar tek bir yılın tarla kayıtları, öneri değil. Çalışma vejetasyon süresini "(Nisan-Ekim)" olarak veriyor.
- **Aydın pamuk (akademik, doğrulandı)**: "Aydın ilinde pamuk hasadı Eylül'ün 15'inde başlayıp Kasım başlarında sona ermektedir." İkinci ürün denemesinde ekim 1 ve 15 Haziran, buğday 20 Mayıs'ta hasat edildi; pamukta I. el hasat 30 Ekim ve 10 Kasım, II. el 15 ve 25 Kasım 2012 — [Orhan Baran & Kaynak 2015](https://dergipark.org.tr/en/download/article-file/259482).
- **Aydın mısır (akademik, doğrulandı)**:
  - Birinci ürün ekimleri 25.04.2005 ve 28.04.2006 tarihlerinde yapıldı ([Koca ve ark. 2009](https://dergipark.org.tr/en/download/article-file/259623)).
  - "İkinci ürün ekim zamanı Temmuz başıdır" ([Koca ve ark. 2010](https://dergipark.org.tr/en/download/article-file/59344)).
- **İzmir (Bornova) ikinci ürün silajlık mısır**: ekim zamanları 30 Haziran ve 15 Temmuz (deneme) — [Geren ve ark. 2003](https://dergipark.org.tr/en/download/article-file/59066).
- **Uşak haşhaş (akademik, doğrulandı)**:
  - "Uşak ilinde kışlık ekim yapılır". Çimlenme yetersiz kalırsa ilkbahar başında yazlık ekim yapılır. "Ekim ayı içinde ekilen kışlık haşhaşla Mart ayı içinde ekilen yazlık haşhaşın olgunlaşma dönemi aynı aya (Haziran sonu) tekabül eder." — [Kadıoğlu](https://dergipark.org.tr/tr/download/article-file/26889).
  - Denemede sonbahar ekimi 15 Kasım'da yapıldı. "en uygun ilkbahar ekim zamanı şubatın ilk 15 günü olsa da, ilkbahar ekimler ekonomik olmamakta" — [MKÜ TBD 2021](https://dergipark.org.tr/en/download/article-file/1745355).
- **Afyonkarahisar haşhaş (akademik, doğrulandı)**: "Güz döneminde ekilen haşhaş bitkileri ekim ayının ilk haftasında, yaz döneminde ekilen haşhaş bitkileri ise mart ayının sonu ile nisan ayının başında ekilmektedir" (Erdurmuş & Öneş 1990'a atıf). Yöre, sert kışlar nedeniyle yazlık ekimi tercih ediyor — [Karakaya 2025](https://dergipark.org.tr/tr/download/article-file/4182446).
- **Ulusal haşhaş talimatı (resmi, doğrulandı)**: "Sonbahar ekimi ... bölgelere göre Eylül ortası ile Ekim ayı sonunda yapılır." — [TTSM Teknik Talimatı](https://www.tarimorman.gov.tr/BUGEM/TTSM/Belgeler/Tescil/Teknik%20Talimatlar/End%C3%BCstri%20Bitkileri/hashs.pdf).
- **Doğrulanmamış, haber ve arama özeti** (CSV'de `arama_ozeti_dogrulanmadi`):
  - Afyonkarahisar haşhaş: kasımda ekilir, temmuz başında hasat edilir.
  - Sandıklı patates: yazlık ekim mart başı–nisan sonu, hasat temmuz sonu; kışlık ekim nisan sonu–temmuz, hasat ağustos sonu.
  - Ödemiş yaz patatesi: ekim ocak sonu–şubat, hasat mayıs–15 Temmuz. Kışlık patateste hasat kasım–ocak.
  - Kütahya kuru fasulye: ekim "Nisan sonu ile Mayıs ayı başı" (il müdürlüğü leaflet'i, artık 404).
  - Kütahya şeker pancarı: nisanda ekilir, eylül sonundan itibaren sökülür.
  - Uşak susam (coğrafi işaret belgesi): ana ürün hasadı ağustos–eylül, ikinci ürün hasadı ekim.
  - Ege tütün fidesi dikimi 20 Mart–15 Nisan (ders notu).
  - Manisa salçalık domates hasadı 2026'da temmuz ortasında başladı.
  - İTB raporlarına göre Ege'de pamuk ekimi Nisan sonu–Mayıs başı, ikinci ürün pamuk Haziran ortası.

### Inferences
- Belgeye dayalı pamuk kayıtları ve İTB özetleri tutarlı: Ege'de ana ürün pamuk ekimi Nisan'ın son on günü ile Mayıs'ın ilk haftası arasında yapılıyor, makineli hasat Ekim'de. Bu, 8 ilçenin tek yıllık verisine ve doğrulanmamış borsa özetlerine dayanan bir genelleme.

### Gaps
- Afyonkarahisar, Denizli, Kütahya ve Uşak için il müdürlüğü kaynaklı buğday ve arpa takvimi yok. Yalnız Muğla'nın resmi takvimi var.
- Şeker pancarı için resmi bir takvim yok; yalnız Muğla "pancar" ve Kütahya haberi var.
- Manisa tütün ve üzüm, Denizli kavun ve şeker pancarı, İzmir salçalık domates ve ıspanak için takvim yok. Afyonkarahisar ve İzmir'deki hıyar için de takvim bulunamadı.
- Pamuk için bir "önerilen hasat penceresi" yalnız Aydın'da var.
- **YouTube ve Reddit/forum:** WebSearch'te ilgili il ve ürünlere dair tarih içeren YouTube veya Reddit/Ekşi sonucu çıkmadı, bu yüzden video/forum satırı yok.
  - Bulunan video sayfaları tarih bilgisi taşımıyor: [TRT Haber video, Ödemiş'te organik patates üretimi](https://www.trthaber.com/videolar/odemiste-organik-patates-uretimi-32839.html), [haberler.com/izle/835CA067A000](https://www.haberler.com/izle/835CA067A000/), [Gazete Vatan video, Saruhanlı'da domates hasadı başladı](https://www.gazetevatan.com/video/kilogram-fiyati-3-5-ile-5-lira-arasinda-degisiyor-saruhanlida-domates-hasadi-basladi-video-2392567).

## 3. Kaynaklarda ilçe veya rakım farkı belirtilmiş mi?

### Takeaway
Evet, sınırlı olarak:
- Muğla enginar: rakım farkı sayesinde 12 ay hasat yapılıyor.
- Manisa: kuzey ilçelerinde rakım düşük olduğu için örtü altı ve sebze daha yoğun.
- Uşak haşhaş: Haziran sıcaklığı düşük olduğundan hasat Manisa merkeze göre geç.
- Kütahya: geçiş bölgesi olduğu için ekiliş bölgesel farklılık gösteriyor.
- Pamuk: 8 ilçe arasında 2020 kayıtlarında 2 Ekim (Akhisar) ile 23 Ekim (Torbalı) arasında hasat farkı var.

### Cited Findings
- "Muğla'nın farklı rakımlara sahip bölgelerinde yapılan üretim sayesinde, il genelinde 12 ay boyunca enginar hasadı yapılabildiğini" — [Muğla İl Müd.](https://mugla.tarimorman.gov.tr/Haber/1227/Muglada-Enginar-Tarla-Gunu-Duzenlendi)
- "Daha ılıman ve rakımın düşük olduğu kuzey ilçelerinde örtü altı yetiştiricilik ile birlikte sebze tarımı daha yoğun yapılmaktadır." — [Manisa 2025 Faaliyet Raporu](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf)
- Uşak'ta Haziran'daki "19.8 oC ortalama sıcaklık hasat döneminin gecikmesine neden olur. Oysa Manisa merkez ilçede Haziran ayındaki ortalama sıcaklıkların yaklaşık 5oC daha fazla olası erken hasat olanağı sağlar." — [Kadıoğlu](https://dergipark.org.tr/tr/download/article-file/26889)
- "İlimiz geçiş bölgesi özelliklerini taşıdığından dolayı ekiliş yoğunlukları bölgesel farklılıklar göstermektedir." — [Kütahya 2025 Faaliyet Raporu](https://kutahya.tarimorman.gov.tr/Belgeler/KUTAHYA%20IL%20FAALIYET%20RAPORU%202025.docx)
- Pamuk ilçe farkları (2020) — [ADÜ 2022](https://dergipark.org.tr/tr/download/article-file/3075039)
- Sandıklı, Kızılören ve Hocalar'da haşhaş hasadı yağmur nedeniyle erken başladı (haber, doğrulanmadı).

### Inferences
- Afyonkarahisar ve Uşak'ta haşhaşta güzlük ile yazlık ekim seçimi kış şiddetine bağlı. Bu, kaynaklarda ilçe farkından çok yıl farkı olarak anlatılıyor.

### Gaps
- Kütahya ve Afyonkarahisar'ın yüksek kesimleri için rakıma göre ekim tarihi veren kaynak bulunamadı.

### CSV (15 sütun; erisim_tarihi 2026-12-09; 46 doğrulanmış + 27 doğrulanmamış satır)

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi,kaynak_turu,dogrulama
3,Afyonkarahisar,haşhaş,güzlük (kışlık),Ekim 1. hafta,Ekim 1. hafta,kaynak bulunamadı,kaynak bulunamadı,Afyonkarahisar yöresi; Erdurmuş ve Öneş 1990'a atıf,https://dergipark.org.tr/tr/download/article-file/4182446,Folklor Akademi Dergisi 8(3) 2025 (Karakaya),"Güz döneminde ekilen haşhaş bitkileri ekim ayının ilk haftasında, yaz döneminde ekilen haşhaş bitkileri ise mart ayının sonu ile nisan ayının başında ekilmektedir",2026-12-09,akademik,belgeden_dogrulandi
3,Afyonkarahisar,haşhaş,yazlık,Mart sonu,Nisan başı,kaynak bulunamadı,kaynak bulunamadı,Afyonkarahisar yöresi; kışlar sert olduğundan yazlık ekim daha çok tercih ediliyor (KK-1),https://dergipark.org.tr/tr/download/article-file/4182446,Folklor Akademi Dergisi 8(3) 2025 (Karakaya),Kışların sert geçmesinden dolayı ise yörede haşhaş bitkisi ekimi daha çok yaz döneminde tercih edilmektedir,2026-12-09,akademik,belgeden_dogrulandi
3,Afyonkarahisar,haşhaş,güzlük (tarihî kayıt 1826),Eylül,Eylül,Temmuz,Temmuz,Leon De Laborde seyahatnamesi (Özpınar 2019'dan aktarım); güncel takvim değil,https://dergipark.org.tr/tr/download/article-file/4182446,Folklor Akademi Dergisi 8(3) 2025 (Karakaya),Haşhaş eylül ayında ekilir. Bitki kışı toprak altında geçirir. ... Çiçek öldükten sonra temmuz ayında hasat edilir.,2026-12-09,akademik,belgeden_dogrulandi
3,Afyonkarahisar,haşhaş,tarihî kayıt 1830'lar (çizim hasadı),kaynak bulunamadı,kaynak bulunamadı,Haziran ortası (en erken),~2 ay sürer,Josiah Brewer seyahatnamesi; güncel takvim değil,https://dergipark.org.tr/tr/download/article-file/4182446,Folklor Akademi Dergisi 8(3) 2025 (Karakaya),Hasat yaklaşık iki ay sürer. En erken haziran ortasında başlar.,2026-12-09,akademik,belgeden_dogrulandi
3,Afyonkarahisar,haşhaş,kışlık,Kasım,kaynak bulunamadı,Temmuz başı,kaynak bulunamadı,merkez ve ilçeler; haberin URL eşleşmesi belirsiz,https://www.trthaber.com/haber/guncel/afyonkarahisarda-hashas-hasadi-basladi-500713.html,basın,Afyonkarahisar merkez ve ilçelerinde kasım ayında ekimine başlanan haşhaşlar temmuz ayı başlarında hasat edilmeye başlandı.,2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,haşhaş,kışlık,kaynak bulunamadı,kaynak bulunamadı,1 Temmuz,15 Temmuz,üretici beyanı; URL eşleşmesi belirsiz,https://www.bursahakimiyet.com.tr/gundem/hashas-hasadi-devam-ediyor-1675682,basın,Temmuz ayının 1 ve 15'i arası,2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,haşhaş,kışlık,kaynak bulunamadı,kaynak bulunamadı,erken (yağmur),kaynak bulunamadı,Sandıklı; Kızılören; Hocalar,https://finans.mynet.com/haber/detay/finans/afyonkarahisarda-hashas-hasadi-erken-basladi/179701/,basın,"Sandıklı, Kızılören ve Hocalar ilçelerindeki haşhaş hasadı yağmur nedeniyle erken başladı.",2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,patates,yazlık,Mart başı,Nisan sonu,Temmuz sonu,kaynak bulunamadı,"Sandıklı; yerel haber, URL eşleşmesi belirsiz",https://www.haberler.com/sandikli-da-patates-hasadi-basladi-16127188-haberi/,basın,Yazlık ekimler mart başında başlıyor ve nisan ayı sonlarına kadar sürüyor. ... patates hasadı ise yazlık ekimlerde temmuz ayı sonlarında,2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,patates,kışlık (geççi),Nisan sonu,Temmuz,Ağustos son günleri,kaynak bulunamadı,"Sandıklı; yerel haber, URL eşleşmesi belirsiz",https://www.haberler.com/sandikli-da-patates-hasadi-basladi-16127188-haberi/,basın,Kışlık ekim ise nisan ayı sonunda başlayarak temmuz ayına kadar sürüyor. ... kışlık ekimlerde ağustos ayının son günlerinde başlıyor.,2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,patates,ikinci ekim,Temmuz,Temmuz,Kasım başı,Kasım başı,Sandıklı; 2023 haberi,https://www.cumhuriyet.com.tr/yasam/afyonkarahisarda-hasat-donemi-sona-erdi-sandiklida-agriya-patatesi-2137770,basın,ikinci ekim patateslerin temmuzda ekildiğini ve kasımın başında hasat edildiğini ifade etti.,2026-12-09,haber,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,patates (coğrafi işaret),ana,Nisan,Mayıs,Eylül,Kasım (uzayabilir),toprak sıcaklığı 8°C üstü; belge bölgesi özette görünmedi; ci.turkpatent.gov.tr erişilemedi,https://ci.turkpatent.gov.tr/Files/GeographicalSigns/cb735443-7068-4298-855a-8a01ec6a4044.pdf,TÜRKPATENT coğrafi işaret belgesi,"dikim nisan/mayıs, hasat çoğunlukla eylül-ekim, kasıma uzayabilir (arama özetinden, verbatim değil)",2026-12-09,resmi,arama_ozeti_dogrulanmadi
3,Afyonkarahisar,buğday/arpa/şeker pancarı/mısır/ayçiçeği,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il müdürlüğü sitesinde Tarım Takvimi sayfası bulunamadı,https://afyonkarahisar.tarimorman.gov.tr/,Afyonkarahisar İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09,resmi,belgeden_dogrulandi
9,Aydın,pamuk,ana ürün,kaynak bulunamadı,kaynak bulunamadı,15 Eylül,Kasım başı,Aydın ili geneli,https://dergipark.org.tr/en/download/article-file/259482,ADÜ Ziraat Fak. Derg. 2015;12(1):23-31 (Orhan Baran & Kaynak),Aydın ilinde pamuk hasadı Eylül'ün 15'inde başlayıp Kasım başlarında sona ermektedir.,2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,pamuk,ana ürün (2020 gözlem),30 Nisan,30 Nisan,20 Ekim,20 Ekim,Efeler; tek yıl tarla kaydı (defoliant 5 Ekim),https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Efeler: 30 Nisan / 20 Ekim,2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,pamuk,ana ürün (2020 gözlem),3 Mayıs,3 Mayıs,18 Ekim,18 Ekim,Söke; tek yıl tarla kaydı (defoliant 3 Ekim),https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Söke: 3 Mayıs / 18 Ekim,2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,pamuk,ikinci ürün (deneme 2012),1 Haziran,15 Haziran,30 Ekim (I. el),25 Kasım (II. el),Aydın; buğday sonrası; buğday 20 Mayıs'ta hasat edildi; deneme tarihleri öneri değil,https://dergipark.org.tr/en/download/article-file/259482,ADÜ Ziraat Fak. Derg. 2015;12(1):23-31,"Ekim, 1 Haziran ve 15 Haziran tarihlerinde ... I. el hasat sırasıyla 30 Ekim 2012 ve 10 Kasım 2012 tarihlerinde, II. el hasat ise sırasıyla 15 Kasım 2012 ve 25 Kasım 2012",2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,buğday (pamuk öncesi),kışlık,kaynak bulunamadı,kaynak bulunamadı,20 Mayıs,20 Mayıs,ADÜ deneme alanı 2012; tek gözlem,https://dergipark.org.tr/en/download/article-file/259482,ADÜ Ziraat Fak. Derg. 2015;12(1):23-31,"Deneme alanında kışlık ekim olarak yetiştirilmiş olan buğday, Mayıs ayının 20'sinde hasat edilmiştir.",2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,mısır (dane),birinci ürün (deneme),25 Nisan,28 Nisan,kaynak bulunamadı,kaynak bulunamadı,ADÜ deneme 2005-2006; deneme tarihleri,https://dergipark.org.tr/en/download/article-file/259623,ADÜ Ziraat Fak. Derg. 2009;6(1):41-52 (Koca ve ark.),birinci ürün ekimleri 25.04.2005 ve 28.04.2006 tarihlerinde yapılmış,2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,mısır (dane),ikinci ürün,Temmuz başı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Aydın ili; ikinci tarih sayfa kesiminden okunamadı (07.07.2005 ve ...),https://dergipark.org.tr/en/download/article-file/59344,Ege Üniv. Ziraat Fak. Derg. 2010;47(2):181-190 (Koca ve ark.),İkinci ürün ekim zamanı Temmuz başıdır,2026-12-09,akademik,belgeden_dogrulandi
9,Aydın,pamuk,ana ürün (yağışlı yıl),kaynak bulunamadı,Mayıs,kaynak bulunamadı,kaynak bulunamadı,Söke; su basan alanlar; yıl belirsiz haber,"https://www.ntv.com.tr/galeri/turkiye/turkiyenin-beyaz-altini-yuzunu-gosterdi-cocuk-gibi-ekmek-ve-ilgi-istiyor,3NBM8AFYpEik0h8NBSWGAg",basın,tarlaya girebilmek için mayıs ayının gelmesi gerektiği (özet),2026-12-09,haber,arama_ozeti_dogrulanmadi
9,Aydın,pamuk,geç ekim,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Aydın Merkez köyleri; tav suyu ile geç ekim -> geç olgunlaşma,https://itb.org.tr/dosya/rekolteraporu/20232024-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası rekolte raporu (rapor yılı belirsiz),Aydın Merkez köyleri tarlalarına tav suyu verip ekim yapmışlardır. Bu durumda ekimler geç kalmış ve pamuklar oldukça geç olgunluğa ulaşmıştır.,2026-12-09,borsa_birlik,arama_ozeti_dogrulanmadi
9,Aydın,susam / pamuk (il müdürlüğü broşürleri),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,belgeler 404 / BelgelerArsiv NTLM 401 - erişilemedi,https://aydin.tarimorman.gov.tr/Belgeler/2021/susam%20liflet.doc,Aydın İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09,resmi,arama_ozeti_dogrulanmadi
20,Denizli,pamuk,ana ürün (2020 gözlem),5 Mayıs,5 Mayıs,16 Ekim,16 Ekim,Sarayköy; tek yıl tarla kaydı (defoliant 2 Ekim),https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Sarayköy: 5 Mayıs / 16 Ekim,2026-12-09,akademik,belgeden_dogrulandi
20,Denizli,lavanta,çok yıllık,kaynak bulunamadı,kaynak bulunamadı,Temmuz,Temmuz,il müdürlüğü broşürü; BelgelerArsiv NTLM 401,https://denizli.tarimorman.gov.tr/BelgelerArsiv/Download/Lifletler/BK_Lavanta.pdf,Denizli İl Tarım ve Orman Müdürlüğü,"Temmuz ayında tam çiçeklenmeye ulaşır ve bu dönemde hasat edilir (özet, verbatim değil)",2026-12-09,resmi,arama_ozeti_dogrulanmadi
20,Denizli,şeker pancarı/buğday/mısır/arpa/kavun/domates,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il sitesinde 'Tarım Takvimi' sayfası yok; broşürler BelgelerArsiv altında NTLM 401,https://denizli.tarimorman.gov.tr/Menu/31/Brosurler,Denizli İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09,resmi,belgeden_dogrulandi
35,İzmir,pamuk,ana ürün (2020 gözlem),24 Nisan,24 Nisan,23 Ekim,23 Ekim,Torbalı; tek yıl tarla kaydı,https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Torbalı: 24 Nisan / 23 Ekim,2026-12-09,akademik,belgeden_dogrulandi
35,İzmir,pamuk,ana ürün (2020 gözlem),3 Mayıs,3 Mayıs,21 Ekim,21 Ekim,Menemen; tek yıl tarla kaydı,https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Menemen: 3 Mayıs / 21 Ekim,2026-12-09,akademik,belgeden_dogrulandi
35,İzmir,pamuk,ana ürün (2020 gözlem),30 Nisan,30 Nisan,10 Ekim,10 Ekim,Bergama; tek yıl tarla kaydı,https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Bergama: 30 Nisan / 10 Ekim,2026-12-09,akademik,belgeden_dogrulandi
35,İzmir,silajlık mısır,ikinci ürün (deneme),30 Haziran,15 Temmuz,kaynak bulunamadı,kaynak bulunamadı,Bornova (EÜ deneme tarlası); deneme tarihleri,https://dergipark.org.tr/en/download/article-file/59066,Ege Üniv. Ziraat Fak. Derg. 2003;40(3):57-64 (Geren ve ark.),ana parselleri 2 farklı ekim zamanı (30 Haziran ve 15 Temmuz),2026-12-09,akademik,belgeden_dogrulandi
35,İzmir,patates,kışlık (hasat gözlemi),kaynak bulunamadı,kaynak bulunamadı,Ocak,Ocak,Ödemiş merkez ve köyleri; 2013 toprak örneklemesi,https://dergipark.org.tr/en/download/article-file/418999,Ege Üniv. Ziraat Fak. Derg. 2016;53(3):325-331 (Ceylan ve ark.),Ödemiş' in merkezi ve köylerinde patates hasatı yapılırken (Ocak 2013),2026-12-09,akademik,belgeden_dogrulandi
35,İzmir,patates,yazlık,Ocak sonu,Şubat,Mayıs,15 Temmuz,Ödemiş; Ziraat Odası beyanı,"https://t24.com.tr/haber/odemisli-patates-ureticilerin-hasat-telasi,773587",basın,"Ödemişimizde yaz patatesi olarak adlandırdığımız ürünün ekimi ocak ayı sonu ve şubat ayında yapıldı. ... ilk patates hasadı mayıs ayında başlar, 15 Temmuz'a kadar sürer.",2026-12-09,haber,arama_ozeti_dogrulanmadi
35,İzmir,patates,kışlık (ikinci ürün),kaynak bulunamadı,kaynak bulunamadı,Kasım,Ocak,Ödemiş,"https://t24.com.tr/haber/odemisli-patates-ureticilerin-hasat-telasi,773587",basın,"İkinci ürün dediğimiz kışlık patateste ise hasat kasım ayında başlar, ocak ayına kadar devam eder",2026-12-09,haber,arama_ozeti_dogrulanmadi
35,İzmir,patates,kışlık,kaynak bulunamadı,kaynak bulunamadı,Ağustos,kaynak bulunamadı,Ödemiş; 2018 haberi; diğer haberle çelişiyor,https://www.haber7.com/izmir/2652970-patates-fiyatini-hastalik-artirdi,basın,"kış patatesi ağustos ayında hasat edilir (özet, verbatim değil)",2026-12-09,haber,arama_ozeti_dogrulanmadi
35,İzmir,turunçgil (aylık takvim),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il sitesinde yalnız 'Turunçgil Tarım Takvimi' linkleri var (Temmuz/Ağustos/Ekim/Aralık); tarla bitkisi takvimi yok,https://izmir.tarimorman.gov.tr/Link/42/Ekim-Ayi-Turuncgil-Tarim-Takvimi,İzmir İl Tarım ve Orman Müdürlüğü,içerik indirilmedi,2026-12-09,resmi,arama_ozeti_dogrulanmadi
43,Kütahya,kuru fasulye,yazlık,Nisan sonu,Mayıs başı,kaynak bulunamadı,kaynak bulunamadı,'bölgemiz' = Kütahya; toprak sıcaklığına göre; belge şimdi 404,https://kutahya.tarimorman.gov.tr/Belgeler/KURU%20FASULYET%C4%B0%C5%9ET%C4%B0R%C4%B0C%C4%B0L%C4%B0%C4%9E%C4%B0%20L%C4%B0FLET%C4%B0.pdf,Kütahya İl Tarım ve Orman Müdürlüğü,Toprak sıcaklığı dikkate alındığında bölgemiz için ekim zamanı Nisan sonu ile Mayıs ayı başıdır.,2026-12-09,resmi,arama_ozeti_dogrulanmadi
43,Kütahya,şeker pancarı,ana,Nisan,kaynak bulunamadı,Eylül sonu,kaynak bulunamadı,haber 'bölge' diyor; Kütahya'ya ait olduğu kesin değil,https://www.turkiyegazetesi.com.tr/ekonomi/pancar-hasadinda-sokum-mesaisi-basladi-yilda-350-bin-ton-rekolte-999236,basın,nisan ayında ekilen pancarlar eylül sonundan itibaren sökülmeye başlanırken,2026-12-09,haber,arama_ozeti_dogrulanmadi
43,Kütahya,şeker pancarı,ana,kaynak bulunamadı,kaynak bulunamadı,Eylül sonu (dolaylı),kaynak bulunamadı,Kütahya Şeker KAP: 2023 söküm avansı 28.09.2023 ödendi (hasat tarihi değil),https://paratic.com/kutahya-sekerden-24-7-milyon-tllik-avans-odemesi/,Kütahya Şeker (KAP aktarımı),2023 üretim dönemi sözleşmeli bin 385 pancar üreticisine 28.09.2023 tarihinde toplam 24.761.400.-TL söküm avansı,2026-12-09,diger,arama_ozeti_dogrulanmadi
43,Kütahya,buğday/arpa,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Altıntaş ve Aslanapa ağırlıklı; takvim yok,https://kutahya.tarimorman.gov.tr/Belgeler/KUTAHYA%20IL%20FAALIYET%20RAPORU%202025.docx,Kütahya İl Tarım ve Orman Müdürlüğü 2025 Faaliyet Raporu,"Altıntaş ve Aslanapa ilçelerimizin ağırlıklı üretim yaptığı arpa ve buğday ürünleri, yaklaşık % 88’lik oranla en çok üretimi yapılan ürünler",2026-12-09,resmi,belgeden_dogrulandi
45,Manisa,pamuk,ana ürün (2020 gözlem),22 Nisan,22 Nisan,2 Ekim,2 Ekim,Akhisar; tek yıl tarla kaydı (defoliant 19 Eylül),https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Akhisar: 22 Nisan / 2 Ekim,2026-12-09,akademik,belgeden_dogrulandi
45,Manisa,tütün (Ege genel),fide dikimi,20 Mart,15 Nisan,kaynak bulunamadı,kaynak bulunamadı,Ege Bölgesi geneli (Manisa'ya özgü değil); ders notu,https://acikders.ankara.edu.tr/mod/resource/view.php?id=52565,Ankara Üniv. açık ders notu,"Ege Bölgesi: 20 Mart-15 Nisan (özet, verbatim değil)",2026-12-09,akademik,arama_ozeti_dogrulanmadi
45,Manisa,domates (salçalık),yazlık tarla,kaynak bulunamadı,kaynak bulunamadı,Temmuz ortası (2026),kaynak bulunamadı,"Yunusemre/Şehzadeler; 'yaklaşık 15 gün önce başladı, 1,5 ay daha sürecek' (Temmuz sonu haberi)",https://www.ntv.com.tr/yerel-haberler/galeri-salcalik-domateste-hasat-basladi-ekim-alani-dustu-fiyatlar-gecen-yilin-gerisinde-1734981,basın,"hasat yaklaşık 15 gün önce başladı ve 1,5 ay daha sürecek (özet, verbatim değil)",2026-12-09,haber,arama_ozeti_dogrulanmadi
45,Manisa,sebze fidesi (domates/biber/patlıcan),yazlık,kaynak bulunamadı,Mayıs,kaynak bulunamadı,kaynak bulunamadı,Ege ovaları; fide işletmesi haberi,https://www.istiklal.com.tr/foto-galeri/fide-seralarinda-bahar-mesaisi-928918h,basın,"Ege ovalarında dikim sezonu mayısa kadar sürüyor (özet, verbatim değil)",2026-12-09,haber,arama_ozeti_dogrulanmadi
45,Manisa,domates/biber/patlıcan fidesi,yazlık,24 Nisan 2025 (fide teslimi),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Şehzadeler, Yunusemre, Salihli, Akhisar, Demirci, Ahmetli; fide teslim tarihi = dikim tarihi değil",https://manisa.tarimorman.gov.tr/Haber/911/Manisada-Sebze-Uretimi-Gucleniyor-1-Milyon-Adet-Fidenin-Ureticilere-Teslimine-Baslandi,Manisa İl Tarım ve Orman Müdürlüğü,24.04.2025 tarihindeki fide teslim programına,2026-12-09,resmi,belgeden_dogrulandi
45,Manisa,tüm tarla ürünleri (takvim),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,2025 Faaliyet Raporu ekim/hasat takvimi içermiyor; Brifing 2017/2018/2022/2023 401/404,https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf,Manisa İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,pamuk,ana ürün (2020 gözlem),2 Mayıs,2 Mayıs,8 Ekim,8 Ekim,Milas; tek yıl tarla kaydı (defoliant 20 Eylül),https://dergipark.org.tr/tr/download/article-file/3075039,ADÜ Ziraat Derg. 2022;20(1):135-142 (Kaynak & Kurt),Çizelge 1. Lokasyonlarda yapılan kültürel işlemler: Ekim Tarihi ... Hasat Tarihi ... Milas: 2 Mayıs / 8 Ekim,2026-12-09,akademik,belgeden_dogrulandi
48,Muğla,buğday/arpa,güzlük,Ekim ortası,Kasım ortası (en geç),kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Buğday ve arpa ekimine bu ayın ortalarında başlanmalıdır. [Ekim] / Buğday arpa ekimi en geç bu arın ortalarında bitirilmelidir. [Kasım],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,hububat,yazlık,Mart,Mart,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Yazlık hububat ekimi devam eder. [Mart],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,hububat,güzlük,kaynak bulunamadı,kaynak bulunamadı,Temmuz (anız bozumu),Ağustos (devam),il geneli; Haziran'da süt olum,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Hasadı yapılan hububat tarlalarında anız bozulur. [Temmuz] / Hububat ve diğer tarla bitkileri hasadı devam eder. [Ağustos],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,ayçiçeği,ana,Nisan 1. hafta,Mayıs 1. hafta,Ağustos (erkenci çeşitler),kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Bu ayın ilk haftasında ayçiçeği ekimine başlanmalıdır. [Nisan] / Bu ayın ilk haftasında ayçiçeği ekim tamamlanmalıdır. [Mayıs] / Erken ekilen veya erkenci ayçiçeği çeşitlerinde hasada başlanmalıdır. [Ağustos],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,pancar,ana,Nisan ortası,Mayıs ortası,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Bu ayın ortasından itibaren pancar ekimine başlanmalıdır. [Nisan] / Bu ayın ortalarına kadar pancar ekimi tamamlanmalıdır. [Mayıs],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,çeltik,ana,Mayıs,Mayıs sonu,Ekim,Ekim sonu (en geç),il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Çeltik ekim öncesi kompoze alt gübresi bu ayın ortasına kadar verilerek ay sonuna kadar ekim tamamlanmalıdır. [Mayıs] / Çeltik hasadına başlanıp en geç ay sonuna kadar hasat tamamlanmalıdır. [Ekim],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,fasulye/nohut,yazlık,Mayıs,Mayıs,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),"Fasulye, nohut gibi baklagillerin ekimleri yapılır. [Mayıs]",2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,soğan/sarımsak,ilkbahar,Şubat 2. yarı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Şubat ayının ikinci yarısından sonra soğan ve sarımsak ekilebilir.,2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,tütün,fidelik,Mart (fidelik tesisi),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il geneli; Ekim ayında 'son yaprak kırması',https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),tütün fidelikleri tesisine başlanır. [Mart] / Tütünlerde son yaprak kırması yapılır [Ekim],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,yazlık sebze (açıkta),fide dikimi,Mayıs,Mayıs sonu,Temmuz,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),Fideliklerde yetiştirilen sebze fideleri ay sonuna kadar tarlaya dikilir. [Mayıs] / Mayıs ayı içersinde tarlaya dikilen sebze fidelerinin hasadına başlanır. [Temmuz],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,ikinci mahsul,ikinci ürün,Temmuz,Ağustos,kaynak bulunamadı,kaynak bulunamadı,il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),İkinci mahsul olan bitkilerin ekimi yapılır. [Temmuz] / İkinci mahsuller ile Sonbahar ekimleri yapılır. [Ağustos],2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,sera hıyar,örtüaltı ilkbahar / son turfanda,Mart (tohum) / Nisan (fide seraya),Ağustos (son turfanda fide),kaynak bulunamadı,Ağustos (ilkbahar dönemi sonu),il geneli,https://mugla.tarimorman.gov.tr/Menu/84/Tarim-Takvimi,Muğla İl Tarım ve Orman Müdürlüğü (Tarım Takvimi sayfası),"Seralarda yetiştirilecek olan hıyarların tohumları ekilir. [Mart] / Hıyar fideleri seralara dikilmelidir. [Nisan] / Seralarda hasat sona erdirilerek, son turfanda hıyar fidesi dikimi yapılmalıdır. [Ağustos]",2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,domates,örtüaltı kışlık,Eylül,Ekim,kaynak bulunamadı,kaynak bulunamadı,"Seydikemer, Fethiye, Ortaca; dikimlerin %82'si",https://dergipark.org.tr/en/download/article-file/2074534,ADÜ Ziraat Derg. 2022;19(1):61-71 (Kor & Dinler),Domates dikim tarihi Eylül- Ekim (kışlık) 82,2026-12-09,akademik,belgeden_dogrulandi
48,Muğla,domates,örtüaltı yazlık,Nisan,Mayıs,kaynak bulunamadı,kaynak bulunamadı,"Seydikemer, Fethiye, Ortaca; dikimlerin %9'u",https://dergipark.org.tr/en/download/article-file/2074534,ADÜ Ziraat Derg. 2022;19(1):61-71,Nisan- Mayıs (Yazlık) 9,2026-12-09,akademik,belgeden_dogrulandi
48,Muğla,domates,örtüaltı güzlük,Ağustos,Temmuz (kaynakta böyle; muhtemel yazım hatası),kaynak bulunamadı,kaynak bulunamadı,"Seydikemer, Fethiye, Ortaca; dikimlerin %9'u; metinde ayrıca 'baharlık (Kasım-Aralık)' sezonu",https://dergipark.org.tr/en/download/article-file/2074534,ADÜ Ziraat Derg. 2022;19(1):61-71,Ağustos- Temmuz (Güzlük) 9,2026-12-09,akademik,belgeden_dogrulandi
48,Muğla,enginar (hibrit),çok yıllık / fide,Mayıs,Mayıs,Eylül'den itibaren,kaynak bulunamadı,"farklı rakımlar sayesinde il genelinde 12 ay hasat; Ula-Akçapınar, Gökova",https://mugla.tarimorman.gov.tr/Haber/1227/Muglada-Enginar-Tarla-Gunu-Duzenlendi,Muğla İl Tarım ve Orman Müdürlüğü,"Mayıs ayında dikimi yapılan fidelerin, Eylül ayından itibaren hasat edilmeye başlandığını ... Muğla'nın farklı rakımlara sahip bölgelerinde yapılan üretim sayesinde, il genelinde 12 ay boyunca enginar hasadı yapılabildiğini",2026-12-09,resmi,belgeden_dogrulandi
48,Muğla,domates,sera (tek işletme),25 Ağustos,kaynak bulunamadı,kaynak bulunamadı,ertesi Temmuz,tek işletme; Fethiye'ye özgü değil,https://www.ahaber.com.tr/yasam/2018/03/16/hindistan-cevizi-kabugunda-uretilen-domatese-yogun-talep,basın,"25 Ağustos'ta dikilen bitkiler ertesi Temmuz'a kadar hasat edildi (özet, verbatim değil)",2026-12-09,haber,arama_ozeti_dogrulanmadi
64,Uşak,haşhaş,kışlık,Ekim,Ekim,Haziran sonu (olgunlaşma),kaynak bulunamadı,Uşak ili; kışlık olgunlaşma 270-280 gün; Haziran ortalaması 19.8°C hasadı geciktirir (Manisa merkeze göre),https://dergipark.org.tr/tr/download/article-file/26889,"Kadıoğlu, Uşak'ta Haşhaş Tarımının Coğrafi Özellikleri (DergiPark)",Ekim ayı içinde ekilen kışlık haşhaşla Mart ayı içinde ekilen yazlık haşhaşın olgunlaşma dönemi aynı aya (Haziran sonu) tekabül eder.,2026-12-09,akademik,belgeden_dogrulandi
64,Uşak,haşhaş,yazlık (çimlenme yetersizse),Mart,Mart,Haziran sonu (olgunlaşma),kaynak bulunamadı,Uşak ili; yazlık olgunlaşma 110-120 gün,https://dergipark.org.tr/tr/download/article-file/26889,Kadıoğlu (DergiPark),Ancak olumsuz iklim şartları nedeniyle ... yeterli çimlenmenin olmadığı yıllarda ekim ilkbahar mevsimi başında (yazlık) yapılır.,2026-12-09,akademik,belgeden_dogrulandi
64,Uşak,haşhaş,sonbahar (deneme),15 Kasım,15 Kasım,kaynak bulunamadı,kaynak bulunamadı,Uşak; 2017-18 ve 2018-19 denemesi,https://dergipark.org.tr/en/download/article-file/1745355,"MKÜ Tarım Bilimleri Derg. 26(2):412-420, 2021","sonbahar ekimleri her iki yılda kasım ayında (15.11.2017, 15.11.2018 tarihlerinde) yapılmıştır.",2026-12-09,akademik,belgeden_dogrulandi
64,Uşak,haşhaş,ilkbahar (alternatif),1 Şubat,15 Şubat,kaynak bulunamadı,kaynak bulunamadı,Uşak; mart başı/ortası ekimlerden sonuç alınamadı; ilkbahar ekimi ekonomik değil,https://dergipark.org.tr/en/download/article-file/1745355,"MKÜ Tarım Bilimleri Derg. 26(2):412-420, 2021","sonbahar ekilişe alternatif en uygun ilkbahar ekim zamanı şubatın ilk 15 günü olsa da, ilkbahar ekimler ekonomik olmamakta",2026-12-09,akademik,belgeden_dogrulandi
64,Uşak,susam (coğrafi işaret),ana ürün / ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,Ağustos (ana) / Ekim (ikinci),Eylül (ana) / Ekim (ikinci),ekim ayı cümlesi özette kesik; ci.turkpatent.gov.tr erişilemedi,https://ci.turkpatent.gov.tr/Files/GeographicalSigns/826656cf-4f22-4a66-ac98-773f62a62952.pdf,TÜRKPATENT coğrafi işaret belgesi,"Ana ürün hasadı genellikle ağustos-eylül aylarında, ikinci ürün hasadı ise ekim ayında gerçekleştirilir.",2026-12-09,resmi,arama_ozeti_dogrulanmadi
64,Uşak,tütün/buğday/arpa/ayçiçeği,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,il sitesinde Tarım Takvimi / broşür listesi bulunamadı (Yayınlar menüsü boş),https://usak.tarimorman.gov.tr/Menu/55/Yayinlar,Uşak İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09,resmi,belgeden_dogrulandi
0,Ege Bölgesi (il ayrımı yok),pamuk,ana ürün,Nisan sonu,Mayıs başı,kaynak bulunamadı,kaynak bulunamadı,İTB rekolte raporları; rapor yılı belirsiz,https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası,Ekimler genellikle Nisan ayı sonu ile Mayıs ayı başlarında gerçekleştirilmiştir.,2026-12-09,borsa_birlik,arama_ozeti_dogrulanmadi
0,Ege Bölgesi (il ayrımı yok),pamuk,ana ürün (yağışlı yıl),Mayıs 1. hafta,Haziran başı,kaynak bulunamadı,kaynak bulunamadı,İTB rekolte raporları; yıl belirsiz,https://itb.org.tr/dosya/rekolteraporu/20232024-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası,genellikle Mayıs ayının birinci ve ikinci haftasında ekim gerçekleştirilmiştir. / pamuk ekimi Haziran ayı başına kadar devam etmiştir.,2026-12-09,borsa_birlik,arama_ozeti_dogrulanmadi
0,Ege Bölgesi (il ayrımı yok),pamuk,ikinci ürün,Haziran ortası,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kesik özet,https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası,Ürün ekimleri genellikle normal zaman olan Haziran ayı ortalarında,2026-12-09,borsa_birlik,arama_ozeti_dogrulanmadi
0,Ege Bölgesi (il ayrımı yok),mısır,ikinci ürün,Haziran son haftası,kaynak bulunamadı,kaynak bulunamadı,Kasım ortası,95-135 günlük yaz periyodu; DergiPark URL eşleşmesi belirsiz,https://dergipark.org.tr/tr/download/article-file/259622,"DergiPark (ADÜ Ziraat Derg., sonuç kümesi)",Haziran ayının son haftası ile Kasım ayı ortalarına uzanan 95-135 günlük yaz periyodunda (özet),2026-12-09,akademik,arama_ozeti_dogrulanmadi
0,Türkiye (ulusal TTSM talimatı),haşhaş,sonbahar (TDÖ denemesi),Eylül ortası,Ekim sonu,kaynak bulunamadı,kaynak bulunamadı,"bölgelere göre; deneme lokasyonları Geçit kuşağı dahil Denizli, Afyon, Kütahya, Uşak, Manisa",https://www.tarimorman.gov.tr/BUGEM/TTSM/Belgeler/Tescil/Teknik%20Talimatlar/End%C3%BCstri%20Bitkileri/hashs.pdf,TTSM Haşhaş Tarımsal Değerleri Ölçme Denemeleri Teknik Talimatı,"Sonbahar ekimi ; ön bitki hasadından sonra toprak tavında iken, bölgelere göre Eylül ortası ile Ekim ayı sonunda yapılır.",2026-12-09,resmi,belgeden_dogrulandi
```

### İl bazında eksik listesi
- **3 Afyonkarahisar:** Haşhaş doğrulandı. Patates yalnız haber ve coğrafi işaret özeti düzeyinde. Şeker pancarı, buğday, arpa, dane mısır, ayçiçeği ve hıyar için kaynak bulunamadı. Sitede Tarım Takvimi yok.
- **9 Aydın:** Pamuk (ana ve ikinci ürün) ve mısır doğrulandı. Buğday ve arpa ekim tarihi, yonca ve fiğ biçim zamanı, enginar, kereviz ve çilek için kaynak bulunamadı. Pamuk ve susam broşürleri 404, master plan 401.
- **20 Denizli:** Yalnız Sarayköy pamuk (2020) doğrulandı. Lavanta Temmuz hasadı doğrulanmadı. Şeker pancarı, buğday, mısır, arpa, kavun, karpuz ve domates için kaynak bulunamadı; broşürler NTLM 401.
- **35 İzmir:** Pamuk (Torbalı, Menemen, Bergama) ve ikinci ürün silajlık mısır doğrulandı. Ödemiş patatesi için haber düzeyinde tarih var ve haberler birbiriyle çelişiyor. Salçalık domates, ıspanak, hıyar, buğday ve arpa için kaynak bulunamadı.
- **43 Kütahya:** Ana ürünler doğrulandı. Takvim için yalnız doğrulanmamış fasulye ve şeker pancarı satırları var. Buğday, arpa ve nohut için kaynak bulunamadı; leaflet'ler 404.
- **45 Manisa:** Akhisar pamuk (2020) doğrulandı. Tütün, salçalık domates ve sofralık/kurutmalık üzüm için yalnız doğrulanmamış haber var. Buğday, arpa ve mısır için kaynak bulunamadı. Faaliyet raporunda takvim yok.
- **48 Muğla:** En kapsamlı il. Resmi Tarım Takvimi var, sera domatesi ve enginar doğrulandı. Patlıcan ve sakız kabağı için ayrı takvim yok.
- **64 Uşak:** Haşhaş doğrulandı. Susam yalnız coğrafi işaret özeti düzeyinde, doğrulanmadı. Tütün, buğday ve arpa için kaynak bulunamadı. Sitede yayın listesi boş.
