# cukurovadefteri.com: 9 Aralık 2026 YouTube video güncellemesi

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri. Saatler Avrupa/Istanbul.

## Öncesi
- Dağıtım: 59402517-eb4c-4468-9bda-e05bf7588db1
- Sürüm: e544eef9-89ac-4c03-b973-f5bc558cf510 (yüzde 100)
- Oluşturma: 2026-12-09T06:39:24.642118Z (09:39 Europe/Istanbul)
- icerik.json yedeği: once/haber/icerik.json (988450 bayt, 184 yazı)

## Sonrası
- Dağıtım: 738ce3f3-97e8-4599-a6ae-482a5f154d4b
- Sürüm: 6c7e955b-9948-4b56-bb39-43892a2ab831 (yüzde 100)
- Mesaj: YouTube: 4 yeni short Ciftci sorunlari sekmesine eklendi
- Oluşturma: 2026-12-09T17:04:34.50399Z (20:04 Europe/Istanbul)
- icerik.json: sonra/haber/icerik.json (989253 bayt, 184 yazı)
- Bağlamalar korundu: BREVO_API_KEY (secret_text), DB (d1), GORSEL (kv_namespace). Posta dışa aktarımı duruyor. Yalnız /haber/icerik.json içindeki Çiftçi sorunları listesinin başına 4 short eklendi.

## Eklenen videolar
- TTGKg8aLKRQ (shorts): Tarsus, Mersin, Adana Tarım ve Hayvancılık Hava Durumu (6 Aralık 2026) | 4–6°C Soğuma, Rüzgâr ve Don. Sekme: Çiftçi sorunları
- HC45E-VMQqU (shorts): Buğday, Mısır, Arpa, Soya ve Pamuk Borsa Fiyatları (Aralık 2026) | Çukurova Defteri. Sekme: Çiftçi sorunları
- d8PAr9X_0iU (shorts): Tarsus, Mersin, Adana Hava Durumu (5 Aralık 2026) | Gece Soğuması, Don ve Pazar Sağanağı Uyarısı. Sekme: Çiftçi sorunları
- 4wFt7dzQVVY (shorts): Mersin, Adana ve Antalya Hal Fiyatları (4–6 Aralık 2026) | Sebze ve Meyve Toptan Listesi. Sekme: Çiftçi sorunları

Bu dört short dizi bölümü değil. Hava, borsa ve hal bülteni oldukları için en yakın sekme olan Çiftçi sorunları seçildi. Öne çıkan videolar listesine eklenmedi.

Doğrulama: canlı icerik.json yeni kimlikleri gösteriyor, yazı sayısı 184, ana sayfada Çiftçi sorunları sekmesi 19 video, konsolda sayfa hatası yok.

## Geri alma
1. Panel: Workers > cukurovadefteri > Deployments > sürüm e544eef9-89ac-4c03-b973-f5bc558cf510 > Rollback.
2. API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments gövde {"strategy":"percentage","versions":[{"version_id":"e544eef9-89ac-4c03-b973-f5bc558cf510","percentage":100}]}.

Yalnız bu işi geri almak, sonradan yapılan başka dağıtımları da siler. Önce GET .../deployments ile canlı sürümü kontrol edin.
