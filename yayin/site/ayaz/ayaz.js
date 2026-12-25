/* Ayaz: Don ve Kuraklık Bülteni. /ayaz/gunluk.json dosyasını okur ve sayfayı çizer. Kütüphane kullanmaz. */
(function () {
  "use strict";
  var KOK = typeof document !== "undefined" ? document.getElementById("ayaz") : null;
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var AY_K = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var GUN_K = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  var SEVIYE_AD = { yuksek: "Yüksek", orta: "Orta", dusuk: "Düşük", veri_yok: "Veri yok" };
  var SIRA = { yuksek: 3, orta: 2, dusuk: 1, veri_yok: 0 };

  function e(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sayi(v, h) {
    if (v == null || isNaN(v)) return "–";
    return Number(v).toFixed(h == null ? 1 : h).replace(".", ",").replace(/^-/, "−");
  }
  function tarih(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function uzunTarih(iso) { var d = tarih(iso); return d.getDate() + " " + AYLAR[d.getMonth()] + " " + d.getFullYear() + " " + GUN[d.getDay()]; }
  function kisaGun(iso) { var d = tarih(iso); return GUN_K[d.getDay()] + " " + d.getDate() + " " + AY_K[d.getMonth()]; }
  function rozet(s) { return '<span class="ayz-roz ' + e(s) + '">' + e(SEVIYE_AD[s] || s) + "</span>"; }

  var AY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
    '<path d="M12 2v20M4.9 6l14.2 12M4.9 18L19.1 6M2 12h20"/><path d="M9.5 3.5L12 5.5l2.5-2M9.5 20.5l2.5-2 2.5 2"/></svg>';

  function enKotuSeviye(n) {
    var g = n.don && n.don.en_kotu;
    return g ? g.seviye : "veri_yok";
  }

  function bas(b) {
    var saat = (b.uretildi || "").slice(11, 16);
    var oglen = parseInt(saat, 10) < 12 ? "Sabah bülteni" : "Akşam bülteni";
    var iller = b.iller.map(function (il) {
      return '<div class="ayz-il"><span class="ayz-il-ad">' + e(il.il) + '</span>' +
        '<span><small>Don</small>' + rozet(il.don_seviye) + '</span>' +
        '<span><small>Kuraklık</small>' + rozet(il.kuraklik_seviye) + "</span></div>";
    }).join("");
    return '<section class="ayz-bas"><div class="kap"><div>' +
      '<p class="ayz-yol"><a href="/">Ana sayfa</a> · <a href="/kategori/hava-ve-iklim.html">Hava ve iklim</a> · Ayaz</p>' +
      '<span class="ayz-marka">' + AY_SVG + "Ayaz</span>" +
      "<h1>Tarsus ayaz haritası ve don bülteni <span class=\"ayz-h1-alt\">8 tarım bölgesi · Adana, Mersin, Hatay, Kadirli</span></h1>" +
      '<p class="ayz-ozet"><a href="#tarsus">Tarsus 8 bölgeli ayaz ve tarım risk sistemi</a></p>' +
      '<p class="ayz-tarih"><b>' + e(uzunTarih(b.tarih)) + "</b> · " + oglen + " · " + e(saat) + " güncellemesi</p>" +
      '<p class="ayz-ozet">' + e(b.ozet.don) + "</p>" +
      '<p class="ayz-ozet">' + e(b.ozet.kuraklik) + "</p>" +
      '</div><div class="ayz-iller" aria-label="İl özeti">' + iller + "</div></div></section>";
  }

  var GUVEN_AD = { yuksek: "yüksek, kaynaklar uyuşuyor", orta: "orta", dusuk: "düşük, kaynaklar ayrışıyor" };

  function hucre(g) {
    if (!g) return '<td class="ayz-hucre">–</td>';
    var en = g.ens;
    var tr = g.turler || {};
    var alt = en && en.don_olasilik_yuzde >= 10 ? "<small>don %" + en.don_olasilik_yuzde + "</small>" :
      en && en.ayaz_olasilik_yuzde >= 30 ? "<small>ayaz %" + en.ayaz_olasilik_yuzde + "</small>" :
      g.acik_sakin ? '<small>☾ açık, sakin</small>' : (g.nem_yuzde != null ? "<small>nem %" + Math.round(g.nem_yuzde) + "</small>" : "");
    var bitki = (tr.bitki || []).filter(function (x) { return x.uyari; });
    if (bitki.length) alt += '<small class="ayz-bitki">narenciye ' + sayi(bitki[0].esik_c) + "° " + bitki[0].tahmin_saat + " sa</small>";
    var baslik = "En düşük " + sayi(g.en_dusuk_c) + " °C, saat " + g.saat +
      (g.nem_yuzde != null ? ", nem %" + Math.round(g.nem_yuzde) : "") +
      (g.ciy_noktasi_c != null ? ", çiy noktası " + sayi(g.ciy_noktasi_c) + " °C" : "") +
      (g.bulut_yuzde != null ? ", bulut %" + Math.round(g.bulut_yuzde) : "") +
      (g.ruzgar_ms != null ? ", rüzgâr " + sayi(g.ruzgar_ms) + " m/s" : "") +
      (en ? ". 50 senaryolu tahmin: don (0 °C altı) ihtimali %" + en.don_olasilik_yuzde + ", 2 °C altı %" + en.ayaz_olasilik_yuzde +
        "; büyük olasılıkla " + sayi(en.p10_c) + " ile " + sayi(en.p90_c) + " °C arası" : "") +
      (g.uyum && g.uyum.fark_c != null ? ". Modeller arası fark " + sayi(g.uyum.fark_c) + " °C (güven: " + GUVEN_AD[g.uyum.guven] + ")" : "") +
      (tr.bitki || []).map(function (x) { return ". Bitki stresi, " + x.ad + ": " + sayi(x.esik_c) + " °C altında tahmini " + x.tahmin_saat + " saat (eşik " + x.sure_saat + " saat; " + x.dayanak + ")"; }).join("");
    if (g.uyum && g.uyum.celiski) alt += '<small class="ayz-celiski">modeller ayrışıyor</small>';
    return '<td class="ayz-hucre"><span class="ayz-sic ' + e(g.seviye) + '" title="' + e(baslik) + '">' +
      sayi(g.en_dusuk_c) + "°" + alt + "</span></td>";
  }

  function yerBaslik(n) {
    var y = n.yerel_baglam;
    if (!y) return "";
    var t = "Uydu bilgisi (tahmini değiştirmez): rakım " + Math.round(y.rakim_m) + " m" +
      (y.cukur_m <= -15 ? ", çevresinden " + Math.round(-y.cukur_m) + " m alçakta (soğuk hava birikebilir)" : "") +
      (y.soguk_gece_yuzey_farki_c != null ? ", soğuk gecelerde yüzey çevresine göre " + (y.soguk_gece_yuzey_farki_c >= 0 ? "+" : "") + sayi(y.soguk_gece_yuzey_farki_c) + " °C" : "");
    return ' title="' + e(t) + '"';
  }

  /* Tarsus Ticaret Borsası istasyonu (ölçüm): yakındaki istasyonun son ölçümü ve son gece en düşüğü. Tahmini değiştirmez. */
  function olcumSatir(n) {
    return (n.olcum || []).map(function (o) {
      var p = [];
      if (o.son && o.son.sicaklik_c != null) p.push(o.son.zaman.slice(11, 16) + "’de " + sayi(o.son.sicaklik_c) + "°");
      else if (o.olcum_geliyor === false && o.son_zaman) p.push("ölçüm gelmiyor (son: " + saatGun(o.son_zaman) + ")");
      if (o.son_gece) p.push("son gece en düşük " + sayi(o.son_gece.en_dusuk_c) + "°");
      if (!p.length) return "";
      var t = "Tarsus Ticaret Borsası " + o.istasyon + " istasyonunun ölçümü (" + sayi(o.uzaklik_km) + " km uzakta" +
        (o.son ? ", " + o.son.zaman.slice(11, 16) : "") + "). Tahmin değil, gerçek ölçüm.";
      return '<small class="ayz-olcum" title="' + e(t) + '">◉ ' + e(o.istasyon) + " istasyonu: " + p.join(", ") + "</small>";
    }).join("");
  }

  function satir(n, geceler, ek) {
    var a = n.anlik || {};
    var gecemap = {};
    ((n.don && n.don.geceler) || []).forEach(function (g) { gecemap[g.gece] = g; });
    var yarin = (n.gunler || []).filter(function (g) { return g.adim >= 6; })[0];
    return '<tr class="' + (ek || "") + '" data-il="' + e(n.il) + '" data-seviye="' + e(enKotuSeviye(n)) + '">' +
      '<th scope="row"><span class="ayz-yer"' + yerBaslik(n) + ">" + e(n.ad) +
      (n.tur === "koy" ? "<small>" + e(n.ilce) + " köyü</small>" : "") + olcumSatir(n) + "</span>" + (n._koyDugme || "") + "</th>" +
      '<td data-simdi="' + e(n.id) + '"><span class="ayz-simdi">' + sayi(a.sicaklik_c) + "°<small>nem %" + (a.nem_yuzde != null ? Math.round(a.nem_yuzde) : "–") + "</small></span></td>" +
      geceler.map(function (d) { return hucre(gecemap[d]); }).join("") +
      '<td><span class="ayz-simdi">' + (yarin ? sayi(yarin.en_yuksek_c) + "°" : "–") + "<small>" +
      (yarin && yarin.nem_en_dusuk_yuzde != null ? "en az nem %" + yarin.nem_en_dusuk_yuzde : "") + "</small></span></td></tr>";
  }

  function donTablosu(b) {
    var tum = [];
    b.iller.forEach(function (il) { tum = tum.concat(il.noktalar); });
    var geceler = [];
    tum.forEach(function (n) { ((n.don && n.don.geceler) || []).forEach(function (g) { if (geceler.indexOf(g.gece) < 0) geceler.push(g.gece); }); });
    geceler.sort();
    geceler = geceler.slice(0, 5);
    var bas = '<thead><tr><th scope="col">Yer</th><th scope="col">Şimdi<span id="ayz-canli-saat">bülten saati</span></th>' +
      geceler.map(function (d) { return '<th scope="col">' + (d === b.tarih ? "Bu gece" : "Gece") + "<span>" + e(kisaGun(d)) + "</span></th>"; }).join("") +
      '<th scope="col">Yarın<span>en yüksek</span></th></tr></thead>';
    var govde = b.iller.map(function (il) {
      function ebeveyn(n) {
        return n.tur === "koy" && il.noktalar.some(function (m) { return m.tur !== "koy" && m.ilce === n.ilce; });
      }
      var anaNoktalar = il.noktalar.filter(function (n) { return !ebeveyn(n); });
      var html = '<tr class="ayz-il-satir" data-il="' + e(il.il) + '"><th scope="rowgroup" colspan="' + (geceler.length + 3) + '">' + e(il.il) + "</th></tr>";
      anaNoktalar.forEach(function (n) {
        var koyler = n.tur === "koy" ? [] : il.noktalar.filter(function (m) { return ebeveyn(m) && m.ilce === n.ilce; });
        if (koyler.length) {
          var enSoguk = koyler.reduce(function (x, m) { var t = m.don && m.don.en_kotu ? m.don.en_kotu.en_dusuk_c : 99; return Math.min(x, t); }, 99);
          n._koyDugme = '<button type="button" class="ayz-koy-ac" data-ilce="' + e(n.ilce) + '" aria-expanded="false">' +
            koyler.length + " köy · en soğuk " + sayi(enSoguk) + "° ▾</button>";
        }
        html += satir(n, geceler, "");
        koyler.forEach(function (m) { html += satir(m, geceler, "ayz-koy-satir ayz-gizli\" data-koy-ilce=\"" + e(n.ilce)); });
      });
      return html;
    }).join("");
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><div><h2>Önümüzdeki 5 gece</h2>' +
      '<p class="ayz-bolum-alt">Her kutu o gecenin 18.00 ile ertesi sabah 09.00 arasındaki en düşük hava sıcaklığıdır. ' + (b.topluluk ? "Birden çok kaynak birlikte kullanılır: renk ve don ihtimali Avrupa’nın ECMWF modelinin 50 senaryosundan gelir ve iki kışlık havalimanı ölçümüyle ayarlanmıştır (ihtimal %10’u geçince kutuda yazar); kutudaki sayı MET Norway’in nokta tahminidir; ABD’nin GEFS modeli karşılaştırılır ve modeller ayrışırsa kutuda yazar; köy satırlarında Tarsus Ticaret Borsası istasyonlarının gerçek ölçümü görünür. " : "Sayı MET Norway nokta tahminidir, renk sıcaklığa göredir. ") + '' +
      "Ayrıntı için kutunun üstüne gelin.</p></div>" +
      '<div class="ayz-suz" role="group" aria-label="İl seçimi">' +
      ["Tümü"].concat(b.iller.map(function (il) { return il.il; })).map(function (x, i) {
        return '<button type="button" data-suz="' + e(x) + '" aria-pressed="' + (i === 0) + '">' + e(x) + "</button>";
      }).join("") +
      '<label><input type="checkbox" id="ayz-riskli"> Yalnız don riski olanlar</label></div></div>' +
      '<div class="ayz-tablo-kap"><table class="ayz-tablo">' + bas + "<tbody>" + govde + "</tbody></table></div>" +
      '<p class="ayz-dip">☾ açık, sakin: bulut az ve rüzgâr zayıf; toprak ve bitki yüzeyi havadan daha çok soğuyabilir. ' +
      "Sıcaklıklar 2 metrededir; bitki seviyesi daha soğuk olabilir.</p></div></section>";
  }

  function kuraklik(b) {
    /* İklim köşesi: son 30 günün yağışı ve su açığı, 2001–2025 aynı dönemine göre. İl başına kısa özet, ilçe başına tek satır. */
    var son = null;
    b.iller.forEach(function (il) { il.noktalar.forEach(function (n) { if (n.kuraklik && n.kuraklik.son_veri_gunu) son = n.kuraklik.son_veri_gunu; }); });
    function oran(y, o) { return o > 0 ? Math.round(100 * y / o) : null; }
    var ozetler = "", satirlar = "";
    var nokta = {};
    b.iller.forEach(function (il) { il.noktalar.forEach(function (n) { nokta[n.id] = n; }); });
    /* Kuraklık NASA POWER hücresi (~50 km) başına tek değerdir: köyler ve yakın ilçeler aynı satırda. */
    var bolgeler = (b.kuraklik_bolgeleri || []).filter(function (x) { return x.kuraklik && x.kuraklik.seviye !== "veri_yok"; });
    function yedi(x) {
      var t = 0, say = 0;
      x.noktalar.forEach(function (id) { var n = nokta[id]; if (n && n.yagis_7g_mm != null) { t += n.yagis_7g_mm; say++; } });
      return say ? t / say : null;
    }
    function bolgeAd(x) {
      var koy = x.noktalar.filter(function (id) { return nokta[id] && nokta[id].tur === "koy"; }).length;
      return x.ilceler.join(", ") + (koy ? " ve " + koy + " köy" : "");
    }
    b.iller.forEach(function (il) {
      var bs = bolgeler.filter(function (x) { return x.iller[0] === il.il; });
      if (!bs.length) return;
      var ty = 0, to = 0, t7 = 0, s7 = 0;
      bs.forEach(function (x) { ty += x.kuraklik.yagis_mm; to += x.kuraklik.iklim_yagis_medyan_mm; var y = yedi(x); if (y != null) { t7 += y; s7++; } });
      var kurak = bs.slice().sort(function (x, y) { return y.kuraklik.yuzdelik - x.kuraklik.yuzdelik; })[0];
      var r = oran(ty, to);
      ozetler += '<div class="ayz-ik-kart"><div class="ayz-ik-ust"><h3>' + e(il.il) + "</h3>" + rozet(il.kuraklik_seviye) + "</div>" +
        '<p class="ayz-ik-buyuk"><small>30 günde yağış, olağana göre</small>' + (r == null ? "–" : "%" + r) + "</p>" +
        '<p class="ayz-ik-not">' + bs.length + " bölgede ortalama <b>" + sayi(ty / bs.length, 0) + " mm</b> yağış (olağan " + sayi(to / bs.length, 0) + " mm). " +
        "En kurak bölge: <b>" + e(kurak.ilceler.join(", ")) + "</b> (" + Math.round(kurak.kuraklik.yuzdelik) + ". yüzdelik)." +
        (s7 ? " 7 günde beklenen: ortalama <b>" + sayi(t7 / s7) + " mm</b>." : "") + "</p></div>";
      satirlar += '<div class="ayz-ik-il" role="row"><span role="rowheader">' + e(il.il) + "</span></div>";
      bs.forEach(function (x) {
        var k = x.kuraklik, yz = Math.max(0, Math.min(100, k.yuzdelik)), ro = oran(k.yagis_mm, k.iklim_yagis_medyan_mm), y7 = yedi(x);
        satirlar += '<div class="ayz-ik-satir" role="row"><span class="ayz-ik-ad" role="rowheader">' + e(bolgeAd(x)) + "</span>" +
          '<span class="ayz-ik-yag" role="cell"><b>' + sayi(k.yagis_mm, 0) + " mm</b> / " + sayi(k.iklim_yagis_medyan_mm, 0) + " mm" +
          (ro == null ? "" : ' <em class="' + (ro >= 100 ? "fazla" : "eksik") + '">%' + ro + "</em>") + "</span>" +
          '<span class="ayz-ik-kur" role="cell"><span class="ayz-cubuk" role="img" aria-label="' + e(bolgeAd(x) + ": " + Math.round(k.yuzdelik) + ". yüzdelik, " + SEVIYE_AD[k.seviye]) + '"><i style="left:' + yz + '%"></i></span>' +
          "<small>" + Math.round(k.yuzdelik) + ".</small></span>" +
          '<span class="ayz-ik-7" role="cell">' + (y7 == null ? "–" : sayi(y7) + " mm") + "</span></div>";
      });
    });
    return '<section class="ayz-bolum ayz-iklim" id="iklim"><div class="kap"><div class="ayz-bolum-bas"><div><p class="ayz-ik-etiket">İklim köşesi</p><h2>Son 30 günde yağış ve kuraklık</h2>' +
      '<p class="ayz-bolum-alt">' + e(b.ozet.kuraklik) + (son ? " Veri " + e(uzunTarih(son)) + " tarihine kadardır." : "") + "</p></div></div>" +
      '<div class="ayz-ik-ozet">' + ozetler + "</div>" +
      '<div class="ayz-ik-tablo" role="table" aria-label="Bölge başına son 30 gün yağış ve kuraklık"><div class="ayz-ik-bas" role="row">' +
      '<span role="columnheader">Bölge (~50 km)</span><span role="columnheader">30 gün yağış / olağan</span><span role="columnheader">Kuraklık yüzdeliği</span><span role="columnheader">7 gün tahmin</span></div>' +
      satirlar + "</div>" +
      '<p class="ayz-dip">Kuraklık yüzdeliği su açığına (bitkinin su ihtiyacı eksi yağış) göredir: işaret sağa gittikçe dönem olağandan kuraktır; 75. yüzdelik üstü orta, 90. üstü yüksek. Yağış oranı olağan (medyan) yağışa göredir. Kuraklık verisi (NASA POWER) yaklaşık 50 km’lik karelerle gelir; aynı karedeki ilçe ve köyler aynı değeri alır, bu yüzden kuraklık köy köy değil bölge bölge verilir. Don tahmini ise her köy için ayrı hesaplanır.</p>' +
      "</div></section>";
  }

  /* Yerel farklar: iki kışlık ölçümde istasyonun modelden sistematik farkı (rapor; tahmin sayılarını değiştirmez). */
  function yerelFark(b) {
    var m = b.mikroklima;
    if (!m || !m.istasyonlar || !m.istasyonlar.length) return "";
    var d = function (v) { return (Math.abs(v) < 0.05 ? "0,0" : Math.abs(v).toFixed(1).replace(".", ",")) + " °C " + (v < 0 ? "daha soğuk" : "daha ılık"); };
    var yil = function (t) { return t ? t.slice(0, 4) : ""; };
    var anlamli = function (g) { return g && (g[0] > 0 || g[1] < 0); };
    var satir = m.istasyonlar.map(function (x) {
      return "<li><strong>" + e(x.ad) + "</strong>: gece en düşüğü modelden " +
        e(anlamli(x.ga95_c) ? "ortalama " + d(x.fark_c) : "belirgin farklı değil") + " (" + x.n + " gece)" +
        (x.soguk_n >= 10 ? "; don riskli gecelerde " + e(anlamli(x.soguk_ga95_c) ? d(x.soguk_fark_c) : "belirgin fark yok") + " (" + x.soguk_n + " gece)" : "") + ".</li>";
    }).join("");
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><h2>Yerel farklar</h2></div>' +
      "<p>Havalimanı istasyonlarında ölçülen gece en düşük sıcaklığın ECMWF modelinin tahmininden ortalama farkı" +
      (m.donem ? " (" + e(yil(m.donem.ilk_gece)) + "–" + e(yil(m.donem.son_gece)) + " arası kışlar, aralık–mart)" : "") + ":</p><ul>" + satir + "</ul>" +
      '<p class="ayz-dip">Don riskli gece: modelin beklediği en düşük 4 °C veya altı. “Belirgin fark yok”: %95 güven aralığı sıfırı kapsıyor. Bu liste bilgi amaçlıdır; kutulardaki sayıları değiştirmez. ' +
      "Tarsus TB istasyonları yeterli gece biriktirince listeye eklenir.</p></div></section>";
  }

  function ogrendikleri(b) {
    var k = b.bilgi_bankasi;
    if (!k || !k.bulgular) return "";
    var uyg = {};
    ((b.dogrulanmis_bilgi && b.dogrulanmis_bilgi.bulgular) || []).forEach(function (i) { uyg[i] = 1; });
    var gerek = k.gereken_gece || 30;
    var durum = function (x) {
      if (x.durum === "dogrulandi") return '<span class="ayz-ogr ayz-ogr-dog">' + (uyg[x.id] ? "Doğrulandı, bültene uygulanıyor" : "Doğrulandı") + "</span>";
      return '<span class="ayz-ogr">Sınanıyor: ' + x.sinama_n + "/" + gerek + " yeni gece</span>";
    };
    var satir = k.bulgular.map(function (x) {
      return "<li>" + durum(x) + " " + e(x.ifade) + " <small>(keşif " + x.kesif_n + " gece)</small></li>";
    }).join("");
    var s = k.sayilar || {};
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><h2>Ayaz’ın öğrendikleri</h2></div>' +
      "<p>Ayaz kendi ölçüm ve tahmin kayıtlarından bulgu çıkarır, sonra her bulguyu keşifte hiç kullanmadığı yeni gecelerle sınar. " +
      "En az " + gerek + " yeni gecede tutan bulgu doğrulanır ve bültendeki sayılara kendiliğinden uygulanır; tutmayan silinir ve uygulaması kalkar.</p>" +
      (satir ? '<ul class="ayz-ogr-liste">' + satir + "</ul>" : "<p>Şu an sınanan bulgu yok.</p>") +
      '<p class="ayz-dip">' + (s.dogrulandi || 0) + " doğrulanmış, " + (s.aday || 0) + " sınanan bulgu; bugüne dek " + (s.silinen_toplam || 0) + " bulgu tutmadığı için silindi." +
      (b.dogrulanmis_bilgi ? "" : " Şu an bültene uygulanan öğrenilmiş bilgi yok; sayılar yayımlanan kalibrasyon kuralıyla hesaplanıyor.") + "</p></div></section>";
  }

  /* "16 Aralık 05:45" biçimi; ISO zamanın kendi saat dilimiyle (TSİ) */
  function saatGun(z) {
    var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    return (+z.slice(8, 10)) + " " + AY[+z.slice(5, 7) - 1] + " " + z.slice(11, 16);
  }

  /* Tarsus TB istasyonlarının her biri: son ölçüm zamanı, son 24 saatte ölçüm gelen saat, süren kesinti. */
  function istasyonDurumu(b) {
    var d = b.istasyon_durumu;
    if (!d || !d.istasyonlar || !d.istasyonlar.length) return "";
    var satir = d.istasyonlar.map(function (s) {
      var iyi = s.durum === "tamam";
      return "<tr><th scope=\"row\">" + e(s.ad) + "</th><td>" + e(saatGun(s.son_olcum)) + "</td><td>" +
        (iyi ? '<span class="ayz-ist-iyi">Ölçüm geliyor</span>' : '<span class="ayz-ist-yok">Ölçüm gelmiyor, ' + sayi(s.yas_saat) + " saattir</span>" +
          (s.teshis && s.teshis !== "tamam" ? '<br><small>' + e(s.teshis.charAt(0).toUpperCase() + s.teshis.slice(1)) +
            (s.son_haberlesme ? " (son haberleşme " + e(saatGun(s.son_haberlesme)) + ")" : "") + "</small>" : "")) +
        "</td><td class=\"sayi\">" + (s.son_24s_saat == null ? "–" : s.son_24s_saat) + "</td></tr>";
    }).join("");
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><h2>Ölçüm istasyonlarının durumu</h2></div>' +
      "<p>Tarsus Ticaret Borsası’nın akıllı tarım istasyonları. Saat, istasyonun gönderdiği son ölçümün saatidir (TSİ). " +
      "3 saatten uzun süre ölçüm gelmeyen istasyon “ölçüm gelmiyor” olarak işaretlenir ve gece en düşüğüne katılmaz; listeden çıkarılmaz. " +
      "Teşhis, istasyonun son haberleşme zamanından çıkarılır; kesin neden ancak yerinde bakımla anlaşılır.</p>" +
      '<div class="tablo-kay" tabindex="0" role="region" aria-label="İstasyon durumu"><table class="ayz-ist"><thead><tr><th scope="col">İstasyon</th><th scope="col">Son ölçüm</th><th scope="col">Durum</th><th scope="col" class="sayi">Son 24 saatte ölçüm gelen saat</th></tr></thead><tbody>' +
      satir + "</tbody></table></div>" +
      '<p class="ayz-dip">Kaynak: <a href="' + e(d.kaynak) + '" rel="noopener" target="_blank">Tarsus Ticaret Borsası akıllı tarım</a>' +
      (b.olcum_guncelleme ? " · Denetim: " + e(saatGun(b.olcum_guncelleme)) : "") + "</p></div></section>";
  }

  function anahtar(b) {
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><h2>Nasıl okunur?</h2></div><div class="ayz-anahtar">' +
      "<div>" + rozet("yuksek") + "<p><strong>Don</strong>: hava sıcaklığının 0 °C altına düşme ihtimali %30 veya üstü. Önlem alın.</p></div>" +
      "<div>" + rozet("orta") + "<p><strong>Ayaz</strong>: 2 °C altına düşme ihtimali %30 veya üstü. Hava 0 °C üstünde kalsa da açık ve rüzgârsız gecede (☾) bitki üstünde kırağı ve don olabilir.</p></div>" +
      "<div>" + rozet("dusuk") + "<p>Don ve ayaz beklenmiyor. Kutudaki sayı en olası gece en düşük sıcaklığıdır.</p></div>" +
      '<div><span class="ayz-roz ayz-bitki-roz">Bitki stresi</span><p><strong>Narenciye meyvesi</strong>: hava −2,2 °C veya altında 4 saat ve daha uzun kalırsa meyvede donma hasarı başlar (UF/IFAS EDIS CH182; portakal için Florida eşiği, mandarin ve limonda farklı olabilir). Kutuda “narenciye −2,2° 5 sa” gibi yazar; don ve ayaz seviyesini değiştirmez.</p></div>' +
      "</div></div></section>" +
      '<section class="ayz-bolum"><div class="kap ayz-kaynak"><div><h3>Kaynaklar ve yöntem</h3><ul>' +
      b.kaynaklar.map(function (k) { return '<li><a href="' + e(k.url) + '" rel="noopener" target="_blank">' + e(k.ad) + "</a> (" + e(k.lisans) + "): " + e(k.kullanim) + "</li>"; }).join("") +
      "</ul></div><div><h3>Önemli not</h3><p class=\"ayz-not\">" + e(b.uyari_notu) + "</p></div></div></section>";
  }

  function baglan() {
    var secili = "Tümü";
    var riskli = document.getElementById("ayz-riskli");
    function uygula() {
      KOK.querySelectorAll("tbody tr").forEach(function (tr) {
        var ilUygun = secili === "Tümü" || tr.getAttribute("data-il") === secili;
        var sev = tr.getAttribute("data-seviye");
        var riskUygun = !riskli.checked || !sev || sev === "yuksek" || sev === "orta";
        var koyKapali = tr.classList.contains("ayz-koy-satir") && tr.getAttribute("data-acik") !== "1" && !riskli.checked;
        tr.hidden = !(ilUygun && riskUygun) || koyKapali;
        if (tr.classList.contains("ayz-koy-satir")) tr.classList.toggle("ayz-gizli", tr.hidden);
      });
    }
    KOK.querySelectorAll("[data-suz]").forEach(function (d) {
      d.addEventListener("click", function () {
        secili = d.getAttribute("data-suz");
        KOK.querySelectorAll("[data-suz]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === d)); });
        uygula();
      });
    });
    riskli.addEventListener("change", uygula);
    KOK.querySelectorAll(".ayz-koy-ac").forEach(function (d) {
      d.addEventListener("click", function () {
        var acik = d.getAttribute("aria-expanded") !== "true";
        d.setAttribute("aria-expanded", String(acik));
        d.textContent = d.textContent.replace(acik ? "▾" : "▴", acik ? "▴" : "▾");
        KOK.querySelectorAll('[data-koy-ilce="' + d.getAttribute("data-ilce") + '"]').forEach(function (tr) { tr.setAttribute("data-acik", acik ? "1" : "0"); });
        uygula();
      });
    });
    uygula();
  }

  function ciz(b) { return eskiUyari(b) + bas(b) + donTablosu(b) + kuraklik(b) + yerelFark(b) + ogrendikleri(b) + istasyonDurumu(b) + anahtar(b); }

  /* Bülten 36 saatten eskiyse okuru uyar (sunucu ya da aktarım durmuş olabilir). Uyarı her zaman yazılır, taze bültende
     gizli durur; böylece önceden işlenmiş sayfada gunluk.json yüklenemese de tarayıcı yaşı yeniden ölçüp gösterebilir. */
  function bayat(uretildi) { return !!uretildi && (Date.now() - Date.parse(uretildi)) / 36e5 > 36; }
  function eskiUyari(b) {
    if (!b.uretildi) return "";
    return '<div class="ayz-eski" role="status" data-uretildi="' + e(b.uretildi) + '"' + (bayat(b.uretildi) ? "" : " hidden") +
      '><div class="kap">Bu bülten ' + e(uzunTarih(b.tarih)) + " tarihlidir; güncel bülten henüz gelmedi. Tahminler eskimiş olabilir.</div></div>";
  }
  function eskiDenetle() {
    var u = KOK.querySelector(".ayz-eski[data-uretildi]");
    if (u) u.hidden = !bayat(u.getAttribute("data-uretildi"));
  }

  /* /api/ayaz-anlik: 30 dakikada bir yenilenen anlık sıcaklık, nem ve çiy noktası ("Şimdi" sütunu). */
  function canli() {
    if (typeof fetch === "undefined") return;
    fetch("/api/ayaz-anlik").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (v) {
      var say = 0;
      KOK.querySelectorAll("[data-simdi]").forEach(function (td) {
        var a = v.noktalar && v.noktalar[td.getAttribute("data-simdi")];
        if (!a) return;
        say++;
        var don = a.sicaklik_c <= 2 ? (a.sicaklik_c <= 0 ? " yuksek" : " orta") : "";
        td.innerHTML = '<span class="ayz-simdi ayz-canli' + don + '" title="' + e("Saat " + a.zaman + ": " + sayi(a.sicaklik_c) + " °C, nem %" + (a.nem_yuzde != null ? a.nem_yuzde : "–") +
          (a.ciy_noktasi_c != null ? ", çiy noktası " + sayi(a.ciy_noktasi_c) + " °C" : "") + (a.ruzgar_ms != null ? ", rüzgâr " + sayi(a.ruzgar_ms) + " m/s" : "") +
          (a.bu_gece ? ". Bu gece en düşük " + sayi(a.bu_gece.en_dusuk_c) + " °C (" + a.bu_gece.saat + ")" : "")) + '">' +
          sayi(a.sicaklik_c) + "°<small>nem %" + (a.nem_yuzde != null ? a.nem_yuzde : "–") + (a.ciy_noktasi_c != null ? " · çiy " + sayi(a.ciy_noktasi_c) + "°" : "") + "</small></span>";
      });
      var saat = document.getElementById("ayz-canli-saat");
      var ilk = v.noktalar && Object.keys(v.noktalar)[0];
      if (saat && say && ilk) saat.textContent = "canlı · " + v.noktalar[ilk].zaman + (v.eski ? " (gecikmeli)" : "");
    }).catch(function () { /* bülten değerleri kalır */ });
  }

  if (typeof module !== "undefined" && module.exports) { module.exports = { ciz: ciz }; return; }
  if (!KOK) return;
  var VERI = KOK.getAttribute("data-veri") || "/ayaz/gunluk.json";
  fetch(VERI, { cache: "no-cache" }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (b) {
    KOK.innerHTML = ciz(b);
    KOK.setAttribute("aria-busy", "false");
    baglan();
    canli();
  }).catch(function () {
    /* Önceden işlenmiş bülten sayfada kalır; yalnız süzgeçler çalışmaz. */
    if (!KOK.querySelector(".ayz-tablo")) KOK.innerHTML = '<div class="kap ayz-yukleniyor">Bülten şu an yüklenemedi. Biraz sonra yeniden deneyin.</div>';
    else { eskiDenetle(); canli(); }
  });
})();
