# Talimat: Kuraklık göstergelerini kendi bilgisayarında üretmek

Bu paket 81 il ve Türkiye geneli için 1981'den bugüne aylık SPI ve SPEI göstergelerini (1, 3, 6 ve 12 aylık) baştan üretir. Hesabın ayrıntıları `YONTEM.md` dosyasındadır.

## 1. Gerekenler

- **Python 3.10 veya üstü.** Kontrol etmek için:
  - Windows: Komut İstemi'nde `py -3 --version`
  - macOS / Linux: Terminal'de `python3 --version`
  - Yoksa python.org'dan indir. Windows'ta kurulumda **"Add Python to PATH"** kutusunu işaretle.
- İnternet bağlantısı. İlk çalıştırmada yaklaşık 1.100 dosyadan yalnızca Türkiye bölgesi okunur.
- Yaklaşık 300 MB boş disk (önbellek için).

## 2. Kurulum ve çalıştırma

1. Zip'i bir klasöre aç (ör. `Belgeler\kuraklik`).
2. Çalıştır:
   - **Windows:** `calistir.bat` dosyasına çift tıkla.
   - **macOS / Linux:** Terminal'de klasöre gir ve `./calistir.sh` yaz.
3. Betik sırasıyla şunları yapar:
   1. Klasörde ayrı bir Python ortamı (`.venv`) kurar ve gerekli paketleri yükler.
   2. İl sınırlarını indirir (`tr-iller.geojson`).
   3. Aylık yağışı (CHIRPS v3) ve referans buharlaşmayı (Hobbins ETos) indirip il ortalamalarını çıkarır. Bu adım bağlantıya göre **15–40 dakika** sürer; ekranda `100/1094, 200/1094…` diye ilerleme görünür.
   4. İndeksleri hesaplar (5–10 dakika).

İndirme yarıda kesilirse betiği yeniden çalıştır. İnen aylar `onbellek` klasöründe durduğu için kaldığı yerden devam eder.

## 3. Çıktılar

| Dosya | Ne var |
| --- | --- |
| `il-aylik-yagis-pet.csv` | İl başına aylık yağış ve PET (mm) |
| `kuraklik-gostergeleri.csv` | `il, yil, ay, olcek_ay, spi, spei, spi_isaret, spei_isaret, spei_dagilim, gecici` |
| `ozet.json` | Satır sayısı, işaret sayıları, Türkiye'nin her yılın Aralık ayındaki 12 aylık SPI/SPEI değeri, en kurak 5 yıl |

Excel'de açarken **Veri → Metinden/CSV'den** yolunu kullan ve kodlamayı **UTF-8** seç. Böylece ı, ş, ğ gibi harfler bozulmaz. Ondalık ayırıcı noktadır.

## 4. Değerleri okumak

| SPI / SPEI | Anlamı |
| --- | --- |
| 2,0 ve üstü | Aşırı nemli |
| 1,0 ile 2,0 arası | Nemli |
| −1,0 ile 1,0 arası | Normale yakın |
| −1,5 ile −1,0 arası | Orta kurak |
| −2,0 ile −1,5 arası | Şiddetli kurak |
| −2,0 ve altı | Aşırı kurak |

- **1 ve 3 aylık:** toprak nemi ve kısa dönem tarımsal kuraklık.
- **6 aylık:** mevsimlik, yani ekim–hasat dönemi.
- **12 aylık:** baraj, yeraltı suyu ve yıllık su dengesi.

İşaret sütunları:
- `kirpildi`: Değer ±3,09'u aştı ve bu sınıra çekildi. Gerçek değer daha uçtadır.
- `uyum_zayif`: Dağılım o il ve ay için iyi oturmadı. Değeri haberde tek başına kullanma.
- `gecici = evet`: Serinin son 3 ayı. Kaynak bu ayları sonradan düzeltebilir.

## 5. Haberde kullanmadan önce

- Önemli bir rakamı (ör. "en kurak yıl") MGM istasyon verisiyle karşılaştır.
- Kaynağı şöyle yaz: *"CHIRPS v3 yağış ve Hobbins referans buharlaşma verisinden hesaplanmıştır (Climate Hazards Center, UCSB)."*
- Doğu Anadolu'nun karlı kesimlerinde yağış eksik tahmin edilebilir. Bu bölgede sonuçları temkinli yorumla.

## 6. Sorun çıkarsa

| Hata | Çözüm |
| --- | --- |
| `py` veya `python3` bulunamadı | Python'u yeniden kur ve PATH kutusunu işaretle. |
| `rasterio` kurulamadı | Python 3.10–3.12 kullan; bu sürümlerin hazır paketi var. |
| İndirmede `HTTP 5xx` / zaman aşımı | Sunucu geçici olarak yoğundur. Birkaç dakika sonra yeniden çalıştır. |
| Excel'de harfler bozuk | 3. bölümdeki UTF-8 adımını uygula. |
