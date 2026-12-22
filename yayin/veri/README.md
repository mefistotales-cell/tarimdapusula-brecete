# Borsa ve hal verisi

Bu klasör sitede yayımlanmaz; yalnız depoda durur. 22 Aralık 2026'da AgroEngine deposundan taşındı: borsa ve hal fiyatları Çukurova Defteri'nin işidir, AgroEngine'de tutulmaz.

## `borsa-arsivi/YYYY-AA.csv`: günlük bültenler

`yayin/araclar/borsa_arsivi.py` yazar, fiyat iş akışıyla (`fiyat-cek.yml`) çalışır.

| Borsa | Kaynak | Bültende miktar ve tutar |
|---|---|---|
| Adana | Günlük işlem fiyatları PDF'i | yok |
| Gaziantep | `gtb.org.tr/gunluk-bulten` | var |
| Mersin | `mersintb.org.tr` günlük bülteni | var |
| Polatlı | `bulten.polatliborsa.org.tr` günlük bülteni | var |

- **Sütunlar:** tarih, borsa, bölüm, ürün, satış türü, en düşük, en yüksek, ortalama, fiyat birimi, miktar, miktar birimi, satış tutarı, doğrulama, kaynak adresi. Ürün adı ve satış türü bültende yazıldığı gibidir.
- **Doğrulama:**
  - `dogrulandi`: ortalama fiyat × miktar, bültenin satış tutarını veriyor (%1 pay). Sayılar nokta ondalıkla yazılır.
  - `dogrulanamadi`: tutmuyor; fiyat bültendeki gibi bırakıldı, hesapta kullanılmaz.
  - `yazildigi_gibi`: bülten miktar ve tutar vermiyor (Adana). Belgede ölçü birimi de yazmıyor.
- **İşlem olmayan ürün satır olmaz.** Sıfır fiyat yazılmaz.
- **Son hali kalır.** Bülten gün içinde tamamlandığı için son iki gün her çalışmada yeniden okunur.

Aralık 2026 dosyası borsaların kendi sayfalarından yeniden okundu. AgroEngine'deki 3.586 kayıtla karşılaştırıldı:
- 3.515 kayıt birebir aynı.
- 30 Adana kaydında ürün adı bozuktu ("Fiyatı) Soya Fasulyesi" gibi); burada düzeldi.
- 41 kayıt bültenin gün içindeki ara haliydi; burada son hali var.

## `pazar/`: AgroEngine'den gelen tek seferlik dosyalar (10 Aralık 2026)

| Dosya | İçerik |
|---|---|
| `borsa_fiyatlari.csv` | 46 fiyat kaydı: Adana, Gaziantep, Polatlı borsaları ve Et ve Süt Kurumu |
| `hal_urun_kapsami.csv` | Adana, Antalya ve Mersin hallerinde geçen 354 ürün adı; fiyat yok |
| `il_urun_pazar_matrisi.csv` | 81 il × ürün: TÜİK üretimi, borsa ve hal kapsamı |
| `il_urun_kapsami.json` | Yazılarda hiç geçmeyen iller, kaynakların SHA-256 özetleri, doğrulama sonuçları |
| `KAPSAM.md` | Bu dosyaların nasıl üretildiği |

Bunlar güncellenmez. Üreten betik (`scripts/il_urun_kapsami.py`) AgroEngine deposunun geçmişindedir.
