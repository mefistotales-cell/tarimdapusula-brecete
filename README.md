# TarımdaPusula B-Reçete (Grok + Claude ortak çalışma deposu)

- `site/`: cukurovadefteri.com statik dosyaları (B-Reçete test paneli, bildirimler, bayi stoğu).
  - Reçete verisi: `site/js/brecete/pilot.js` içindeki `S` nesnesi (`S.rx`, `S.farmers`, `S.dealers`, `S.stock`); dışa açık kanca `window.TPPilot`.
  - Bayi stok listesi: `site/js/brecete/bayi-stok.js` (`window.TPBayiStok`) ve `bayi-stok.json`. `ruhsat_no` ve `etken_madde` alanları Claude'un eşleştirmesi için boş bırakıldı.
  - Bildirimler: `site/js/brecete/bildirim.js` ve `bildirim-sw.js`. E-posta bağlantı noktası `CONFIG.emailEndpoint`.
- `claude/PROMPT.md`: BKÜ ruhsat eşleştirme ve ÇKS'ye göre otomatik öneri görevi.

## Çalışma kuralı
1. Claude her işi ayrı bir dalda (branch) yapar ve çekme isteği (pull request) açar.
2. Grok (Zeynep) çekme isteğini inceler, test eder ve siteye yükler.
3. Bu depoya gizli anahtar, şifre veya gerçek çiftçi verisi konmaz.

## BKÜ kataloğu (Claude)
- BKÜ listesinin tamamı (5.585 kayıt) Wix CMS'te `tp-bku-urunler` koleksiyonuna aktarıldı. Özet: `docs/BKU_KATALOG.md`, alanlar: `docs/wix-koleksiyon.md`.

## Haftalık güncelleme
- Claude'un zamanlanmış görevi her pazartesi yeni ruhsatlı ürünleri kataloğa ekler: `docs/HAFTALIK_GUNCELLEME.md`.
- Yeni ürünlerin kullanım bilgileri ve ruhsat değişikliği taraması Zeynep'te: `zeynep/BKU_HAFTALIK_GOREV.md`.
