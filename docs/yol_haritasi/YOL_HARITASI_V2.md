# TarımPusula B-Reçete — Yol Haritası v2 (17 Kasım 2026)

**Durum:** Taslak; Mustafa'nın 17 Kasım'da anlattığı vizyona göre Claude yazdı. Zeynep ve Mustafa değerlendirecek.
Önceki taslak (`ROADMAP_BRECETE_2026_2027.md`) karşılaştırma için duruyor.

## 1. Vizyon (Mustafa'nın sözleriyle özet)
- Önce **Wix'te** geliştir; sonra başka bir veri tabanı ve sunucuya taşı; sonunda tam entegrasyonlu bir uygulama.
- Tüm işleri **yapay zekâ destekli** yap.
- **En çok yapılan hataları keşfet**, uygulamayı buna göre sürekli güncelle.
- İnsanların **zaman kaybını ve cezai işlemleri en aza indir**.
- **Kâğıtla uğraşmayı bitir.**
- Basit ve kullanışlı bir mimariden **çok katmanlı** bir yapıya adım adım git.

## 1a. Kapsam (Mustafa, 17 Kasım 2026)
**Amaç:** Bakanlığın B-Reçete sürecini tek bir mimaride toplamak; bayi ve çiftçinin karmaşasını ve zaman kaybını önlemek.

**Kapsam içi ve öncelik sırası:**
1. **Öncelik 1 — B-Reçete akışı:** reçetenin hazırlanması, ruhsat denetimi, çiftçi onayı, kayıt ve belge, uyarılar, hata keşfi.
2. **Öncelik 2 — Stok, parti ve son kullanma tarihi:** kapsamda kalır; ayrı bir ada olarak değil, reçeteyle **eşgüdümlü** çalışır
   (reçeteye eklenen ürün stoktan düşer, süresi geçmiş parti reçeteye eklenemez, ruhsatı iptal olan ürün stokta işaretlenir).

**Kapsam dışı:** muhasebe ve cari hesap.

**Eşgüdüm kuralı:** her parça aynı ürün kimliğini, aynı kural modülünü ve aynı uyarı kutusunu kullanır; hiçbir ekran kendi
ayrı verisini tutmaz. (Güncelleme, 17 Kasım 00:24: stok, parti ve son kullanma tarihi kapsama geri alındı.)

**İki şart:**
1. Altyapı hem **entegrasyonlu** hem **entegrasyonsuz** senaryoya hazır olacak (görev G-04).
2. Uygulama **her şartta çalışacak ve ayakta kalacak**: internet yokken, BKÜ sitesi kapalıyken, resmî sistem değişince (görev G-05).

Görev listesi: `GOREVLER.md`.

## 2. İlkeler
1. **Önce basit ve kullanışlı.** Her özellik bayinin bir kâğıt işini ya da bir hatasını ortadan kaldırmalı; kaldırmıyorsa beklesin.
2. **Taşınabilir kur.** Wix'te yazılan her şey, ileride taşınacakmış gibi yazılır (bölüm 4).
3. **Yapay zekâ denetler, insan karar verir.** Sistem hatayı yakalar, kaynağını gösterir, eksik bilgiyi tahminle doldurmaz.
   Ürünü ve dozu yetkili kişi seçer.
4. **Her hata bir veridir.** Engellenen, düzeltilen ve geri alınan her işlem kaydedilir; yol haritasını bu kayıtlar yönlendirir.
5. **Resmî kaynak esastır.** Ruhsat bilgisi BKÜ'den gelir, kaynağı ve tarihi tutulur. Bakanlık sistemlerine yalnızca yazılı izinle bağlanılır.
6. **Kişisel veri asgari tutulur** (KVKK); gerçek çiftçi verisi hukuki koşullar sağlanmadan kullanılmaz.

> **Varsayım (Mustafa onaylayacak):** Wix aşamasında sistem "öneri motoru" değil, "bilgi ve engel" olarak çalışır:
> seçilen ürünün ruhsatlı bitki, doz ve bekleme süresini kaynağıyla gösterir; ruhsatsız eşleşmeyi engeller.
> Bu, cezai riski azaltma hedefine en doğrudan hizmet eden ve en az hukuki risk taşıyan seçenektir
> (`DEGERLENDIRME_CLAUDE.md`, seçenek B).

