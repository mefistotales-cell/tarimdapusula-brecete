# Çukurova Defteri tasarım denetimi

Tarih: 3 Aralık 2026, Avrupa/Istanbul saati.  
Kapsam: ana sayfa, haber listesi, bir haber yazısı, video alanı. Masaüstü 1280 ve mobil 390 piksel.  
Yöntem: Impeccable 4.5.1 (audit + critique), canlı siteye headless Chrome ile bakıldı. Sitede hiçbir şey değiştirilmedi, hiçbir şey yayınlanmadı. (Bu üç satır ilk denetime aittir; güncel puan aşağıda.)

Not: `/haberler/` adresi 404 veriyor. Asıl liste `/arsiv.html`. `/haberler` (sondaki eğik çizgi olmadan) zaten arşive gidiyor. Ayrı bir video sayfası yok; videolar ana sayfadaki "Ekranda Çukurova Defteri" bölümünde.

Denetçi, krem zemin ve Fraunces/Instrument Sans kombinasyonunu "yapay zeka kalıbı" diye işaretledi. Bu sitede o palet gazete kâğıdı gibi duruyor, koyu yeşil, kiremit ve hasat sarılarıyla tutarlı bir sistem var. Bu yüzden marka paletini veya başlık yazı tipini bozmayı önermiyorum.

## Güncel puan: yeniden denetim (3 Aralık 2026, 14:25 Türkiye saati)

Aynı yöntemle (Impeccable detect + tarayıcıda ölçüm) canlı siteyi 390 ve 1280 pikselde, açık ve koyu temada yeniden ölçtüm. Sayfalar: ana sayfa, arşiv, bir yazı, video alanı, `/borsa.html`, `/haller.html`.

| Boyut | İlk | Şimdi | Gerekçe |
|---|---|---|---|
| Erişilebilirlik | 2 | **4** | 20 sayfa/görünüm/tema birleşiminde 44 pikselin altında hedef 0 (önce 64–220), kontrast hatası 0, yatay taşma 0. Odak halkası açık zeminde 5,30:1 (önce 2,51:1), koyu zeminde 9,28:1. Başlık sırası düzgün (haller sayfasında h3 atlaması giderildi), fiyat tabloları klavyeyle kaydırılabilen adlandırılmış bölgeler. Çerez bandı odaklanan ögeyi örtmüyor (140 sekme basışında 0 örtme). Eksik: ekran okuyucuyla ve axe ile elle sınama yapmadım. |
| Performans | 3 | **3** | Yerleşim kayması (CLS) 0,016–0,032, sınır 0,1. Ana sayfa mobilde 30.758 pikselden 23.759 piksele indi (masaüstü 19.874'ten 16.085'e), içerik silinmedi. Puan artmadı çünkü haller sayfası mobilde hâlâ 19.500 piksel (206 satırlık üç tablo açık), arşiv 34.400 piksel ve her şey tek 7,4 MB'lık Worker betiğinin içinde. |
| Tema | 3 | **4** | Sabit renkler belirteçlere bağlandı (`--odak`, `--cizgi-koyu*`, `--video-zemin`, `--uzerinde-koyu`), koyu temada odak ve çizgi değerleri ayrı. Kalan: elle tema anahtarı yok (istenmedi). |
| Responsive | 2 | **4** | 390'da yatay taşma yok, fiyat tabloları kaydırmadan sığıyor, çerez bandı 135'ten 125 piksele indi ve uzun manşetin tamamı bandın üstünde kalıyor. Kalan: bant ilk ziyarette ilk ekranın altındaki yaklaşık %15'i kaplar, onay bandının doğası bu. |
| Uygulama bütünlüğü | 3 | **3** | 146 yazı sayfasında sayfa başında görünen fazladan `>` karakteri (og:title satırında `">>"`) düzeltildi. Puan artmadı: dedektör `cream-palette` ve `overused-font` uyarılarını veriyor (marka kimliği, korunması istendi), `/haberler/` 404 duruyor (301 onaylanmadı). |
| **Toplam** | 13/20 | **18/20** | |

Dedektör sonucu: ilk denetimde 1280'de 30, 390'da 11 uyarı vardı. Şimdi her iki genişlikte yalnızca marka kaynaklı iki tür uyarı kalıyor (`cream-palette`, `overused-font`, sayfa başına birer).

### 20'nin altında kalmasının nedenleri

