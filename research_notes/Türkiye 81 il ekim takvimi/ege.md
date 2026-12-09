# Ege Bölgesi (8 il) ekim/dikim ve hasat takvimi: kaynak araştırması

Kapsam: 3 Afyonkarahisar, 9 Aydın, 20 Denizli, 35 İzmir, 43 Kütahya, 45 Manisa, 48 Muğla, 64 Uşak. Erişim tarihi 2026-12-09.

**Önemli yöntem notu (okuyucu için):** Bu oturumda WebFetch, il müdürlüğü alt alan adlarını (aydin.tarimorman.gov.tr, manisa.tarimorman.gov.tr), arastirma.tarimorman.gov.tr ve dergipark.org.tr adreslerini çözemedi ("getaddrinfo ENOTFOUND": oturumun ağ izin listesinde değil). Bunlar görevde izinli host olarak sayılmıştı. Proxy üzerinden yapılan doğrudan curl denemeleri de başarısız oldu: aydin master planı "401 UNAUTHORIZED", Manisa Brifing 2023 ise SharePoint "File Not Found" döndü. Bu yüzden **hiçbir birincil belgenin tam metni okunamadı.** Aşağıdaki bulgular yalnızca arama motoru özet parçalarından (snippet) alındı. Bu parçalar arama aracının özetinden geldiği için alıntının hangi URL'ye ait olduğu tek tek doğrulanamadı. Görevin "tarih uydurma" kuralı gereği il × ürün düzeyindeki takvim değerlerinin neredeyse tamamı "kaynak bulunamadı" ya da "erişilemedi" olarak işaretlendi.

## 1. Her ilde ana ürünler hangileri (alan/üretim bakımından, resmi veya akademik kaynağa göre)?

### Takeaway
Hiçbir il için TÜİK veya il müdürlüğü tablosundan alana göre ürün sıralaması doğrulanamadı. Birincil belgeler (brifingler, master planlar, faaliyet raporları) bulundu ama erişilemedi. Elde edilebilen tek nicel il verisi Afyonkarahisar'a ait ve bir makaledeki TÜİK tablosundan aktarılmış bir arama özetinden geliyor.

