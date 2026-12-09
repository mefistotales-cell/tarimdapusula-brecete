# Marmara Bölgesi (11 il) — ekim/dikim ve hasat takvimi araştırma notları

ERİŞİM UYARISI (önemli, tüm notlar için geçerli): Bu oturumda WebFetch ile hiçbir hedef host'a erişilemedi. Denenen ve DNS düzeyinde reddedilen (ENOTFOUND, oturum ağ izin listesi dışında) host'lar: `arastirma.tarimorman.gov.tr`, `kirklareli.tarimorman.gov.tr`, `www.tarimorman.gov.tr`, `dergipark.org.tr`. Bu nedenle aşağıdaki alıntıların tamamı **WebSearch sonuç özetlerinden** alınmıştır; sayfaların tam metni doğrulanamamıştır. Alıntılar arama motorunun verdiği Türkçe parçalardır; "alinti" alanında birebir metin olarak verilmiştir ama birincil sayfada tekrar kontrol edilmelidir. Arama özetinin hangi SayfaId'ye ait olduğu kesin olmayan satırlar CSV'de "(SayfaId doğrulanamadı)" olarak işaretlenmiştir. Yeni bir oturumda bu host'lara izin verilirse aşağıdaki "erişilemedi" URL listesi doğrudan çekilmelidir.

Araştırma 15 araç çağrısı sınırında durduruldu; 11 ilin büyük kısmı için il düzeyinde takvim bulunamadı (bkz. il bazında boşluk listesi).

## 1. Her ilin ana ürünleri hangileri (alan/üretim bakımından, resmi veya akademik kaynağa göre)?

### Takeaway
İl bazında ürün sıralamasını veren birincil belgeler (il tarım master planları, yatırım rehberleri, havza bazlı ürün deseni) arama sonuçlarında bulundu ancak hiçbiri açılamadığı için bu oturumda il bazında doğrulanmış ana ürün sıralaması **çıkarılamadı**. Yalnızca birkaç ürün/il ilişkisi arama özetlerinden doğrulanabildi (Edirne-çeltik, Tekirdağ/Edirne/Kırklareli-kanola, Bursa Karacabey/Mustafakemalpaşa-salçalık domates, Çanakkale Kumkale/Ezine/Bayramiç/Ayvacık-domates).

