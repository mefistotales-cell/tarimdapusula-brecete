# Çiftçi onayı, taahhüt ve dijital üretici kayıt defteri

Bu dosya, cukurovadefteri.com üzerindeki B-Reçete deneme paneli için bir öneridir. Uygulama kodu bu dosyada yazılmaz; işler ayrı bir dalda ve çekme isteğiyle yapılır.

**Uyarı:** Bu panel bir deneme sürümüdür. Resmî B-Reçete, e-reçete, taahhüt kaydı veya üretici kayıt defteri yükümlülüğünün yerine geçmez. Resmî işlemler Tarım ve Orman Bakanlığının sistemleri ve Tarım Cebimde uygulaması üzerindendir.

---

## 1. Araştırma: resmî sistem ne yapıyor?

Aşağıdaki ayrım karışmamalıdır.

Resmî B-Reçete sistemindeki **taahhüt**, çiftçinin reçeteyi panelde onaylarken işaretlediği bir kutu değildir. Çiftçi Kayıt Sistemi, Tarımsal Üretim Kayıt Sistemi veya Kapalı Ortamda Bitkisel Üretim Kayıt Sistemine kaydı mümkün olmayan üretim alanları (ve ayrı olarak depolama alanları) için, üreticinin dilekçesi üzerine il veya ilçe müdürlüğünün oluşturduğu **taahhüt kaydıdır**. Sistem bir taahhüt numarası verir; geçerlilik süresi **bir aydır**; her üretim sezonu için, o alandaki bitki veya bitkisel ürün ve zararlı organizma için yeniden oluşturulur. Bayi, taahhüt numarası ve üreticinin T.C. kimlik numarasıyla satış yapar.

Kaynak: [B-Reçete sıkça sorulan sorular](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264).

Kamuya açık kaynaklarda, Tarım Cebimde uygulamasında e-reçete için bir **Onayla / Reddet** düğmesi ve bu düğmeye bağlı bir süre tanımı bulunamadı. Resmî satış doğrulaması, bayide, üreticinin T.C. kimlik numarası ve Bakanlık kayıtlarındaki cep telefonuna gelen **doğrulama kodu** ile yapılır. Tarım Cebimde’nin B-Reçete (üretici kayıt defteri) bölümü, üreticinin ilaç uygulama kaydı, hasat kaydı ve hasat satış işlemini tutması içindir.

Bu nedenle deneme panelindeki “çiftçi onayı + taahhüt kutusu” akışı, resmî sistemi taklit eden bir kolaylık olarak kurulmalıdır; resmî kayıt yerine geçtiği yazılmamalıdır.

### 1.1 Kaynaklı bulgular

- B-Reçete; bitki koruma ürünü e-reçetesi ile e-üretici kayıt defterini kapsayan elektronik kayıt sistemidir. Pilot uygulama 12 Ocak 2026’da Ankara, Kırklareli, Mersin ve Samsun’da başlamış; 1 Temmuz 2026’da 81 ilde yürürlüğe girmiştir. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264), [sistem hakkında](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2263), [Bakanlık haberi](https://www.tarimorman.gov.tr/Haber/6891/Zirai-Ilaclarda-Dijital-Donusum-B-Recete-Sistemi-Ile-Uretim-Satis-Uygulamada-Elektronik-Kaydi).

- E-reçeteyi yalnız Bakanlıktan Bitki Koruma Ürünü Reçete Yazma Yetki Belgesi almış, ziraat fakültelerinin bitki koruma bölümü mezunu ziraat mühendisleri yazar. Reçete, elektronik sistemde düzenlenir; numarası veya çıktısı kullanıcıya verilir; reçeteli ürün bayiden bu numara ile alınır. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264), [satış yönetmeliği md. 16–18](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-4.htm).

