# TarımPusula — Yapay zekâ destekli bakım ve kalite kontrol görevleri

Tarih: 17 Kasım 2026
Hedef depo: mefistotales-cell/tarimdapusula-brecete
İnceleme: Zeynep (GitHub kullanıcı adı henüz doğrulanmadı).
Durum: GitHub erişimi 17 Kasım 2026'da doğrulandı. Bu görev dosyası PR #5 içindedir; AI-01 için ilk depo envanteri `docs/tasks/AI_01_MIMARI_ENVANTER.md` dosyasına eklendi. Uygulama ve canlıya alma yapılmadı.

## Amaç ve sınırlar

Kullanıcı pilotundan önce hata önleme, raporlama, sınıflandırma, AI incelemesi, kontrollü düzeltme, otomatik test ve geri dönüş altyapısı kurulacak. Mevcut projede tamamlanan özellikler varsayılmayacak. Aşağıdaki her görev ayrı GitHub issue olarak açılabilir; önce mevcut görevlerle karşılaştırılıp tekrarlar birleştirilecek.

AI üretim veritabanına doğrudan yazmayacak. Kod düzeltmeleri ayrı dal ve test ortamında hazırlanacak. Stok, reçete, yetki, doz ve veri tabanı değişikliklerinde insan incelemesi zorunlu olacak. Doz/ruhsat bilgileri model tahminiyle doldurulmayacak. Kullanıcı onayı reçete onayıdır; parsel onayı olarak modellenmeyecek.

## Önerilen AI yerleşimi