### Cited Findings
- Kanola üretiminde Trakya'da ilk sırada Tekirdağ, ardından Edirne ve Kırklareli; haberde aktarılan Tarım ve Orman Müdürlüğü verisine göre "Tekirdağ'da geçen yıl 114 bin 508 dekar alanda 37 bin 831 ton, Edirne'de 69 bin 959 dekar alanda 24 bin 370 ton, Kırklareli'nde 42 bin 100 dekar alanda 15 bin 692 ton kanola" (yıl belirtilmemiş; haber kaynağı) — [haberturk.com](https://www.haberturk.com/sari-altin-cicegi-de-kuraklik-vurdu-3737088) / [ekonomist.com.tr](https://www.ekonomist.com.tr/tarim/trakyanin-sari-kizi-ciftciye-alternatif-urun-oluyor-22646) (arama özetinde hangisine ait olduğu net değil)
- Edirne'de çeltik: haberlere göre Türkiye çeltik üretiminin yarısına yakını Edirne'de, "yaklaşık 500 bin dekarda ekim" (haber, yıl belirsiz) — [gazetevatan.com](https://www.gazetevatan.com/galeri/edirnede-alan-500-bin-dekara-cikti-rekolte-400-bin-tonu-asacak-2388772)
- Bakanlık haberi başlığı: "En fazla çeltik, yüzde 70,2 oranıyla Marmara Bölgesi'nde üretildi" — [tarimorman.gov.tr Haber 5440](https://www.tarimorman.gov.tr/Haber/5440/Turkiyede-Celtik-Uretimi-1-Milyon-Tona-Cikti) (erişilemedi; yalnızca başlık)
- Bursa'da salçalık domates "ağırlıklı olarak Karacabey ve Mustafakemalpaşa ilçelerinde" yoğunlaşıyor; 2015'te yaklaşık 1,6 milyon ton (haber kaynağı) — [ntv.com.tr](https://www.ntv.com.tr/yerel-haberler/galeri-sezon-basladi-ton-basina-5-bin-200-tlye-anlastilar-1726651)
- Çanakkale domatesi Batak Ovası (Kumkale), Ezine, Bayramiç ve Ayvacık'ta yetiştiriliyor; alan bir haberde ~100.000 da, diğerinde ~30.000 da (çelişkili, tarihsiz) — [haberler.com](https://www.haberler.com/yagmurun-bereketi-canakkale-domatesinde-yuksek-14744766-haberi/); [gzt.com](https://www.gzt.com/gundem/sofralarin-vazgecilmezi-icin-ilk-adim-atildi-canakkaleden-yola-cikan-o-lezzet-istanbula-ulasiyor-4243954)

### Inferences
- Trakya illeri (Edirne, Kırklareli, Tekirdağ) için buğday–ayçiçeği–kanola–(Edirne'de) çeltik eksenli bir desen arama sonuçlarıyla tutarlı; ancak alan sıralaması resmi belgeden doğrulanmadı.

### Gaps
- İl bazında ana ürün sıralamasını verecek belgeler bulundu ama erişilemedi: [Edirne tarım master planı](https://www.tarimorman.gov.tr/SGB/Belgeler/Master/edirne.pdf) (erişilemedi), [Bursa Tarımsal Yatırım Rehberi](https://tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tarımsal%20yatırım%20rehberi/Bursa%20Tarımsal%20Yatırım%20Rehberi.pdf) (erişilemedi), [Çanakkale 2019 havza bazlı ürün deseni](https://canakkale.tarimorman.gov.tr/Belgeler/2018/2019%20YILI%20HAVZA%20%20BAZLI%20ÜRÜN%20DESENİ-ÇANAKKALE.pdf) (erişilemedi). Diğer illerin master planları muhtemelen aynı kalıpta: `https://www.tarimorman.gov.tr/SGB/Belgeler/Master/{il}.pdf` (doğrulanmadı).
- TÜİK il bazlı bitkisel üretim tablolarına bu oturumda bakılamadı.

## 2. İl × ürün için kaynakta yazan ekim/dikim ve hasat pencereleri

### Takeaway
Bulunabilen ekim/hasat ifadelerinin neredeyse tamamı **Trakya bölgesi düzeyinde** (Trakya Tarımsal Araştırma Enstitüsü, Edirne merkezli), il düzeyinde değil: buğday 15 Ekim–15 Kasım, ayçiçeği nisan, kanola 20 Eylül–10 Ekim ekim / ~20 Haziran hasat. Bunlar Edirne, Kırklareli ve Tekirdağ'a (ve İstanbul'un Avrupa yakası ile Çanakkale'nin Gelibolu yarımadası kısmına) "Trakya" olarak uygulanabilir ama kaynak il adı vermiyor. Güney Marmara ve Doğu Marmara illerinde (Balıkesir, Bilecik, Bursa, Çanakkale, Kocaeli, Sakarya, Yalova, İstanbul) il düzeyinde resmi bir takvim bulunamadı.

### Cited Findings
- **Buğday (Trakya, TTAE):** "Trakya'da en uygun ekim zamanı, yapılan araştırmalar sonucu 15 ekim – 15 kasım tarihleri arası olarak belirlenmiştir. Çok erken yapılan ekimlerde hastalık ve zarlılar, geç yapılan ekimlerde düşük verim alınmaktadır." Ekim derinliği 4–6 cm. — [TTAE "Buğday Tarımı"](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=46) (SayfaId arama listesinden; tam doğrulanamadı, erişilemedi)
- **Buğday (Trakya, deneme):** TTAE deneme alanında normal ekim (20–25 Ekim) ve geç ekim (10–15 Kasım) karşılaştırılmış; regresyona göre Trakya için en uygun ekim zamanı 25–30 Ekim — [Trakya Üniv. DSpace kaydı](https://dspace.trakya.edu.tr/items/d405c343-8bc7-4f84-89c8-80b6bcb75275) (arama özeti; birebir alıntı alınamadı)
- **Ayçiçeği (Trakya, TTAE):** "Ekim zamanı, nisan ayı ayçiçeği ekimi için uygundur. Kuru şartlarda yapılacak bir üretimde iklime bağlı olarak olabildiğince erken ekim yapılmalıdır." — [TTAE ayçiçeği sayfası](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=49) (SayfaId doğrulanamadı; erişilemedi)
- **Ayçiçeği hasadı (Kırklareli İl Müdürlüğü lifleti):** "çeşit özelliğine bağlı olarak, ekimden yaklaşık 120 gün sonra hasat olgunluğuna ulaşmaktadır"; tane nemi %8-9 — [Kırklareli İTOM, Ayçiçeği Tarımı liflet](https://kirklareli.tarimorman.gov.tr/Belgeler/Yayınlarımız/Liflet/Bitkisel%20Üretim%20Lifletleri/Ayçiçeği%20Tarımı.pdf) (erişilemedi; arama özeti). Not: takvim tarihi değil, süre bilgisi.
- **Ayçiçeği hasadı (ulusal, BUGEM bülteni):** "ağustos ayında kısmen başlayan ayçiçeği hasadı, Eylül ayıyla birlikte tüm bölgelerimizde yoğun bir şekilde devam etmektedir" — [BUGEM Ayçiçeği Eylül Bülteni](https://www.tarimorman.gov.tr/BUGEM/Belgeler/MİLLİ%20TARIM/Ürün%20Masaları%20Eylül%20Ayı%20Bültenleri/Ayçiçeği%20Eylül%20Bülteni.pdf) (ulusal; il özgü değil; erişilemedi)
- **Ayçiçeği (Edirne İl Müdürlüğü deneme raporu):** farklı ekim tarihleri/yöntemleri denemesinde tablalar "22 Ağustos 2025 tarihinde hasat" edilmiş; ekim geciktikçe yağ oranı düşmüş — [Edirne İTOM Rapor.pdf](https://edirne.tarimorman.gov.tr/Lists/Duyuru/Attachments/647/Rapor.pdf) (erişilemedi; tek yıllık deneme, takvim önerisi değil)
- **Kanola (Trakya, TTAE):** Trakya için önerilen ekim penceresi "20 Eylül-10 Ekim"; başka bir enstitü sayfasında ekimin "olabildiğince erken eylül ayı içersinde yapılmalı" olduğu; hasat: "Trakya'da 20 haziran civarında kanola hasadı yapılmaktadır." Çimlenme için toprak sıcaklığı en az 10–12 °C. — [TTAE kanola](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=57) (SayfaId doğrulanamadı; 70/67 da aday; erişilemedi)
  - Çelişki/nüans: genel tavsiye olarak "Trakya-Marmara bölgesi için 15 Eylül-15 Ekim" de veriliyor (kaynak sayfası arama özetinde belirsiz, muhtemelen dergipark); Lalapaşa Ziraat Odası: "Özellikle eylül ayı içerisinde ekilen kanolaların yüzde 50'sinde verim kaybı" (kuraklık yılı, haber) — [haberturk.com](https://www.haberturk.com/sari-altin-cicegi-de-kuraklik-vurdu-3737088)
- **Çeltik (Edirne) — yalnız haber kaynakları, resmi değil:** "Mayıs ayında ekimi yapılacak çeltikler eylül ayında hasat ediliyor"; hasat "Eylül ortalarından Ekim ayı sonuna kadar", yağışlı yıllarda 1–2 hafta gecikme (İpsala Ticaret Borsası yetkilisi) — [ensonhaber.com](https://www.ensonhaber.com/ekonomi/edirnede-ciftciler-tarlalarini-celtik-uretimine-hazirliyor), [haberler.com](https://www.haberler.com/edirne-de-celtik-hasadi-basladi-16332240-haberi/) (hangi alıntının hangi habere ait olduğu arama özetinde net değil). TTAE çeltik sayfası adayı: [SayfaId=44](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=44) (erişilemedi).
- **Salçalık domates (Bursa Karacabey/Mustafakemalpaşa) — haber:** hasat "Ağustosun ilk haftasından itibaren" (tarihsiz haber) — [haberler.com "Salçalık Domateste Hasat Bayramdan Sonra"](https://www.haberler.com/salcalik-domateste-hasat-bayramdan-sonra-6274939-haberi/) (arama özetine göre; resmi değil)
- **Domates (Çanakkale Kumkale) — haber:** erken hasat Kumkale'de başlamış; geç dikilen tarlalarda hasada 40–45 gün — [halktv.com.tr](https://halktv.com.tr/turkiye/turkiyenin-en-guzel-domatesinde-hasat-basladi-bu-sene-az-olacak-1044287h) (tarihsiz; takvim değil)
- **Mısır (Sakarya):** il veya Sakarya Mısır Araştırma Enstitüsü kaynaklı ana/ikinci ürün ekim tarihi **bulunamadı**. Yalnızca şeker mısırı için "ekim için gereken toprak sıcaklığının 13-15 °C olması" (tarih değil) — [books.akademisyen.net](https://books.akademisyen.net/index.php/akya/catalog/download/2131/2160/49546?inline=1). Ayrıca SUBÜ TABTEM "Mısır Tarım Takvimi" PDF'i bulundu ama içeriği alınamadı — [tabtem.subu.edu.tr](https://tabtem.subu.edu.tr/sites/tabtem.subu.edu.tr/files/2024-01/4-M%C4%B1s%C4%B1r%20Tar%C4%B1m%20Takvimini%20G%C3%B6r%C3%BCnt%C3%BClemek%20%C4%B0%C3%A7in%20T%C4%B1klay%C4%B1n%C4%B1z.pdf) (Sakarya Uygulamalı Bilimler Üniv.; en umut verici Sakarya kaynağı, sonraki oturumda açılmalı)

### Inferences
- TTAE'nin "Trakya" önerileri (buğday, ayçiçeği, kanola, çeltik) Edirne/Kırklareli/Tekirdağ satırları için en güçlü dayanak; CSV'de bu satırlar "ilce_veya_kosul = Trakya geneli (il adı kaynakta yok)" olarak işaretlendi. Bu bölgesel değerlerin İstanbul Avrupa yakası veya Çanakkale Gelibolu için kullanılması kaynakta yazılmadığından CSV'ye eklenmedi.

### Gaps
- Ayçiçeği için TTAE'de hasat ay/tarihi; buğday için hasat ay/tarihi (Trakya) bulunamadı.
- Çeltik için resmi (TTAE/İTOM) ekim–hasat tarihi doğrulanamadı; yalnız haberler var.
- Mısır (Sakarya, Bursa, Balıkesir), salçalık domates (Bursa), domates/biber (Çanakkale, Balıkesir), şeker pancarı, kuru fasulye, çilek, sebze (Yalova, İstanbul, Kocaeli) için resmi takvim bulunamadı.

## 3. İlçe veya rakım farkları belirtilmiş mi?

### Takeaway
Bu oturumda ulaşılan özetlerde ilçe veya rakıma göre farklı tarih veren resmi bir ifade **bulunamadı**. Yalnızca ilçe düzeyinde üretim yeri bilgisi var (Bursa: Karacabey, Mustafakemalpaşa; Çanakkale: Kumkale/Batak Ovası, Ezine, Bayramiç, Ayvacık; Edirne çeltiği: İpsala).

### Cited Findings
- Çanakkale domatesinde dikim planlaması baraj/gölet doluluğuna göre yapılıyor (sulama suyuna bağlı); tarih verilmiyor — [haberler.com](https://www.haberler.com/yagmurun-bereketi-canakkale-domatesinde-yuksek-14744766-haberi/)
- Bayramiç Koşuburnu köyünde sulanabilir arazi olmadığı için üreticiler komşu köylerde tarla kiralıyor — [ensonhaber.com](https://www.ensonhaber.com/canakkalenin-meshur-domatesi-kiralik-tarlalarda-yetisiyor-h1552358)
- Ayçiçeğinde kuru şartlarda "olabildiğince erken ekim" (sulu/kuru koşul farkı) — [TTAE](https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=49)

### Inferences
- Yok (tarih çıkarımı yapılmadı).

### Gaps
- Bilecik (yüksek rakımlı Bozüyük/Söğüt), Balıkesir (Dursunbey/Sındırgı yüksek kesim vs. Edremit/Gönen ovası), Bursa (Keles/İnegöl) gibi rakım farkı beklenen iller için kaynak bulunamadı.

---

### CSV (yalnız arama özetlerinden doğrulanabilen satırlar; tümünde alıntı, sayfa açılamadığı için birincil kaynakta tekrar kontrol edilmeli)

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi
22,Edirne,buğday,kışlık,15 Ekim,15 Kasım,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli (il adı kaynakta yok); sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=46,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da en uygun ekim zamanı, yapılan araştırmalar sonucu 15 ekim – 15 kasım tarihleri arası olarak belirlenmiştir.",2026-12-09
39,Kırklareli,buğday,kışlık,15 Ekim,15 Kasım,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli (il adı kaynakta yok); sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=46,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da en uygun ekim zamanı, yapılan araştırmalar sonucu 15 ekim – 15 kasım tarihleri arası olarak belirlenmiştir.",2026-12-09
59,Tekirdağ,buğday,kışlık,15 Ekim,15 Kasım,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli (il adı kaynakta yok); sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=46,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da en uygun ekim zamanı, yapılan araştırmalar sonucu 15 ekim – 15 kasım tarihleri arası olarak belirlenmiştir.",2026-12-09
22,Edirne,ayçiçeği,yazlık (ana ürün),Nisan,Nisan,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli; kuru şartlarda olabildiğince erken ekim; sayfa erişilemedi",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=49,Trakya Tarımsal Araştırma Enstitüsü,"Ekim zamanı, nisan ayı ayçiçeği ekimi için uygundur. Kuru şartlarda yapılacak bir üretimde iklime bağlı olarak olabildiğince erken ekim yapılmalıdır.",2026-12-09
39,Kırklareli,ayçiçeği,yazlık (ana ürün),Nisan,Nisan,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli; kuru şartlarda olabildiğince erken ekim; sayfa erişilemedi",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=49,Trakya Tarımsal Araştırma Enstitüsü,"Ekim zamanı, nisan ayı ayçiçeği ekimi için uygundur. Kuru şartlarda yapılacak bir üretimde iklime bağlı olarak olabildiğince erken ekim yapılmalıdır.",2026-12-09
59,Tekirdağ,ayçiçeği,yazlık (ana ürün),Nisan,Nisan,kaynak bulunamadı,kaynak bulunamadı,"Trakya geneli; kuru şartlarda olabildiğince erken ekim; sayfa erişilemedi",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=49,Trakya Tarımsal Araştırma Enstitüsü,"Ekim zamanı, nisan ayı ayçiçeği ekimi için uygundur. Kuru şartlarda yapılacak bir üretimde iklime bağlı olarak olabildiğince erken ekim yapılmalıdır.",2026-12-09
39,Kırklareli,ayçiçeği,yazlık (ana ürün),kaynak bulunamadı,kaynak bulunamadı,ekimden ~120 gün sonra,kaynak bulunamadı,"süre bilgisi, takvim tarihi değil; çeşide bağlı; tane nemi %8-9; sayfa erişilemedi",https://kirklareli.tarimorman.gov.tr/Belgeler/Yayınlarımız/Liflet/Bitkisel%20Üretim%20Lifletleri/Ayçiçeği%20Tarımı.pdf,Kırklareli İl Tarım ve Orman Müdürlüğü,"çeşit özelliğine bağlı olarak, ekimden yaklaşık 120 gün sonra hasat olgunluğuna ulaşmaktadır",2026-12-09
22,Edirne,ayçiçeği,yazlık (deneme),kaynak bulunamadı,kaynak bulunamadı,22 Ağustos 2025,22 Ağustos 2025,"tek yıllık ekim zamanı/yöntem denemesi, öneri değil; sayfa erişilemedi",https://edirne.tarimorman.gov.tr/Lists/Duyuru/Attachments/647/Rapor.pdf,Edirne İl Tarım ve Orman Müdürlüğü,"22 Ağustos 2025 tarihinde hasat",2026-12-09
22,Edirne,kanola,kışlık,20 Eylül,10 Ekim,20 Haziran civarı,20 Haziran civarı,"Trakya geneli; toprak sıcaklığı en az 10-12 °C; sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=57,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da 20 haziran civarında kanola hasadı yapılmaktadır.",2026-12-09
39,Kırklareli,kanola,kışlık,20 Eylül,10 Ekim,20 Haziran civarı,20 Haziran civarı,"Trakya geneli; toprak sıcaklığı en az 10-12 °C; sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=57,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da 20 haziran civarında kanola hasadı yapılmaktadır.",2026-12-09
59,Tekirdağ,kanola,kışlık,20 Eylül,10 Ekim,20 Haziran civarı,20 Haziran civarı,"Trakya geneli; toprak sıcaklığı en az 10-12 °C; sayfa erişilemedi, SayfaId doğrulanamadı",https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=57,Trakya Tarımsal Araştırma Enstitüsü,"Trakya'da 20 haziran civarında kanola hasadı yapılmaktadır.",2026-12-09
22,Edirne,çeltik,yazlık (sulu),Mayıs,Mayıs,Eylül ortası,Ekim sonu,"HABER KAYNAĞI (resmi değil); İpsala; yağışlı yıllarda hasat 1-2 hafta gecikebilir",https://www.ensonhaber.com/ekonomi/edirnede-ciftciler-tarlalarini-celtik-uretimine-hazirliyor,haber (resmi değil),"Mayıs ayında ekimi yapılacak çeltikler eylül ayında hasat ediliyor",2026-12-09
16,Bursa,salçalık domates,yazlık (sulu),kaynak bulunamadı,kaynak bulunamadı,Ağustos 1. hafta,kaynak bulunamadı,"HABER KAYNAĞI (resmi değil, tarihsiz); Karacabey ve Mustafakemalpaşa ovaları",https://www.haberler.com/salcalik-domateste-hasat-bayramdan-sonra-6274939-haberi/,haber (resmi değil),"Ağustosun ilk haftasından itibaren",2026-12-09
10,Balıkesir,tüm ürünler,-,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,-,-,-,kaynak bulunamadı,2026-12-09
11,Bilecik,tüm ürünler,-,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,-,-,-,kaynak bulunamadı,2026-12-09
17,Çanakkale,domates,yazlık (sulu),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"Kumkale/Batak Ovası, Ezine, Bayramiç, Ayvacık; dikim baraj/gölet doluluğuna göre planlanıyor (haber)",https://canakkale.tarimorman.gov.tr/Belgeler/2018/2019%20YILI%20HAVZA%20%20BAZLI%20ÜRÜN%20DESENİ-ÇANAKKALE.pdf,Çanakkale İl Tarım ve Orman Müdürlüğü (erişilemedi),kaynak bulunamadı,2026-12-09
34,İstanbul,tüm ürünler,-,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,-,-,-,kaynak bulunamadı,2026-12-09
41,Kocaeli,tüm ürünler,-,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,-,-,-,kaynak bulunamadı,2026-12-09
54,Sakarya,mısır,ana ürün / ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,"SUBÜ TABTEM Mısır Tarım Takvimi PDF bulundu ama okunamadı",https://tabtem.subu.edu.tr/sites/tabtem.subu.edu.tr/files/2024-01/4-M%C4%B1s%C4%B1r%20Tar%C4%B1m%20Takvimini%20G%C3%B6r%C3%BCnt%C3%BClemek%20%C4%B0%C3%A7in%20T%C4%B1klay%C4%B1n%C4%B1z.pdf,Sakarya Uygulamalı Bilimler Üniversitesi (erişilemedi),kaynak bulunamadı,2026-12-09
77,Yalova,tüm ürünler,-,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,-,-,-,kaynak bulunamadı,2026-12-09
```

Notlar (CSV): Kanola ekim aralığı "20 Eylül-10 Ekim" arama özetinde TTAE'ye atfedildi ancak alıntı alanında yalnız hasat cümlesi birebir verildi; aynı özette "15 Eylül-15 Ekim (Trakya-Marmara)" alternatif bir genel tavsiye de geçiyor (kaynak sayfası belirsiz). Buğday için TTAE deneme yayını (Trakya Üniv. DSpace) "25–30 Ekim" en uygun ekim zamanı önerisini veriyor — https://dspace.trakya.edu.tr/items/d405c343-8bc7-4f84-89c8-80b6bcb75275 (birebir alıntı alınamadığı için CSV'ye eklenmedi).

### İl bazında boşluk listesi

- **10 Balıkesir:** Hiçbir ürün için il kaynaklı takvim bulunamadı (aranmadı/arama bütçesi bitti). Hedef: balikesir.tarimorman.gov.tr brifing, master plan `SGB/Belgeler/Master/balikesir.pdf` (doğrulanmadı). Beklenen ürünler (doğrulanmadı): buğday, mısır, ayçiçeği, domates, zeytin.
- **11 Bilecik:** Kaynak bulunamadı. Rakım farkı bilgisi yok.
- **16 Bursa:** Ana ürün belgesi (Bursa Tarımsal Yatırım Rehberi) erişilemedi. Salçalık domates hasadı yalnız haberden; dikim tarihi kaynak bulunamadı. Mısır, buğday, şeftali vb. için kaynak bulunamadı.
- **17 Çanakkale:** 2019 havza bazlı ürün deseni PDF'i erişilemedi. Domates dikim/hasat tarihi kaynak bulunamadı (yalnız haberler: Kumkale'de erken hasat, geç dikimde 40–45 gün). Çeltik (Biga), buğday için kaynak bulunamadı.
- **22 Edirne:** Buğday/ayçiçeği/kanola TTAE Trakya genel değerleri var; buğday ve ayçiçeği için hasat tarihi kaynak bulunamadı; çeltik için resmi tarih yok (yalnız haber). Master plan erişilemedi.
- **34 İstanbul:** Kaynak bulunamadı.
- **39 Kırklareli:** TTAE Trakya genel değerleri + İl Müdürlüğü ayçiçeği lifleti (hasat ~120 gün). Buğday hasadı, şeker pancarı vb. kaynak bulunamadı.
- **41 Kocaeli:** Kaynak bulunamadı.
- **54 Sakarya:** Mısır (ana ve ikinci ürün) için il/enstitü takvimi bulunamadı; SUBÜ TABTEM mısır takvimi PDF'i açılmalı. Fındık, sebze için kaynak bulunamadı.
- **59 Tekirdağ:** TTAE Trakya genel değerleri; kanola üretiminde Trakya'da ilk sırada (haber). Hasat tarihleri buğday/ayçiçeği için kaynak bulunamadı.
- **77 Yalova:** Kaynak bulunamadı (Atatürk Bahçe Kültürleri Merkez Araştırma Enstitüsü — arastirma.tarimorman.gov.tr/yalovabahce — erişilemedi; yalnız "DomatesSulamasi.pdf" broşürü arama sonucunda görüldü).

### Erişilemedi (sonraki oturumda doğrudan çekilmesi gereken URL'ler)
- https://arastirma.tarimorman.gov.tr/ttae/Sayfalar/Detay.aspx?SayfaId=41 , 44, 46, 47, 48, 49, 51, 53, 54, 56, 57, 67, 68, 69, 70, 80 (TTAE ürün yetiştiricilik sayfaları; hangi SayfaId'nin hangi ürün olduğu doğrulanamadı)
- https://www.tarimorman.gov.tr/SGB/Belgeler/Master/edirne.pdf
- https://tarimorman.gov.tr/TRGM/TARYAT/Belgeler/Tarımsal%20yatırım%20rehberi/Bursa%20Tarımsal%20Yatırım%20Rehberi.pdf
- https://canakkale.tarimorman.gov.tr/Belgeler/2018/2019%20YILI%20HAVZA%20%20BAZLI%20ÜRÜN%20DESENİ-ÇANAKKALE.pdf
- https://kirklareli.tarimorman.gov.tr/Belgeler/Yayınlarımız/Liflet/Bitkisel%20Üretim%20Lifletleri/Ayçiçeği%20Tarımı.pdf
- https://edirne.tarimorman.gov.tr/Lists/Duyuru/Attachments/647/Rapor.pdf
- https://arastirma.tarimorman.gov.tr/misir/Sayfalar/Detay.aspx?SayfaId=8
- https://arastirma.tarimorman.gov.tr/yalovabahce/Belgeler/brosurler/DomatesSulamasi.pdf
- https://dergipark.org.tr/en/download/article-file/321799 (Edirne çeltik makalesi)
- https://tabtem.subu.edu.tr/... Mısır Tarım Takvimi PDF (izin listesinde değil)