- Satış; reçeteli, reçetesiz veya taahhütlü olabilir. Miktar; bitki veya bitkisel ürün, üretim alanı, zararlı organizma, doz ve uygulama sayısına göre belirlenir. Satışlar, kayıtlardaki cep telefonuna gelen doğrulama kodu ve T.C. kimlik numarası ile yapılır. Kaydı bulunmayan kişiye satış yapılamaz. Bakanlık kayıtlarındaki telefonun güncel olması gerekir. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264), [sistem hakkında](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2263), [Ankara İl Müdürlüğü duyurusu](https://ankara.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=510).

- Uygulama kaydı, uygulamanın yapıldığı tarihten itibaren **en geç üç gün** içinde B-Reçete sistemine girilir. Sisteme erişilemiyorsa, il veya ilçe müdürlüğünün bilgisiyle fizikî defter tutulabilir; erişim açılınca kayıtların sisteme işlenmesi zorunludur. Bu kayıtlar Tarım Cebimde üzerinden de yapılabilir. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264), [uygulama yönetmeliği md. 11 ve 15](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5.htm), [Aydın İl Müdürlüğü duyurusu](https://aydin.tarimorman.gov.tr/Haber/1441/Ureticilerimizin-Dikkatine).

- Apple mağazası, 4.6.2 sürüm notlarında Bitkisel Üretim altına “B-Reçete (Üretici Kayıt Defteri)” bölümünün eklendiğini; bu bölümle ilaç uygulama, hasat ve hasat satış işlemlerinin yapılabildiğini yazar. [App Store kaydı](https://apps.apple.com/tr/app/tar%C4%B1m-cebimde/id1659452707). Google Play açıklamasında (16 Kasım 2026’da bakıldı) bu bölüm ayrıca anılmaz. [Play Store kaydı](https://play.google.com/store/apps/details?id=tr.gov.tarimorman.tarimcebimde&hl=tr).

- Tarım Cebimde’ye T.C. kimlik numarası ile e-Devlet üzerinden girilir. [Bakanlık haberi, 13 Kasım 2024](https://www.tarimorman.gov.tr/Haber/6460/Tarimcebimde-Yeni-Ozellikleriyle-Ureticilerin-Ve-Vatandaslarin-Hizmetinde). B-Reçete web girişi de “E-Devlet ile Giriş” sunar. [ukds.tarimorman.gov.tr/Giris](https://ukds.tarimorman.gov.tr/Giris). e-Devlet’te tüzel kişiler için ayrı bir üretici kayıt defteri hizmeti vardır. [Türkiye.gov.tr](https://www.turkiye.gov.tr/tarim-ve-orman-uretici-kayit-defteri-sistemi-tuzel-kisi).

- Hasat tarihi ve miktarını üretici, sistemdeki üretici kayıt defterine işler; ürün satışında defter çıktısını alıcıya verir. Kayıt zorunluluğu olan üründe, sisteme işlenmemiş ürünü alıcı satın alamaz. [uygulama yönetmeliği md. 16–18](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5.htm). Son ilaçlama ile hasat arası süre, ürün etiketinde ve ruhsat tavsiyesinde yer alır; güncel SSS metninde ayrı bir “bekleme süresi alanı” tanımlanmamıştır.

- 13 Aralık 2025 tarihli ve 33106 sayılı Resmî Gazete’de yayımlanan iki yönetmelik yürürlüktedir: [Bitki Koruma Ürünlerinin Toptan ve Perakende Satılması ile Depolanması Hakkında Yönetmelik](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-4.htm) ve [Bitki Koruma Ürünlerinin Uygulanması ve Denetimine İlişkin Yönetmelik](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5.htm). İkincisinin ekleri: [20251213-5-1.pdf](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5-1.pdf). 12 Şubat 2009 tarihli reçeteli satış yönetmeliğindeki “reçetenin kullanım süresi bir aydır” kuralı, 2025 satış yönetmeliğinde yeniden yazılmamıştır; bu yüzden güncel süre olarak ileri sürülmemelidir.

### 1.2 Resmî taahhüt dilekçesinin metni (aynen)

İl müdürlüklerinin yayımladığı, ÇKS / TÜKAS / KOBÜKS kaydı mümkün olmayan alanlar için örnek dilekçe (Edirne ve Gümüşhane metinleri aynıdır; yalnız muhatap satırı değişir). Kaynak: [Edirne duyurusu ve ek dilekçe](https://edirne.tarimorman.gov.tr/Duyuru/693/B-Recete-Sistemi), [Gümüşhane duyurusu, Taahhüt Başvuru Dilekçesi-1](https://gumushane.tarimorman.gov.tr/Duyuru/493/B-Recete-Sistemi).

> Aşağıda bilgileri yer alan ve Tarım ve Orman Bakanlığınca oluşturulan kayıt sistemlerine (ÇKS, TUKAS, KOBÜKS vb.) kayıt yapılması mümkün olmayan üretim alanında bitkisel ürün üretimi yapmaktayım.
>
> Söz konusu ürün için yapacağım zirai mücadele faaliyetinde kullanmak üzere bitki koruma ürünü satın alabilmem için B-REÇETE Sisteminde gerekli olan Taahhüt kaydımın yapılmasını arz ederim.
>
> Yapmış olduğum bu başvuru kapsamında;
>
> Vermiş olduğum bitkisel ürün ve üretim alanı bilgilerinin doğru olduğunu,
>
> Satın alacağım bitki koruma ürününün uygulamasını Tarım ve Orman Bakanlığınca yetkilendirilmiş uygulama yetki belgesi sahibi kişiye yaptıracağımı,
>
> Satın alacağım bitki koruma ürününün başka bir amaçla kullanmayacağımı veya kullandırmayacağımı,
>
> Uygulama kayıtlarını eksiksiz tutacağımı ve uygulamanın yapıldığı tarihten itibaren en geç 3 gün içerisinde B-REÇETE Sistemine aktaracağımı veya aktarımını yaptıracağımı,
>
> Aksi durumun tespiti halinde ilgili mevzuat gereği tarafıma Tarım ve Orman Bakanlığınca uygulanacak idari yaptırımları kabul ettiğimi,
>
> Taahhüt ederim.

Dilekçede ayrıca adı soyadı, iletişim adresi, cep telefonu, bitki veya bitkisel ürün adı, üretim adresi (adres / ada / parsel / konum), zararlı organizma ve isteğe bağlı olarak talep edilen bitki koruma ürünü adı ile aktif maddesi istenir. Depolama alanları için ayrı, aynı yükümlülükleri taşıyan bir dilekçe vardır.

Üretici kayıt defteri EK-8’inin başında şu beyan yer alır: “Bu üretici kayıt defterinin tüm bilgilerinin doğruluğunu beyan ve kabul ederim.” Kaynak: [uygulama yönetmeliği ekleri, EK-8](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5-1.pdf).

Deneme panelindeki onay kutusu, bu resmî metinlerin **aynen kopyası olmamalıdır**. Aşağıdaki 2.3 bölümünde kendi cümlelerimiz kullanılır.

---

## 2. Deneme paneli için onay ve taahhüt önerisi

### 2.1 Durumlar

Reçetenin durumları şunlar olsun:

| Durum | Anlamı |
| --- | --- |
| Onay bekliyor | Bayi reçeteyi yazdı; çiftçi henüz taahhüdü işaretleyip onaylamadı. Stok ayrılmıştır, henüz düşülmemiştir. |
| Onaylandı | Çiftçi reçeteyi gördü, taahhüdü işaretledi ve onayladı. Reçete yürürlüğe girer; stok düşer; üretici kayıt defteri taslağı açılır. |
| Reddedildi | Çiftçi reddetti. Ayrılan stok bayinin stoğuna döner. Bayi gerekçeyi görür. |
| Süresi doldu | Onay süresi içinde işlem yapılmadı. Ayrılan stok bayinin stoğuna döner. |

Önerilen onay süresi **yedi gündür**. Zararlıya karşı müdahale bekleyemez; resmî taahhüt kaydının bir aylık süresi ise başka bir işe (kayıt dışı alan satışı) aittir. Süre değiştirilecekse tek bir yerden ayarlanabilir olsun.

### 2.2 Çiftçinin adımları

1. Bayi, çiftçinin T.C. kimlik numarası ve ÇKS parseli ile reçeteyi yazar (bitki, zararlı organizma, ticari ad, aktif madde, doz, miktar, hasat öncesi bekleme süresi).
2. Çiftçiye üç kanaldan haber gider: panel içi ve tarayıcı bildirimi, WhatsApp bağlantısı, `bilgi@cukurovadefteri.com` adresinden e-posta.
3. Çiftçi panelinde reçete “Onay bekliyor” olarak durur. Açınca şunları görür: bayi, tarih, parsel (ada / parsel / alan / bitki), zararlı organizma, ürünler (ticari ad, aktif madde, doz, miktar, hasat öncesi bekleme süresi), “bu bir deneme kaydıdır” uyarısı.
4. Onay için taahhüt metni okunur, kutu işaretlenir, sonra **Onayla** denir. Kutu işaretlenmeden onay çalışmaz.
5. **Reddet** için kısa bir gerekçe yazılır (zorunlu). Bayi panelinde ve istenirse e-postayla görünür.
6. Süre dolursa durum kendiliğinden “Süresi doldu” olur; çiftçi ve bayi bilgilendirilir.

Deneme panelinde e-Devlet veya resmî kısa ileti kodu kurulmaz. Kimlik doğrulaması, mevcut test girişi ile sınırlıdır. Bu, arayüzde açıkça yazılmalıdır.

### 2.3 Taahhüt onay kutusu metni (bizim cümlelerimiz, deneme)

Aşağıdaki metin resmî dilekçenin kopyası değildir. Panelde onay kutusunun yanında, değiştirilmeden gösterilir:

> Bu kayıt bir deneme kaydıdır; Tarım ve Orman Bakanlığının B-Reçete sistemi, e-reçete veya üretici kayıt defteri yükümlülüğünün yerine geçmez.
>
> Reçetede yazılı bitki, parsel, zararlı organizma, doz ve uygulama sayısına uygun kullanacağımı; ürünü başka bir amaçla kullanmayacağımı veya kullandırmayacağımı; uygulama ve hasat bilgilerinin bu paneldeki dijital üretici kayıt defterine işlenmesini kabul ettiğimi; defterde görünen bilgilerin doğru olduğunu beyan ederim.

İşaretleme zamanı, tarih ve çiftçinin adı soyadı, reçete kaydına ve işlem geçmişine yazılır.

### 2.4 Bayinin gördüğü

Bayi listesinde her reçetenin durumu, onay veya red tarihi, red gerekçesi ve kalan onay süresi durur. “Onay bekliyor” iken bayi reçeteyi çekemez; ancak açık bir yazım yanlışı varsa, stoğu geri vererek iptal edebilir. İptal de çiftçiye bildirilir.

Onaylanınca bayi “satış tamam, stok düştü, defter taslağı açıldı” özetini görür. Red veya süre dolumunda stok geri döner; bayi aynı parsel için yeni reçete yazabilir.

### 2.5 Stok ancak onaydan sonra düşer

Şu anki deneme kodunda kutu okutulunca stok düşmektedir. Bu değişmelidir:

- Reçete yazılırken (veya kutu okutulurken) miktar **ayrılır**, elden çıkarılmaz.
- Çiftçi onaylayınca ayrılan miktar stoğundan düşer.
- Red, süre dolumu veya bayi iptalinde ayrılan miktar stoğa döner.
- Onay, stoğu ikinci kez düşürmez.

Yetersiz stokta reçete yazılamaz. Aynı parselde “Onay bekliyor” olan bir reçete varken yeni çıkış açılamaz (bu kural zaten vardır, kalır).

---

## 3. Dijital üretici kayıt defteri

Amaç: her onaylı reçete ve her uygulama kaydından, kâğıt doldurmadan, parsel ve ürün bazında elektronik defter oluşsun. Bayi, reçeteden doldurulmuş kısa bir formla satıra yazabilsin; çiftçi bu satırı görüp onaylasın; kimin ne yazdığı saklansın. Çıktı alınabilsin, eski kayıtlar arşivde dursun.

Resmî sistem zaten elektroniktir; fizikî defter yalnızca sisteme erişilemediğinde, müdürlüğün bilgisiyle geçici olarak tutulur. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264). Bizim defter, resmî defterin yerini tutmaz; çiftçiye kâğıt yükünü azaltan bir deneme kaydıdır. Her sayfada ve çıktıda bu uyarı durur.

Resmî uygulamada uygulama kaydını yetkili uygulayıcı veya yetkilendirilmiş üretici girer; bayi asıl olarak satışı kaydeder. [sistem hakkında](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2263), [uygulama yönetmeliği md. 15](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5.htm). Deneme panelinde bayinin deftere yazması, çiftçinin işini kolaylaştıran bir **taslak yardımdır**; satır, çiftçi onaylamadan kesinleşmez.

### 3.1 Resmî alanlar ve bizim verinin eşlenmesi

E-üretici kayıt defteri, Bakanlık SSS metnine göre şunları içerir: üretici bilgisi, bitki veya bitkisel ürün adı, üretim alanı bilgisi, zararlı organizma adı, kullanılan bitki koruma ürününün aktif maddesi, uygulama dozu, uygulayıcı bilgisi, uygulama tarihi, hasat edilen miktar ve hasat tarihi. Defter, B-Reçete sistemi üzerinden **parsel ve ürün bazında** tutulur; her ürün ve her parsel için ayrı kayıt açılır. [SSS](https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264).

13 Aralık 2025 tarihli uygulama yönetmeliğinin **EK-8 Üretici Kayıt Defteri** alanları şunlardır. Kaynak: [ekler PDF, EK-8](https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5-1.pdf).

| EK-8 bölümü | Resmî alan | Bizim kaynaktan nasıl dolar |
| --- | --- | --- |
| Başlık | Seri no | Panelin verdiği defter numarası (ör. DEF-0001), parsel + ürün + yıl |
| Beyan | Doğruluk beyanı, ad soyad, imza, tarih | Çiftçinin onay kutusu, adı ve onay anı (ıslak imza istenmez; “elektronik onay, deneme” yazılır) |
| 1) Üretici bilgileri | T.C. no veya vergi no; üreticinin adı soyadı | `S.farmers` (`tc`, `name`) |
| 2) Ürün bilgisi | Ürün adı | Reçetedeki `crop` / parselin `crop` alanı |
| 3) Üretim yeri | İl, ilçe, mahalle veya köy, ada, parsel, üretim alanı (dekar) | Parsel kaydı (`ada`, `parsel`, `area`, `name`). İl, ilçe, mahalle ÇKS’de yoksa çiftçi veya bayi bir kez doldurur, sonra saklanır |
| 4) Zararlı ve ürün | Zararlı organizma adı; bitki koruma ürününün aktif maddesi; uygulama dozu (g veya ml / 100 litre su veya dekar) | Reçete kalemi (`pest`, `active`, `dose`, `doseUnit`) |
| 5) Uygulayıcı | Uygulayıcının adı soyadı; uygulama tarihi | Uygulama kaydı (`applicator`, `date`) |
| 6) Hasat | Hasat edilen ürün miktarı (kg); hasat tarihi | Çiftçinin hasat kaydı (şimdiki takvimdeki `safe` tarihi yetmez; miktar ve fiilî hasat tarihi ayrıca girilir) |

