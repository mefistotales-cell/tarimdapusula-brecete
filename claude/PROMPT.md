# B-Reçete: Bayi stoğu × BKÜ ruhsat eşleştirme ve ÇKS'ye göre otomatik öneri

Sistem: TarımdaPusula (cukurovadefteri.com) B-Reçete paneli (test). Bayi reçete yazar, reçete çiftçinin paneline düşer, çiftçi reçeteyi parsellerine böler.

## Görev
1. `bayi_stok.json` içindeki 71 ticari ürünü (ad + adet), sistemin BKÜ (Bitki Koruma Ürünleri) veri tabanından çektiği güncel ilaç listesindeki ruhsatlarla eşleştir.
   - Eşleştirme alanları: ruhsat no, etken madde ve oranı, formülasyon (EC, SC, WG…), firma, ambalaj.
   - Ad farklılıklarını normalleştir: büyük/küçük harf, Türkçe karakter, ambalaj eki ("1 LT", "10X1 L", "KG001", "®").
   - Her eşleşmeye bir güven puanı ver. Emin olunmayanlar "elle kontrol" listesine gider, asla tahmin edilmez.
2. Çiftçinin ÇKS'deki parsellerinde kayıtlı ürüne (bitki) göre, bayi stoğunda bulunan ve **o bitkide, o zararlı veya hastalık için BKÜ'de ruhsatlı** ilaçları otomatik öner.
   - Önerilen her ilaç için ruhsattaki doz, son ilaçlama ile hasat arası süre (hasat bekleme süresi, PHI) ve uygulama sayısı sınırı gösterilsin.
   - Ruhsatı olmayan bitki ve ilaç eşleşmesi kesinlikle önerilmez ve reçeteye eklenemez.
3. Reçeteye eklenen ürün bayi stoğundan düşülür, stok yetersizse uyarı verilir.

## Veri modeli (öneri)
`stok[]`: urun, adet, ruhsat_no, etken_madde, formulasyon, firma, eslesme_guven
`ruhsat_kullanim[]`: ruhsat_no, bitki, zararli, doz, phi_gun, max_uygulama

## Kurallar
- Arayüz metinleri TDK'ya uygun Türkçe olacak, İngilizce kelime kullanılmayacak.
- "Test sürümü, resmî B-Reçete kayıt yükümlülüklerinin yerine geçmez" uyarısı kalacak.
- BKÜ ve ÇKS verisi sistemin kendi bağlantısından gelir. Resmî olmayan, belgelenmemiş uç noktalar kullanılmaz.

## Çıktı
- Eşleşme tablosu (CSV): eşleşen, elle kontrol ve bulunamayan ürünler ayrı.
- Panel kodu değişiklikleri: öneri motoru ve reçete formunda filtreli ürün seçimi.
- Kısa NASIL.md: güncelleme ve test adımları.
