# Batı ve Orta Karadeniz (11 il) ekim/dikim ve hasat takvimi: 05 Amasya, 14 Bolu, 19 Çorum, 37 Kastamonu, 55 Samsun, 57 Sinop, 60 Tokat, 67 Zonguldak, 74 Bartın, 78 Karabük, 81 Düzce

Erişim tarihi: 2026-12-09. Bu araştırma kısıtlı bir ağ ortamında ve yaklaşık 15 araç çağrısıyla yapıldı.

Önemli yöntem notu (raporu yazacak kişi için):
- WebFetch aracı `corum.tarimorman.gov.tr` ve `arastirma.tarimorman.gov.tr` adreslerini DNS düzeyinde çözemedi. `curl` ile `samsun.tarimorman.gov.tr`, `www.tarimorman.gov.tr` ve `dergipark.org.tr` adreslerine ulaşıldı. Ancak Türkçe karakterli SharePoint PDF yollarının çoğu `curl` ile istendiğinde "File Not Found" (PageNotFoundError) sayfasına yönlendi. Bu nedenle aşağıdaki resmi PDF'ler **erişilemedi**:
  - https://corum.tarimorman.gov.tr/Belgeler/BRİFİNG%20RAPORU/Brifing%202025.pdf
  - https://corum.tarimorman.gov.tr/Belgeler/BRİFİNG%20RAPORU/Brifing%202023.pdf
  - https://arastirma.tarimorman.gov.tr/ktae/Belgeler/brosurler/Buğday%20Tarımı.pdf (Karadeniz Tarımsal Araştırma Enstitüsü buğday broşürü)
  - https://bolu.tarimorman.gov.tr/Belgeler/agroekoloji/BUĞDAY%20YETİŞTİRİCİLİĞİ%20YENİ.pdf
  - https://bartin.tarimorman.gov.tr/Belgeler/SolMenu/Yetiştiricilik%20Bilgileri/Bitkisel%20Üretim/silajlık%20mısır%20tarımı.pdf
  - https://samsun.tarimorman.gov.tr/BelgelerArsiv/Yayinlar/Tarimsal_strateji/Samsun_Tarimi_ve_Tarimsal_Yatirim_Potansiyeli.pdf
  - https://duzce.tarimorman.gov.tr/Belgeler/PLANVERAPOR/Duzce_Faaliyet_Raporu-2022.pdf ve https://duzce.tarimorman.gov.tr/BelgelerArsiv/PLANVERAPOR/duzce_faaliyet_raporu-2019.pdf
  - https://www.tarimorman.gov.tr/TAGEM/Belgeler/Haberler/BAFRA%20ÇELTİK%20SONUÇ%20RAPORU.pdf
  - Koordinatörün notu üzerine (2026-12-09) bu PDF'ler `curl -A "AgroEngineResearch"` ile yeniden denendi. İki URL biçimi kullanıldı: hem tamamen yüzde-kodlu hem de ham UTF-8 Türkçe karakter + `%20`. Hepsi aynı SharePoint "File Not Found" sayfasını döndürdü. Host erişilebilir durumda; sorun DNS ya da ağ değil. Arama motorunun dizinindeki URL'ler eskimiş görünüyor (dosya taşınmış ya da silinmiş). Bu satırlar "erişilemedi (404)" olarak işaretlendi.
- Doğrulama durumu: Ana CSV'deki 4 dolu satırın tamamı **doğrulandı**. İlgili PDF `curl` ile indirildi, `pdftotext` ile okundu ve alıntı metinde birebir bulundu (dergipark 84022, dergipark 82171, samsun SAMTİM 69). "Doğrulanmamış" başlıklı listelerdeki hiçbir ifade gerçek sayfayla karşılaştırılamadı.
- Haber siteleri (ntv, trthaber, haberturk, dunya vb.) izin verilen hostlar arasında değil. Bu sitelerden gelen bilgiler yalnızca WebSearch özetlerinde görüldü, sayfalar açılmadı. Bu yüzden ana CSV'ye **girmedi**. Ayrı bir "doğrulanmamış" listede tutuldu.
- **Ana CSV'deki her satır, metni indirilip `pdftotext` ile okunmuş bir belgeden alınan birebir alıntıdır.**

