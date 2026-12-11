# TarımPusula B-Reçete Pro — 2026–2027 Yol Haritası

**Durum:** Taslak / teknik değerlendirmeye açık  
**Hedef:** Zirai ilaç bayilerine satılabilir operasyon yazılımı ve resmî izin sonrasında entegre edilebilir mimari.  
**Önemli:** Bu belge uygulanmış özellikleri değil, planlanan gereksinimleri anlatır. Bakanlık entegrasyonu ve API erişimi doğrulanmamıştır.

## 1. Ürün hedefi
- Bayi Pro: barkod, parti, stok hareketi, son kullanma tarihi, cari hesap ve operasyonel raporlar.
- Çiftçi Portalı: kullanıcının yetkili olduğu işlemlerin durumu ve bildirimler.
- TMK AI: kaynak gösteren belge arama, veri tutarsızlığı kontrolü ve rapor açıklama. Resmî uzman kararlarının yerine geçmez.
- Resmî Entegrasyon Adaptörü: varsayılan kapalı; yalnızca yazılı izin, teknik sözleşme ve güvenlik koşulları sağlandığında çalışır.

## 2. Mimari kararlar
- Web: Next.js + TypeScript; Backend: NestJS (modüler monolit).
- Veri: PostgreSQL, bayi bazlı tenant_id ve sunucu tarafı yetkilendirme; hassas tablo ve sorgularda row-level security değerlendirmesi.
- Kuyruk: Redis/BullMQ; belgeler: özel S3 uyumlu depolama.
- İzleme: OpenTelemetry, merkezi log, hata alarmı.
- Dağıtım: Docker ve CI/CD; test, staging, production ayrımı.
- Her API çağrısında tenant ve rol kontrolü. Kişisel veriler için asgari veri ilkesi.
- Haricî sistem adaptörleri sözleşme tabanlı, mock/test verisiyle sınanabilir ve başarısızlıkta güvenli kapanır.

## 3. Çekirdek veri modeli (taslak)
- tenants, users, roles, memberships
- customers, customer_consents, notifications
- catalog_products, catalog_sources, catalog_versions, verification_reviews
- stock_lots, barcode_identifiers, stock_movements, stock_adjustments
- sales_documents, accounts, payments
- workflow_cases, workflow_events, integration_consents, integration_jobs
- audit_events, access_logs, data_retention_policies

Temel prensipler: denetlenebilir hareket defteri; idempotent stok hareketi; silinmeyen geçmiş; çakışan kayıtların işaretlenmesi; kaynak ve sürüm bilgisi.

## 4. Mevcut katalog yaklaşımı
Önceden bahsedilen 5.585 satırlık liste yalnızca başlangıç ham veri olarak değerlendirilmelidir. Gerçek kayıt sayısı, mükerrerler, ruhsat geçerliliği ve güncellik ayrıca doğrulanmalıdır. Resmî kaynaktan teyitsiz bilgi otomatik olarak onaylanmış sayılmaz. AI kesin olmayan bilgileri tahminle doldurmaz. Bu ürün, doz ya da kimyasal kullanım önerisi değil; kayıt, kaynak ve uyumluluk inceleme aracı olarak tasarlanacaktır.

## 5. Aşamalar ve kabul kriterleri

### Ay 1–2 — Temel sistem
- [ ] Depo envanteri ve mevcut mimari analizi
- [ ] Kullanıcı/rol ve tenant izolasyonu
- [ ] Stok lotları, barkod tanımları, hareket defteri
- [ ] Test ve üretim yapılandırma ayrımı
**Kabul:** iki bayi birbirinin verisine erişemez; stok hareketleri işlem geçmişinden yeniden hesaplanabilir.

### Ay 3–4 — Katalog ve doğrulama
- [ ] Kaynak metaverisi, ruhsat bağlantıları, sürümleme
- [ ] Mükerrer ve çelişki kontrolleri
- [ ] İnsan inceleme kuyruğu
**Kabul:** her doğrulanmış alanın kaynağı ve doğrulama tarihi izlenebilir.

### Ay 5–6 — Portal ve AI
- [ ] Yetkili kullanıcıya işlem durumu görünümü
- [ ] Bildirim ve denetim kaydı
- [ ] Kaynaklı belge arama ve belirsizlik uyarıları
**Kabul:** AI cevabı kaynağa bağlanır; yetkisiz kayda erişim engellenir.

