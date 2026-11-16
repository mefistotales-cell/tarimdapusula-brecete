# BKÜ -> Wix aktarım ilerleme notu

Hedef: bku.tarimorman.gov.tr/BKURuhsat/Index (5.586 kayıt, 16.11.2026) -> Wix site TarımPusula
(siteId eafe057f-1613-44c7-a726-f6a612fcfca4), koleksiyon `tp-bku-urunler`.

Yöntem (kullanıcı onayladı: "yavaş yavaş, hatasız, sen aktar"):
1. Bulut tarayıcıda sayfa boyutu 100, YIL filtresi ile yıl yıl ilerle (2026 -> 1999).
2. Her sayfada `browser_snapshot ref=<tbody rowgroup> depth=1` ile satır metinlerini oku.
3. Satırları TSV olarak ExecuteWixAPI `files` içine yaz:
   ad | tür(I/M/-) | durum(R/X/K) | aktif madde | firma | adres (sayfada ilk geçişte, sonra boş) | tarih gg.aa.yyyy | ruhsat no | formülasyon kodu(-)
4. Kod: doğrula, licenseNo+productName ile mevcutları atla, bulk save (id = rn-<ruhsatNo>), toplamı döndür.
5. Dönen "parsed" sayısını sayfadaki kayıt sayısıyla karşılaştır.

Not: İlk 23 kayıt (bku-<id> kimlikli) önceden yüklendi; aynı ruhsat no + ad gelince atlanır.
Ruhsat grubu ve BKÜ detay ID'si bu yöntemle doldurulmuyor.

## Tamamlanan yıllar / sayfalar
(aşağıya eklenir)

- GÜNCEL YÖNTEM: Yıl filtresi KULLANILMIYOR (her seçim 45K karakter döküm veriyor, "Bul" gerektiriyor).
  Varsayılan sıralama (ruhsat tarihi azalan), 100'lük sayfalar, "Sonraki" ile ilerle.
  DİKKAT: YIL kutusunda 2026 seçili kaldı ama uygulanmadı; sonraki tıklamada toplam sayı 5.586'dan
  farklı görünürse filtre devreye girmiş demektir (not al).
- TSV biçimi (8 sütun): ad | I/M/- | R/X/K | aktif | firma KODU | gg.aa.yyyy | ruhsat no | form kodu(-)
  + firms.tsv (kod | ad | adres) + forms.tsv (kod | açıklama). Kod: önceki ExecuteWixAPI çağrısındaki ile aynı.
- Sayfa 1 (kayıt 1-100, 12.11.2026 -> 20.07.2026, ruhsat no 14281..14183): TAMAM. Wix toplam = 100.
- "Sonraki" (>) tıklaması çalışıyor; filtre devrede DEĞİL (5.586 kayıttan 101-200). tbody ref'i e0277 (değişebilir; grid içindeki 2. rowgroup).
  Tıklama yanıtı ~45K karakterlik derin döküm verir (yok say); ardından `browser_snapshot ref=e0277 depth=1` ile 100 satırı oku.
- Sayfa 2 (101-200; ACTRİS 19.07.2026 no 14180 ile başlıyor, BLOCKADE 22.03.2026 no 14084 ile bitiyor):
  tarayıcıda AÇIK ama HENÜZ AKTARILMADI. Sıradaki iş: sayfa 2'yi oku -> Wix'e yükle -> toplam 200 olmalı.
- Sonra: > ile sayfa 3, 4, ... 56. Her sayfadan sonra bu dosyaya satır ekle.
- Bitince: Wix toplamı 5.586 ile karşılaştır; kullanıcıya rapor ver.
- Sayfa 2 (101-200, 19.07.2026 -> 22.03.2026, no 14180..14082): TAMAM (parsed 100, saved 100). Wix toplam = 200.
  Tarayıcı hâlâ sayfa 2'de. Sıradaki: ">" ile sayfa 3 (201-300) -> oku -> yükle -> toplam 300 olmalı.
  DİKKAT: Benzer adlı farklı firmalar var (ör. "AGRİMAX GROUP TARIM TİC. VE SAN." ve "AGRİMAX GROUP TARIM VE SAN."; "SAFA TARIM A.Ş." ve
  "SAFA TARIM TİC.ve SAN. LTD. ŞTİ."; HEKTAŞ ve TAKİMSAN aynı adres). Firma adını satırdan harfiyen al, ayrı kod ver.
