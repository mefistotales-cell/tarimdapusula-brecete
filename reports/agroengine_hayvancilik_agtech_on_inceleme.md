# AgroEngine hayvancılık ve tarımsal teknoloji: ön inceleme raporu

10 Aralık 2026. Talimatın 2. bölümü (ön inceleme). Bakılan sürüm: AgroEngine `main` 9977098 (#253 ERA5-Land birleşmesi). Bu inceleme hiçbir dosyayı değiştirmedi.

## 1. Kısa sonuç

- Hayvancılık katmanı ve teknoloji (agtech) katmanı ana dalda var ve testleri geçiyor.
- Talimatın istediği altyapının çoğu kurulmuş: kayıt şeması, kanıt düzeyi, köken, ölçüm türü ayrımı ve maliyet hesabı. Yeni motor ya da yeni veritabanı açmaya gerek yok.
- En büyük boşluk **yem besin değeri kaydı**. Besin başına maliyet hesabı yazılmış ama besleyecek veri yok, bu yüzden hep "kanıt gerekli" diyor.
- İkinci boşluk entegrasyon: 30.460 hayvancılık kaydı `research.duckdb` içinde değil.
- Üçüncü boşluk teknoloji kartlarının kaynağı: 20 karttan 17'sinin kaynağı yeniden okunmadı, TRL'si "bilinmiyor".

## 2. Bakılan dosyalar

| Dosya | Ne var | Durum |
|---|---|---|
| AGENTS.md | Dal `ai/claude/<iş>`, yalnız PR, editör (Mustafa) birleştirir, force-push yok, `publish_enabled` hep false, "kaynaksız sayı yok". Yeni config için şema ve test. Her PR'da MODULES.md güncellenir. 14 Aralık 2026 13.50'ye kadar mevcut iş akışı dosyaları değişmez. | Kurallar bu çalışmaya da uygulanır |
| docs/HAYVANCILIK.md | Birinci dilim (9 Aralık 2026). Dört arşiv: FAOSTAT (CC BY 4.0), TÜİK, Ulusal Süt Konseyi (USK), TÜRKİYEM-BİR. Kayıt alanları, ölçüm türü (olcum / tahmin / model / hesap / dis_kurum / seri_kirilmasi), kanıt K1–K4, köken mantığı. | Ayrıntılı ve tutarlı |
| app/hayvancilik.py | Soru-kanıt katmanı, rapor, iki pilot (süt maliyeti, yem). İkisi de "kismi". | Çalışıyor |
| app/hayvancilik_hesap.py | Süt-yem paritesi, litre maliyeti, besin başına maliyet, birim dönüşümü. Eksik girdide sayı yazmıyor. Enerjinin yaş mı kuru madde mi temelinde olduğunu soruyor. | Hazır, veri bekliyor |
| app/economics.py | NPV, IRR, Monte Carlo. Parametre biçimi: değer, alt, üst, tür (ölçülmüş / varsayım), kaynak adresi. TRY/USD/EUR. | Teknoloji kartları buna bağlanabilir |
| app/agtech_records.py | Teknoloji kayıt şeması. Eksik ölçü "bilinmiyor" kalır. Köken: bağımsız saha / üretici beyanı / model / kurum kaydı. | Hazır |
| docs/agtech/BRIEF_KARSILASTIRMA.md | #238'in brief'le karşılaştırması. 17 bölümün 2'si "karşılandı", 14'ü "kısmi", 1'i "eksik" (sayısal hedefler). | Güncel |
| app/research_network.py | Okuma ve kanıt toplama planı. 14 konu (içinde livestock, feed, technology), 5 dilde arama terimi. Kendiliğinden web ya da yayın çağrısı yok. | Hazır |
| app/kayit.py | Kayıt tanımı ve hazine sayacı. Tekillik anahtarı: kaynak + il + ürün/tür + dönem + gösterge. Hayvancılık kaydını yalnız `research.duckdb` tablolarındaki konu adlarından sayıyor. | `datasets/hayvancilik` dosyasını okumuyor |
| config/knowledge_entries.json | 14 araştırma kaydı | Az |
| config/hayvancilik.json, config/hayvancilik_taksonomi.json | Arşiv ayarları ve konu taksonomisi | Şemalı |
| ROADMAP.md | Hayvancılık için 8 dilim. 1. dilim birleşti. 2. dilim Türkiye kurum arşivi, 7. dilim teknolojinin #238'e bağlanması, 8. dilim kalan 18 pilot. Hedef 500 konu, 300 nitelikli kaynak, 20 pilot. | Yem besin tablosu yol haritasında ayrı satır olarak yok |
| MODULES.md | hayvancilik, kayit, iklim_thi satırları güncel | Güncel |

## 3. Veri durumu

**datasets/hayvancilik/** (`kayitlar.jsonl`, `manifest.json`, `erisim.json`)

- 30.460 türetilmiş kayıt. Ham zip ve PDF depoda yok. SHA-256 manifestte duruyor.
- Köken dağılımı ağırlıkla FAOSTAT (model, tahmin, Tier 1) ve yedi ülkenin resmî kaynağı. TÜİK kökenli 2.656, GKGM 892.
- Yem fiyatı: USK aylık ortalama, 153 ay. Mısır silajı, yonca kuru otu, saman ve süt yemi için TL/kg. Son dönem 2026-09.
- Besin değeri (kuru madde, protein, enerji, NDF/ADF, mineral) kaydı **yok**.

**datasets/agtech/** (11 JSON dosyası)

- 20 pilot protokolü ve 10 proje fişi var.
- Bibliyografik aday 842, OpenAlex DOI 1.460, keşif satırı 108.
- Kaynağı yeniden okunmuş teknoloji kaynağı 5; hedef 300.
- Bilinen TRL 3 (pilot 13 akıllı yemleme, 14 robotik sağım, 15 sıcak stres).
- Ölçülmüş ekonomi alanı 2.

## 4. Testler

`pytest tests/test_hayvancilik.py tests/test_agtech.py tests/test_kayit_tanimi.py tests/test_config_schemas.py`: **88 testin hepsi geçti**. Hayvancılık 9, agtech 13, kayıt tanımı 13 test fonksiyonu; gerisi config şemaları.

## 5. Açık PR'lar (çakışma kontrolü)

| PR | Dal | Konu | Hayvancılık işiyle çakışma |
|---|---|---|---|
| #256 | ai/claude/il-urun-rehber-medas | 81 il ürün listesi (TAGEM–DSİ ETc ve TÜİK MEDAS) | Yok |
| #255 | ai/claude/et0-istasyon-sinamasi | ET₀ sınaması, kap buharlaşması | Yok |
| #254 | ai/claude/ekim-takvimi-tagem-dsi | Ekim takvimi | Yok |

Üçü de MODULES.md'ye satır ekliyor. Hayvancılık PR'ı da MODULES.md'ye dokunacağı için o dosyada satır düzeyinde birleştirme çakışması olabilir. İçerik çakışması yok.

## 6. Boşluklar ve önerilen sıra

| Sıra | Boşluk | Öneri | Talimat bölümü |
|---|---|---|---|
| 1 | Yem besin değeri kaydı yok, besin başına maliyet hep "kanıt gerekli" | Kaynaklı yem tablosu: kuru madde ile yaş temel ayrı, enerji sistemleri ayrı, n, aralık, yöntem, lisans. Mevcut `besin_maliyeti` ve USK fiyatına bağlanır. İlk dilim hazırlandı (`yem_besin_hazinesi.zip`, 3 makale, 381 kayıt). | §5 |
| 2 | Feedipedia, INRAE, CVB ağ izninde yok; NASEM ve DLG lisansı doğrulanmadı | İzin verilirse önce lisans okunur, sonra veri girilir | §5, §20 |
| 3 | Hayvancılık kayıtları `research.duckdb` içinde değil, hazine sayacı onları saymıyor | Mevcut veritabanına tablo olarak eklenir, kalıcı kimlik korunur; yeni veritabanı açılmaz | §17 |
| 4 | 17 teknoloji kartının kaynağı okunmadı, TRL bilinmiyor | Kaynak yeniden okunmadan TRL ya da maliyet yazılmaz. Okunanlar `kaynak_dogrulama.json` dosyasına işlenir | §10, §11 |
| 5 | Teknoloji ekonomisi boş | Ölçülmüş değer bulunan kartlar `app/economics.py` biçimiyle (değer, alt, üst, tür, kaynak) bağlanır | §11 |
| 6 | Türkiye kurum arşivi (ROADMAP 2. dilim) başlamadı | Erişim engeli olmayan kurumlardan başlanır | §6 |

## 7. Uyulacak sınırlar

- Ayrı dal ve ayrı PR; birleştirmeyi yalnız editör yapar. Otomatik yayın kapalı kalır.
- Çukurova Defteri sitesine, Cloudflare'e ya da Wix'e yazılmaz.
- Erişim engelleri (Cloudflare, reCAPTCHA) aşılmaz.
- Kaynaksız sayı, veteriner tedavi önerisi ya da doğrulanmamış yem reçetesi yok.
- Mevcut iş akışı dosyaları 14 Aralık 2026 13.50'ye kadar değişmez.