## 3. Hata keşif döngüsü (ürünün kalbi)
1. **Yakala:** Panel her engeli ve düzeltmeyi kaydeder: hata türü, ekran, ürün, tarih (kişisel veri olmadan).
2. **Say:** Haftalık "en çok yapılan 5 hata" raporu.
3. **Düzelt:** Her hafta en az bir hata için kural, uyarı ya da ekran değişikliği.
4. **Ölç:** Aynı hatanın sonraki haftalardaki sayısı.

İlk hata türleri: ruhsatsız bitki-ilaç eşleşmesi, iptal edilmiş ürün, bekleme süresi ihlali, eksik zorunlu alan,
stokta olmayan ürün, yanlış ambalaj ya da miktar, süresi geçmiş parti.

## 4. Mimari: bugünden çok katmanlıya

| Katman | Bugün (Wix aşaması) | Taşıma sonrası |
|---|---|---|
| 1. Arayüz | Wix sayfaları ve mevcut `site/` paneli | Web uygulaması (ör. Next.js), mobil uyumlu |
| 2. İş kuralları | Tek modül (`rules.js`): ruhsat, bekleme süresi, zorunlu alan, stok ve son kullanma kuralları | Sunucu tarafı servis; aynı kurallar, aynı testler |
| 3. Veri erişimi | Wix veri API'si üzerinde ince bir sarmalayıcı | Aynı arayüz, arkasında PostgreSQL |
| 4. Veri | Wix CMS koleksiyonları | PostgreSQL; bayi bazlı ayrım |
| 5. Yapay zekâ desteği | Haftalık veri güncelleme, hata raporu, belge kontrolü | Canlı denetim, belge arama, açıklama |
| 6. Entegrasyon | BKÜ açık sayfaları (haftalık); e-posta bildirimi | İzinli resmî bağlantılar; varsayılan kapalı |
| 7. Denetim | Hata ve işlem günlüğü koleksiyonu | Değiştirilemez hareket defteri, erişim kayıtları |

**Taşınabilirlik kuralları (bugünden uygulanır):**
- Kayıt kimlikleri Wix'e özgü olmasın (`rn-<ruhsat no>`, `bt-<tavsiye no>` gibi anlamlı kimlikler).
- İş kuralı arayüz kodunun içine yazılmasın; tek modülde dursun ve örnek verilerle test edilsin.
- Sayfalar veriye doğrudan değil, sarmalayıcı üzerinden erişsin.
- Her koleksiyonun alan tanımı `docs/` altında yazılı olsun; dışa aktarma betiği hazır dursun.
- Silme yok: kayıt iptal edilir ya da durumu değişir, geçmiş kalır.

## 5. Aşamalar