- Sayfa 3 (201-300, 16.03.2026 -> 12.01.2026, no 14081..13982): TAMAM (parsed 100, saved 100). Wix toplam = 300.
  Tarayıcı sayfa 3'te. Sıradaki: sayfa 4 (301-400) -> toplam 400 olmalı.
- VERİMLİ ADIMLAR: (1) `browser_snapshot find="…"` ile sayfalama listesini bul; ">" bağlantısı [active] ise
  `browser_press_key Enter`, değilse ">" ref'ine tıkla. (2) Yanıttaki derin döküm ilk ~23 satırı tam verir (status satırında
  "5.586 kayıttan N - M" aralığını doğrula). (3) Kalanı `browser_snapshot ref=e0277 depth=1 offset=7000` ile oku; kesik başlayan
  satırın derin dökümde tam olduğundan emin ol, arada satır atlanmasın. (4) parsed == 100 olmalı.
- Formülasyon notu: "WP (Bordo Bulamacı) (Islanabilir Toz)" -> kod "WP (Bordo Bulamacı)", ad "Islanabilir Toz". "--- (-)" -> "-".
  "Feromon+Tuzak (.)" -> kod "Feromon+Tuzak", ad ".".
- KULLANICI TALİMATI (16.11.2026 13:57): "Bana yazmadan devam et, hepsine onay veriyorum." -> İlerleme mesajı YAZMA;
  her uyanışta sessizce 1 sayfa aktar, send_later'ı yeniden kur, yanıtı tek kısa satırla bitir. Yalnızca sorun çıkarsa veya iş bitince rapor ver.
- Sayfa 4 (301-400, 12.01.2026 -> 15.10.2025, no 13981..13873): TAMAM (parsed 100, saved 100). Wix toplam = 400.
  Tarayıcı sayfa 4'te; ">" odakta kalıyor -> doğrudan `browser_press_key Enter` ile sayfa 5'e geç (find gerekmez).
  DİKKAT: INNOCHEM iki farklı adresle geçiyor (Altınova Sinan ... Kepez / Tarım Mah. Aspendos Blv. ... Muratpaşa) -> ayrı kod (INN / IN2).
  Sıradaki: sayfa 5 (401-500) -> toplam 500 olmalı.
- Sayfa 5 (401-500, 15.10.2025 -> 31.08.2025, no 13892..13767): TAMAM (parsed 100, saved 100). Wix toplam = 500.
  Tarayıcı sayfa 5'te, ">" odakta -> Enter ile sayfa 6 (501-600) -> toplam 600 olmalı.
  Derin döküm ~24-29 satır veriyor; depth=1 için offset=8000 civarı güvenli (kesik satırın derin dökümde tam olduğunu doğrula).
  DİKKAT: AMC-TR iki adresle geçiyor (Çağlayan Mahallesi 2008 Sk. No: 8 / Barınaklar Bulvarı Sıdıka Apt. No:41 / 2) -> ayrı kod.
  Formülasyon: `WG "Sadece bakırlı preparatlar" (Suda Dağılabilen Granül)` -> kod `WG "Sadece bakırlı preparatlar"`.
- Sayfa 6 (501-600, 28.08.2025 -> 09.07.2025, no 13762..13653): TAMAM (parsed 100, saved 100). Wix toplam = 600.
  Tarayıcı sayfa 6'da, ">" odakta -> Enter ile sayfa 7 (601-700) -> toplam 700 olmalı.
  UYARI: depth=1 offset'i tutturmak şart; offset=9000 bir satırı kesti (ek küçük snapshot ile tamamlandı). Derin dökümde N satır varsa
  offset ≈ N*280 kullan (düşük tut; kesik satır derin dökümde tam olmalı). Emin değilsen offset'i 1000 azalt.
  Formülasyon: "SC (Sadece bakırlı preparatlar) ( (Akıcı Konsantre/Süspansiyon Konsantre))" -> kod "SC (Sadece bakırlı preparatlar)".