EK-8’de ticari ad, bayi adı, satılan ve kullanılan miktar yoktur. Bunlar, aynı yönetmeliğin **EK-9 Profesyonel Uygulayıcı Kayıt Formu**ndadır: satış kodu, ürünün alındığı bayi, zararlı organizma, aktif madde, ticari ad, satılan miktar (litre veya kg), kullanılan miktar (litre veya kg), doz, uygulama tarihi; varsa kaza veya zehirlenme. Deneme defterine bu alanlar da, “ek bilgi (EK-9)” başlığı altında yazılmalıdır; çünkü bayi kaydı ve stok takibi için gereklidirler. Hasat öncesi bekleme süresi ve “hasat serbest tarihi” resmî EK-8’de yoktur; etiket bilgisi olarak ayrıca gösterilir (`phi`, uygulama tarihi + süre).

Mevcut panel nesneleri: reçete `S.rx` (kalemler, parsel, durum), uygulama `S.apps` (tarih, parsel, miktar, uygulayan, hasat serbest tarihi), olay `S.events`. Defter, bunlardan türetilen yeni bir `S.ukd` (veya eşdeğeri) kaydı olsun; el ile yeniden yazılmasın.

### 3.2 Kendiliğinden oluşan satırlar

- Reçete onaylanınca o parsel ve ürün için defter sayfası açılır (yoksa). Üretici, ürün ve yer bilgileri dolar. Uygulama satırı henüz boştur.
- Çiftçi veya bayi (aşağıdaki kısa formla) uygulama girince 4. ve 5. bölüm satırı dolar. Aynı ilaç birden fazla uygulanmışsa her uygulama ayrı satırdır.
- Uygulamadan sonra **üç günlük** süre panelde görünür; süre aşılırsa uyarı verilir. Bu uyarı, resmî yaptırım değildir.
- Hasat tarihi ve miktarı çiftçi tarafından girilir; “hasat serbest tarihi” dolmadan uyarı çıkar, kaydı yine de alabilir (deneme).
- Reçetedeki miktar, parsellere bölünmüşse her parselin kendi defter sayfası ve kendi satırları olur.