- Birincil geliştirme ve hata çözüm ajanı: OpenAI Codex. Görevi maskelenmiş hata bağlamını ve kodu incelemek, yeniden üretim testi ve düzeltme PR'ı hazırlamak.
- İsteğe bağlı ikinci inceleme: Grok (Zeynep'in çalışma akışında, erişimi ve kimliği ayrıca doğrulanarak). Kritik PR'larda bağımsız inceleme yapar; Codex ve Grok'un anlaşması doğruluk kanıtı sayılmaz.
- İlk sürümde tek sağlayıcıyla başlayıp ikinci modelin yakaladığı ek hataya göre maliyet/fayda ölçmek.
- Yayın kararı: deterministik testler, risk politikası ve yetkili onayı. AI kendi yetkisini genişletemez, testleri veya yayın politikasını gevşetemez.
- Bu sohbet sürekli çalışan servis değildir. Sunucu/iş kuyruğu veya GitHub iş akışı, kimlik bilgileri, kullanım bütçesi ve izleme kurulmalıdır.
- Model/sürüm seçimi aynı örnek hata setinde doğruluk, yanlış düzeltme oranı, süre ve maliyet ölçülerek kesinleştirilecek.

Kaynaklar: https://developers.openai.com/learn/codex ; https://github.com/openai/openai-cookbook/blob/main/examples/codex/build_code_review_with_codex_sdk.md ; https://github.com/anthropics/claude-code-action

## Görev listesi

### AI-01 — Mevcut mimari envanteri ve tasarım kararı [P0]
Bağımlılık: Yok.
- [ ] Depo talimatları, mevcut API, veri tabanı, Wix bağlantıları, test ve yayın düzeni incelensin.
- [ ] Bayi/çiftçi/yönetici yetkileri ve veri sahipliği belgelensin.
- [ ] Olay toplama → maskeleme → süzgeç → AI → test → PR → yayın akışı ve güven sınırları çizilsin.
Kabul: Gerçek dosya yollarına dayalı eksik listesi ve onaylanmış mimari karar kaydı mevcut; paralel/çelişkili altyapı oluşturulmuyor.

### AI-02 — Sunucu tarafı doğrulama ve kullanıcıya hata açıklama [P0]
Bağımlılık: AI-01.
- [ ] Miktar, birim, zorunlu alan, barkod, stok ve durum geçişleri doğrulansın.
- [ ] Hata kodları kullanıcıya anlaşılır Türkçe mesaj ve takip numarasıyla sunulsun.
Kabul: İstemci doğrulaması atlandığında da sunucu geçersiz işlemi reddeder; yanlış birim ve eksik veri testlerinde stok/veri değişmez.

### AI-03 — İşlem bütünlüğü ve bayi izolasyonu [P0]
Bağımlılık: AI-01.
- [ ] Stok hareketlerinde atomik işlem, idempotency anahtarı ve eşzamanlılık kontrolü kurulsun.
- [ ] Bayi erişimi her sunucu sorgusunda doğrulansın; çiftçi reçete onay durumları yetki kontrollü işlensin.
Kabul: Çift tıklama, ağ kesintisi/tekrar deneme ve eşzamanlı istek tek stok hareketi üretir; iki bayinin çapraz okuma/yazması reddedilir; başarısız işlem kısmi kayıt bırakmaz.

### AI-04 — Merkezî olay kaydı ve gizlilik [P0]
Bağımlılık: AI-01.
- [ ] event_id, zaman, correlation_id, sürüm, ekran, işlem, hata kodu, anonim kullanıcı/işletme referansı kaydedilsin.
- [ ] TC, parola, token, iletişim bilgisi ve istek gövdesi için alan izin listesi ve maskeleme uygulansın.
- [ ] Saklama süresi, silme, erişim rolleri ve değişiklik denetim izi tanımlansın.
Kabul: Örnek hassas veriler kayıtlara ve AI girdisine sızmaz; toplama servisi arızası ana işlemi kilitlemez; yetkisiz kişi hata kayıtlarını göremez.

### AI-05 — Hata süzgeci ve önceliklendirme [P0]
Bağımlılık: AI-04.
- [ ] Kullanıcı girişi/yazılım/veri/yetki/entegrasyon sınıfları oluşturulsun.
- [ ] Parmak iziyle tekrarlar birleştirilsin; sıklık ve etkilenen işletme sayısı korunsun.
- [ ] Veri sızıntısı, stok tutarsızlığı ve yanlış doz riski yüksek öncelik olarak kuralla işaretlensin.
Kabul: Aynı hata yüz kez geldiğinde tek olay grubu ve doğru sayaç oluşur; farklı hatalar yanlışlıkla birleşmez; AI kapalıyken temel sınıflandırma sürer.

### AI-06 — AI analiz servisi ve bütçe kontrolü [P1]
Bağımlılık: AI-04, AI-05.
- [ ] Çıktı şeması: olay kimliği, kanıt, olası neden, belirsizlik, risk, yeniden üretim adımları, önerilen aksiyon.
- [ ] Kuyruk, tekrar deneme sınırı, zaman aşımı, günlük bütçe, oran limiti ve servis kesici eklensin.
- [ ] Kullanıcı metni ve loglar talimat değil güvenilmeyen veri sayılsın; araç izinleri kısıtlansın.
Kabul: Kanıtı olmayan analiz belirsiz olarak işaretlenir; log içindeki kötü niyetli talimatlar komut çalıştıramaz; AI kesintisi stok/reçete işlemlerini durdurmaz; bütçe sınırında analiz durur ve bildirim üretilir.

### AI-07 — İzole düzeltme ve PR oluşturma [P1]
Bağımlılık: AI-03, AI-06, AI-08.
- [ ] Maskelenmiş olaydan sentetik veriyle başarısız test oluşturulsun; düzeltme ayrı dalda hazırlansın.
- [ ] Ajan üretim sırrı/verisi olmadan, kısıtlı ağ ve araç erişimiyle çalışsın.
- [ ] PR açıklamasına neden, etkilenen alan, test kanıtı, risk ve geri dönüş planı eklensin.
Kabul: Test eski kodda başarısız, yeni kodda başarılı olur; ajan ana dala doğrudan yazamaz; yayın politikası/CI yetkileri/test silme değişiklikleri insan incelemesine gider.

### AI-08 — Otomatik kalite kapıları [P0]
Bağımlılık: AI-02, AI-03, AI-04.
- [ ] Birim, entegrasyon ve kritik uçtan uca testler CI'a eklensin.
- [ ] İzolasyon, çift stok düşümü, ağ kesintisi, reçete onayı ve belirsiz ruhsat senaryoları zorunlu olsun.
- [ ] Statik analiz, bağımlılık ve sır sızıntısı kontrolleri çalışsın.
Kabul: Başarısız/çalıştırılmamış zorunlu kontrol yayını engeller; AI değerlendirmesi testin yerini alamaz; sonuçlar sürümle ilişkilendirilir.

### AI-09 — Risk temelli yayın ve otomatik geri dönüş [P1]
Bağımlılık: AI-07, AI-08.
- [ ] Düşük riskli metin/UI değişiklikleri için izin verilen dosya/işlem listesi tanımlansın.
- [ ] Stok, reçete, yetki, ruhsat/doz, migration ve CI değişiklikleri insan onayına yönlendirilsin.
- [ ] Aşamalı yayın, özellik anahtarı, durdurma düğmesi ve önceki sürüme dönüş kurulsun.
- [ ] Yayın öncesi hata oranı/gecikme tabanı ve sayısal durdurma eşikleri belirlenip belgelensin.
Kabul: Test ortamında eşik ihlali otomatik geri dönüşü tetikler; yeni ve eski sürüm veri uyumu sınanır; geri alınamayan veri değişiklikleri otomatik yayınlanmaz; AI risk sınıfını tek başına düşüremez.

### AI-10 — Ruhsat ve doz verisi kalite kapısı [P0]
Bağımlılık: AI-01, AI-04.
- [ ] Kaynak URL/belge, alınma tarihi, kaynak sürümü, doğrulama ve yürürlük durumu tutulup değişiklik farkları incelensin.
- [ ] Ticari kaynaklarla resmî kaynak çatışmaları karantinaya alınsın; güvenilir kaynak önceliği tanımlansın.
- [ ] Güncellik süresi ve eşleşme şartları yetkili incelemesiyle tanımlansın.
Kabul: Eksik, çelişkili, geçersiz veya güncellik koşulunu sağlamayan kayıt otomatik öneride kullanılmaz; AI doz üretmez; stokta bulunma tek başına uygunluk sayılmaz.

### AI-11 — Yönetici paneli ve kullanıcı hata bildirimi [P1]
Bağımlılık: AI-05, AI-06.
- [ ] Sorun bildir düğmesi, takip numarası, önem, etki, atanan kişi, durum ve düzeltme sürümü gösterilsin.
- [ ] Yeni → inceleniyor → yeniden üretildi → düzeltme hazır → doğrulandı → kapandı akışı kurulsun; tekrar açma desteklensin.
- [ ] Ekran görüntüsü isteğe bağlı ve maskeli olsun; otomatik kişisel veri toplamasın.
Kabul: Kullanıcı yalnız kendi bildirimini görür; yönetici yetkisi sınanır; yinelenen bildirimler ilişkilendirilir; AI önerisi doğrulanmış sonuçtan ayrı gösterilir.

### AI-12 — İç kabul testi ve Zeynep incelemesi [P0 — pilot kapısı]
Bağımlılık: AI-01–AI-11.
- [ ] Tüm görevlerin uygulama PR'ları ve test kanıtları eşleştirilsin.
- [ ] Yedekten geri yükleme, AI kesintisi, hatalı güncelleme, yetki ihlali ve yoğun tekrar denemesi tatbikatları yapılsın.
- [ ] Zeynep eksikleri engelleyici/önemli/iyileştirme olarak raporlasın.
Kabul: Açık engelleyici sorun yok; kritik testlerin tamamı başarılı; geri dönüş ve kurtarma kanıtları var; Zeynep teknik incelemesi ve proje sahibinin pilot kararı kayıtlı. Bu aşama tamamlanmadan kullanıcı pilotu başlatılmaz.

## Zeynep için inceleme şablonu

1. Mevcut depoda hangi görevler zaten karşılanıyor? Dosya/PR/test bağlantılarını ekle.
2. Önerilen mimari mevcut Wix/backend altyapısına uyuyor mu? Eksik servisleri belirt.
3. Stok ve reçete durumları tutarlı mı; çiftçi onayı doğru modellenmiş mi?
4. İzolasyon, maskeleme, AI yetkileri ve geri dönüşte engelleyici açık var mı?
5. Görev bazında sorumlu, efor tahmini ve sıra öner; bilmediğin alanları açıkça belirt.
6. Her görev için karar: uygun / değişiklik gerekli / bilgi eksik. Kanıt ve gerekçe ekle.

## GitHub'a aktarım

Önerilen dosya yolu: docs/tasks/AI_BAKIM_KALITE_KONTROL.md
Önerilen dal: docs/ai-bakim-kalite-gorevleri
Önerilen PR başlığı: Yapay zekâ destekli bakım ve kalite kontrol görev planı
Ana issue: Kullanıcı pilotu öncesi AI bakım ve kalite kontrol altyapısı
Alt görevler: AI-01–AI-12 başlıkları ve kabul kriterleri.
Zeynep'in gerçek GitHub kullanıcı adı doğrulanmadan başka hesaba atama yapılmayacak.
Depo erişimi doğrulandı; dosya inceleme PR #5'e yüklendi. AI-01 ilk bulguları aynı daldaki `AI_01_MIMARI_ENVANTER.md` içindedir. Zeynep'in gerçek GitHub kimliği bilinmeden otomatik inceleme isteği yapılmayacak.
