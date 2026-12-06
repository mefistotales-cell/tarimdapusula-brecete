# Saygı Tarım

Bu depo, [cukurovadefteri.com](https://www.cukurovadefteri.com/) ve [konkordatotakip.org](https://www.konkordatotakip.org/) sitelerini düzenlerken fiilen kullanılan yönergeleri, brifleri ve yayın adımlarını bir araya getirir. Amaç, Ayşegül'ün (ve sonradan katılan herkesin) aynı kurallarla yazması, denetlemesi ve yayına hazırlamasıdır.

Depo şu an özeldir. İstenirse herkese açık yapılabilir; o durumda da sır, anahtar ve kişisel veri yine konmaz.

Sitelerin kaynak kodu burada değildir. Çukurova Defteri'nin canlı yayın deposu ayrıdır. Bu repoda yalnız yönerge ve brif vardır.

## İki site, iki ses

**cukurovadefteri.com** Çukurova (Adana, Mersin, Tarsus ve çevre) odaklı tarım ve hayvancılık haber-rehber sitesidir. Haber, rehber, borsa ve "Dünyadan" yazıları yayımlanır. Yazıda kişi adı ve mesleki unvan kullanılmaz. Site bir haber defteridir; satış sayfası, paket tablosu veya hizmet vaadi yazılmaz.

**konkordatotakip.org** konkordato haberleri ve süreç bilgisi sunar. Haberler kendi kurallarıyla girilir. Sonuç garantisi, müvekkil sayısı veya uydurma unvan yazılmaz.

## Ayşegül için iş sırası

Yeni bir işe başlamadan önce bu sırayı izle. Adımları atlama.

1. **Yazım.** Önce `promptlar/yazim-kurallari/` altını oku. Türkçe TDK'ye uygun olsun; haber ve rehberde yapay zeka kalıpları temizlensin. Sayı, tarih ve alıntı kaynaksız yazılmaz.
2. **Haber mi, rehber mi, tasarım mı?**
   - Türkiye veya dünya haberi: `promptlar/haber/` (araştırma yöntemi, kaynak listeleri, kısa başlık).
   - Kalıcı rehber veya görünürlük işi: `promptlar/seo/` (günlük tarama, konu haritası, brifler).
   - Sayfa görünümü: `promptlar/tasarim/`.
3. **Yaz.** Brifteki "iddia sözleşmesine" uy. Belirsiz kalan iddiayı yayımlama; not düş.
4. **Denetle.** Kaynak bağlantıları açılsın, rakamlar kaynakla birebir aynı olsun, iç bağlantılar çalışsın, arama başlığı 60 karakteri aşmasın.
5. **Yayın.** `promptlar/yayin/` altındaki ilgili yönergeyi izle. Aynı anda iki yayın işi açılmaz. Yarım veya bozuk içerik yayımlanmaz.

Konkordato haberi yazıyorsan Çukurova Defteri yönergesini karıştırma; `promptlar/yayin/konkordatotakip-haberler.md` dosyasına bak.

## Klasörler

| Klasör | Ne işe yarar |
|---|---|
| `promptlar/yazim-kurallari/` | Site Türkçesi, TDK ve insanca denetim listesi |
| `promptlar/haber/` | Saatlik haber turu, Dünyadan, resmi ve yerel kaynaklar, kısa başlık |
| `promptlar/seo/` | Günlük görünürlük taraması, konu haritası, yazılacak rehber brifleri, başlık-açıklama ve sayfa denetimi |
| `promptlar/tasarim/` | Ana sayfa ve sabit sayfa düzeninde kullanılan ön yüz ilkeleri |
| `promptlar/yayin/` | Çukurova Defteri ve Konkordato Takip yayın yolları, yardımcı betik kullanımı |

## Bu depoya konmayanlar

Aşağıdakiler bilinçli olarak çıkarılmıştır:

- API anahtarı, erişim jetonu, parola, kasa numarası, hesap kimliği
- Cloudflare hesap numarası ve Worker sürüm numaraları (yerlerine yer tutucu kondu)
- E-posta adresleri ve doğrulama kodları
- Çiftçi veya kişiye özel veri, B-Reçete özel verisi
- YouTube, Instagram ve video senaryo promptları (bu depo site düzenlemesi içindir)
- Eski ürün/satış sayfası metin promptları (site artık yalnız haber ve rehberdir)
- Günlük işlem günlükleri ve yedek kimlikleri

Bir yönergeyi güncellerken de aynı listeye uy.

## Kaynak

Metinler kutudaki gerçek yönergelerden derlendi ve sadeleştirildi. Uydurma prompt eklenmedi. Tarihi geçmiş Wix yükleme adımları çıkarılıp yerine güncel Cloudflare yayın yolu bırakıldı.
