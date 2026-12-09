---
konu_no: 19
kaynak_yazi_id: 2026-12-09-akilli-tarla-narenciye-meyve-sayimi
yazan: ChatGPT
kontrol_eden:
durum: taslak
tarih: 2026-12-09
---

# Araştırma notu — Narenciyede kamera ile meyve sayımı

## Araştırma sorusu

Çukurova'da düşük maliyetli telefon videosu ve görüntü işleme, hasat öncesi rekolte planını iyileştirebilir mi? Yanıt ancak görünür meyve sayımı gerçek hasat adedi ve kilogramıyla kalibre edilirse ölçülebilir.

## Birincil örnekler

| Bölge | Örnek | Ölçek / sonuç | Çukurova dersi |
|---|---|---|---|
| Avrupa — İspanya | AB CAP destekli 2022–2024 operasyon grubu | Mobil uygulama, traktörde iki kamera, drone ve Sentinel-2; 50.000+ etiketli görüntü. Görünür meyvede %80–85; görünür kısım gerçek toplamın %60–70'i | Tek görüntü toplam ürünü vermez; çeşit ve sezon düzeltmesi gerekir |
| Kuzey Amerika — Florida, ABD | USDA-ARS CitDet | 579 görüntü, 60 çeşit, 44.233 kutu; 187 ağaçta saha verisi | Işık, olgunluk, küçük ve örtülü meyve çeşitliliği veri setine girmeli |
| Güney Amerika — Brezilya | Fundecitrus bağlantılı telefon-video hattı | İki sıra yüzünden video; 1.139 ağaçlık gerçek sayım ile regresyon doğrulaması | Ucuz telefon çekimi mümkün; rüzgâr, komşu ağaç ve tekrar sayım kontrol edilmeli |
| Güney Afrika — Eastern Cape | Rhodes University yüksek çözünürlüklü drone/uydu araştırması | Narenciye bahçesinde girdi yönetimi ve ağaç sağlığı haritalama | Sayım verisi sağlık ve alan katmanıyla birleştirilebilir; bu çalışma doğrudan meyve sayımı kanıtı değildir |
| Asya — Çin | Guangdong, 99 Orah ağacı | RGB + multispektral + yükseklik; bildirilen en iyi ortalama doğruluk %91,06, R² 0,8297 | İleri aşamada multispektral veri denenebilir; 99 ağaç genelleme için sınırlı |
| Asya — Güney Kore | Jeju, 21 ağaç / 84 görüntü | Renk ve segmentasyonla sayım; insan sayımıyla R² 0,93 | Olgun turuncu meyvede basit yöntem başlangıç kıyası olabilir |

## Çukurova pilotu

1. Aynı çeşit ve yaş grubunda 10–20 dönüm, 100 ağaç; parsel içinde tabakalı örnekleme.
2. Her ağaca kalıcı kimlik; sıra, çeşit, tarih ve konum kaydı.
3. Sabah veya bulutlu saatte, iki cepheden, sabit hız/yükseklikle telefon videosu.
4. 20 ağaçta elle sayım; tüm 100 ağaçta hasat kilogramı, seçilmişlerde adet ve boy sınıfı.
5. Eğitim/doğrulama ayrımı parsel veya sıra bazında yapılmalı; aynı ağacın kareleri iki gruba da düşmemeli.
6. Rapor: ortalama mutlak yüzde hata, ağaç başı süre, başarısız çekim oranı ve sezon başına maliyet.
7. Eşik: ilk sezon için toplam kilogramda en çok %15 hata hedefi; aşılırsa yaygınlaştırma yok, veri/çekim protokolü düzeltilir.

## Altyapı ve yatırım sırası

- Aşama 1: mevcut telefon, gimbal, yedekleme, açık kaynak etiketleme ve GPU erişimi.
- Aşama 2: traktöre iki RGB kamera, kontrollü ışık, konum verisi, kenar bilgisayarı.
- Aşama 3: yalnız ekonomik katkı doğrulanırsa drone/multispektral görüntü.
- Maliyet kalemleri teklif alınmadan rakamlandırılmamalı: cihaz, yazılım, etiketleme işçiliği, saha doğrulaması, bakım ve veri saklama.
- Kooperatif/üretici birliği ortak ekipman ve hizmet modeli, küçük üreticinin tek başına yatırımından daha uygun olabilir.

## Güncel resmî destek notu

Tebliğ 2026/9; dijitalleşme, IoT, yapay zekâlı karar desteği, üretim izleme, robotik ve görüntü işlemeyi kapsıyor. 2026 çağrısının duyurulan son başvuru tarihi 12 Haziran 2026 olduğundan 9 Aralık 2026 itibarıyla kapalıdır. Yeni çağrı veya süre uzatımı resmî rehber görülmeden açık kabul edilmemeli. Hazırlanacak proje dosyası; kırsal konum, kayıt sistemi uygunluğu, teklif/proforma, teknik şartname, veri yönetim planı ve ölçülebilir çıktı içermelidir.

## Bilinçlendirme

- “Kamera tüm meyveyi görür” yerine görünürlük ve hata payı anlatılmalı.
- Üreticiye tahmin aralığı gösterilmeli; tek sayı kesin sonuç gibi sunulmamalı.
- Ham görüntü mülkiyeti, erişim ve silme süresi yazılı olmalı.
- Bir saha günü: doğru/yanlış çekim, elle doğrulama, panel okuma.
- İki sezon bağımsız doğrulama olmadan ticari karar otomatikleştirilmemeli.

## Kaynak bağlantıları

- https://eu-cap-network.ec.europa.eu/projects/use-new-technologies-correct-estimation-capacity-citrus-fruits_en
- https://arxiv.org/abs/2309.05645
- https://arxiv.org/abs/2312.16724
- https://researchrepository.ru.ac.za/items/e142b247-046c-485d-954b-6e49eac332bf
- https://tsg.swu.edu.cn/zgnfgs/ch/reader/view_abstract.aspx?file_no=20250228&flag=1&journal_id=zgnfgs
- https://doi.org/10.1016/j.compag.2017.05.019
- https://van.tarimorman.gov.tr/Belgeler/Formlar/TEBL%C4%B0%C4%9E.pdf
- https://corum.tarimorman.gov.tr/Sayfalar/Detay.aspx?UrlSuffix=483

## Sınırlar

Yaprak örtüsü, rüzgâr, güneş parlaması, meyve rengi, komşu ağaç ve tekrar sayım başlıca hata kaynaklarıdır. Dış araştırma sonuçları Çukurova başarısı olarak aktarılmamalıdır.
