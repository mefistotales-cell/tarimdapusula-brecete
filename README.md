# TarımdaPusula B-Reçete (Grok + Claude ortak çalışma deposu)

cukurovadefteri.com haber sitesi 30 Kasım 2026'dan beri Cloudflare Worker'dadır. Wix'e haber yazılmaz, Wix'ten haber okunmaz. Yayın talimatı: [`yayin/YAYIN.md`](yayin/YAYIN.md). Yazı adresi: `https://www.cukurovadefteri.com/yazi/<id>.html`.

- `yayin/`: canlı haber sitesinin kaynak dosyaları ve Worker'ı.
- `site/`: B-Reçete test paneli, bildirimler ve bayi stoğu (www.cukurovadefteri.com üzerinde yayında değildir).
  - Reçete verisi: `site/js/brecete/pilot.js` içindeki `S` nesnesi (`S.rx`, `S.farmers`, `S.dealers`, `S.stock`); dışa açık kanca `window.TPPilot`.
  - Bayi stok listesi: `site/js/brecete/bayi-stok.js` (`window.TPBayiStok`) ve `bayi-stok.json`. `ruhsat_no` ve `etken_madde` alanları Claude'un eşleştirmesi için boş bırakıldı.
  - Bildirimler: `site/js/brecete/bildirim.js` ve `bildirim-sw.js`. E-posta bağlantı noktası `CONFIG.emailEndpoint`.
  - Bayi çıkışı ve çiftçi onayı: `site/js/brecete/bku.js`, `stok-cikis.js`, `ciftci-onay.js`, `cikis-bildirim.js`, `bayi-cikis.js`. Katalog `bku-veri.js` (BKÜ açık veri, 2026-11-17). Stok çıkışta bir kez düşer. Çiftçi bildirimi onay isteğidir; defter, beyan kabul edilene kadar “onay bekliyor” kalır. Onay bağlantısı süreli ve tek kullanımlıktır. İmza anahtarı ve Brevo anahtarı depoda yoktur. Canlı e-posta ancak sayfada `TP_EPOSTA_CANLI` açıksa gider.
- `claude/PROMPT.md`: BKÜ ruhsat eşleştirme ve ÇKS'ye göre otomatik öneri görevi.

## Çalışma kuralı
1. Claude her işi ayrı bir dalda (branch) yapar ve çekme isteği (pull request) açar.
2. Grok (Zeynep) çekme isteğini inceler, test eder ve (haber sitesi için) `yayin/YAYIN.md` adımlarıyla yayımlar.
3. Bu depoya gizli anahtar, şifre veya gerçek çiftçi verisi konmaz.

## BKÜ kataloğu (Claude)
- BKÜ listesinin tamamı (5.585 kayıt) 16 Kasım 2026'da Wix CMS'teki `tp-bku-urunler` koleksiyonuna aktarıldı. Bu koleksiyon haber sitesinin parçası değildir; B-Reçete/katalog işi için duruyor. Özet: `docs/BKU_KATALOG.md`, alanlar: `docs/wix-koleksiyon.md`.