### 3.3 Bayinin kolay yazması

Bayi panelinde, onaylanmış bir reçetenin yanında “Deftere yaz” (veya “Uygulama kaydı gir”) olsun. Açılan kısa form, reçeteden şu alanları **önceden doldurur**: çiftçi, parsel, bitki, zararlı organizma, ticari ad, aktif madde, doz, satılan miktar, bayi adı. Bayi yalnız şunları tamamlar veya düzeltir: uygulama tarihi, uygulayan kişi, kullanılan miktar, uygulama alanı (dekar), varsa açıklama.

Gönderilen satır deftere **“bayi taslağı, çiftçi onayı bekliyor”** olarak düşer; kesin kayıt sayılmaz. Bayi, kendi yazdığı ve henüz onaylanmamış taslağı düzeltebilir veya geri çekebilir.

### 3.4 Çiftçinin bayi satırını onaylaması

Çiftçi defterinde bu satır ayrı durur. Çiftçi içeriği görür, kabul eder veya gerekçeyle geri çevirir. Kabul edilince satır kesinleşir. Geri çevrilince bayi düzeltip yeniden gönderebilir.

Çiftçi kendi uygulamasını da kendisi girebilir (yetkilendirilmiş üretici gibi). Bu satır, yazan kişi “çiftçi” olduğu için ayrıca bir ikinci onaya bağlanmaz; yine işlem geçmişine yazılır.

