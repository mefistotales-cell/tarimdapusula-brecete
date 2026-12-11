# Görev listesi (17 Kasım 2026)

Kaynak: Mustafa'nın kapsam tanımı ve Claude'un önerileri. Kapsam ve aşamalar: `YOL_HARITASI_V2.md`.
Durumlar: **Hazır** (başlanabilir) · **Bilgi bekliyor** · **Karar bekliyor** · **Sürüyor** · **Tamam**.

**Öncelik:** Ö1 = B-Reçete akışı ve temeli (A–E başlıkları). Ö2 = stok, parti ve son kullanma tarihi (F başlığı); kapsamda, reçeteyle eşgüdümlü.

**Kapsam dışı (görev açılmaz):** muhasebe ve cari hesap.

## A. Temel: süreç, veri modeli, dayanıklılık
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-01 | **B-Reçete süreç haritası.** Bakanlığın B-Reçete sürecinde bayinin ve çiftçinin attığı her adım: hangi bilgi, hangi ekranda, hangi sırayla giriliyor; nerede zaman kaybediliyor; hangi hatadan ceza çıkıyor. | Mustafa anlatır, Claude yazar | Bilgi bekliyor | Adımlar numaralı; her adımda "bugün nasıl, bizde nasıl olacak" yazılı. |
| G-02 | **Veri modeli.** Reçete, reçete satırı, çiftçi, parsel, ürün, ruhsat kullanımı, onay, uyarı, hata günlüğü, gönderim durumu. Wix'e bağlı olmayan kimlikler; silme yok. | Claude | G-01'i bekliyor | Alan tanımları `docs/` altında; örnek kayıtlarla doğrulanmış. |
| G-03 | **İş kuralları modülü.** Ruhsat, bekleme süresi ve zorunlu alan kuralları tek modülde, arayüzden ayrı, örnek verilerle testli. | Claude yazar, Zeynep bağlar | G-02'yi bekliyor | Aynı testler Wix'te ve taşıma sonrası geçer. |
| G-04 | **Entegrasyon adaptörü: üç kip, tek arayüz.** (1) *Entegrasyonsuz:* reçete uygulamada hazırlanır; resmî sisteme girilecek bilgiler tek ekranda, sırayla ve kopyalanabilir sunulur. (2) *Dosyayla:* resmî sistem dosya kabul ediyorsa dışa aktarım. (3) *İzinli bağlantı:* yalnızca yazılı izinle; varsayılan kapalı. | Claude tasarlar, Zeynep uygular | G-01'i bekliyor | Kip değişince reçete formu ve kurallar değişmez; yalnızca gönderim adımı değişir. |
| G-05 | **Her şartta çalışma.** İnternet yokken kayıt telefonda bekler, bağlantı gelince gönderilir. BKÜ sitesi kapalıysa son doğrulanmış veri tarihiyle kullanılır. Wix kesintisinde salt okunur kip. Haftalık tam yedek ve dışa aktarım. Resmî sistem değişirse yalnızca adaptör güncellenir. | Claude tasarlar, Zeynep uygular | Hazır (tasarım) | Dört kesinti senaryosu yazılı ve her biri denenmiş. |

## B. Reçete akışı
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-06 | **Ruhsat denetimli reçete formu.** Ürün seçilince ruhsatlı bitki, doz ve bekleme süresi kaynağıyla gelir; ruhsatsız eşleşme engellenir. | Zeynep (panel), Claude (kurallar) | Karar bekliyor (öneri mi, bilgi ve engel mi; katalog bitince) | Ruhsatsız eşleşme kaydedilemez; her engel günlüğe düşer. |
| G-07 | **Barkod ya da karekod okutarak ürün ekleme.** Okutunca ürün ve ruhsat bilgisi gelir; elle yazma yok. | Zeynep | Hazır | Okutmadan reçete satırına en çok iki dokunuş. |
| G-08 | **Tekrarlayan reçete.** Aynı çiftçi ve parsel için önceki reçete tek dokunuşla kopyalanır; kurallar yeniden denetlenir. | Zeynep | G-06'yı bekliyor | Kopyalanan reçetede ruhsatı değişmiş ürün uyarıyla işaretlenir. |
| G-09 | **Bekleme süresi hatırlatması.** Reçeteden hasat öncesi bekleme süresinin bittiği gün hesaplanır; çiftçiye bildirim gider. (Ayrı takip ekranı yok; yalnızca bildirim.) | Zeynep, Claude (hesap kuralı) | G-06'yı bekliyor | Tarih, sayıya çevrilebilen süreler için doğru; çevrilemeyenler "elle kontrol" der. |
| G-10 | **Çiftçi onayı telefondan.** Kâğıt imza yerine ekranda ya da kısa mesajla onay; onay kaydı saklanır. | Zeynep; hukuki uygunluk Mustafa | Bilgi bekliyor (hukuki geçerlilik) | Onayın kim tarafından, ne zaman, neye verildiği kayıtlı. |
| G-11 | **Çiftçi kayıt defteri kendiliğinden dolar.** Onaylanan reçeteler üretici kayıt defterine otomatik işlenir. | Zeynep | G-10'u bekliyor | Çiftçi deftere elle yazmadan çıktısını alabilir. |
| G-12 | **Denetim dosyası tek tuşla.** Tarih aralığına göre reçete, onay ve kayıtlar tek belgede. | Zeynep, Claude (belge şablonu) | G-01'i bekliyor | Denetimde istenen kayıtların tamamı bir belgede; eksik olan açıkça işaretli. |