1. **Performans (−1):** haller ve arşiv sayfaları mobilde çok uzun, haller'de 206 satırlık tablolar varsayılan açık. Kısaltmak içerik görünürlüğünü değiştirirdi, sana sormadan yapmadım.
2. **Uygulama bütünlüğü (−1):** `cream-palette` ve `overused-font` uyarıları markanın kendisi (krem zemin, Fraunces/Newsreader/Instrument Sans). Değiştirmemi istemedin. `/haberler/` 404 için 301 gerekir, onay verilmedi.
3. Fiyat sayfalarını üreten betik (`/workspace/fiyatlar/build/patch.js`, rutinler `/workspace/fiyatlar/deploy/build-deploy.js` üzerinden çalışır) tek seferlik yazılmış: haller sayfası ve ana sayfa hal bölümü zaten durduğu için 19:00 rutini kendi doğrulamasında durur ve yayınlamaz. Bu, bu görevde değişmedi. Yine de h2 başlık, tablo bölgesi (`role=region`) ve özet dolgusu `patch.js` ile yeniden üretilen `deploy/dry.js` ve `deploy/live.js` içine işlendi; CSS ve ana sayfa betiği global olduğu için rutinler onları geri almaz. Tek seferlik kilidi rutin sahibinin açması gerekir, yoksa akşam fiyat güncellemesi de durur.

### Düzeltme

Aşağıdaki 9. madde ("Yazı tipi CSS'si iki kez yükleniyor") **yanlış alarmdı**. İkinci çağrı `<noscript>` içindeki yedek, normal sayfada bir kez yükleniyor. Değişiklik yapılmadı.

---

## İlk puan (sabah denetimi)

Impeccable teknik denetim ölçeği, her boyutta 0-4:

| Boyut | Puan | Kısa gerekçe |
|---|---|---|
| Erişilebilirlik | 2 | Kontrast büyük ölçüde AA'yı geçiyor, odak çerçevesi var, form etiketleri duruyor. Atla bağlantısı yok, gizli bal küpü sekme sırasında yakalanıyor, video sekmelerinde klavye deseni eksik. |
| Performans | 3 | Google yazı tiplerinde yedek yüz ve `display=optional` var, görseller tembel yükleniyor. Yazı tipi CSS'si iki kez çağrılıyor, ana sayfa çok uzun. |
| Tema | 3 | Renk ve boşluk değişkenleri duruyor, koyu tema `prefers-color-scheme` ile çalışıyor. |
| Responsive | 2 | 390 pikselde yatay taşma yok, form tek sütuna iniyor. Çerez bandı ilk ekranın altını kapatıyor, bazı düğmeler 44 pikselin altında. |
| Uygulama bütünlüğü | 3 | Gazete kimliği tutarlı. Tespit edilen asıl sorunlar tek tek kusur, sistemsiz bir şablon değil. |
| **Toplam** | **13/20** | **Kabul edilebilir.** Zayıf yerler onarılınca puan yükselir. |

## Yüksek öncelik

### 1. Çerez bandı ilk ekrandaki metni ve asıl düğmeyi kapatıyor

İlk ziyarette sabit çerez bandı, masaüstünde manşet özetinin sonunu ve "devam" düğmesini, mobilde ise viewport'un kabaca üçte birini kaplıyor. Yazı sayfasında gövdenin ilk paragrafı, arşivde de ilk başlığın altı bandın altında kalıyor. CSS'te `body { padding-bottom: 8.5rem }` (mobilde 12rem) yalnızca sayfanın sonunu kurtarıyor; ilk ekrana yaramıyor.

Etki: ilk kez gelen okuyucu manşeti ve yazının girişini tam göremez, asıl eyleme zor ulaşır.  
WCAG: 1.4.4 / 2.4.11 civarı (içerik kapanması), özellikle 390 pikselde.

Öneri (`cerez-bandi.js` içindeki stiller): mobilde metni kısalt, dikey dolguyu düşür, bandı iki satırdan tek sıkı satıra indir. İlk ekranda manşet özeti ve yazı girişi açık kalsın. `padding-bottom` dursun, çünkü sayfa sonundaki form ve bağlantılar için hâlâ lazım.

Görseller: `/workspace/tasarim-denetim-2026-12-03/ekranlar/ana-390-ust.png`, `ana-1280-ust.png`, `yazi-1280-ust.png`, `yazi-390-ust.png`, `arsiv-390-ust.png`.

