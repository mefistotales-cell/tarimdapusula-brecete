# Günlük fiyat hattı

Giriş: `/workspace/fiyatlar/guncelle.sh YYYY-MM-DD [--dry]`

Yama tekrar çalıştırılabilir. `/haller.html` ve ana sayfadaki hal bölümü varsa durmaz; yalnız fiyat bölgelerini yerinde yazar.

Görünüm `build/sablon.js` (veya bu yedekte `araclar/sablon.js`) dosyasındadır. Veri ve dağıtım `patch.js` / `build-deploy.js` içindedir. Hal sayfası düzenini değiştiren iş şablonu orada günceller; fiyat rutini şablon değişikliklerini fiyat yokken canlıya göndermez.

3 Aralık 14:39 (Europe/Istanbul) kuru deneme, canlı dağıtım `bdebcdd3` / sürüm `3ed3e1e4` üzerine uygulandı: fark yok (noop), çıktı SHA değeri canlı betikle aynı, ikinci uygulama da boş. Yeni fiyat olmadığı için canlı dağıtım yapılmadı.