### 3.5 Kim neyi yazdı

Her defter satırında ve genel işlem geçmişinde şu bilgiler saklanır: yazan taraf (bayi / çiftçi), yazanın adı, zaman, işlem (oluşturma, düzeltme, geri çekme, onay, red), varsa eski değer. Hiç kimse geçmişi silip yeniden yazmış gibi gösteremez; düzeltme yeni bir iz bırakır.

### 3.6 Çıktı ve arşiv

- Çiftçi panelinde “Üretici kayıt defteri” bölümü: parsel ve ürüne göre sayfalar, uygulama satırları, hasat, durum (taslak / kesin).
- Bir sayfa veya bütün yıl için **yazdırılabilir çıktı** alınır. Çıktıda EK-8 düzenine yakın bir tablo, deneme uyarısı, onay zamanı ve “resmî çıktı değildir” cümlesi bulunur. Alıcıya gösterilebilecek sade bir sayfa da üretilir; asıl resmî çıktının Bakanlık sisteminden alınması gerektiği yazılır.
- Arşiv görünümü: yıllara, parsellere ve ürüne göre eski sayfalar; silinmez, yalnız arşive kalkar. Bayi, kendi yazdığı veya kendi reçetesinden oluşan satırları okuyabilir; başka bayinin satırlarını göremez.

