# AI-01 — Depo mimari envanteri ve pilot öncesi güven sınırları

**Tarih:** 17 Kasım 2026  
**Kapsam:** `main` dalındaki mevcut dosyalar ve açık PR #2–#5.  
**Durum:** İlk statik kod ve belge incelemesi. Canlı Wix, Cloudflare ve BKÜ CMS kayıtları burada doğrulanmadı; kod çalıştırılmadı, ağ testi ve yayın yapılmadı. Bu bir güvenlik sertifikası değildir.

## A. Mevcut bileşenler (kanıt)

| Katman | Depodaki kanıt | Durum / sınır |
|---|---|---|
| Bayi / çiftçi test ekranları | `site/bayi-giris.html`, `site/ciftci-giris.html`, `site/js/brecete/pilot.js` | Kullanıcı akışı test verisinde; `S` değişkeni tarayıcıda tutulan pilot kayıtlarını içeriyor. Sunucu kaynaklı oturum/rol denetimi kanıtı yok. |
| Reçete kural kontrolü | `site/js/brecete/rules.js` | BKÜ kaynağı, ruhsat, bitki, hedef organizma, ürün ve stok için istemci tarafı uygunluk denetimi mevcut; kesin yetkilendirme ve stok kararları için sunucuda yeniden kontrol gereklidir. |
| Stok | `site/js/brecete/bayi-stok.js`, `site/js/brecete/bayi-stok.json` | Örnek Excel envanteri; ürünlerin `ruhsat_no` / `etken_madde` eşleşmesi boş. Atomik çoklu kullanıcı stok hareketi kanıtı yok. |
| Bildirim | `site/js/brecete/bildirim.js`, `worker/src/index.js` | Tarayıcıdaki bildirimin `localStorage` kullanımı, Brevo ile test e-postası iş akışı mevcut. Worker, `Origin` kontrolünü kimlik doğrulama yerine kullanmamalı; test e-postaları için bile erişim ve alıcı yetkisi sunucuda doğrulanmalı. Bellekteki IP sayaçları dağıtık ve kalıcı oran sınırı değildir. |
| BKÜ katalog | `docs/BKU_KATALOG.md`, `docs/wix-koleksiyon.md`, `wix/bku_wix_import.js` | Belgelerde Wix `tp-bku-urunler` için 5.585 kayıt bildiriliyor; canlı sayı bu incelemede teyit edilmedi. |
| BKÜ kullanım ayrıntıları | `claude/BKU_DETAY_GOREV.md`, PR #2 (`zeynep/bku-detay-kullanim`) | Görev belgesi 561 kullanım satırı ve 34 ürün bildiriyor; PR #2 henüz `main` dalına birleştirilmemiş. Gerçek Wix verisi ayrıca teyit edilmeli. |
| Yol haritası | PR #4 (`claude/yol-haritasi-degerlendirme`) | `YOL_HARITASI_V2.md` öneri motoru kararını kullanım kataloğu tamamlanıncaya kadar erteliyor; henüz `main` üzerinde değil. |
| AI bakım planı | PR #5 (`docs/ai-bakim-kalite-gorevleri`) | AI-01–AI-12 görev tanımı. Kod entegrasyonu henüz yapılmadı. |
| Test / yayın kapıları | `main` dosya ağacı | `.github/workflows/` ve üretim düzeyi API/DB geçişi bu depodaki `main` ağacında görülmedi; başka sistemde varlığı ayrıca araştırılmalı. |

## B. Engelleyici noktalar (P0)

1. **Kimlik ve bayi izolasyonu:** Pilot istemci verisi üretim kaydı olarak kullanılamaz. Her API işlemi yetkili oturum, bayi sahipliği ve çiftçi reçete ilişkisinin sunucuda denetlenmesini gerektirir. Demo TC/GLN alanı giriş yetkisi sayılmamalıdır.
2. **E-posta ucu:** `worker/src/index.js` üzerindeki köken kontrolü sunucu kimlik doğrulaması sağlamaz. Gönderici bayi yetkisi, amaç, çiftçinin iletişim izni ve alıcının ilgili reçeteye yetkisi doğrulanmadan üretimde etkinleştirilmemeli. Kimlik doğrulanmış olay kuyruğu ve kalıcı oran sınırı tasarlanmalı.
3. **Atomik stok ve onay:** Barkod rezervasyonu, reçete oluşturma, stok hareketi, çiftçi reçete onayı ve idempotency anahtarı sunucu tarafında tek kayıt modeliyle belirlenmeli. Yeniden deneme iki kez stok düşürmemeli. Kodda `approve` işleminde stok değişmediği bildirildiğinden gerçek hareket zamanı sözleşmeyle kesinleştirilmeli.
4. **BKÜ veri doğruluğu:** `docs/wix-koleksiyon.md` 5.585 kaydı “iptaller dahil” anlatırken `claude/BKU_DETAY_GOREV.md` ve PR #2 README'si listenin tümüyle “Ruhsatlı” olduğunu belirtiyor. Alanların gerçekte hangi resmî filtreyle toplandığı kontrol edilmeli; eksik/geçersiz statüler karantinaya alınmalı. Kaynak, çekim zamanı, değişiklik geçmişi ve uzman onayı olmadan doz/ürün önerisi yapılmamalı.
5. **Öneri kapsamı:** `claude/PROMPT.md` otomatik ürün/doz önerirken PR #4'ün revize yol haritası insanın seçtiği ürüne kaynaklı “bilgi ve engel” denetimini öngörüyor. Katalog değerlendirmesi tamamlanana dek öneri motoru oluşturulmayacak. Yetkili kişinin kararı ve resmî entegrasyon izni ayrı kalacak.
6. **Hata verisi ve gizlilik:** Tam istek gövdesi, TC, e-posta, telefon, parola, token, ruhsatlı kullanıcıya bağlanabilen serbest metin veya görüntü AI servislerine doğrudan gönderilmemeli. Güvenli alan izin listesi; pseudonimleştirme; saklama/erişim politikası gerekli.

