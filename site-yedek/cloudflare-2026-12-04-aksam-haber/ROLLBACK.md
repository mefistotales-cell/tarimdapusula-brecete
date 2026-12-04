# Geri alma: 4 Aralık 2026 akşam haber eklemesi (cukurovadefteri.com)

Dağıtım saati: 4 Aralık 2026 19:59 (Europe/Istanbul). Hesap a48b67cc313c48d75bdcb3893d543a25, Worker cukurovadefteri.

| | Dağıtım | Sürüm |
|---|---|---|
| Önce (geri dönülecek) | 7831adc7-d7dd-4d78-b36b-706bf36b9c9b | f8864433-71ca-43f3-99df-9d4ecf9b5955 |
| Sonra (bu değişiklik) | aa96fd74-ff3e-4c4b-9955-dd0a0d17e146 | dafce675-03ae-4003-bc6a-68d06f993926 |

Betik SHA-256: önce `b888b0fd5d3faf905ba426adb46f737dbe0ea3763c64f1ee083188f73f1c5fe0`, sonra `9405ce980348bcf9eae8776b1e1fda8a4e555b2e82c1264c6b77bb4b155a9357`.

Önceki dağıtım 7831adc7, 19:51'deki YouTube video güncellemesiydi (yalnız /haber/icerik.json). Bu dağıtım onun üstüne yalnız iki yazı sayfasını değiştirir.

## Değişen anahtarlar (2), eklenen yok
- `/yazi/2026-12-04-narenciye-meclis-arastirma-onerisi.html`: "Güncelleme, 4 Aralık akşam" iki paragraf (Barut önergesi, Mersin Ziraat Odası rekolte açıklaması), Kaynaklar'a 3 bağlantı, JSON-LD citation 10 → 13, wordCount 641 → 894, 2 Aralık sağanak yazısına iç bağlantı.
- `/yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html`: "Akşam eklemesi, 4 Aralık" iki paragraf (Barut ve Ersoy özeti, Resmî Gazete'deki Orman Genel Müdürlüğü yönetmeliği), Kaynaklar'a 3 bağlantı, JSON-LD citation 18 → 21, wordCount 920 → 1080, narenciye yazısına iç bağlantı.

Yeni kaynaklar: Küçük Saat (3 Aralık), Bölge Gündemi (4 Aralık), İş'te Mersin (3 Aralık), Resmî Gazete 20261204-7.

Dokunulmayanlar: sitemap.xml (192 URL), robots.txt, icerik.json (bayt bayt aynı), canonical, robots meta, başlık, açıklama, URL, ana sayfa, borsa, haller, rss, diğer yazılar, Posta ve sorun işlevleri. BREVO_API_KEY (secret_text) ve compatibility_date 2026-11-01 korundu. Google Search Console'a gönderim yapılmadı.

## Yedekler
- once/: dağıtımdan önceki iki yazı, sitemap, robots, icerik.json
- sonra/: dağıtımdan sonraki canlı iki yazı
- deploy/: dry.js, live.js
- ekran/: yerel Lighthouse mobil çıktıları (iki yazı); autocomplete.txt: Google otomatik tamamlama

## Geri alma yolları
1. Panel: Workers > cukurovadefteri > Deployments > sürüm f8864433-71ca-43f3-99df-9d4ecf9b5955 > Rollback.
2. API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments gövde {"strategy":"percentage","versions":[{"version_id":"f8864433-71ca-43f3-99df-9d4ecf9b5955","percentage":100}]}. BREVO_API_KEY bağlaması korunur.
3. Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce GET .../deployments ile canlı sürümü kontrol edin.