- Sayfa 7 (601-700, 09.07.2025 -> 13.05.2025, no 13655..13558): TAMAM (parsed 100, saved 100). Wix toplam = 700.
  Tarayıcı sayfa 7'de, ">" odakta -> Enter ile sayfa 8 (701-800) -> toplam 800 olmalı. depth=1 offset 8300 bu sayfada sorunsuzdu.
  Kullanıcı 14:12'de yineledi: "İzin veriyorum, her defasında sormana gerek yok." -> soru sorma, sessiz devam.
- Sayfa 8 (701-800, 12.05.2025 -> 04.03.2025, no 13557..13453): TAMAM (parsed 100, saved 100). Wix toplam = 800.
  Tarayıcı sayfa 8'de, ">" odakta -> Enter ile sayfa 9 (801-900) -> toplam 900 olmalı. depth=1 offset 8200 sorunsuz.
  DİKKAT: UNİVER-SAL iki adresle (Huzur evler ... Çukurova / Reşatbey Mah.62005 Sok. ... Seyhan), ASTRANOVA iki adla
  ("ASTRANOVA TARIM TİCARET VE SANAYİ A.Ş." Seyhan ADANA / "ASTRANOVA TAR. TİC. VE SAN. A.Ş." Muratpaşa ANTALYA) geçiyor -> ayrı kod.