### Ay 7–8 — Pilot
- [ ] 5 gönüllü bayi, 30 gün, 100+ örnek/test işlem hedefi
- [ ] Kullanılabilirlik, geri yükleme ve güvenlik testleri
- [ ] Hata ve destek süreçlerinin ölçülmesi
**Kabul:** kritik açık yok; en az 3 bayiden ücretli kullanım ilgisi; gerçek kişisel veri yalnızca gerekli hukuki koşullarda.

### Ay 9–10 — Resmî entegrasyon hazırlığı
- [ ] Bakanlıkla teknik/hukuki görüşmeler
- [ ] API yetkileri ve veri işleme şartlarının doğrulanması
- [ ] Onay varsa sandbox/test bağlantısı
**Kabul:** izin verilmedikçe gerçek resmî sisteme otomatik veri yazılmaz/okunmaz.

### Ay 11–12 — Ticarileşme
- [ ] Abonelik ve faturalandırma süreçleri
- [ ] Destek, SLA, eğitim ve sürüm yönetimi
- [ ] Çok bayili yük/perf testleri
**Kabul:** çalışır müşteri kabulü, ödeme akışı, ölçülebilir destek süreçleri.

## 6. İlk 30 gün sprint planı
**Hafta 1:** Depo ve mimari envanter; veri modeli; erişim katmanı; CI testleri.  
**Hafta 2:** Stok kartı, barkod, lot, giriş-çıkış ve geçmiş ekranları.  
**Hafta 3:** Katalog içe alma, kaynak/versiyon alanları ve kontrol kuyruğu.  
**Hafta 4:** Demo, yetki testleri, pilot görüşme ve resmî teknik dosya.

## 7. Ticarileşme hipotezleri
- Başlangıç: 999 TL/ay/bayi; Pro: 1.999 TL/ay/bayi; Kurumsal: teklif.
- Bu fiyatlar doğrulanmamış pazar test hipotezidir; KDV ve sözleşme koşulları satış öncesi netleştirilecek.
- İlk prototip için 25.000 TL sınırı hedeflenir; bu bütçe tam üretim yazılımı, uzman geliştirme ve kapsamlı güvenlik denetimini karşılamaz.
- İlk metrikler: aktif bayi, barkod işlemi doğruluğu, stok mutabakatı, rapor hazırlama süresi, ücretli dönüşüm, churn.

## 8. Risk kaydı
| Risk | Etki | Azaltım |
|---|---|---|
| Resmî API izni çıkmaması | Yüksek | Entegrasyonsuz çalışan çekirdek |
| Bayiler arası veri sızıntısı | Kritik | Tenant izolasyonu, RLS değerlendirmesi, test, denetim |
| Güncel olmayan katalog | Yüksek | Kaynak/sürüm/doğrulama iş akışı |
| AI yanlış kesinlik | Yüksek | Kaynak gösterme, güven sınırı, insan onayı |
| Müşteri talebinin zayıf kalması | Yüksek | 5 bayi pilotu ve fiyat testi |
| Bütçe aşımı | Orta | Sprint kapıları ve kapsam kontrolü |

## 9. Değerlendirme toplantısında cevaplanacak sorular
1. Depoda hangi modüller bugün gerçekten çalışıyor?
2. Kimlik doğrulama ve tenant izolasyonu mevcut mu?
3. Stok hareketleri geri alınabilir ve denetlenebilir mi?
4. Katalog verisinin kaynağı ve sürümü tutuluyor mu?
5. İzinli entegrasyon gerektiren ekranlar hangileri?
6. Pilot için teknik ve hukuki ön koşullar neler?
7. İlk satış için hangi üç fonksiyon vazgeçilmez?

## 10. Yayına alma kapıları
- [ ] CI testleri başarılı
- [ ] Tenant izolasyonu kanıtlandı
- [ ] Kişisel veri envanteri ve aydınlatma süreçleri değerlendirildi
- [ ] Yedekten dönüş test edildi
- [ ] Kritik güvenlik bulguları kapatıldı
- [ ] Yetkilendirme ve faaliyet sınırları hukuken kontrol edildi
- [ ] Gerçek sistem bağlantıları için yazılı izin alındı
