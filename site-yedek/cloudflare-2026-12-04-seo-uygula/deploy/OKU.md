# Yazı şablonu (Çukurova Defteri)
- apply-core.js: haber yazısı üretici (derin/araclar sürümünün SEO güncellemeli kopyası, 4 Aralık 2026).
  - govde içinde "## Başlık" ile başlayan öğe konu H2'si olur (uzun gündem yazıları için).
  - Y.yayinZamani (ISO +03:00) verilmezse üretim anı kullanılır; article:published_time, article:modified_time, JSON-LD datePublished/dateModified aynı değeri alır. Sonradan düzenlemede yalnız dateModified güncellenir.
  - O._og (base64 JPEG) verilirse /assets/og/<id>.jpg yeni varlık olarak eklenir; og:image, twitter:image, JSON-LD image ve og:image:alt yazıya özel olur.
- og_kart.py: yazı başına 1200x630 başlık kartı (yalnız başlık, kategori, tarih; yeni içerik uydurmaz). Yazı eklemek için KAYITLAR'a satır ekle.
- Başlık kuralı: Google autocomplete'te gerçek çıkan ifadeyi ("narenciye ihracatı", "narenciye fiyatları") doğal olduğu yerde başlık/meta'ya koy; diğer başlıkları kısaltma.
- Not: apply-core.js bu haliyle henüz canlıda çalıştırılmadı (yalnız sözdizimi denendi); bir sonraki yayında önce dry-run yap.
