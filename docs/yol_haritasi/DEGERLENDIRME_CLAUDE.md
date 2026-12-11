# Yol haritası değerlendirmesi (Claude, 17 Kasım 2026)

Değerlendirilen belge: `ROADMAP_BRECETE_2026_2027.md` (Mustafa'nın paylaştığı taslak).
Bu not depodaki dosyalara ve bugüne kadar yapılan işe dayanır; kod çalıştırılıp denenmedi.

## 1. Karar gerektiren çelişki
- Yol haritası: "doz ya da kimyasal kullanım önerisi değil" ve "kimyasal uygulama önerileri otomatikleştirilmeyecek".
- Depodaki görev (`claude/PROMPT.md`): parseldeki bitkiye göre stoktaki ruhsatlı ilaçları doz ve bekleme
  süresiyle **otomatik önermek**. Kullanım verisi (`tp-bku-kullanim`) ve konuşulan uyarı kutusu da bu yöne hizmet ediyor.

Seçenekler:
| Seçenek | Sistem ne yapar |
|---|---|
| A. Öneri motoru | Bitkiye göre ilaç ve doz önerir (PROMPT.md'deki hâli). |
| B. Bilgi ve engel (orta yol) | Öneri yapmaz; seçilen ürünün ruhsat bilgisini kaynağıyla gösterir, ruhsatsız bitki-ilaç eşleşmesini engeller. Ürünü ve dozu yetkili kişi seçer. |
| C. Yalnızca kayıt | Ruhsat bilgisi gösterilmez; stok, barkod, cari ve kayıt tutulur. |

Karar Mustafa'da. Panel tasarımı ve uyarı bölümü bu karara bağlı.

## 2. Diğer bulgular
- **Teknoloji değişimi:** Bugün statik sayfalar (`site/`), Wix CMS ve bir Cloudflare Worker var; reçete verisi
  tarayıcıda (`pilot.js`, `S` nesnesi). Yol haritası Next.js + NestJS + PostgreSQL diyor: yeniden yazım.
  Eski panele yapılacak yatırım geçici kalır; Wix'teki katalog yeni veri tabanına taşınmalı.
- **Katalog bölümü (4) güncel değil:** 5.585 satır BKÜ'nün açık listesindeki toplamla eşleşiyor ve hepsi ruhsatlı
  (16.11.2026). Eksikler: kaynak ve sürüm alanı, doğrulama tarihi, ruhsat geçerlilik süresi (BKÜ detay sayfasında
  var, çekilmedi), aynı ruhsat numarasını paylaşan kayıtların işaretlenmesi.
- **Pilot geç:** Talep riski "yüksek" ama ilk bayi teması 7. ayda. Stok ve barkod 2. ayda hazırsa bir iki
  bayiyle o zaman denemek riski azaltır.
- **Bütçe ve kapsam:** 25.000 TL'nin tam ürünü karşılamadığı belgede de yazıyor. İlk iki aya kullanıcı yönetimi,
  bayi veri ayrımı, stok ve barkod birlikte konmuş; iddialı.
- **Veri toplama izni:** BKÜ sayfaları herkese açık; ticari üründe otomatik ve düzenli çekim için Bakanlığın
  kullanım koşullarına bakılmalı ya da veri paylaşımı istenmeli. 9. aya bırakılmamalı. Hukukçu görüşü gerekir.

## 3. Toplantı soruları (belgenin 9. bölümü) — bugünkü durum
| Soru | Durum |
|---|---|
| 1. Hangi modüller çalışıyor? | Test paneli (bayi ve çiftçi sayfaları), barkod, bayi stok listesi (71 ürün), e-posta bildirimi, Wix'te katalog (5.585) ve kullanım satırları (Zeynep'in yüklediği kısım). |
| 2. Kimlik doğrulama ve bayi veri ayrımı? | Giriş sayfaları var; sunucu tarafında bayi bazlı veri ayrımı görülmedi. Doğrulanmalı. |
| 3. Stok hareketleri denetlenebilir mi? | Hareket defteri yok; stok bir liste olarak tutuluyor. |
| 4. Katalogda kaynak ve sürüm? | Katalogda yok. Kullanım satırlarında kaynak ve kaynak adresi var; sürüm yok. |
| 5. İzin gerektiren ekranlar? | ÇKS parsel verisi ve resmî reçete kaydı. |
| 6. Pilot ön koşulları? | Açık: KVKK aydınlatma ve rıza metinleri, gerçek çiftçi verisi kullanım koşulları. |
| 7. İlk satış için vazgeçilmez üç işlev? | Açık; bayilerle görüşülmeli. |

## 4. Önerilen sıradaki adımlar
1. Bölüm 1'deki kararı ver (A / B / C).
2. Eski panelde ne kadar iş yapılacağına karar ver (yeniden yazım varsa en aza indir).
3. Kataloğa kaynak, doğrulama tarihi ve ruhsat geçerlilik süresi alanlarını ekle.
4. Bir iki bayiyle erken görüşme: hangi üç işlev için para öderler?
