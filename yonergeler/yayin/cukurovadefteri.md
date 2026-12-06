# cukurovadefteri.com yayın yolu

Site 30 Kasım 2026'dan beri Wix'te değildir. Wix'e yükleme yapılmaz. Canlı site, Cloudflare Worker `cukurovadefteri` üzerinden sunulur.

Asıl kaynak depo: `mefistotales-cell/tarimdapusula-brecete`, `main` dalı. Yazı adresi: `https://www.cukurovadefteri.com/yazi/<id>.html`. Canlı liste: `https://www.cukurovadefteri.com/haber/icerik.json`.

Yayımlama, işlenmemiş yerel tasarım dalından yapılmaz. `origin/main` çekilir, iş ayrı bir çalışma ağacında yürür.

Aynı anda iki yayın işi açılmaz. Bir kilit dosyası varsa ve yeniyse bekle.

## Adımlar

1. `main` dalını güncelle. Yayımlamadan önce içerik listesinin ve canlı Worker'ın yedeğini al.
2. Yazıları `yayin/site/haber/icerik.json` içine ekle veya güncelle. Aynı `id` varsa çoğaltma. Başkasının eklediği kayıtları silme. Kategori ve alan yapısı mevcut kayıtlarla aynı olsun. Yeni yazı listenin başına eklenir. Güncelleme tarihi İstanbul günüdür.
3. Üreteç ve testler (depo kökünden):
   - `node haber-seo/hal-cek.mjs yayin/site` (Mersin/Tarsus hal; veri yoksa dosyaya dokunmaz)
   - `node haber-seo/adana-hal-cek.mjs yayin/site` (Adana resmi hal; veri yoksa dokunmaz)
   - `node haber-seo/cli.mjs yayin/site yayin/site "$(TZ=Europe/Istanbul date +%F)"`
   - depodaki testler (`node --test test/haber-seo.test.js`)
4. Üretilen sayfalarda kişi adı, panel bağlantısı veya unvan olmamalıdır. Arama başlığı en fazla 60 karakterdir (`seoBaslik` veya üretecin kısaltması). H1 ve kayıt başlığı kırpılmaz.
5. Değişiklik `main` dalına gönderilir. Çakışmada kimsenin yazısı silinmez; birleştirip üreteci yeniden çalıştır.
6. Paket, Worker yükleme aracının kuru denemesiyle üretilir (`wrangler` 4, `--dry-run`). Yükleme bağlı Cloudflare hesabı üzerinden, Worker adı `cukurovadefteri` olacak biçimde yapılır. Hesap kimliği bu dosyada yazılmaz; yayın ortamındaki yerinden okunur.
7. E-posta formu bağlama sırrı korunur. Sır yazdırılmaz, depoya konmaz, yeni anahtar üretilmez. Alan adı, DNS ve rota kayıtlarına dokunulmaz. Ortamda duran geçersiz genel API anahtarı kullanılmaz.
8. Canlı doğrulama (önbelleği göz önünde tut): yazı adresi 200 ve başlık doğru; ana sayfa, kategori ve `sitemap.xml` içinde görünüyor.
9. Yalnız yeni veya güncellenen adresler IndexNow ve Yandex'e bildirilir. Anahtar sitede herkese açık bir metin dosyasında durur; bu depoya kopyalanmaz.

Bir adım birkaç denemede olmazsa dur ve bildir. Yarım veya bozuk JSON yayımlanmaz.

## Üretecin çıkardığı başlıca dosyalar

Sabit HTML sayfaları (yazı, kategori, konu, borsa, araçlar), `sitemap.xml`, `robots.txt`, RSS, Google Haberler haritası (`/haber/haber-haritasi.xml`) ve yapay zekâ ajanları için `llms.txt`. Yazı `icerik.json` değişince üreteç yeniden çalıştırılmalıdır; çalışmazsa yeni yazı eski adresinden açılabilir ama sabit sayfası ve site haritası kaydı oluşmaz.

## Okuyan işler

Yalnız okuyan görevler canlı `https://www.cukurovadefteri.com/haber/icerik.json` adresini okur. Wix'teki eski listeye bakılmaz, oraya yazılmaz.