### Cited Findings
- Afyonkarahisar: Arama özetine göre bir DergiPark makalesi TÜİK tablosuna dayanarak "toplam 4.888.682 dekar" tarım alanı veriyor: "%57,7'si tahıl grubu", "%15,8'i nadas", "%15,4'ü diğer bitkisel ürünler". Özet ayrıca "Bölgede haşhaş, şekerpancarı, patates, ayçiçeği gibi endüstri bitkileri de yetiştirilir" ve "Haşhaş Türkiye'de en fazla Afyonkarahisar'da üretilmektedir" diyor. Bu ifadeler şu DergiPark sonuçlarından birine ait, tam metin erişilemedi: [Afyonkarahisar yöresinde haşhaş](https://dergipark.org.tr/tr/download/article-file/4182446); [Coğrafi işaretli ürünler: Afyonkarahisar](https://dergipark.org.tr/tr/download/article-file/696106); [Journal of Awareness 2020](https://dergipark.org.tr/en/download/article-file/1285113). Hangi alıntının hangi makaleye ait olduğu doğrulanamadı.
- Afyonkarahisar: Bir özette "Hasattan sonra tarlaya genellikle hububat ekiliyor" geçiyor (haşhaş sonrası). Kaynak aynı DergiPark makale grubu, tam metin erişilemedi.
- Uşak: Arama özetine göre 2004–2020 dönemini inceleyen bir çalışma şunu söylüyor: "İncelenen dönemde sulama alanlarının artması ve sağlanan teşviklerle meyve ekim alanları artmış ancak tahıl ekim alanları azalmıştır." Muhtemel kaynak [DergiPark 2524920](https://dergipark.org.tr/tr/download/article-file/2524920). Bu belge erişilemedi, yani makalenin Uşak'a ait olduğu da tam metinden doğrulanmadı.
- Aydın: Aydın Tarım Master Planı'nın mevcut olduğu tespit edildi, ancak dosya erişilemedi (401): [Aydın Master Plan (16.01.2019)](https://aydin.tarimorman.gov.tr/BelgelerArsiv/Ayd%C4%B1n%20Tar%C4%B1m%20Master%20Plan%C4%B1/MASTER%20PLAN%20%20(16.01.2019)-converted.pdf).
- Manisa: Brifing ve faaliyet raporlarının mevcut olduğu tespit edildi, hepsi erişilemedi: [Brifing 2023](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202023/Brifing2023.pdf), [Brifing 2022](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202022/Brifing2022.pdf), [2025 Faaliyet Raporu](https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf), [Brifing 2018](https://manisa.tarimorman.gov.tr/BelgelerArsiv/Brifing%202018/2018Brifing.pdf). Kurum dışı bir alternatif de var ama izin listesinde değil: [Manisa ili tarım sektörü raporu (Kalkınma Kütüphanesi)](https://www.kalkinmakutuphanesi.gov.tr/assets/upload/dosyalar/01-manisa-ili-tarim-sektoru-raporu.pdf).
- Aydın: İl müdürlüğünün ürüne özel yayınları var, ikisi de erişilemedi: [pamuk yetiştiriciliği PDF](https://aydin.tarimorman.gov.tr/Belgeler/%C4%B0l%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%20Bas%C4%B1l%C4%B1%20Yay%C4%B1nlar/pamuk%20yetistiriciligi.pdf) ve [susam liflet](https://aydin.tarimorman.gov.tr/Belgeler/2021/susam%20liflet.doc). Bu iki belge, pamuk ve susamın Aydın'da il müdürlüğünce yayın konusu yapılan ürünler olduğunu gösteriyor.
- Pamuk (Ege geneli): İzmir Ticaret Borsası her yıl Ege Bölgesi pamuk rekolte tahmin raporu yayımlıyor, örneğin [2025/2026 raporu](https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf). itb.org.tr izinli host listesinde değil, raporlar okunmadı.

### Inferences
- Afyonkarahisar'da tahıllar alan bakımından baskın. Haşhaş, şeker pancarı, patates ve ayçiçeği endüstri bitkileri olarak öne çıkıyor. Bu çıkarım yalnızca arama özetine dayanıyor.

### Gaps
- Denizli, İzmir, Kütahya, Muğla: ana ürün listesi için kaynak bulunamadı. Arama sonuçlarında il düzeyinde ürün tablosu çıkmadı.
- Aydın, Manisa: kaynak belgeler tespit edildi ama erişilemedi.
- TÜİK il bazlı bitkisel üretim tabloları denenmedi. tuik.gov.tr veri portalı dinamik, kalan araç bütçesi de buna yetmedi.

## 2. Her il × ürün için kaynakta yazan ekim/dikim ve hasat penceresi nedir?

### Takeaway
Hiçbir il × ürün çifti için il müdürlüğü veya araştırma enstitüsü belgesinden doğrulanmış bir takvim elde edilemedi. Yalnızca iki zayıf bulgu var: Afyonkarahisar haşhaşı için resmi olmayan bir haber özeti, ve kaynağı tek tek doğrulanamayan Ege geneli pamuk ekim ifadeleri (İTB rekolte raporlarından gelen arama özetleri).

### Cited Findings
- **Afyonkarahisar – haşhaş (kışlık / güzlük ekim):**
  - Bir haber özeti şöyle diyor: "Afyonkarahisar merkez ve ilçelerinde kasım ayında ekimine başlanan haşhaşlar temmuz ayı başlarında hasat edilmeye başlandı." Bu resmi kaynak değil, bir basın haberi. Özetin hangi haber URL'sine ait olduğu kesin değil. Aday haberler: [TRT Haber](https://www.trthaber.com/haber/guncel/afyonkarahisarda-hashas-hasadi-basladi-500713.html), [TGRT Haber](https://www.tgrthaber.com/gundem/afyonkarahisarda-hashas-hasadi-basladi-187357), [Yeni Akit](https://www.yeniakit.com.tr/haber/afyonkarahisarda-hashas-hasadi-basladi-355366.html).
  - Bir üretici beyanına göre hasat "Temmuz ayının 1 ve 15'i arası". Bu da basın kaynağı, URL eşleşmesi doğrulanamadı.
  - Sandıklı, Kızılören ve Hocalar için bir haber özeti: "Sandıklı, Kızılören ve Hocalar ilçelerindeki haşhaş hasadı yağmur nedeniyle erken başladı." Aday URL: [Mynet Finans](https://finans.mynet.com/haber/detay/finans/afyonkarahisarda-hashas-hasadi-erken-basladi/179701/). İlçe düzeyinde bir not, ancak resmi değil.
  - TMO genel bilgi belgesi mevcut: [alim.tmo.gov.tr Haşhaş genel bilgiler](https://alim.tmo.gov.tr/Upload/Document/Hashasileilgiligenelbilgiler.pdf). İzinli host değil, okunmadı. Özetteki "1 Temmuz - 30 Ekim" ifadesi ekim izni başvuru dönemi, ekim tarihi değil.
- **Ege Bölgesi geneli – pamuk (ana ürün):** Arama özetine göre İTB / Ege Üniversitesi rekolte raporlarında şu ifadeler var: "Ekimler genellikle Nisan ayı sonu ile Mayıs ayı başlarında gerçekleştirilmiştir." ve "yağışlar nedeniyle yaklaşık bir haftalık gecikme yaşanmış ve genellikle Mayıs ayının birinci ve ikinci haftasında ekim gerçekleştirilmiştir." Başka bir yılın raporundan: "ekim tarihlerinde 10-15 günlük gecikmeler olmuş, pamuk ekimi Haziran ayı başına kadar devam etmiştir." Bu ifadeler şu rapor grubundan birine ait ama hangisine ait olduğu doğrulanamadı: [2025/26](https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf), [2023/24](https://itb.org.tr/dosya/rekolteraporu/20232024-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf), [2021/22](https://itb.org.tr/dosya/rekolteraporu/20212022-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf). Belirli bir sezonun gözlemini anlatıyorlar ve il ayrımı yapmıyorlar. Raporların 2008 sürümleri Balıkesir, Manisa, İzmir, Aydın, Muğla ve Denizli tarlalarını kapsıyor.
- **Ege geneli – ikinci ürün pamuk:** Arama özetinde "Ürün ekimleri genellikle normal zaman olan Haziran ayı ortalarında" geçiyor. Bu kesik bir parça, tam cümle ve URL doğrulanamadı (İTB rapor grubu).
- **Pamuk – hasat yardımcıları ve geç ekim (Pamuk Araştırma Enstitüsü, Nazilli):** Proje özetine göre "Ege Bölgesinde, geç ekim yapılan tarlalarda veya normal zamanda ekimi yapılan geççi çeşitlerde hasat yardımcıları uygulamaları Ekim ayı ortasında..." yapılıyor. Kaynak: [Lif ve Tohum Teknolojisi Bölümü projeleri-4](https://arastirma.tarimorman.gov.tr/pamuk/BelgelerArsiv/Belgeler/Projeler/L%C4%B0F%20VE%20TOHUM%20TEKNOLOJ%C4%B0S%C4%B0%20B%C3%96L%C3%9CM%C3%9C/L%C4%B0F%20VE%20TOHUM%20TEKNOLOJ%C4%B0S%C4%B0%20B%C3%96L%C3%9CM%C3%9C-4.pdf), erişilemedi, ifade arama özetinden. Bu bir hasat takvimi değil, hasat öncesi uygulamanın zamanı.
- **Pamuk – genel (ile özgü değil):** TAGEM Pamuk Entegre Mücadele Teknik Talimatı "Geç ekimden kaçınılmalıdır" diyor, tarih vermiyor: [TAGEM](https://www.tarimorman.gov.tr/TAGEM/Belgeler/Entegre/Pamuk%20Entegre%20M%C3%BCcadele%20Teknik%20Talimat%C4%B1.pdf). Bir Bakanlık yayını "Pamuk ekimi için en ideal toprak sıcaklığı 18 °C dır" diyor, ama hangi yayın olduğu özetten belirlenemedi.
- **Aydın – ikinci ürün pamuk (araştırma):** Bir tez özetinde "Ekim zamanlarının, pamuğun bazı erkencilik ve agronomik özellikleri üzerine etkisinin saptanması amacıyla, 2012 yılında Aydın koşullarında yapılmıştır" geçiyor: [YÖK Açık Bilim 583901](https://acikbilim.yok.gov.tr/handle/20.500.12812/583901). Bu bir deneme, önerilen takvim değil. Denenen tarihler özette görünmüyor.
- **Kütahya – buğday:** Kütahya'ya özgü takvim bulunamadı. Arama yalnızca başka bölgeler için tarih verdi (İç Anadolu, Isparta, Tokat). Bunlar Kütahya'ya aktarılmadı.
- **Manisa – sofralık üzüm (bilgi amaçlı, tarla/sebze değil):** Haberlere göre Superior Seedless ve Çekirdeksiz Sultani için hasat ve ihracat tarihi her yıl bakanlıklarca ilan ediliyor: [Vatan](https://www.gazetevatan.com/galeri/manisada-unu-sinirlari-asan-cekirdeksiz-sultani-uzumde-hasat-tarihi-belli-oldu-2395486). Tarih özette yer almıyor.

### Inferences
- Pamuk için Ege'de ana ürün ekiminin "Nisan sonu – Mayıs başı", ikinci ürün ekiminin "Haziran ortası" civarında olduğu, doğrulanmamış özet parçalarında tutarlı biçimde görülüyor. Bu ifadeler il bazlı değil ve URL düzeyinde doğrulanmadı. CSV'de il satırına aktarılmadı, yalnızca bölge satırı olarak ve "doğrulanmadı" notuyla verildi.

### Gaps
- Pamuk hasat penceresi (Eylül–Kasım vb.): bu oturumda hiçbir kaynakta tarih metni görülmedi.
- Buğday, arpa, mısır (ana ve ikinci ürün), ayçiçeği, şeker pancarı, patates, domates, biber, kavun, karpuz, tütün, susam ve haşhaş için il bazlı resmi takvim bulunamadı ya da belgeye erişilemedi.

## 3. Kaynaklarda ilçe veya rakım farkı belirtilmiş mi?

### Takeaway
Yalnızca Afyonkarahisar haşhaşı için bir ilçe notu bulundu: Sandıklı, Kızılören ve Hocalar'da yağmur nedeniyle erken hasat (basın kaynağı). Diğer illerde ilçe ya da rakım farkına dair kaynak bulunamadı.

### Cited Findings
- Afyonkarahisar haşhaş, ilçe notu: "Sandıklı, Kızılören ve Hocalar ilçelerindeki haşhaş hasadı yağmur nedeniyle erken başladı." — [Mynet Finans (aday URL)](https://finans.mynet.com/haber/detay/finans/afyonkarahisarda-hashas-hasadi-erken-basladi/179701/)
- Denizli il müdürlüğünün ilçe/köy toprak haritaları mevcut (örneğin [Çal Yukarıseyit](https://denizli.tarimorman.gov.tr/Belgeler/Download/Toprak%20Haritalari/Çal%20Yukarıseyit.pdf), [Çivril Sökmen](https://denizli.tarimorman.gov.tr/Belgeler/Download/Toprak%20Haritalari/Çivril%20Sökmen.pdf)). Takvim içerip içermedikleri bilinmiyor, erişilemedi.

### Inferences
- Yok.

### Gaps
- Kütahya, Uşak ve Afyonkarahisar'ın yüksek kesimleri ile kıyı illeri (İzmir, Aydın, Muğla) arasındaki rakım farkını belirten bir kaynak bulunamadı.

### CSV (erisim_tarihi 2026-12-09)

Not: "erişilemedi" ve "kaynak bulunamadı" satırları özellikle eklendi. Tarih sütunlarında yalnızca kaynak alıntısında birebir geçen ifadeler var.

```csv
plaka,il,urun,donem_tipi,ekim_baslangic,ekim_bitis,hasat_baslangic,hasat_bitis,ilce_veya_kosul,kaynak_url,kaynak_kurum,alinti,erisim_tarihi
3,Afyonkarahisar,haşhaş,kışlık (güzlük),kasım,kaynak bulunamadı,temmuz başı,kaynak bulunamadı,merkez ve ilçeler; RESMİ DEĞİL (basın) URL eşleşmesi doğrulanmadı,https://www.trthaber.com/haber/guncel/afyonkarahisarda-hashas-hasadi-basladi-500713.html,basın (TRT Haber / benzer haberler),"Afyonkarahisar merkez ve ilçelerinde kasım ayında ekimine başlanan haşhaşlar temmuz ayı başlarında hasat edilmeye başlandı.",2026-12-09
3,Afyonkarahisar,haşhaş,kışlık (güzlük),kaynak bulunamadı,kaynak bulunamadı,1 Temmuz,15 Temmuz,üretici beyanı; RESMİ DEĞİL; URL doğrulanmadı,https://www.bursahakimiyet.com.tr/gundem/hashas-hasadi-devam-ediyor-1675682,basın,"Temmuz ayının 1 ve 15'i arası",2026-12-09
3,Afyonkarahisar,haşhaş,kışlık (güzlük),kaynak bulunamadı,kaynak bulunamadı,erken (yağmur nedeniyle),kaynak bulunamadı,Sandıklı; Kızılören; Hocalar; RESMİ DEĞİL,https://finans.mynet.com/haber/detay/finans/afyonkarahisarda-hashas-hasadi-erken-basladi/179701/,basın,"Sandıklı, Kızılören ve Hocalar ilçelerindeki haşhaş hasadı yağmur nedeniyle erken başladı.",2026-12-09
3,Afyonkarahisar,buğday/arpa/şeker pancarı/patates/ayçiçeği,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,afyon.tarimorman.gov.tr (erişilemedi),Afyonkarahisar İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09
9,Aydın,pamuk,ana ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,belge mevcut ama erişilemedi,https://aydin.tarimorman.gov.tr/Belgeler/%C4%B0l%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%20Bas%C4%B1l%C4%B1%20Yay%C4%B1nlar/pamuk%20yetistiriciligi.pdf,Aydın İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
9,Aydın,susam,ana/ikinci ürün,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,belge mevcut ama erişilemedi,https://aydin.tarimorman.gov.tr/Belgeler/2021/susam%20liflet.doc,Aydın İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
9,Aydın,genel (master plan),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,belge mevcut ama erişilemedi (401),https://aydin.tarimorman.gov.tr/BelgelerArsiv/Ayd%C4%B1n%20Tar%C4%B1m%20Master%20Plan%C4%B1/MASTER%20PLAN%20%20(16.01.2019)-converted.pdf,Aydın İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
0,Ege Bölgesi (il ayrımı yok),pamuk,ana ürün,Nisan sonu,Mayıs başı,kaynak bulunamadı,kaynak bulunamadı,belirli bir sezon gözlemi; rapor yılı ve URL doğrulanmadı; itb.org.tr izinli host değil,https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası rekolte raporları (rapor grubu),"Ekimler genellikle Nisan ayı sonu ile Mayıs ayı başlarında gerçekleştirilmiştir.",2026-12-09
0,Ege Bölgesi (il ayrımı yok),pamuk,ana ürün (yağışlı yıl),Mayıs 1. hafta,Mayıs 2. hafta,kaynak bulunamadı,kaynak bulunamadı,yağış nedeniyle gecikme; rapor yılı doğrulanmadı,https://itb.org.tr/dosya/rekolteraporu/20232024-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası rekolte raporları (rapor grubu),"genellikle Mayıs ayının birinci ve ikinci haftasında ekim gerçekleştirilmiştir.",2026-12-09
0,Ege Bölgesi (il ayrımı yok),pamuk,ana ürün (gecikmeli yıl),kaynak bulunamadı,Haziran başı,kaynak bulunamadı,kaynak bulunamadı,Nisan-Mayıs yağışları; rapor yılı doğrulanmadı,https://itb.org.tr/dosya/rekolteraporu/20212022-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası rekolte raporları (rapor grubu),"pamuk ekimi Haziran ayı başına kadar devam etmiştir.",2026-12-09
0,Ege Bölgesi (il ayrımı yok),pamuk,ikinci ürün,Haziran ortası,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kesik özet; tam cümle ve URL doğrulanmadı,https://itb.org.tr/dosya/rekolteraporu/20252026-sezonu-ege-bolgesi-pamuk-rekolte-tahmini-1.pdf,İzmir Ticaret Borsası rekolte raporları (rapor grubu),"Ürün ekimleri genellikle normal zaman olan Haziran ayı ortalarında",2026-12-09
20,Denizli,tüm ürünler,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,denizli.tarimorman.gov.tr (erişilemedi),Denizli İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09
35,İzmir,tüm ürünler,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,izmir.tarimorman.gov.tr (erişilemedi),İzmir İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09
43,Kütahya,buğday ve diğerleri,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,kutahya.tarimorman.gov.tr (erişilemedi),Kütahya İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09
45,Manisa,genel (brifing/faaliyet raporu),kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,belge mevcut ama erişilemedi,https://manisa.tarimorman.gov.tr/Belgeler/Brifing%202025/2025%20YILI%20FAALIYET%20RAPORU.pdf,Manisa İl Tarım ve Orman Müdürlüğü,erişilemedi,2026-12-09
48,Muğla,tüm ürünler,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,,mugla.tarimorman.gov.tr (erişilemedi),Muğla İl Tarım ve Orman Müdürlüğü,kaynak bulunamadı,2026-12-09
64,Uşak,tüm ürünler,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,kaynak bulunamadı,akademik çalışma tahıl alanının azaldığını söylüyor (takvim yok),https://dergipark.org.tr/tr/download/article-file/2524920,DergiPark (erişilemedi),"tahıl ekim alanları azalmıştır",2026-12-09
```

### İl bazında eksik listesi
- **3 Afyonkarahisar:** Haşhaş için yalnızca basın kaynağı var, resmi takvim yok. Buğday, arpa, şeker pancarı, patates ve ayçiçeği için takvim bulunamadı. İl müdürlüğü sitesi erişilemedi.
- **9 Aydın:** Pamuk, susam ve master plan belgeleri bulundu ama erişilemedi. Mısır (ikinci ürün), buğday ve sebzeler için kaynak bulunamadı. Pamuk hasat tarihi kaynak bulunamadı.
- **20 Denizli:** Ana ürün ve takvim için kaynak bulunamadı. Yalnızca ilçe toprak haritaları tespit edildi, erişilemedi.
- **35 İzmir:** Ana ürün ve takvim için kaynak bulunamadı. Ege Tarımsal Araştırma Enstitüsü (Menemen) sayfaları erişilemedi.
- **43 Kütahya:** Kaynak bulunamadı. Arama yalnızca başka bölgelere ait buğday tarihleri getirdi, aktarılmadı.
- **45 Manisa:** Brifing 2017, 2018, 2022, 2023 ve Faaliyet Raporu 2025 belgeleri tespit edildi, hepsi erişilemedi. Takvim değeri yok.
- **48 Muğla:** Kaynak bulunamadı.
- **64 Uşak:** Yalnızca alan eğilimi var (tahıl azalıyor, meyve artıyor), takvim için kaynak bulunamadı.

### Yeniden deneme önerisi
Oturumun ağ izin listesine şu hostlar eklenirse aynı URL'lerden doğrudan alıntı çekilebilir: `*.tarimorman.gov.tr` il alt alan adları (en azından aydin, manisa, izmir, denizli, mugla, usak, kutahya, afyon), `arastirma.tarimorman.gov.tr` ve `dergipark.org.tr`. Bu hostlar görevde izinli olarak sayılmıştı ama bu oturumda DNS düzeyinde engelliydi.