### Aşama 0 — Veri temeli (şimdi, 4 hafta)
- [x] BKÜ kataloğu Wix'te (5.585 ürün), haftalık güncelleme kurulu.
- [ ] Kullanım bilgileri (bitki, zararlı, doz, bekleme süresi) tüm ürünler için (Zeynep'in betiği).
- [ ] Kataloğa kaynak, doğrulama tarihi ve ruhsat geçerlilik süresi alanları.
- [ ] Haftalık ruhsat değişikliği taraması ve uyarı kaydı.
**Kabul:** herhangi bir ürün için "hangi bitkide, hangi dozda, kaynağı ne, ne zaman doğrulandı" sorusu yanıtlanır.

### Aşama 1 — Basit ve kullanışlı bayi paneli, Wix'te (1.–3. ay)
- [ ] Barkod ya da karekod okutarak reçeteye ürün ekleme.
- [ ] (Öncelik 2) Stok, parti ve son kullanma tarihi; reçeteyle eşgüdümlü.
- [ ] Reçete formu: ürün seçilince ruhsat bilgisi gelir; ruhsatsız eşleşme ve iptal edilmiş ürün engellenir.
- [ ] Ruhsat uyarıları kutusu (kırmızı: iptal, turuncu: doz ya da süre değişti, mavi: yeni ruhsat).
- [ ] Kâğıtsız kayıt: dijital üretici kayıt defteri ve çiftçi onayı (`claude/ONAY_TAAHHUT.md`).
- [ ] Hata günlüğü (bölüm 3, adım 1).
**Kabul:** bir bayi bir günlük işini kâğıt kullanmadan yapabilir; her engel günlüğe düşer.

### Aşama 2 — Erken deneme (2.–4. ay; Aşama 1 ile iç içe)
- [ ] 1–2 gönüllü bayi, test verisiyle; haftalık geri bildirim.
- [ ] "En çok yapılan 5 hata" raporu ve haftalık düzeltme.
**Kabul:** en az üç hata türünde ölçülebilir azalma; bayinin vazgeçemediği üç işlev belli.

### Aşama 3 — Yapay zekâ destek katmanı (3.–6. ay)
- [ ] Reçete kayıtlarında tutarsızlık denetimi (kural tabanlı + yapay zekâ açıklaması).
- [ ] Kaynak gösteren belge arama (ruhsat, mevzuat, etiket).
- [ ] Ceza riski kontrol listesi: denetimde sorulan kayıtların eksiksizliği.
**Kabul:** her yapay zekâ çıktısı bir kaynağa bağlıdır; kesin olmayan bilgi "belirsiz" diye işaretlenir.

### Aşama 4 — Tarsus pilotu (6.–8. ay)
- [ ] 5 gönüllü bayi, 30 gün; güvenlik, geri yükleme ve kullanım değerlendirmesi.
**Kabul:** kritik açık yok; en az 3 bayi sistemi kendi isteğiyle her gün kullanıyor.

### Aşama 5 — Taşıma ve çok katmanlı yapı (8.–11. ay)
- [ ] PostgreSQL ve sunucu tarafı servis; bayi bazlı veri ayrımı; çok faktörlü giriş.
- [ ] Wix verisinin sürümlü aktarımı; iki sistemin bir süre yan yana çalışması.
**Kabul:** iki bayi birbirinin verisine erişemez; aynı kural testleri iki sistemde de geçer.

### Aşama 6 — Resmî entegrasyon ve ticarileşme (9.–12. ay ve sonrası)
- [ ] Bakanlıkla teknik ve hukuki görüşme (veri paylaşımı konusu **Aşama 1'de** açılmalı).
- [ ] Destek ve eğitim; fiyat ve abonelik modeli (pilot sonuçlarına göre).
**Kabul:** izin verilmedikçe resmî sisteme otomatik veri yazılmaz ve okunmaz.

## 5a. Fiyat
- Başlangıçta **ücretsiz**; ilk hedef gelir değil, bayinin kâğıdı bırakıp sistemi her gün kullanması.
- Fiyat Tarsus pilotunun sonunda (Aşama 4) konuşulacak. Önceki taslaktaki 999 / 1.999 TL rakamları yalnızca
  o günkü görüşme için başlangıç notudur, taahhüt değildir.
- Sunucu, bakım ve destek masrafı kaydedilecek ki fiyat konuşulurken gerçek maliyet bilinsin.

## 6. Ölçütler
- Reçete yazma süresi (dakika).
- Engellenen ruhsatsız eşleşme ve iptal ürün sayısı (haftalık).
- Kâğıt yerine dijital tutulan kayıt oranı.
- Aynı hata türünün haftadan haftaya değişimi.
- Katalog güncelliği: son doğrulama tarihinden bu yana geçen gün.

## 7. İş bölümü
| Kim | Ne |
|---|---|
| Mustafa | Öncelik ve kararlar, bayi görüşmeleri, Bakanlık ve hukuk teması |
| Zeynep | Panel geliştirme, test ve yayın; BKÜ detay taraması ve ruhsat değişikliği taraması |
| Claude | Katalog ve haftalık güncelleme; veri modeli ve belgeler; iş kuralları modülü ve testleri; hata raporu; çekme isteği incelemesi |

## 8. Açık kararlar
1. Bölüm 2'deki varsayım: "bilgi ve engel" mi, "öneri motoru" mu?
   **Ertelendi (Mustafa, 17 Kasım 2026):** kullanım kataloğu tamamlanınca karar verilecek. O gün bakılacaklar:
   ürünlerin yüzde kaçında tavsiye satırı var; doz ve bekleme süresi alanlarının ne kadarı sayıya çevrilebiliyor;
   aynı bitki-zararlı için kaç ruhsatlı ürün çıkıyor; BKÜ ile firma etiketi arasındaki uyuşmazlık oranı.
   Karara kadar panelde öneri motoru yazılmaz; veri ve kural modülü iki seçeneğe de uyacak şekilde kurulur.
2. Eski `site/` paneli mi sürecek, Wix sayfalarına mı geçilecek?
3. İptal edilmiş ürün reçete formunda tamamen engellensin mi?
4. ~~Fiyat hipotezleri~~ **Karar (Mustafa, 17 Kasım 2026):** başta ücretsiz. Fiyat pilot sonunda, bayilerin
   en çok değer verdiği işlevlere göre konuşulacak (bölüm 5a).