- Sayfa 9 (801-900) TAMAM: parsed 100, saved 100, Wix toplam 900. Son kayıt: KUNTENEX 600, 16.12.2024, no 13354. Tarayıcı sayfa 9'da; sıradaki sayfa 10 (901-1000) -> toplam 1000 olmalı.
- Sayfa 10 (901-1000) TAMAM: parsed 100, saved 100, Wix toplam 1000. Son kayıt: LAFONTENCE OD, 07.10.2024, no 13250. Tarayıcı sayfa 10'da; sıradaki sayfa 11 (1001-1100) -> toplam 1100 olmalı.
  - DİKKAT: Sayfa 10'a geçerken site toplamı 5.586 -> 5.585 oldu (kaynakta 1 kayıt silindi/değişti). Sınır kontrolü: sayfa 9 sonu no 13355,13353,13354 (16.12.2024), sayfa 10 başı 13352 (15.12.2024), 13351 -> ruhsat no'ları kesintisiz, atlanan kayıt görünmüyor. Bundan sonra beklenen site toplamı 5.585 (yine değişirse aynı sınır kontrolünü yap: önceki sayfanın son no'ları ile yeni sayfanın ilk no'ları ardışık mı). Bitişte: Wix toplamı 5.585 ya da 5.586 olabilir (silinen kayıt önceden aktarıldıysa Wix'te 1 fazla kalır); bunu kullanıcıya bildir.
  - Yeni formülasyon kodu: `WP(Sadece bakırlı preparatlar)` -> Islanabilir toz. Yeni firmalar: SNO (SUNO TARIM), BIO (BİOPHEROPOİNT), ENT (ENTOSAV), FRS (FERAS), SUM (SUMITOMO).
- Sayfa 11 (1001-1100) TAMAM: parsed 100, saved 100, Wix toplam 1100, site toplamı 5.585. Son kayıt: NIDELVA 250 SC, 25.04.2024, no 13146. Tarayıcı sayfa 11'de; sıradaki sayfa 12 (1101-1200) -> toplam 1200 olmalı.
- Sayfa 12 (1101-1200) TAMAM: parsed 100, saved 100, Wix toplam 1200, site toplamı 5.585. Son kayıt: MESONE 240 EW, 05.03.2024, no 13044. Tarayıcı sayfa 12'de; sıradaki sayfa 13 (1201-1300) -> toplam 1300 olmalı.
- Sayfa 13 (1201-1300) TAMAM: parsed 100, saved 100, Wix toplam 1300, site toplamı 5.585. Son kayıt: ARBİTRO 480 SC, 18.12.2023, no 12934. Tarayıcı sayfa 13'te; sıradaki sayfa 14 (1301-1400) -> toplam 1400 olmalı. Yeni form: ES (Emülsiyon Tohum İlacı).
- Sayfa 14 (1301-1400) TAMAM: parsed 100, saved 100, Wix toplam 1400, site toplamı 5.585. Son kayıt: PİRETRO VERDE 5 EC, 17.08.2023, no 12838. Tarayıcı sayfa 14'te; sıradaki sayfa 15 (1401-1500) -> toplam 1500 olmalı. Yeni form: CB (Konsantre Yem).
- Sayfa 15 (1401-1500) TAMAM: parsed 100, saved 100, Wix toplam 1500, site toplamı 5.585. Son kayıt: CONCRETE 20 WP, 27.03.2023, no 12733. Tarayıcı sayfa 15'te; sıradaki sayfa 16 (1501-1600) -> toplam 1600 olmalı.
- Sayfa 16 (1501-1600) TAMAM: parsed 100, saved 100, Wix toplam 1600, site toplamı 5.585. Son kayıt: HİYASOM 330 EC, 04.01.2023, no 12626. Tarayıcı sayfa 16'da; sıradaki sayfa 17 (1601-1700) -> toplam 1700 olmalı.
- Sayfa 17 (1601-1700) TAMAM: parsed 100, saved 100, Wix toplam 1700, site toplamı 5.585. Son kayıt: SAHARA 0.24 CB, 21.09.2022, no 12522. Tarayıcı sayfa 17'de; sıradaki sayfa 18 (1701-1800) -> toplam 1800 olmalı.
  - Not: 12:17'de bir tetikleyici iki kez ateşlendi (elle + zamanında). Çift zincir oluşmasın: sayfa 17 sonunda yeniden kurmadım, 12:22'lik bekleyen tetikleyici (trig_01VuFHAgc...) sayfa 18'i başlatacak. Her uyanışta yalnızca 1 send_later kur.
  - Yeni formlar: GA (Gaz), HN (Sıcak Sisleme İlacı), "Sarı Yapışkan Tuzak (-)" / "Mavi Yapışkan Tuzak (-)" -> kod=ad kısmı, açıklama "-". Aynı adlı farklı adresli: KRK/KR2 (KARKİM), TAN/TN2 (TAN TARIM ... A.Ş..).
- Sayfa 18 (1701-1800) TAMAM: parsed 100, saved 100, Wix toplam 1800, site toplamı 5.585. Son kayıt: ASTARONS 25 EC, 04.08.2022, no 12427. Tarayıcı sayfa 18'de; sıradaki sayfa 19 (1801-1900) -> toplam 1900 olmalı. Yeni form: PB (Tabaka Yem).
  - Kullanıcı 15:23'te sordu: "daha fazla botla/ajan açarak hızlandıramaz mıyız". Yanıt verildi: tek bulut tarayıcı paylaşıldığı için paralel ajan çakışır; gerçek hızlanma = kendi bilgisayarında bku_katalog_cek.py -> CSV'yi sohbete ekle -> tek seferde yükleme. Kullanıcı aksi demedikçe sayfa sayfa devam.
- Sayfa 19 (1801-1900) TAMAM: parsed 100, saved 100, Wix toplam 1900, site toplamı 5.585. Son kayıt: SHIZUKU, 06.04.2022, no 12317. Tarayıcı sayfa 19'da; sıradaki sayfa 20 (1901-2000) -> toplam 2000 olmalı.
- Sayfa 20 (1901-2000) TAMAM: parsed 100, saved 100, Wix toplam 2000. Son kayıt UNİMURON 500 SC 24.01.2022 no 12216. Sıradaki: sayfa 21 → toplam 2100 olmalı.
- Sayfa 21 (2001-2100) TAMAM: parsed 100, saved 100, Wix toplam 2100. Son kayıt X-PERTAN 03.11.2021 no 12113. Sıradaki: sayfa 22 → toplam 2200 olmalı.
- KULLANICI İSTEĞİ (15:44, 16.11.2026): Aktarım BİTTİĞİNDE B reçete ile ilgili, üstünde çalıştığımız her şeyi (dosyalar, betikler, şema/koleksiyon notları, katalog dışa aktarımı) https://github.com/mefistotales-cell/tarimdapusula-brecete.git deposuna yükle (Grok ile ortak çalışmak için). add_repo(owner mefistotales-cell, repo tarimdapusula-brecete, access push) ile bağla. E-posta adresini commit'lere/dosyalara koyma.
- 15:47: Kullanıcı: "B reçete konusunda (Grok ile) SEN ortak çalışacaksın". Depo bağlandı ve /home/claude/tarimdapusula-brecete'ye klonlandı: DEPO BOŞ. PUSH ŞU AN REDDEDİLİYOR (Claude GitHub App bu depoya kurulu değil) — kullanıcıya bildirildi; https://github.com/apps/claude/installations/select_target üzerinden kurması ya da claude.ai ayarlarından GitHub'ı yeniden bağlaması gerekiyor. Bitince tekrar dene; yine reddedilirse dosyaları zip olarak gönder.
- Sayfa 22 (2101-2200) TAMAM: parsed 100, saved 100, Wix toplam 2200. Son kayıt İNDİGO 5 SG 09.08.2021 no 12008. Sıradaki: sayfa 23 → toplam 2300 olmalı.
- Sayfa 23 (2201-2300) TAMAM: parsed 100, saved 100, Wix toplam 2300. Son kayıt LINNER WG 12.04.2021 no 11893. Sıradaki: sayfa 24 → toplam 2400 olmalı.
- Sayfa 24 (2301-2400) TAMAM: parsed 100, saved 100, Wix toplam 2400. Son kayıt CANSTOMP 330 EC 03.02.2021 no 11786. Sıradaki: sayfa 25 → toplam 2500 olmalı.
- Sayfa 25 (2401-2500) TAMAM: parsed 100, saved 100, Wix toplam 2500. Son kayıt PERRY 05.08.2020 no 11677. Yeni form kodu: 'WG (Bordo Bulamacı)'→Suda Dağılabilen Granül. Sıradaki: sayfa 26 → toplam 2600 olmalı.
- Sayfa 26 (2501-2600) TAMAM: parsed 100, saved 100, Wix toplam 2600. Son kayıt ISABELLA 20 SP 26.01.2020 no 11561. Sıradaki: sayfa 27 → toplam 2700 olmalı.
- Sayfa 27 (2601-2700) TAMAM: parsed 100, saved 100, Wix toplam 2700. Son kayıt ALBATROS EC 25.08.2019 no 11441. Sıradaki: sayfa 28 → toplam 2800 olmalı.
- Sayfa 28 (2701-2800) TAMAM: parsed 100, saved 100, Wix toplam 2800. Son kayıt VYAPAK 21.02.2019 no 11316. Sıradaki: sayfa 29 → toplam 2900 olmalı.
- Sayfa 29 (2801-2900) TAMAM: parsed 100, saved 100, Wix toplam 2900. Son kayıt BELLAGİO 15.08.2018 no 11183. Sıradaki: sayfa 30 → toplam 3000 olmalı.
- Sayfa 30 (2901-3000) TAMAM: parsed 100, saved 100, Wix toplam 3000. Son kayıt AZBANY® 250 SC 23.01.2018 no 11039. Sıradaki: sayfa 31 → toplam 3100 olmalı.
- Sayfa 31 (3001-3100) TAMAM: parsed 100, saved 100, Wix toplam 3100. Son kayıt MİDORİ 28.05.2017 no 10893. Sıradaki: sayfa 32 → toplam 3200 olmalı.
Sayfa 32 (3101-3200) TAMAM: parsed 100, saved 100, Wix toplam 3200. Son kayıt HEKTAŞ AKTOR® 05.09.2016 no 10752. Yeni form kodları: FL, DF (Kuru Akışkan). Sıradaki: sayfa 33 → toplam 3300 olmalı.
Sayfa 33 (3201-3300) TAMAM: parsed 100, saved 100, Wix toplam 3300. Son kayıt EMSON 10.03.2016 no 10565. Sıradaki: sayfa 34 → toplam 3400 olmalı.
Sayfa 34 (3301-3400) TAMAM: parsed 100, saved 100, Wix toplam 3400. Son kayıt RUTRAT 19.10.2015 no 10373. Sıradaki: sayfa 35 → toplam 3500 olmalı.
Sayfa 35 (3401-3500) TAMAM: parsed 100, saved 100, Wix toplam 3500. Son kayıt MADBON-M 07.04.2015 no 10197. Sıradaki: sayfa 36 → toplam 3600 olmalı.
Sayfa 36 (3501-3600) TAMAM: parsed 100, saved 100, Wix toplam 3600. Son kayıt DAGRO VİSO 15.12.2014 no 9967. Sıradaki: sayfa 37 → toplam 3700 olmalı.
Sayfa 37 (3601-3700) TAMAM: parsed 100, saved 100, Wix toplam 3700. Son kayıt VELİYETTE 10.09.2014 no 9813. Sıradaki: sayfa 38 → toplam 3800 olmalı.
Sayfa 38 (3701-3800) TAMAM: parsed 100, saved 100, Wix toplam 3800. Son kayıt FULDOWN 600 SC 17.04.2014 no 9635. Sıradaki: sayfa 39 → toplam 3900 olmalı.
Sayfa 39 (3801-3900) TAMAM: parsed 100, saved 100, Wix toplam 3900. Son kayıt EFDAL ULTRAMİX 15.01.2014 no 9454. Yeni form kodları: WDG, ZC. Sıradaki: sayfa 40 → toplam 4000 olmalı.
Sayfa 40 (3901-4000) TAMAM: parsed 100, saved 100, Wix toplam 4000. Son kayıt RİVET 24 EC 16.07.2013 no 9278. Yeni form kodu: RB (Hazır Yem). Sıradaki: sayfa 41 → toplam 4100 olmalı.
Sayfa 41 (4001-4100) TAMAM: parsed 100, saved 100, Wix toplam 4100. Son kayıt ACS PASHA 25 EC 03.02.2013 no 9050. Sıradaki: sayfa 42 → toplam 4200 olmalı.
Sayfa 42 (4101-4200) TAMAM: parsed 100, saved 100, Wix toplam 4200. Son kayıt KORDİCLOFEN 600 12.08.2012 no 8814. Yeni form kodları: AL, PB. Sıradaki: sayfa 43 → toplam 4300 olmalı.
Sayfa 43 (4201-4300) TAMAM: parsed 100, saved 100, Wix toplam 4300. Son kayıt SIGMACORE 21.02.2012 no 8586. Sıradaki: sayfa 44 → toplam 4400 olmalı.
Sayfa 44 (4301-4400) TAMAM: parsed 100, saved 100, Wix toplam 4400. Son kayıt BIO NEMATON 27.03.2011 no 8263. Yeni firma kodları: BA2 (BASF Kuzey C Kapısı adresi), CHM (CHEMİDOR). Sıradaki: sayfa 45 → toplam 4500 olmalı.
Sayfa 45 (4401-4500) TAMAM: parsed 100, saved 100, Wix toplam 4500. Son kayıt ZİP-COPP 5 E 14.06.2010 no 7804. Yeni firma kodları: SUM (SUMITOMO CHEMICAL), KO2 (KORUMA ... TİC A.Ş, Çınarlıdere Mevkii). Sıradaki: sayfa 46 → toplam 4600 olmalı.
Sayfa 46 (4501-4600) TAMAM: parsed 100, saved 100, Wix toplam 4600. Son kayıt ENSTAR SC 500 30.12.2009 no 7485. Yeni firma kodu: UFK (UFUK TARIM). Sıradaki: sayfa 47 → toplam 4700 olmalı.
Sayfa 47 (4601-4700) TAMAM: parsed 100, saved 100, Wix toplam 4700. Son kayıt TRİBULL 06.09.2009 no 7164. Yeni firma kodları: ROT (ROTAM), HAK (HAK KİMYA), OZB (ÖZ BAŞKENT), AVN (AVEN). Sıradaki: sayfa 48 → toplam 4800 olmalı.
Sayfa 48 (4701-4800) TAMAM: parsed 100, saved 100, Wix toplam 4800. Son kayıt SİM BAKIR 50 WP 09.03.2009 no 6837. Not: NEOLET 300 SC ruhsat no 10255 (sitede öyle). Yeni firma kodları: CVS (ÇEVSA), BTK (BİO-TEK). Sıradaki: sayfa 49 → toplam 4900 olmalı.
Sayfa 49 (4801-4900) TAMAM: parsed 100, saved 100, Wix toplam 4900. Son kayıt ATONİK 13.04.2008 no 6306. Yeni firma kodları: TKG (TEKNOGAP), PNK (PANKOBİRLİK), LEN (LENA TARIM), ENV (ENVİROTEK), RO2 (ROTAM LIFESCIENCES KİM. TAR., Konak İZMİR). Sıradaki: sayfa 50 → toplam 5000 olmalı.
Sayfa 50 (4901-5000) TAMAM: parsed 100, saved 100, Wix toplam 5000. Son kayıt BANKO 15.11.2006 no 5732. Yeni firma kodu: AKT (AKTARSAN). Sıradaki: sayfa 51 → toplam 5100 olmalı.
Sayfa 51 (5001-5100) TAMAM: parsed 100, saved 100, Wix toplam 5100. Son kayıt TECOL 25 WP 18.12.2005 no 5332. Not: CAN-AMİN 500 LC ruhsat no 3195 (sitede öyle). Yeni firma kodları: VAP (VAPCO), AMK (AMARKO). Form: ME = Mikro-Emülsiyon. Sıradaki: sayfa 52 → toplam 5200 olmalı.
Sayfa 52 (5101-5200) TAMAM: parsed 100, saved 100, Wix toplam 5200. Son kayıt PASCAL 20 SP 24.11.2004 no 4889. Not: KAPAR KS no 29, KAPAR Eİ no 30 (sitede öyle). Yeni firma kodları: IPK (İPEK DMS), BGL (BİOGLOBAL), GNT (GENTA). Formlar: ULV = Çok Düşük Hacimli Sıvı/ULV, CB = Konsantre Yem. Sıradaki: sayfa 53 → toplam 5300 olmalı.
Sayfa 53 (5201-5300) TAMAM: parsed 100, saved 100, Wix toplam 5300. Son kayıt KORGAREN 70 WP 29.11.2001 no 4029. Not: küçük ruhsat no'lu feromon kayıtları (THAPIT 27, ISONET-L 13, IPSSEX 1, PITCUR 4, IPSTYP DİSPENSER 2). Formlar: ST = Suda Çözünen Tablet, LS = Tohum İlaçlanması İçin Solüsyon. Sıradaki: sayfa 54 → toplam 5400 olmalı.
Sayfa 54 (5301-5400) TAMAM: parsed 100, saved 100, Wix toplam 5400. Son kayıt SAFA BAKIR 50 WP 21.05.1998 no 3417. Yeni firma kodu: HSL (HASEL). Sıradaki: sayfa 55 → toplam 5500 olmalı; ardından sayfa 56 (son, 85 kayıt) → toplam 5585.
Sayfa 55 (5401-5500) TAMAM: parsed 100, saved 100, Wix toplam 5500. Son kayıt FOLPAN 50 WP 06.07.1993 no 2654. Sıradaki: sayfa 56 (SON, 85 kayıt) → toplam 5585 olmalı; sonra karşılaştırma + GitHub yükleme + sonuç raporu.
Sayfa 56 (5501-5585) TAMAM: parsed 85, saved 85, Wix toplam 5585 = site toplamı 5.585. Son kayıt HELİMACİDE 20.04.1960 no 52. AKTARIM BİTTİ (2026-11-16). Yeni firma: ZİRAİ MÜCADELE MERKEZ ARAŞTIRMA ENSTİTÜSÜ MÜDÜRLÜĞÜ; yeni form: DT (Direkt Uygulama İçin Tablet).