---

## 4. Claude için iş listesi

1. Reçete durumlarını dört değere çıkarmak: Onay bekliyor, Onaylandı, Reddedildi, Süresi doldu. Onay için taahhüt kutusu (2.3’teki metin). Red gerekçesi. Yedi günlük süre.
2. Stok düşümünü onaya bağlamak (yazımda ayırma, onayda düşme, red / süre / iptalde iade).
3. Mevcut bildirimleri (panel, tarayıcı, WhatsApp, e-posta) bu dört duruma ve defter taslak onayı ile redine uygulamak. Gönderen: `bilgi@cukurovadefteri.com`.
4. Parsel ve ürün bazında dijital üretici kayıt defteri: EK-8 alanları kendiliğinden dolsun; EK-9’dan ticari ad, bayi, satılan ve kullanılan miktar, satış kodu eklensin; hasat öncesi bekleme süresi yardımcı bilgi olarak dursun.
5. Bayi panelinde reçeteden doldurulmuş kısa uygulama formu; satır önce taslak olsun, çiftçi onaylasın.
6. İşlem geçmişi: kim, ne zaman, ne yazdı veya onayladı.
7. Yazdırılabilir çıktı ve arşiv görünümü; her yerde deneme uyarısı.
8. Arayüz Türkçesi TDK’ya uygun olsun; yabancı sözcük kullanılmasın. “Test sürümü, resmî B-Reçete kayıt yükümlülüğünün yerine geçmez” cümlesi kalsın.

