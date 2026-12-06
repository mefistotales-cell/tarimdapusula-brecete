# Çukurova Defteri günlük SEO tarama yönergesi

Her gün bir kez, tercihen sabah haber rutiniyle çakışmayacak saatte. Aynı anda iki yayın işi açılmaz. Bu iş konkordatotakip.org'a dokunmaz.

Yayın yolu: `promptlar/yayin/cukurovadefteri.md`. Yeni yazı, içerik listesine aynı kimlik yoksa listenin başına eklenir. Başkasının kaydı silinmez. Üretilen sayfada kişi adı, panel bağlantısı veya unvan olmamalıdır. Yedek alınır, canlı sayfa 200 ve doğru başlıkla açılır, ardından yalnızca yeni veya güncellenen adresler arama motorlarına bildirilir.

Canlı site Cloudflare Worker `cukurovadefteri` üzerindedir. E-posta servisi bağlama sırrı korunur; anahtar yazdırılmaz ve depoya konmaz. Ortamda duran genel bulut anahtarları kullanılmaz.

Yerel yayın kopyası, işlenmemiş tasarım dalından değil, `origin/main` dalından ayrı bir çalışma ağacında açılır.

## 1. Search Console

Mülk: `https://www.cukurovadefteri.com/`.

- Son 7 gün ve son 28 gün; boyutlar: toplam, sorgu, sayfa, sorgu+sayfa, tarih.
- Yeni veya yükselen sorguları ve sayfaları not et. Özellikle ortalama konum 8-30 ve gösterimi olanlar (hızlı kazanç): bunlar için yeni sayfa açma; mevcut sayfanın başlığını, açıklamasını veya iç başlığını iyileştir.
- Konum 40+ ve izlenmeyen talep: brif listesindeki sıradaki rehberi düşün.
- Kesinleşmemiş günleri (genelde son 2-3 gün) ayrı tut.

## 2. Dizin ve site haritası

- Site haritalarında hata ve uyarı var mı bak. Yeni sitede "dizinlenen: 0" tek başına felaket sayılmaz; gönderim gecikmeli kalabilir.
- Gerekirse ana sayfa ve bir iki yeni rehber için URL denetimi (dil kodu `tr`). Karar: gönderildi ve dizine eklendi mi, taranmadı mı, yönlendirme mi, kanonik uyumsuzluğu mu.
- Canlı `https://www.cukurovadefteri.com/sitemap.xml` 200 mü, yeni rehberler listede mi.

Search Console mülkü zaten bağlıysa yeniden ekleme veya silme yapılmaz. Toplu dizin isteği aracı yok; gerekirse tek URL denetimi site sahibinin onayına bırakılır.

## 3. Günün tek işi

Günde en fazla bir iş seç:

1. Yükselen bir sorgu için mevcut sayfayı iyileştir (başlık, açıklama, iç başlık, iç bağlantı, eksik resmi kaynak).
2. Ya da `promptlar/seo/brief/` listesindeki sıradaki rehberi yaz, kendi kendine denetle, yayına al.
3. İkisinden hiçbiri yoksa (yeni sorgu yok, sıradaki brif kaynak bekliyorsa) yalnız not al; siteye dokunma.

Yeni rehber kuralları: kusursuz TDK Türkçesi, insanca kalıpları yok, her olgu resmi veya güvenilir kaynaktan ve bağlantılı, uydurma rakam yok, kişi adı ve unvan yok. Başlık, açıklama, kanonik, Article yapılandırılmış verisi; gerçek SSS varsa FAQ. İlgili haberlere iç bağlantı. Rehber, ana sayfadaki "Çiftçinin sık sorduğu" listesine de eklenir. Site haritası üreteçle güncellenir. Belirsiz iddia yayımlanmaz, "bekleyen kontrol" olarak not edilir.

## 4. Kayıt

Sonuç notuna şunlar yazılır: tarih (Europe/Istanbul), 7 ve 28 günlük tıklama / gösterim / ortalama konum, öne çıkan sorgular, dizin notu, seçilen tek iş, canlı adresler, yedek yolu, ders. Sürüm ve hesap kimlikleri bu depoya yazılmaz.

## Bu yönergenin kendiliğinden yapmadığı işler

Google Publisher Center / Haberler bağlantısı, Google İşletme Profili doğrulaması ve tarayıcıda kimlik isteyen işler site sahibinde kalır. Haber haritası adresi: `https://www.cukurovadefteri.com/haber/haber-haritasi.xml`.