## C. Uyarılar
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-13 | **Ruhsat uyarıları kutusu.** Kırmızı: ruhsat iptal (reçetede engel). Turuncu: doz ya da bekleme süresi değişti, bitki ruhsattan çıktı. Mavi: yeni ruhsat. Bayi yalnızca kendi reçetelerinde geçen ürünler için uyarı alır. | Zeynep (panel), Claude (uyarı kaydı) | Hazır | Haftalık taramada bulunan değişiklik aynı gün kutuda görünür. |
| G-14 | **Mevzuat değişikliği özeti.** Yeni tebliğ ya da duyuru çıktığında "sizi etkileyen şu" diye kısa özet, kaynağıyla. | Claude | Hazır (kaynak listesi Mustafa'dan) | Her özet resmî kaynağa bağlı; yorum ile metin ayrı. |

## D. Yapay zekâ desteği ve hata keşfi
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-15 | **Hata günlüğü ve haftalık "en çok yapılan 5 hata" raporu.** | Zeynep (kayıt), Claude (rapor) | G-06'yı bekliyor | Günlükte kişisel veri yok; rapor her hafta çıkar. |
| G-16 | **Gün sonu kayıt denetçisi.** "Bugün şu kayıtlarda eksik var" özeti. | Claude | G-15'i bekliyor | Yanlış alarm oranı ölçülür. |
| G-17 | **Kaynaklı soru-cevap.** "Bu ürün domateste ruhsatlı mı?" sorusuna kaynağı ve tarihiyle yanıt; bilgi yoksa "bilinmiyor". | Claude | Kullanım kataloğunu bekliyor | Kaynaksız yanıt verilmez. |
| G-18 | **Sesli ve fotoğraflı giriş.** Konuşarak ya da etiket fotoğrafıyla reçete satırı. | Zeynep | Sonraya (erken denemeden sonra) | — |

## E. Veri
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-19 | **Kullanım kataloğu** (bitki, zararlı, doz, bekleme süresi), tüm ürünler. | Zeynep çeker, Claude yükler ve ölçer | Sürüyor (34 ürün, 516 satır) | Tüm ruhsatlı ürünler tarandı; kapsam ve kalite raporu yazıldı. |
| G-20 | **Kataloğa kaynak, doğrulama tarihi ve ruhsat geçerlilik süresi alanları.** | Zeynep çeker, Claude yükler | Hazır | Her kayıtta kaynak ve tarih var. |
| G-21 | **Haftalık katalog güncellemesi.** | Claude | Kurulu (ilk çalışma 23 Kasım) | `docs/HAFTALIK_GUNCELLEME.md` |
| G-22 | **Haftalık ruhsat değişikliği taraması ve anında uyarı.** | Zeynep | Hazır | `zeynep/BKU_HAFTALIK_GOREV.md` |

## F. Stok, parti ve son kullanma tarihi (Öncelik 2; reçeteyle eşgüdümlü)
| No | Görev | Kim | Durum | Kabul ölçütü |
|---|---|---|---|---|
| G-23 | **Stok kaydı ve reçete bağlantısı.** Barkodla giriş; reçeteye eklenen ürün stoktan düşer; yetersizse uyarı. Stok, katalogla aynı ürün kimliğini (ruhsat no) kullanır. | Zeynep (panel), Claude (kurallar ve eşleştirme) | G-02 ve G-06'yı bekliyor | Reçete kaydı ile stok düşümü aynı işlemde; biri başarısızsa diğeri de olmaz. |
| G-24 | **Parti ve son kullanma tarihi.** Süresi yaklaşan parti için uyarı; süresi geçmiş parti reçeteye eklenemez. | Zeynep, Claude (kurallar) | G-23'ü bekliyor | Uyarı aynı "uyarılar" kutusunda; engel günlüğe düşer. |
| G-25 | **İptal edilen ürün stoktaysa.** Ürün stokta işaretlenir, satışı ve reçeteye eklenmesi durur; ne yapılacağı (iade, ayırma) adım adım gösterilir. | Zeynep, Claude (uyarı kaydı); adımlar Mustafa'dan | Bilgi bekliyor | Haftalık taramada iptal bulunan ürün aynı gün stokta işaretli. |
| G-26 | **Bayi stoğu × katalog eşleştirmesi** (71 ürün; `claude/PROMPT.md`). 59'u eşleşti, 8'i bulunamadı, 1'i şüpheli. | Claude | Beklemede (Zeynep'in görev notu: şimdilik dokunma) | Her stok kaleminde ruhsat no ya da "elle kontrol" işareti. |

## Önerilen sıra
1. **G-01** (süreç haritası): diğer her şeyin temeli; Mustafa'nın saha bilgisi gerekiyor.
2. **G-19, G-20**: veri tamamlanmadan G-06 kararı verilemiyor.
3. **G-02, G-04, G-05**: mimari; G-01 ile birlikte yazılır.
4. **G-13, G-07**: karar beklemeden başlanabilen panel işleri.
5. Karardan sonra **G-06, G-03**, ardından G-08–G-12 ve G-15.
6. **Öncelik 2:** G-23 → G-24 → G-25. Veri modeli (G-02) stoğu baştan içerir ki sonradan eklemek yeniden yazım olmasın.
