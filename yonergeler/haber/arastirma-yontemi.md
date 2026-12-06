# Haber araştırma yöntemi

Bu yöntem, cukurovadefteri.com saatlik tarım haberi rutininin araştırma ve doğrulama kuralıdır. Her turda, 07.00-23.00 (Europe/Istanbul) aralığında, Türkiye tarımı, tarımsal ürünler, hayvancılık, yenilikler, Resmî Gazete kararları, yürürlükteki mevzuat ve kanun taslakları araştırılır. Çukurova (Adana, Mersin, Hatay, Osmaniye) öne çıkarılır. En fazla üç, daha önce yayımlanmamış, doğrulanmış haber kendi cümleleriyle yazılır. Yeni doğrulanmış haber yoksa tur boş biter; sayı, tarih veya başlık uydurulmaz ve sessiz kalınır.

Yazım için `promptlar/yazim-kurallari/` altını, kısa başlık için `kisa-baslik.md` dosyasını, yayın için `promptlar/yayin/cukurovadefteri.md` dosyasını izle.

## 1. Araştırma adımları

1. Önce sitedeki ve arşivdeki yayımlanmış başlıklar okunur. Aynı olay tekrar yazılmaz. Eski bir konunun devamı varsa yalnızca yeni ve tarihli gelişme alınır; eski bilgi arka plan olarak belirtilir.
2. Kısa bir araştırma planı yazılır: bu turda cevaplanacak sorular, bakılacak konu başlıkları, zaman aralığı (son 24-48 saat) ve coğrafya (Türkiye, öncelik Çukurova).
3. Önce resmi ve güvenilir kaynakların güncel duyuru, karar ve yayımları taranır (`kaynaklar-turkiye.md`). Bir sayfa açılmazsa o kaynak atlanır; bu, bugün haber yok anlamına gelmez.
4. Ardından bağımsız haber taraması yapılır. Sorgular birbirinin tekrarı olmaz. İlk taramada çıkan adaylar için boşluklara göre ikinci tur sorgu üretilir: asıl metin, tam sayı, tam tarih ve varsa çelişen kayıt aranır. Derinlik yalnızca seçilen adaylara uygulanır.
5. Her aday için olay tarihi ve yayımlanma tarihi kaynaktan okunur, tahmin edilmez. Tur tarihi olaya yapıştırılmaz. Tarihi doğrulanamayan veya pencerenin dışında kalan aday düşer.
6. Öğrenilenler özgün tutulur; kişi, kurum, yer, ürün, tam sayı ve tam tarih aynen kaydedilir. Bir kaynağın yeniden yayımlanması veya aynı metnin kopyası ikinci bağımsız kaynak sayılmaz.
7. Yayımlamadan önce bir doğrulama turu yapılır: uydurma sayı veya alıntı, kaynağın söylemediği kesin ifade, yanlış atıf, iç çelişki ve uydurma bağlantı aranır. Açılmayan veya iddiayı taşımayan bağlantı kullanılmaz.

## 2. Doğrulama kuralı

Bir haber yayımlanmak için şu iki şarttan birini sağlamalıdır: en az iki bağımsız kaynak, ya da tek bir resmi kamu kaynağı (Resmî Gazete, mevzuat, bakanlık veya bağlı genel müdürlük, TÜİK, TMO, TKDK, TARSİM, DSİ, MGM, Ticaret Bakanlığı). Tek bir özel haber sitesi, sosyal medya iletisi veya bülten yetmez. Çelişen kayıt varsa resmi kaynak esas alınır; resmi kaynak yoksa haber yazılmaz ve çelişki not edilir.

## 3. Tekrar kontrolü

Aday, sitedeki yazılarla anlamsal olarak karşılaştırılır; sözcük farkı aynı haberi yeni yapmaz.

## 4. Haber seçme ölçütleri

Öncelik sırası: Çukurova'yı doğrudan ilgilendiren karar, destek, fiyat, afet, sulama veya hastalık; ülke genelinde çiftçinin hesabını değiştiren mevzuat ve destek; hayvancılık ve tarımsal ürüne dair yeni uygulama; belgelenmiş yenilik. En fazla üç haber seçilir. Boşluk doldurmak için zayıf aday alınmaz. Her yazının sonunda numaralı kaynak listesi bulunur.

## 5. Türkiye haberinden sonra

Uygun ve doğrulanmış bir dünya haberi varsa en fazla bir "Dünyadan" yazısı eklenebilir. Kurallar `dunyadan.md` dosyasındadır. Yoksa bu kısım boş geçilir.
