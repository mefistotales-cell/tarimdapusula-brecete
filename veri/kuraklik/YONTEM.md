# İl bazında kuraklık göstergeleri (SPI, SPEI)

81 il ve Türkiye geneli için aylık SPI ve SPEI; 1, 3, 6 ve 12 aylık ölçekler.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `il-aylik-yagis-pet.csv` | İl başına aylık alan ortalaması yağış ve referans buharlaşma-terleme (mm) |
| `kuraklik-gostergeleri.csv.gz` | İl × ay × ölçek başına SPI, SPEI ve işaretler |
| `ozet.json` | Satır sayısı, işaret sayıları, Türkiye 12 aylık Aralık değerleri |
| `indir.py` | Ham veriyi indirip il ortalamalarını üretir |
| `hesapla.py` | İndeksleri hesaplar |
| `TALIMAT.md`, `calistir.bat`, `calistir.sh` | Kendi bilgisayarında çalıştırma adımları |

Yeniden üretmek için:

```
curl -sL -o tr-iller.geojson https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json
python3 indir.py tr-iller.geojson il-aylik-yagis-pet.csv onbellek
python3 hesapla.py il-aylik-yagis-pet.csv tr-iller.geojson kuraklik-gostergeleri.csv ozet.json
gzip -9 kuraklik-gostergeleri.csv
```

Gerekenler: `numpy scipy rasterio shapely`. İl sınırları: github.com/cihadturhan/tr-geojson (`geo/tr-cities-utf8.json`).

## Veri

- **Yağış:** CHIRPS v3.0 aylık, 0,05° (Climate Hazards Center, UC Santa Barbara).
- **PET:** Hobbins referans ET (ETos, FAO-56 Penman-Monteith kısa bitki), aylık, 0,05°. Kaynak "deneysel" diye işaretli.
- Her il için sınır içindeki hücrelerin enlem (cos) ağırlıklı ortalaması alınır. Bu yüzden il değeri tek bir istasyonun değil, ilin bütün alanının ortalamasıdır.

## Hesap

- **Kalibrasyon dönemi 1991–2020.** Bu, WMO standart normalidir. Dağılım her il, ölçek ve takvim ayı için bu yıllarla kurulur; bütün yıllar o dağılımla dönüştürülür. Böylece 2025 gibi uç bir yıl kendi ölçüsünü etkilemez.
- **SPI:** Sıfır yağış olasılığı (q) ayrı tutulur, sıfırdan büyük değerlere gamma uydurulur. Yağışın sıfır olduğu aylar q/2 olasılığına yerleştirilir (Stagge vd. 2015). Kurak illerin yaz aylarında gamma uyumunu bozan sıfırlar bu şekilde düzelir.
- **SPEI:** D = yağış − PET. Önce L-momentlerle 3 parametreli log-lojistik uydurulur (Vicente-Serrano vd. 2010). İki durumda Pearson III ve GEV de denenir ve en iyi uyan (en yüksek KS p) seçilir: uyum zayıfsa (KS p < 0,05) ya da serideki bir değer log-lojistiğin alt sınırının altında kalıyorsa. Seçilen dağılım `spei_dagilim` sütunundadır.
- **Kırpma:** Bütün indeksler −3,09 ile +3,09 arasına kırpılır (olasılık 0,001 ile 0,999). Kırpılan değerin `*_isaret` sütununda `kirpildi` yazar. **Hiçbir değer boş bırakılmaz.** Boş olan tek yer, biriktirme penceresinin henüz dolmadığı ilk aylardır (ör. 12 aylık ölçekte 1981'in ilk 11 ayı).
- **Uyum:** Seçilen dağılımda bile KS p < 0,05 kalıyorsa değer silinmez, yanına `uyum_zayif` yazılır.
- **Türkiye değeri:** İl yağış ve PET değerleri il alanıyla ağırlıklandırılıp ulusal yağış ve PET serisi kurulur; indeks bu seriden hesaplanır. Yani il indekslerinin ortalaması değildir.
- **Geçici aylar:** Serinin son 3 ayı `gecici = evet` işaretlidir. Kaynaklar bu ayları sonradan düzeltebilir.

## Sınırlar

- CHIRPS doğu Anadolu'nun yüksek ve karlı kesimlerinde yağışı eksik tahmin edebilir. Kar erimesine bağlı su bu indekslerde görünmez.
- Hobbins PET'i deneysel bir üründür. Sonuçlar MGM istasyon verisiyle karşılaştırılmadan haberde "kesin" diye sunulmamalıdır.
- KS p değeri, parametreleri aynı veriden kestirildiği için iyimserdir. `uyum_zayif` işareti bu yüzden en kötü durumları yakalar, hepsini değil.