## C. Önerilen katmanlar (tasarım, henüz uygulanmadı)

```text
Wix / test UI
    |
    v
Kimlikli API (yetki, tenant, doğrulama)
    |--> Reçete + stok işlemleri (atomik, idempotent, denetim izi)
    |--> BKÜ kaynak ve uygunluk doğrulama (eksikte dur / uzman incelemesi)
    `--> İzinli olay alanları (kişisel verisiz)
                      |
                Kalıcı olay kuyruğu
                      |
               Kural bazlı süzgeç
                      |
               AI analiz (opsiyonel; sadece maskeli sentetik bağlam)
                      |
               Ayrı dal + test + PR
                      |
                 Zeynep incelemesi
                      |
          Kritik değişiklikte insan onayı
```

- AI analizi kapalı, hata verisi toplanamaz veya BKÜ kaynağı kullanılamaz olduğunda reçete/ruhsat gerektiren kritik işlem güvenli şekilde reddedilir ya da yetkili incelemesine yönlendirilir; uygunsuz ürün uygun sayılmaz.
- Codex kod ve test PR'larını ayrı dalda hazırlar. Grok ikinci değerlendirme seçeneğidir; kimliği ve erişimi doğrulanmadan otomatik yorum/atama yapılmaz.
- Canlıya otomatik yayın, sır açığa çıkarma, yetki genişletme ve veri tabanına AI doğrudan yazma kapalı tutulur.

## D. İlk güvenli test senaryoları (gelecekte, yalnız test verisiyle)

- Farklı bayinin reçetesi ve stok kaydına GET/PATCH erişimi → reddedilmeli.
- Çift tıklama, aynı idempotency anahtarıyla istek tekrarı → yalnız tek hareket.
- Aynı stok kutusunu eşzamanlı iki çıkışta kullanma → en fazla biri başarılı.
- Reçete sahibinden farklı çiftçi onayı → reddedilmeli.
- Ruhsat durumu iptal/eksik, doğrulama tarihi geçmiş ya da BKÜ kaynağı çelişkili → otomatik uygun sayılmamalı.
- Doz veya birim eksik/çelişkili → hesap yapılamamalı, uzman incelemesi.
- Bildirim alıcısı reçeteyle ilişkili değil → e-posta gönderimi reddedilmeli.
- Hata günlüğüne sahte TC/token/e-posta verisi konduğunda → kayıtta ve AI girdisinde bulunmamalı.
- AI servis dışı, kuyruk dolu, bütçe aşılmış → işlem ve kullanıcıya güvenli Türkçe hata; otomatik yayın yok.
- CI testi başarısız veya hiç koşmamış → birleşme/yayın engeli (depo koruma ayarları ayrıca etkinleştirilmeli).

## E. Zeynep için inceleme ve sonraki teslim

1. Bu envanteri PR #2–#4 ve gerçek Wix/Cloudflare ayarlarıyla karşılaştır. Doğrulanmayan her öğeyi **Bilinmiyor** işaretle.
2. API ve veri saklama için Wix Velo backend mi yoksa ayrı sunucu mu tercih edilecek? Yetki, tenant ve hareket defterinin tek sorumlusu belirlensin; iki paralel hakikat kaynağı oluşmasın.
3. “Stok düşümü reçete oluşturulunca mı, çiftçi onaylayınca mı?” iş kuralı tek karar kaydında netleşsin; rezervasyon ve fizikî çıkış ayrı durumlar olsun.
4. Güvenli alan şeması, doğrulama hataları ve pilot izolasyon testlerini önce geliştir. Gerçek kişi verisini kullanma.
5. Her bulgu için dosya/PR referansı, risk, önerilen çözüm, test ve geri alma yöntemini yaz.

**Durum sonucu:** AI-01 teknik envanter ilk taslak olarak hazırlanmıştır; Zeynep incelemesi, gerçek sunucu/Wix doğrulaması ve mimari karar bekliyor. Bu belge AI-01'in tamamlandığı anlamına gelmez.