### 2. `/haberler/` 404 veriyor

`https://www.cukurovadefteri.com/haberler/` 404. Sayfa tasarımı düzgün: "Sayfa bulunamadı", ana sayfa, borsa ve arşiv bağlantıları var. Ama `/haberler` (eğik çizgisiz) `/arsiv.html` adresine gidiyor. Liste aslında arşivde, süzgeçler ve ay ay sıralama yerinde.

Etki: bu adrese gelen kişi haberlere değil, hata sayfasına düşüyor.

Öneri: `/haberler/` adresini `/arsiv.html` adresine 301 ile yönlendirmek. Bu bir yönlendirme, senin onayın olmadan yapılmaz.

Görseller: `haberler-slash-1280-ust.png`, `haberler-slash-390-ust.png`, asıl liste için `arsiv-1280-ust.png`, `arsiv-390-ust.png`.

### 3. Klavye ile içeriğe geçilemiyor, gizli alan sekmede duruyor

Atla bağlantısı yok. `main` öğesinde de `id` yok. İlk odak, borsa şeridindeki "BORSA" ve fiyat bağlantıları. "Sorunumu gönder" formundaki bal küpü (`name="web"`, "Bu alanı boş bırakın") `aria-hidden` bir kutanın içinde ama `tabindex` ile dışarı alınmamış; klavye kullanıcısı görünmez bir alana takılabilir.

Etki: ekran okuyucu ve yalnızca klavye kullanan kişi manşete geçmek için şeridi taramak zorunda kalır, formda da boş bir alana düşebilir.  
WCAG: 2.4.1 (Skip Blocks), 2.4.3 (Focus Order), 4.1.2.

Öneri:

```html
<a class="atla" href="#icerik">İçeriğe geç</a>
<!-- main başlangıcı -->
<main id="icerik">
```

```css
.atla {
  position: absolute;
  left: -9999px;
}
.atla:focus {
  position: fixed;
  left: var(--b4);
  top: var(--b4);
  z-index: 100;
  background: var(--yesil-koyu);
  color: var(--uzerinde-koyu);
  padding: 0.75rem 1rem;
}
```

Bal küpü inputuna `tabindex="-1"` ve `autocomplete="off"` ekle. Dış kutudaki `aria-hidden="true"` dursun.

Görseller: ilk odak şeridi `ana-1280-ust.png`, `ana-390-ust.png`.

## Orta öncelik

### 4. Video sekmeleri küçük ve eksik

Ana sayfada ayrı bir video sayfası yok; bölüm JS ile doluyor (7 video, oynatıcı geldi). Oynatma listesi sekmeleri 36 piksel yüksek, içindeki sayı 10,8 piksel. `role="tab"` var ama `aria-controls`, `id` ve ok tuşu deseni yok; bütün sekmelerin `tabIndex` değeri 0.

Etki: dokunması zor, sayılar zor okunuyor, klavye ile liste değiştirmek zahmetli.  
WCAG: 2.5.5 (hedef boyut), 2.1.1, 1.4.4.

Öneri (`anasayfa.css` / `anasayfa.js`):

```css
.konu { min-height: 44px; }
.video-sekmeler .konu small { font-size: 0.75rem; }
```

Seçili sekmeye `tabindex="0"`, diğerlerine `-1`, ok tuşlarıyla dolaşma, her sekmeye `aria-controls` ver.

Görseller: `ana-1280-videolar.png`, `ana-390-videolar.png`.

### 5. Masaüstünde haber özetleri satırı çok uzun

Impeccable detect, ana sayfa ve arşivdeki özetlerde 95-102 karakterlik satırlar ölçtü (hedef yaklaşık 80, ideal 65-75). Manşet özeti `max-width: 46ch` ile duruyor, büyük kart `52ch` ile duruyor. Sıradan `.haber .ozet` kuralında genişlik sınırı yok.

Etki: göz satır başına dönmekte zorlanır, tarama yavaşlar.

Öneri:

```css
.haber .ozet { max-width: 65ch; }
```

Görseller: `ana-1280-haberler.png`, `arsiv-1280-ust.png`.

### 6. Ana sayfa çok uzun

1280 genişlikte sayfa yüksekliği 18.922 piksel, 390 genişlikte 29.943 piksel. Manşet, haber akışı, köşe, dünyadan, araştırma, akıllı tarla, SSS, tam borsa tabloları, videolar ve form peş peşe. Borsa için zaten `/borsa.html` var.