## 1. İllerin ana ürünleri nelerdir (alan/üretim bakımından, resmi ya da akademik kaynağa göre)?

### Özet
Ana ürünler için yalnızca Samsun'da (buğday ve çeltik) kaynaktan birebir doğrulanmış alan bilgisi bulundu. Diğer 10 ilde ana ürün sıralamasını resmi ya da akademik bir belgeden okuyamadım. Bu illerin brifing ve faaliyet raporları erişilemedi.

### Kaynaklı bulgular
- Samsun, buğday: "Samsun ilimizde yaklaşık 105.000 ha buğday ekilişinin % 80'i biçerdöverle hasat edilmektedir." — [Samsun İl Tarım ve Orman Müdürlüğü, SAMTİM dergisi sayı 69](https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf)
- Samsun, çeltik: Kızılırmak Deltası'nda (Bafra Ovası) çeltik tarımı yapılıyor. "çeltik tarımı yapılan tarlaların yaklaşık ¾'ünün denizden yüksekliği 2 m'nin altında" — [Sirat, Sezer ve Akay 2012, GÜFBED 2(2):76-92](https://dergipark.org.tr/en/download/article-file/84022)
- Samsun, çeltik (Bafra Ovası sol sahili): Ondokuz Mayıs Üniversitesi'nin çeşit denemesi var. Makalede Osmancık-97 çeşidi geçiyor, ekim ve hasat tarihi verilmiyor. — [Akay ve ark. 2017, KSÜ Doğa Bil. Derg. 20 (Özel Sayı)](https://dergipark.org.tr/tr/download/article-file/390577)
- Tokat: Kazova'da ekmeklik buğday üzerine ekim zamanı denemesi yapılmış — [Kıral ve Çelik 2012, GOÜ Ziraat Fak. Derg. 29(1):75-79](https://dergipark.org.tr/tr/download/article-file/82171)

### Doğrulanmamış bulgular (yalnızca arama özetlerinde görüldü, sayfalar açılmadı)
- Samsun: Bir haber özetine göre il Tarım ve Orman Müdürü Kemal Yılmaz, 2025'te "231 bin 44 dekarda" çeltik üretildiğini ve "183 bin 424 ton" ürün alındığını söylemiş. Çeltik ekimi "Bafra Ovası'nda yer alan 19 Mayıs, Bafra, Alaçam ve Yakakent ilçeleri ile Çarşamba Ovası'nda bulunan Çarşamba, Terme, Tekkeköy ve Salıpazarı ilçelerinde" yapılıyor. Kaynak dergipark ya da haber olabilir; hangi belge olduğu teyit edilemedi.
- Çorum: Osmancık'ta yaklaşık 24.000 dekar çeltik ekiliyor; çeşit Osmancık-97. Kaynak haber sitesi, doğrulanmadı. Çorum brifing raporunda şeker pancarı ve nohut geçtiği arama özetinde görüldü, ancak PDF erişilemedi.
- Kastamonu: İhsangazi'de yaklaşık 12 bin dekarda siyez (coğrafi işaretli) ekiliyor. Kaynak haber, doğrulanmadı.
- Amasya: Amasya Şeker Fabrikası'nın 11 bölgesinde 55 bin dekar şeker pancarı ekildiği bildirilmiş. Suluova'da pancar kampanyası 11 Eylül 2023'te başlamış. Kaynak haber, doğrulanmadı.
- Sinop: trthaber.com'da "Sinop'ta 19 bin dekar alanda çeltik üretimine başlandı" başlıklı bir haber var (https://www.trthaber.com/haber/guncel/sinopta-19-bin-dekar-alanda-celtik-uretimine-baslandi-678240.html). Erişilemedi, tarih teyit edilmedi.
- Düzce: Konuralp pirinci (çeltik) ve birinci ürün/ikinci ürün silajlık mısır haberleri var. Erişilemedi.
- Tokat ve Amasya: Bir arama özetinde mısırın bu illerde "hem birinci ürün olarak hem de ikinci ürün olarak" yetiştirildiği yazıyor (OMÜ açık erişim, "Mısır Üretim Faaliyetinin Analizi: Tokat ve Amasya İlleri Örneği"). Host izinli değil, erişilemedi.

