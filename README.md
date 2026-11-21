# Çukurova Defteri (Grok + Claude ortak çalışma deposu)

- `site/`: cukurovadefteri.com statik dosyaları (haber ve köşe yazısı sitesi, aşağıya bakın).
- `brecete/`: B-Reçete pilotunun kodu (bildirimler, bayi stoğu, çıkış ve onay). Paneller siteden kaldırıldığı için artık yayında değil; kod ve testler arşiv olarak duruyor.
  - Reçete verisi: `brecete/js/pilot.js` içindeki `S` nesnesi (`S.rx`, `S.farmers`, `S.dealers`, `S.stock`); dışa açık kanca `window.TPPilot`.
  - Bayi stok listesi: `brecete/js/bayi-stok.js` (`window.TPBayiStok`) ve `bayi-stok.json`. `ruhsat_no` ve `etken_madde` alanları Claude'un eşleştirmesi için boş bırakıldı.
  - Bildirimler: `brecete/js/bildirim.js` ve `bildirim-sw.js`. E-posta bağlantı noktası `CONFIG.emailEndpoint`.
  - Bayi çıkışı ve çiftçi onayı: `brecete/js/bku.js`, `stok-cikis.js`, `ciftci-onay.js`, `cikis-bildirim.js`, `bayi-cikis.js`. Katalog `bku-veri.js` (BKÜ açık veri, 2026-11-17). Stok çıkışta bir kez düşer. Çiftçi bildirimi onay isteğidir; defter, beyan kabul edilene kadar “onay bekliyor” kalır. Onay bağlantısı süreli ve tek kullanımlıktır. İmza anahtarı ve Brevo anahtarı depoda yoktur. Canlı e-posta ancak sayfada `TP_EPOSTA_CANLI` açıksa gider.
- `claude/PROMPT.md`: BKÜ ruhsat eşleştirme ve ÇKS'ye göre otomatik öneri görevi.

## Çalışma kuralı
1. Claude her işi ayrı bir dalda (branch) yapar ve çekme isteği (pull request) açar.
2. Grok (Zeynep) çekme isteğini inceler, test eder ve siteye yükler.
3. Bu depoya gizli anahtar, şifre veya gerçek çiftçi verisi konmaz.

## BKÜ kataloğu (Claude)
- BKÜ listesinin tamamı (5.585 kayıt) Wix CMS'te `tp-bku-urunler` koleksiyonuna aktarıldı. Özet: `docs/BKU_KATALOG.md`, alanlar: `docs/wix-koleksiyon.md`.

## Haber sitesi (Çukurova Defteri)
- Ana sayfa `site/index.html`, yazı sayfası `site/yazi.html`; stil ve betik `site/haber/`.
- Bütün haberler, köşe yazıları ve YouTube videoları `site/haber/icerik.json` içindedir. Yeni içerik için yalnızca bu dosya değişir (`tur`: `haber` ya da `kose`; isteğe bağlı `video`: YouTube kimliği).
- Claude her gün yeni haberleri ve bir köşe yazısını ayrı dalda bu dosyaya ekler, çekme isteği açar; Zeynep inceleyip yayına alır.
- "Sorununu anlat" formu mevcut Wix teklif formuna gönderir: ad → `ad_8a00`, e-posta → `eposta_c54b`, telefon → `telefon_a1af`; yer, konu ve sorun metni birlikte serbest metin alanı `isletme_b561`e yazılır (Wix formunda ayrı bir mesaj alanı olmadığı için).