Etki: asıl habere inmek kolay, ama sayfanın sonundaki videoya ve forma varmak yorucu.

Öneri: ana sayfadaki borsa bloğunu kısa bir özet ve "Tüm borsa fiyatları" bağlantısıyla sınırla, tam tabloları borsa sayfasında bırak. Bu içerik düzeni, onayınla yapılmalı.

Görseller: `ana-1280-tam.png`, `ana-390-tam.png`, form için `ana-1280-form.png`.

### 7. Bölüm başlıkları bir süre görünmez kalabiliyor

`.belir` sınıfı, JS açıkken `opacity: 0` ile başlıyor. IntersectionObserver alt kenarda `%10` içeride görünce ve en geç 4 saniyede `gorunur` ekliyor. `prefers-reduced-motion: reduce` varken hemen görünür, bu doğru. Ama normal harekette, yapışkan menü ve çerez bandı görünür alanı daraltınca başlık ve "Kanala abone ol" düğmesi bir süre soluk ya da boş durabiliyor. Ekran görüntülerinde bu yakalandı.

Öneri: gizlemeyi yalnızca `prefers-reduced-motion: no-preference` içinde tut, varsayılan görünür olsun. `rootMargin` değerini `0px` yap, 4 saniyelik yedeği kısalt.

```css
@media (prefers-reduced-motion: no-preference) {
  html.js .belir { opacity: 0; transform: translateY(14px); }
}
html.js .belir.gorunur { opacity: 1; transform: none; }
```

Görseller: `ana-1280-videolar.png`, `ana-390-videolar.png`.

### 8. Mobil menü yatay kayıyor, fazlası belirsiz

860 pikselin altında menü sola hizalanıp yatay kayıyor, sağda maske ile soluyor. Kaydırma çubuğu gizli. 390 pikselde ilk bakışta yalnızca Sorunlar, Destekler, Borsa, Adana hali görünüyor. Arşiv ve diğer başlıklar kaydırınca çıkıyor.

Etki: menünün devam ettiği anlaşılmayabilir.

Öneri: maskeyi bırakmakla birlikte sağda küçük bir chevron ya da "daha fazla" işareti koy, ya da dokunma alanını 44 piksele tamamla. Menü bağlantıları şu an 0,9rem dolgulu, yükseklik sınırda.

Görseller: `ana-390-ust.png`, `arsiv-390-ust.png`.

### 9. Yazı tipi CSS'si iki kez yükleniyor (yanlış alarm: ikincisi noscript yedeği)

Aynı Google Fonts adresi hem `rel="preload" as="style"` (yüklenince stylesheet oluyor) hem de ayrı bir `rel="stylesheet"` ile çağrılıyor. `display=optional` ve Fraunces/Newsreader/Instrument Sans yedek yüzleri doğru; çift çağrı gereksiz.

Öneri: preload + `noscript` içindeki stylesheet yeter, ikinci `<link rel="stylesheet">` kalksın.

### 10. Shorts oynatıcısı 16:9 kalıyor

`.oynatici.dikey { aspect-ratio: 16 / 9; }` dikey videoyu yatay kutuda bırakır.

Öneri:

```css
.oynatici.dikey { aspect-ratio: 9 / 16; max-width: 22rem; margin-inline: auto; }
```

## Düşük öncelik

- Ana sayfada haber kartlarında görsel yok. Bu, gazete dizgisine uyuyor ve yükü hafif tutuyor; taramayı da zayıflatıyor. Manşete tek bir sahadan kare eklemek isteğe bağlı, zorunlu değil.
- Künye satırında "Tarsus, Mersin · Her gün sahadan" 640 pikselin altında bilinçli gizleniyor. Kusur değil, yer kazanmak için yapılmış.
- Tarih künyede yalnızca `anasayfa.js` çalışan sayfalarda "Perşembe, 3 Aralık 2026" oluyor. Yazı ve 404 sayfalarında "Türkiye çiftçisinin sesi" kalıyor. Aynı satırı ortak bir küçük betiğe almak yeterli.
- Son gün hatırlatması tarihten sonra JS ile gizleniyor (1 Aralık bandı bugün gizli, doğru). JS kapalıysa tarihi geçmiş bant durur. Bantın içindeki `<style>` bloğunu sayfa CSS'sine almak daha temiz.
- `.govde` içinde font boyutu iki kez yazılı (1,2rem sonra 1,125rem). İkincisi geçerli, birini silmek yeterli.
- Site adının satır yüksekliği 0,95. Bu ekranlarda "Çukurova Defteri" kesilmedi; biraz nefes (1,0-1,05) yine de iyi gelir.
- Borsa şeridindeki "BORSA" yazısı 12 piksel; satır 40 piksel. Etiketi de satır kadar tıklanır yapmak daha rahat olur.