### Çıkarımlar
- Samsun'da buğday (yaklaşık 105 bin ha) ve çeltik (Bafra ve Çarşamba ovaları) ana tarla ürünleri. Buğday için kaynak il müdürlüğü, çeltik için akademik kaynak.
- Diğer illerdeki ana ürünler (Tokat: Kazova domatesi, şeker pancarı, buğday; Çorum: buğday, nohut, çeltik; Düzce, Sakarya havzası: mısır, fındık; Kastamonu: siyez) bu çalışmada **resmi alan verisiyle doğrulanamadı**. Bu ürünler yalnızca arama sonuçlarındaki işaretler.

### Eksikler
- TÜİK il bazında bitkisel üretim tablolarına (data.tuik.gov.tr) `curl` ile bağlanılamadı (yanıt kodu 000). 11 ilin tamamında alana göre ürün sıralaması: **kaynak bulunamadı**.

## 2. Her il ve ürün için ekim/dikim ve hasat penceresi (kaynakta yazdığı biçimde)

### Özet
11 ilde birebir doğrulanabilen takvim bilgisi yalnızca şunlar:
- Samsun çeltiği: en uygun ekim Mayıs'ın ilk yarısı. Uygulamada ekim Mayıs sonu ile Haziran ortası arasına kayıyor, hasat Kasım sonuna kadar uzayabiliyor.
- Samsun buğdayı: 2020'de biçerdöverle hasat 23 Haziran'da başladı (tek yıla ait olay).
- Tokat-Kazova ekmeklik buğdayı: en uygun ekim 1-30 Ekim (deneme sonucu).

Diğer illerde ve ürünlerde değer: **kaynak bulunamadı** ya da **erişilemedi**.

