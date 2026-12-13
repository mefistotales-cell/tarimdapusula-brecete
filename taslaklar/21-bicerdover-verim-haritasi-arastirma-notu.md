---
konu: "21"
kaynak_yazi_id: 2026-12-13-akilli-tarla-bicerdover-verim-haritasi
yazan: ChatGPT
kontrol_eden:
durum: taslak
---

# 21 · Araştırma notu · Mısırda biçerdöver verim haritası

**İnceleme tarihi:** 13 Aralık 2026, İstanbul. **Kapsam:** Danelik mısırda ölçüm doğruluğu ve kooperatif hizmet modeli. Harita, tane kaybını ya da verim farkının nedenini doğrudan ölçmez.

## İlk elden kaynaklar ne gösteriyor?

| Bölge | Örnek ve kanıt | Çukurova için sınır |
| --- | --- | --- |
| Kuzey Amerika | Iowa State yayım ekibi, farklı ürün akışlarında kantarla tartılmış yükler üzerinden çok noktalı kalibrasyonu tarif ediyor. Tane nemi değişince sensör tepkisinin değişebileceğini belirtiyor. [Iowa State University Extension · Biçerdöver verim monitörünün kalibrasyonu](https://crops.extension.iastate.edu/post/tips-calibrating-your-combines-yield-monitor) | Kalibrasyon yükünün boyutu ve kontrol sıklığı makineye ve hasat koşullarına bağlı. Iowa’daki nem eşikleri yerel kabul kriteri olarak alınmadı. |
| Avrupa | ADAS'ın AB NUTRI-CHECK ağı için hazırladığı saha notu, gerçek hasat alanı, kantar ve tane nemini birlikte kullanıyor. [EU CAP Network / ADAS · Tahıl veriminin doğru ölçülmesi](https://eu-cap-network.ec.europa.eu/projects/practice-abstracts/accurately-measuring-yield-grain-crops_en) | Aynı referans neme ve tanımlı hasat alanına çevrilmemiş iki verim değeri doğrudan kıyaslanamaz. |
| Güney Amerika | Brezilya Embrapa’nın teknik kılavuzu tartım, kesim yüksekliği, etkin tabla genişliği ve neme göre kontrol adımlarını tarif ediyor. [Embrapa · Tahıllarda verim haritası oluşturma teknik kılavuzu](https://www.infoteca.cnptia.embrapa.br/bitstream/doc/569192/1/doc126.pdf) | Kılavuzdaki tartım ve hata değerleri eski ekipman örneklerine ait. Ürün performans garantisi olarak kullanılmadı. |
| Güney Afrika | Truter ve ekibi dört büyük mısır bölgesinde 2020/21 ile 2023/24 arasındaki 19 saha-yılına ait ekim ve hasat monitörü kayıtlarını alt parsellere ayırarak ekim sıklığı stratejilerini karşılaştırdı. [Truter ve diğerleri · Güney Afrika mısır tarla denemeleri](https://link.springer.com/article/10.1007/s11119-026-10335-8) | Saha-yılı, aynı lokasyonda başka bir sezonda yapılan ölçümü de kapsayabilir. Çalışma yerel koşulların rolünü gösterir. Başka bölgede verim artışı garantisi vermez. |
| Asya | JIRCAS’ta yayımlanan Japon çeltik deneyinde optik algılayıcı ve yük hücresi birlikte kullanıldı. Kesim ile ölçüm konumu arasındaki fark deneyle ele alındı. [Chosa ve diğerleri · JIRCAS, çeltik biçerdöverinde verim izleme](https://www.jircas.go.jp/en/publication/jarq/40/1/37) | Çeltik düzeni ve makine geometrisi farklı. Yerel mısır ayarı ancak kullanılan makineyle sınanabilir. |

## Türkiye’de altyapı ve tedarik

Uyumlu makine, ürün akış ve nem sensörü, GNSS alıcısı, tabla konumu kaydı, kantar, bağımsız nem ölçer ve dışa aktarılabilir veri gerekir. İlk keşifte model, yazılım, servis erişimi, yük ayrıştırma, kantar fişi ve yanlış parsel birleştirmesini önleyen kayıt düzeni teyit edilir. İnternet kesilse de ham haritayı kaydedebilen ve teslim edebilen bir sistem pilot için elverişlidir. Tarla sınırı, kesim genişliği ve hassas yük tartımı bilgisini donanım teklifine dahil edin. İşi operatör ve ölçüm sorumlusu arasında paylaştırın.

### Örnek pilot · Gelecek mısır hasadı, Adana veya Tarsus

- **Hazırlık.** Aynı makineyle iki parsel ve bir kooperatif seçin. Tarla izni, veri paylaşımı, hizmet kapsamı ve ortak nem esası baştan yazılsın. Harita paylaşılırsa konumlar üreticinin izniyle gösterilsin.
- **Kalibrasyon.** İlk parselde, makine kılavuzuna göre kalibrasyon yüklerini ayırın. Model çok noktalı ölçüm istiyorsa farklı tane akışlarını kapsayın. Makine ve bağımsız nem ölçerin değerlerini, yük kimliğini ve tartım fişini eşleyin.
- **Bağımsız kontrol.** Kalibrasyonda kullanılmayan yükleri tartın. Aynı nem esasına getirilmiş kütle için bağıl hata (%) = 100 × (ekran − kantar) / kantar. Yükler arası işaretli farkı ve mutlak farkı ayrı raporlayın. Örnek olarak kalibrasyon dışı yüklerde yüzde 5 mutlak fark, ekipçe önceden tartışılacak bir pilot hedefidir. Sapma görülürse yükü kayıttan atmadan inceleyin ve gerekirse yeniden kalibre edin.
- **Harita kontrolü.** İkinci parselde kalibrasyon ayarını ve nem koşullarını kayıtla. Dönüş, boş geçiş, kısmi tabla, gecikme ve konum kaymasını işaretle. Ham ve filtrelenmiş kopyaları sakla. Toplamın uyumlu olması piksel veya dar şerit doğruluğunu kanıtlamaz. Yük harita eşleşmelerini ve yerinde gözlemleri ayrıca incele.
- **Değerlendirme.** Rapora ölçülen dekarı, dekara hizmet maliyetini, tartı ve temizlik için eklenen kişi saatini, veri kapsamını ve yinelenebilirliği yazın. Düşük şeridin nedenini araştırmak için sulama ve toprak gözlemi ekleyin. Girdi dozunu değiştirmek için sonraki sezonda eşleştirilmiş şerit denemesi tasarlayın.

**Yatırım hesabı.** Hizmet teklifi, kantar, operatör ve harita analizi giderlerinin toplamını doğrulanmış dekara bölün. Satın alma senaryosuna yıllık sermaye maliyeti, bakım, yazılım, veri teslimi, servis/duruş ve eğitim ekleyin. Tedarikçi fiyatları ve doğrulanmış yerel tasarruf yok. Pilot bütçesi için iki yazılı teklif ve hibesiz maliyet tablosu esas alınabilir.

**Bilinçlendirme.** Kooperatif uygulama gününde aynı yük için ekran, kantar ve nem ölçeri yan yana göstersin. Üniversite veya il müdürlüğü, dönüşten doğan yapay şeridi ve yerinde gözlem gerektiren şeridi örneklerle anlatsın. Çiftçiye teslim edilen tek sayfalık fişte kullanılan nem esası, filtrelenen alan ve ham dosyanın nerede olduğu yer alsın.

**Resmî destek kontrolü.** KKYP’nin 2026/9 çerçevesi veri temelli üretim ve akıllı tarıma yer verir. Son başvuru 3 Temmuz 2026 saat 23.59’a uzatılmış, Adana’nın Kasım duyurusu başvurudan sonraki sözleşme aşamasını bildirmiştir. TKDK’nın M7 tarih değişikliği duyurusundaki kapsam açık alanda bitkisel üretimi hariç tutuyor. 13 Aralık taramasında bu donanıma uygun açık bir çağrı doğrulanamadı. Sonraki çağrıda bağımsız monitör, sonradan kurulum, hizmet alımı, kooperatif ve parsel koşulları ilgili il biriminden yazılı teyit edilebilir. [Tarım ve Orman Bakanlığı · Kırsal Kalkınma Yatırım Programı](https://kirsalkalkinma.tarimorman.gov.tr/destekler/kirsal-kalkinma-yatirim-programi) · [Rize İl Tarım ve Orman Müdürlüğü · KKYP süresi uzatma duyurusu](https://rize.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=351) · [Adana İl Tarım ve Orman Müdürlüğü · 2026 KKYP yedek liste ve sözleşme duyurusu](https://adana.tarimorman.gov.tr/Duyuru/773/Kirsal-Kalkinma-Destekleri-Kapsaminda-Tarima-Dayali-Yatirimlarin-Desteklenmesi-2026-Basvuru-Donemine-Ait-_teblig-No-2024_43_-Yedekte-Iken-Asile-Alinan-Yatirimcilara-Ait-Sonuclar-Aciklandi) · [TKDK · IPARD III M7 çağrı ilanı tarih değişikliği ve kapsamı](https://tkdk.gov.tr/Duyuru/ipard-iii-m7-ciftlik-faaliyetlerinin-cesitlendirilmesi-ve-is-gelistirme-tedbiri-cagri-ilani-tarihinde-degisiklik-yapilmasina-iliskin-duyuru-13179?lang=tr)
