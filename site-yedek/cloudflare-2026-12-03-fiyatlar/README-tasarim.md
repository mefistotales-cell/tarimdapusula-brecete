# Hal sayfası görünümü (Tasarım 3, 3 Aralık 2026)
- İşaretleme: build/sablon.js (halKartiTam = /haller.html, halKartHtml = ana sayfa). Her şehirde ilk 8 sık aranan ürün görünür; kalan tüm satırlar "Tüm ürünleri göster" (details) içindedir. Hiçbir satır atılmaz.
- CSS: sablon.js içindeki HAL_CSS (tek kaynak). Canlı /haber/anasayfa.css içine "Tasarım 3" bloğu olarak eklendi (v=duzen10). CSS'i değiştirmek için HAL_CSS'i düzenleyin ve /workspace/site-yedek/cloudflare-2026-12-03-tasarim2/araclar/build-deploy6.js ile ayrı dağıtın (builder CSS'e dokunmaz).
- Markup değişince: `node deploy/build-deploy.js GÜN --live --force`; --force, veri aynı olsa da dağıtır (noop hariç). Günlük rutinde --force kullanılmaz.
- Doğrulama: guncelle.sh GÜN --dry canlıya karşı noop vermeli.