## Kontrast ve yazı

Açık temada gövde mürekkebi `#1B261F` / kâğıt `#F6F2E8` oranı 13,98:1. Soluk metin `#5A665D` 5,38:1, kiremit 6,10:1. Hasat sarı `#C8902E` açık zeminde 2,51:1, yani düz metin için yetmez; sitede bu renk düz metinde kullanılmıyor, koyu yeşil şeritte ve altlıkta duruyor (5,11:1, AA'yı geçer). Koyu temada örneklenen metinlerde AA ihlali çıkmadı. Yazı sayfasında gövde Newsreader, 1,125rem, satır yüksekliği 1,75, ölçü `max-width: 44rem`, girişte kiremit drop cap. Bu kısım iyi.

## Olumlu yanlar

- Fraunces başlık, Newsreader gövde, kâğıt rengi, kiremit ve hasat sarılarıyla tutarlı bir gazete sesi var. Koyu tema aynı sistemi bozmadan taşıyor.
- Odak çerçevesi `3px solid var(--hasat)` ile duruyor. `lang="tr"`, `header` / `nav` / `main` / `footer`, form etiketleri ve `focus-visible` yerinde.
- Yazı sayfası okumaya uygun: dar ölçü, dengeli başlık, kaynaklar, ilgili yazılar, "bu konuda yaşadığınız bir şey var mı" çağrısı.
- 404 sayfası çıplak değil; çıkış yolları var.
- Arşiv süzgeçleri ve "Arşiv" için `aria-current` işareti anlaşılır.
- YouTube gömme `youtube-nocookie` üzerinden, iframe başlığı dolu. Video kapaklarında boş `alt` var ama düğmenin içinde başlık duruyor.
- Süresi dolan "Son gün" bandı İstanbul saatine göre gizleniyor.
- Yazı tipi yedekleri CLS'i azaltmak için düşünülmüş.

## Onay isteyen tek canlı değişiklik

Yukarıdaki maddelerin çoğu CSS ve HTML. Yalnızca **madde 2** (`/haberler/` → `/arsiv.html` 301 yönlendirmesi) senin URL/yönlendirme kuralına girer. Onayın olmadan onu yapmam.

## Ekran görüntüleri

Tümü: `/workspace/tasarim-denetim-2026-12-03/ekranlar/`  
Ölçümler: `/workspace/tasarim-denetim-2026-12-03/olcumler/metrikler.json`, `detect-1280.json`, `detect-390.json`.

En net üç kare:

1. `ekranlar/ana-390-ust.png`: mobilde çerez bandının manşeti nasıl kestiği
2. `ekranlar/haberler-slash-1280-ust.png`: `/haberler/` 404 sayfası
3. `ekranlar/yazi-1280-ust.png`: yazı sayfası tipografisi (band yine altı kapatıyor)

Ayrıca: `ana-1280-ust.png` (masaüstü kimlik), `ana-1280-dark-ust.png` (koyu tema), `arsiv-1280-ust.png` (asıl liste), `ana-1280-videolar.png` (video bölümü), `ana-1280-form.png` (sorun formu).


## Tasarım 3: hal fiyatları (3 Aralık 2026, 14:49)
- /haller.html mobil (390) yükseklik 19.511 px -> 3.305 px; masaüstü (1280) 17.761 -> 2.198 px. Hal alanı masaüstünde 3 sütun, ~394 px.
- Her şehirde ilk 8 sık aranan ürün; kalan satırların tümü "Tüm ürünleri göster" içinde (365 satır korunuyor). Ana sayfa hal alanı 4 satırlık özet.
- Erişilebilirlik: özet düğmeleri 44 px, kaydırılan tablolar role=region ve klavye ile odaklanır, h2 korunuyor. Koyu mod doğrulandı.
- Performans: sayfa ağırlığı ve DOM yüksekliği düştü; skor 18/20 olarak bırakıldı (yeniden puanlanmadı; hal sayfası mobilde ~3,9 ekran).
