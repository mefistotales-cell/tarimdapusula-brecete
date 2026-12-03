// icerik-yeni.json + sayfa yardımcı alanları (_ ile başlayanlar icerik.json'a yazılmaz)
const fs=require('fs');
const Y=JSON.parse(fs.readFileSync(__dirname+'/icerik-yeni.json','utf8'));
Y._ilgili=['2026-12-01-tarim-ucuncu-ceyrek-yuzde-19-buyudu','2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda','2026-11-25-cig-sut-birlikler-kendi-fiyatini-belirliyor'];
Y._diger=['2026-11-29-tzob-ciftci-borclari-yapilandirma-talebi','2026-11-27-narenciye-dalda-kaldi','2026-11-25-adana-ciftciler-birligi-10-madde'];
Y._konuBag='<a href="/konu/tarimsal-destek-odemeleri.html">Tarımsal destek ödemeleri: bu konudaki bütün yazılar</a><br><a href="/konu/hayvancilik.html">Hayvancılık: bu konudaki bütün yazılar</a><br><a href="/konu/narenciye.html">Narenciye: bu konudaki bütün yazılar</a>';
Y._ilgiliKonu='<a href="/konu/tarimsal-destek-odemeleri.html">Tarımsal destek ödemeleri 2026</a> · <a href="/konu/hayvancilik.html">Hayvancılık destekleri, çiğ süt fiyatı ve şap</a> · <a href="/konu/narenciye.html">Narenciye fiyatı, ihracat ve üreticinin son durumu</a> · <a href="/kategori/destekler-ve-mevzuat.html">Bölüm: Destekler ve Mevzuat</a>';
Y._konular=['narenciye','hayvancilik','tarimsal-destek-odemeleri'];
module.exports=Y;