Bu dosya bir spesifikasyondur; resmî sisteme bağlanılmaz, belgelenmemiş uç nokta kullanılmaz, gizli anahtar veya gerçek çiftçi verisi depoya konmaz.

---

## 5. Kaynak listesi

- https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2264
- https://bitkirecete.tarimorman.gov.tr/Sayfa/Detay/2263
- https://www.tarimorman.gov.tr/Haber/6891/Zirai-Ilaclarda-Dijital-Donusum-B-Recete-Sistemi-Ile-Uretim-Satis-Uygulamada-Elektronik-Kaydi
- https://www.tarimorman.gov.tr/Haber/6460/Tarimcebimde-Yeni-Ozellikleriyle-Ureticilerin-Ve-Vatandaslarin-Hizmetinde
- https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-4.htm
- https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5.htm
- https://www.resmigazete.gov.tr/eskiler/2025/12/20251213-5-1.pdf
- https://edirne.tarimorman.gov.tr/Duyuru/693/B-Recete-Sistemi
- https://gumushane.tarimorman.gov.tr/Duyuru/493/B-Recete-Sistemi
- https://aydin.tarimorman.gov.tr/Haber/1441/Ureticilerimizin-Dikkatine
- https://ankara.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=510
- https://ordu.tarimorman.gov.tr/Haber/1568/B-Recete-Sistemi-_tarimda-Dijitallesme-Ve-Izlenebilirlik_
- https://apps.apple.com/tr/app/tar%C4%B1m-cebimde/id1659452707
- https://play.google.com/store/apps/details?id=tr.gov.tarimorman.tarimcebimde&hl=tr
- https://ukds.tarimorman.gov.tr/Giris
- https://www.turkiye.gov.tr/tarim-ve-orman-uretici-kayit-defteri-sistemi-tuzel-kisi
