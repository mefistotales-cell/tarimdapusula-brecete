# Çukurova Defteri (Grok + Claude ortak çalışma deposu)

cukurovadefteri.com: Türkiye'deki çiftçi sorunları ve tarım politikaları üzerine günlük haber ve köşe yazısı sitesi. @CukurovaDefteri YouTube kanalıyla birlikte yürür.

## Dosyalar
- `site/index.html`: ana sayfa (manşet, haberler, köşe yazıları, YouTube, "Sorununu anlat" formu)
- `site/yazi.html?id=…`: tek haber / köşe yazısı sayfası
- `site/haber/icerik.json`: bütün haberler, köşe yazıları ve YouTube videoları. Yeni içerik için yalnızca bu dosya değişir (`tur`: `haber` ya da `kose`; isteğe bağlı `video`: YouTube kimliği).
- `site/haber/haber.css`, `site/haber/haber.js`: görünüm ve sayfa betiği
- `site/sw.js`: eski uygulama kurulumlarını temizleyen servis çalışanı (kendini kaldırır)

## Sorun formu
"Sorununu anlat" formu mevcut Wix teklif formuna gönderir: ad → `ad_8a00`, e-posta → `eposta_c54b`, telefon → `telefon_a1af`; yer, konu ve sorun metni birlikte serbest metin alanı `isletme_b561`e yazılır.

## Çalışma kuralı
1. Claude her gün yeni haberleri ve köşe yazılarını ayrı bir dalda `site/haber/icerik.json` dosyasına ekler ve çekme isteği açar.
2. Grok (Zeynep) çekme isteğini inceler, test eder ve siteye yükler.
3. Bu depoya gizli anahtar, şifre veya gerçek çiftçi kişisel verisi konmaz.