### Kaynaklı bulgular
- Samsun (Kızılırmak Deltası) çeltik: "Çeltik ekim için en uygun tarih Mayıs ayının ilk yarısı olduğu halde ekimler Mayıs sonu ve Haziran ayının ortalarına kadar gecikmektedir. Bu nedenden dolayı Kasım ayı sonuna kadar hasat ve harman da yapılamamaktadır." — [Sirat, Sezer ve Akay 2012](https://dergipark.org.tr/en/download/article-file/84022)
- Samsun buğday: "Biçerdöverle buğday hasat sezonu Bafra Asar Köyünde 23 Haziran 2020 Salı günü itibariyle başladı." — [SAMTİM 69, Samsun İl Tarım ve Orman Müdürlüğü](https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf)
- Tokat buğday (Kazova): "Sonuç olarak; Tokat-Kazova bölgesi için en uygun ekim zamanının 1-30 Ekim tarihleri arası olduğu söylenebilir." Denemede kullanılan tarihler: "1. ekim zamanı 11 Ekim, 2. ekim zamanı 31 Ekim ve 3. ekim zamanı ise 20 Kasım". Makalede ayrıca "Ekim zamanı geciktikçe çeşitlerin veriminde (P<0.01) ... azalmalar meydana gelmiştir" deniyor. — [Kıral ve Çelik 2012](https://dergipark.org.tr/tr/download/article-file/82171)

### Doğrulanmamış takvim ifadeleri (arama özetleri; sayfa açılmadı; ana CSV'ye girmedi)
- Samsun, Bafra çeltik hasadı. Bir haberde Ziraat Odası başkanının sözü: "hasadın eylül ayında başladığını ve ekim sonuna kadar süreceğini belirtti". Bir başka üreticinin sözü: "Hasadın eylül ayının son haftasında başlayıp, ekim ayının sonu veya kasım ayının başında tamamlanacağını düşünüyoruz". Aday kaynaklar ntv.com.tr, dunya.com ve gazetevatan.com; erişilemedi.
- Samsun, Çarşamba çeltik: "Çarşamba Ovası'nda çeltik hasadının ekim ayı sonuna kadar sürmesi bekleniyor." Haber, erişilemedi.
- Samsun, Bafra: "Bafra Ovası'nda mayıs ayında ekimi yapılan çeltiğin hasadının bu yıl, yüksek sıcaklıklar nedeniyle 15-20 gün gecikmeli olarak yapılacağı belirtildi." Kaynak: ekonomigazetesi.com, erişilemedi.
- Samsun, Karadeniz çeltik ekim zamanı: Bir dergipark makalesinden olduğu düşünülen ifade: "Karadeniz Bölgesi'nde çeltik için en uygun ekim zamanının Mayıs ayının ikinci haftası" (deneme ekimleri 1995'te 17 Mayıs, 1996'da 7 Mayıs). Makale kimliği teyit edilemedi; aday adresler https://dergipark.org.tr/en/download/article-file/1448754 ve /950078.
- Çorum, Osmancık çeltik: "çeltik mayıs ayı içinde ekilir, ekim ayı içinde hasadı yapılır". Kaynak haber, URL teyit edilemedi. gazetebirlik.com'da "Osmancık'ta çeltik mesaisi haziran ayına sarktı" başlıklı bir haber de var (yağış nedeniyle ekim yaklaşık bir ay gecikmiş).
- Kastamonu, İhsangazi siyez: Sonbaharda, Ekim ayında ekildiği yazıyor. Hasat için "Temmuz ya da Ağustos ayları içerisinde" ve "Ağustos ayında" ifadeleri var. Kaynaklar haber (haberturk, halktv, ensonhaber), erişilemedi.
- Bolu, buğday (Bolu İl Tarım ve Orman Müdürlüğü PDF'i, erişilemedi). Arama özetindeki ifadeler: "Ekim zamanı, Ekim başından Aralık sonuna kadar uzayabilir". Hasat: "genellikle İç Anadolu Bölgesi için Haziran-Ağustos ayları arasında". Belge genel bir yetiştiricilik rehberi; ifadeler Bolu'ya özgü değil.
- Bartın, silajlık mısır (Bartın İl Tarım ve Orman Müdürlüğü PDF'i, erişilemedi). Özete göre ikinci ürün mısır buğday hasadından sonra Haziran'ın son yarısında ekiliyor; en uygun ekim toprak sıcaklığı 13-15 °C olduğunda. Özette ayrıca rehberdeki "nisan ayının ikinci yarısı" ana ürün tarihinin Ege Bölgesi'ne ait olduğu belirtiliyor. Bu ifadeler birebir alıntı değil, özet.
- Amasya, Suluova şeker pancarı: 1995 tarihli bir tez (acikbilim.yok.gov.tr, izinli host değil) Suluova ve Ladik'te Mart sonu ile Mayıs sonu arasında ekim tarihlerini denemiş. Özete göre en yüksek kök verimi Suluova'da 30 Mart ekiminden alınmış. Erişilemedi.
- Tokat, domates (Kazova): Bir haberde hasadın Ağustos sonunda başladığı yazıyor (benguturk.com, yıl belirsiz). Dikim tarihi için kaynak bulunamadı.
- Tokat, Zile buğday: Bir denemede ekim 05.11.2013 ve 16.11.2014 tarihlerinde yapılmış. Makale kimliği teyit edilemedi.

### Çıkarımlar
- Samsun'da çeltikte "en uygun" pencere (Mayıs'ın ilk yarısı) ile fiili uygulama (Mayıs sonu ile Haziran ortası arası) birbirinden ayrı tutulmalı. Kaynak ikisini açıkça ayırıyor.
- Tokat'taki 1-30 Ekim önerisi tek lokasyonlu bir denemenin sonucu, il müdürlüğünün resmi takvimi değil.

### Eksikler
- Kaynak bulunamadı ya da erişilemedi: Amasya, Bolu, Çorum, Kastamonu, Sinop, Zonguldak, Bartın, Karabük ve Düzce'de hiçbir ürün için birebir doğrulanmış ekim ve hasat tarihi yok. Tokat'ta buğday hasadı ve tüm diğer ürünler, Samsun'da buğday ekimi, mısır, ayçiçeği, sebze ve fındık dışı ürünler de bu durumda.

## 3. İlçe ya da rakım farkları belirtilmiş mi?

### Özet
Birebir doğrulanabilen tek koşul farkı Samsun'daki Kızılırmak Deltası (Bafra) çeltik alanları. Bu alanların yaklaşık ¾'ü denizden 2 metreden alçak; drenaj sorunu ekimi geciktiriyor. Diğer illerde ilçe ya da rakım farkı için kaynak bulunamadı.

### Kaynaklı bulgular
- "Kızılırmak Deltası'nda, çeltik tarımı yapılan tarlaların yaklaşık ¾'ünün denizden yüksekliği 2 m'nin altında olduğu için fazla sular drene edilememektedir ... Bundan dolayı mevcut çeltik tarımında uygun toprak, tava ve tohum yatağı hazırlığı zamanında yapılamamaktadır." — [Sirat ve ark. 2012](https://dergipark.org.tr/en/download/article-file/84022)

### Çıkarımlar
- Samsun çeltiğinde ekimin gecikmesi rakım ve drenaj koşuluna bağlanıyor. Bu bilgi CSV'de `ilce_veya_kosul` alanına yazıldı.

### Eksikler
- Kıyı ile iç kesim ayrımı (ör. Kastamonu kıyı ilçeleri ile Taşköprü, Tokat'ta Kazova ile Zile, Amasya'da Suluova ile Merzifon, Bolu ovası ile yayla köyleri) için ilçe bazlı takvim: **kaynak bulunamadı**.

### CSV (yalnızca birebir doğrulanmış satırlar)

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi
55,Samsun,çeltik,yazlık (en uygun),Mayıs 1. yarı,Mayıs 1. yarı,kaynak bulunamadı,kaynak bulunamadı,Kızılırmak Deltası (Bafra Ovası); en uygun tarih,https://dergipark.org.tr/en/download/article-file/84022,"Sirat, Sezer, Akay 2012 GÜFBED 2(2):76-92 (Gümüşhane Ü./OMÜ)","Çeltik ekim için en uygun tarih Mayıs ayının ilk yarısı olduğu halde",2026-12-09
55,Samsun,çeltik,yazlık (fiili uygulama),Mayıs sonu,Haziran ortası,kaynak bulunamadı,Kasım sonu,Kızılırmak Deltası; tarlaların ~¾'ü denizden <2 m yüksekte; drenaj sorunu nedeniyle gecikme,https://dergipark.org.tr/en/download/article-file/84022,"Sirat, Sezer, Akay 2012 GÜFBED 2(2):76-92 (Gümüşhane Ü./OMÜ)","ekimler Mayıs sonu ve Haziran ayının ortalarına kadar gecikmektedir. Bu nedenden dolayı Kasım ayı sonuna kadar hasat ve harman da yapılamamaktadır.",2026-12-09
55,Samsun,buğday,kışlık,kaynak bulunamadı,kaynak bulunamadı,23 Haziran (2020 yılı),kaynak bulunamadı,Bafra Asar Köyü; tek yıla ait biçerdöver hasat başlangıcı; il ekilişi ~105.000 ha,https://samsun.tarimorman.gov.tr/Belgeler/Yayinlar/Samtim_dergi/samtim69.pdf,Samsun İl Tarım ve Orman Müdürlüğü (SAMTİM dergisi s.69),"Biçerdöverle buğday hasat sezonu Bafra Asar Köyünde 23 Haziran 2020 Salı günü itibariyle başladı.",2026-12-09
60,Tokat,buğday (ekmeklik),kışlık,1 Ekim,30 Ekim,kaynak bulunamadı,kaynak bulunamadı,Kazova; deneme önerisi (denenen tarihler 11 Ekim / 31 Ekim / 20 Kasım),https://dergipark.org.tr/tr/download/article-file/82171,"Kıral ve Çelik 2012, GOÜ Ziraat Fak. Derg. 29(1):75-79","Tokat-Kazova bölgesi için en uygun ekim zamanının 1-30 Ekim tarihleri arası olduğu söylenebilir.",2026-12-09
05,Amasya,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,,2026-12-09
14,Bolu,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Bolu İl Müd. buğday PDF'i erişilemedi,https://bolu.tarimorman.gov.tr/Belgeler/agroekoloji/BUĞDAY%20YETİŞTİRİCİLİĞİ%20YENİ.pdf,Bolu İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
19,Çorum,tüm ürünler (çeltik dahil),,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Brifing 2023/2025 PDF'leri erişilemedi,https://corum.tarimorman.gov.tr/Belgeler/BRİFİNG%20RAPORU/Brifing%202025.pdf,Çorum İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
37,Kastamonu,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,,2026-12-09
57,Sinop,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,,2026-12-09
67,Zonguldak,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,,2026-12-09
74,Bartın,silajlık mısır,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,İl Müd. silajlık mısır PDF'i erişilemedi,https://bartin.tarimorman.gov.tr/Belgeler/SolMenu/Yetiştiricilik%20Bilgileri/Bitkisel%20Üretim/silajlık%20mısır%20tarımı.pdf,Bartın İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
78,Karabük,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,,,,2026-12-09
81,Düzce,tüm ürünler,,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,Faaliyet raporu 2019/2022 PDF'leri erişilemedi,https://duzce.tarimorman.gov.tr/Belgeler/PLANVERAPOR/Duzce_Faaliyet_Raporu-2022.pdf,Düzce İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
```

### İl bazında eksik listesi
- **05 Amasya:** Ana ürün listesi ve tüm takvimler için kaynak bulunamadı. Şeker pancarı (Suluova) ve mısır yalnızca haber/tez işareti; erişilemedi.
- **14 Bolu:** Kaynak bulunamadı. İl müdürlüğünün buğday PDF'i erişilemedi; özetteki ifadeler genel/İç Anadolu odaklı.
- **19 Çorum:** Kaynak bulunamadı. Brifing 2023 ve 2025 PDF'leri erişilemedi (WebFetch DNS hatası, curl ile 404 yönlendirmesi). Osmancık çeltiği (Mayıs ekim, Ekim hasat) yalnızca haber özeti; nohut, buğday ve şeker pancarı için takvim yok.
- **37 Kastamonu:** Kaynak bulunamadı. İhsangazi siyezi (Ekim ekim, Temmuz-Ağustos hasat) yalnızca haber.
- **55 Samsun:** Çeltik ve buğday kısmen var. Buğday ekim penceresi, mısır (Bafra ve Çarşamba), sebze (Bafra ve Çarşamba ovası domates, biber, lahana), tütün ve ayçiçeği için kaynak bulunamadı. Çeltik hasat başlangıcı (Eylül) yalnızca haber.
- **57 Sinop:** Kaynak bulunamadı. Çeltik ekimi (19 bin dekar) yalnızca trthaber başlığında geçiyor.
- **60 Tokat:** Yalnızca buğday ekimi var (Kazova denemesi). Domates dikimi, şeker pancarı, mısır (birinci ve ikinci ürün), buğday hasadı ve Zile/Erbaa/Niksar farkları için kaynak bulunamadı.
- **67 Zonguldak:** Kaynak bulunamadı.
- **74 Bartın:** Kaynak bulunamadı. İl müdürlüğünün silajlık mısır rehberi erişilemedi; özete göre ikinci ürün Haziran'ın son yarısında.
- **78 Karabük:** Kaynak bulunamadı.
- **81 Düzce:** Kaynak bulunamadı. Faaliyet raporları erişilemedi. Mısır (birinci ve ikinci ürün) ve Konuralp çeltiği yalnızca haber işareti.

Önerilen sonraki adım: `corum`, `bolu`, `bartin` ve `duzce.tarimorman.gov.tr` PDF'leri bir tarayıcıyla ya da doğru URL kodlamasıyla (SharePoint `%C4%B0` gibi) yeniden denenmeli. Ayrıca `arastirma.tarimorman.gov.tr` (KTAE Samsun, Tokat) erişimi ağ ayarlarında açılmalı.
