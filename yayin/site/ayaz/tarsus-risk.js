/* Tarsus geneli 8 bölgeli ayaz ve tarım risk sistemi. Kütüphane kullanmaz.
   İlk içerik /ayaz/tarsus-gunluk.json dosyasından gelir; isteğe bağlı canlı yenileme Open-Meteo saatlik tahmini kullanır. */
(function (kok) {
  "use strict";

  var KATMANLAR = [
    { id: "A", ad: "Ayaz ve zirai don", kisa: "Ayaz" },
    { id: "B", ad: "Yağış, kuraklık ve su dengesi", kisa: "Yağış" },
    { id: "C", ad: "İlaçlama ve saha penceresi", kisa: "İlaçlama" },
    { id: "D", ad: "Uydu bitki örtüsü", kisa: "NDVI" },
    { id: "E", ad: "Hastalık ve zararlı basıncı", kisa: "Hastalık" },
    { id: "F", ad: "Sıcak, kuru hava ve fırtına", kisa: "Sıcak" },
    { id: "G", ad: "Toprak tavı ve tarlaya giriş", kisa: "Toprak" },
    { id: "H", ad: "Sağanak, dolu ve su baskını", kisa: "Sağanak" },
    { id: "I", ad: "Sera gece yoğuşması ve ısıtma", kisa: "Sera" }
  ];

  function e(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sayi(v, h) {
    if (v == null || v === "" || isNaN(v)) return "–";
    var n = Number(v);
    var t = n.toFixed(h == null ? 1 : h).replace(".", ",");
    return t.replace(/^-/, "−");
  }
  function tam(v) {
    if (v == null || isNaN(v)) return "–";
    return String(Math.round(Number(v)));
  }
  function durumSinif(d) {
    var t = String(d || "");
    if (/yüksek|çamurlu|don|şiddetli/i.test(t)) return "yuksek";
    if (/dikkat|nemli|orta|radyatif|ayaz/i.test(t)) return "orta";
    if (/rahat|yok|uygun|stabil|düşük|seyrek/i.test(t)) return "dusuk";
    return "veri_yok";
  }
  function etiket(d) {
    var t = String(d || "Veri yok");
    if (t === "Yok") return "Rahat";
    if (t === "Düşük") return "Rahat";
    if (t === "Orta") return "Dikkat";
    if (t === "Yüksek") return "Yüksek Risk";
    return t;
  }
  function rozet(d) {
    var yazi = etiket(d);
    return '<span class="trz-roz ' + durumSinif(yazi) + '">' + e(yazi) + "</span>";
  }
  function bolgeler(rapor, secili) {
    var hepsi = rapor.bolgeler || [];
    if (!secili || secili === "hepsi") return hepsi;
    return hepsi.filter(function (b) { return b.id === secili; });
  }
  function bolgeBul(rapor, id) {
    return (rapor.bolgeler || []).filter(function (b) { return b.id === id; })[0] || null;
  }

  function saatParca(iso) {
    var t = String(iso || "");
    return { tarih: t.slice(0, 10), saat: t.slice(11, 16), saatNo: parseInt(t.slice(11, 13), 10) };
  }
  function ayazSinif(T, bulut, ruzgar) {
    if (T <= -4) return "Şiddetli Don";
    if (T <= -2) return "Orta Don";
    if (T <= 0) return "Hafif Don";
    if (T > 0 && T <= 2 && bulut < 30 && ruzgar < 7) return "Radyatif Ayaz";
    return "Yok";
  }
  function ayazDurum(sinif) {
    if (sinif === "Yok") return "Rahat";
    if (sinif === "Radyatif Ayaz") return "Dikkat";
    return "Yüksek Risk";
  }
  var SIRA_SINIF = { "Yok": 0, "Radyatif Ayaz": 1, "Hafif Don": 2, "Orta Don": 3, "Şiddetli Don": 4 };

  function gunAd(iso) {
    var G = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    var A = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.getDate() + " " + A[d.getMonth()] + " " + G[d.getDay()];
  }
  function uzunSaat(iso) {
    var A = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    var p = saatParca(iso);
    return (+p.tarih.slice(8, 10)) + " " + A[+p.tarih.slice(5, 7) - 1] + " " + p.saat;
  }

  function halkaYuru(geom, fn) {
    if (!geom) return;
    if (geom.type === "Polygon") geom.coordinates.forEach(fn);
    else if (geom.type === "MultiPolygon") geom.coordinates.forEach(function (p) { p.forEach(fn); });
  }
  function sinirlar(geo) {
    var lon0 = 180, lon1 = -180, lat0 = 90, lat1 = -90;
    (geo.features || []).forEach(function (f) {
      halkaYuru(f.geometry, function (halka) {
        halka.forEach(function (c) {
          if (c[0] < lon0) lon0 = c[0];
          if (c[0] > lon1) lon1 = c[0];
          if (c[1] < lat0) lat0 = c[1];
          if (c[1] > lat1) lat1 = c[1];
        });
      });
    });
    var pad = 0.045;
    return { lon0: lon0 - pad, lon1: lon1 + pad, lat0: lat0 - pad, lat1: lat1 + pad };
  }
  function yol(halka, kutu, w, h) {
    return halka.map(function (c, i) {
      var x = ((c[0] - kutu.lon0) / (kutu.lon1 - kutu.lon0)) * w;
      var y = ((kutu.lat1 - c[1]) / (kutu.lat1 - kutu.lat0)) * h;
      return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }).join(" ") + " Z";
  }
  function haritaSvg(rapor, geo, secili) {
    if (!geo || !geo.features) return "";
    var w = 640, h = 720, kutu = sinirlar(geo);
    var durum = {};
    (rapor.bolgeler || []).forEach(function (b) { durum[b.id] = b.A_ayaz && b.A_ayaz.durum; });
    var ilce = "", bolge = "", yazi = "";
    geo.features.forEach(function (f) {
      var p = f.properties || {};
      if (p.tur === "ilce_siniri") {
        halkaYuru(f.geometry, function (halka) {
          ilce += '<path class="trz-ilce" d="' + yol(halka, kutu, w, h) + '"></path>';
        });
        return;
      }
      var id = p.id;
      var sec = secili && secili !== "hepsi" && secili === id ? " secili" : "";
      halkaYuru(f.geometry, function (halka) {
        bolge += '<path class="trz-pol ' + durumSinif(durum[id]) + sec + '" data-bolge="' + e(id) + '" d="' +
          yol(halka, kutu, w, h) + '" tabindex="0" role="button" aria-pressed="' + (sec ? "true" : "false") +
          '" aria-label="' + e((p.kisa_ad || id) + ", ayaz durumu " + etiket(durum[id])) + '"></path>';
      });
      if (p.merkez_lon != null) {
        var x = ((p.merkez_lon - kutu.lon0) / (kutu.lon1 - kutu.lon0)) * w;
        var y = ((kutu.lat1 - p.merkez_lat) / (kutu.lat1 - kutu.lat0)) * h;
        yazi += '<text class="trz-harita-yazi" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '">' + e(p.kisa_ad || id) + "</text>";
      }
    });
    return '<svg class="trz-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Tarsus 8 tarım bölgesi ayaz haritası">' +
      ilce + bolge + yazi + "</svg>";
  }

  function tablo(basliklar, satirlar) {
    return '<div class="trz-tablo-kap"><table class="trz-tablo"><thead><tr>' +
      basliklar.map(function (b) { return '<th scope="col">' + b + "</th>"; }).join("") +
      "</tr></thead><tbody>" + satirlar.join("") + "</tbody></table></div>";
  }
  function satirTh(b) {
    return '<th scope="row">' + e(b.kisa_ad) + "<small>" + e(b.tarim_kusagi) + " · " + sayi(b.rakim_m, 0) + " m</small></th>";
  }

  function katmanA(rapor, liste) {
    var gunler = ((liste[0] && liste[0].A_ayaz && liste[0].A_ayaz.gunluk) || []).map(function (g) { return g.gun; });
    var bas = ["Bölge", "7 gün en düşük", "En soğuk an", "Risk sınıfı", "Durum"].concat(gunler.length && liste.length === 1 ? ["Gün gün en düşük"] : []);
    if (liste.length > 1) bas = ["Bölge", "7 gün en düşük", "En soğuk an", "Risk sınıfı", "Durum", "Radyatif ayaz saati"];
    var satir = liste.map(function (b) {
      var a = b.A_ayaz;
      var hucre = "<tr>" + satirTh(b) +
        "<td>" + sayi(a.Tmin_7gun) + " °C</td>" +
        "<td>" + e(a.en_soguk_an) + "</td>" +
        "<td>" + e(a.risk_sinifi) + "</td>" +
        "<td>" + rozet(a.durum) + "</td>";
      if (liste.length > 1) hucre += "<td>" + tam(a.radyatif_ayaz_saat) + "</td>";
      else hucre += "<td>" + (a.gunluk || []).map(function (g) { return e(g.gun) + " " + sayi(g.Tmin) + " °C"; }).join("<br>") + "</td>";
      return hucre + "</tr>";
    });
    return '<section class="trz-katman" id="katman-A"><h3>Ayaz ve zirai don riski (7 günlük)</h3>' +
      '<p class="trz-ne">Bu tablo her bölgede önümüzdeki 7 günde havanın ne kadar soğuyacağını ve don veya radyatif ayaz olup olmadığını gösterir. En düşük sıcaklığa ve durum etiketine bakın.</p>' +
      tablo(bas, satir) +
      '<p class="trz-dip">Eşikler: şiddetli don −4 °C ve altı, orta don −2 °C ve altı, hafif don 0 °C ve altı. Radyatif ayaz: sıcaklık 0 ile +2 °C arasında, bulut yüzde 30’un altında ve rüzgâr 7 km/s altında.</p></section>';
  }
  function katmanB(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.B_yagis_kuraklik;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.gelecek_7_gun_yagis_mm) + " mm</td>" +
        "<td>" + sayi(x.spei3, 2) + " · " + e(x.spei3_sinif) + "</td>" +
        "<td>" + sayi(x.su_dengesi_P_eksi_ET0_mm) + " mm</td>" +
        "<td>" + e(x.kuraklik_sinifi) + "</td>" +
        "<td>" + rozet(x.durum) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-B"><h3>Yağış, kuraklık (SPEI) ve su dengesi</h3>' +
      '<p class="trz-ne">Bu tablo toprağın su durumunu anlatır. Gelecek 7 gün yağışına, SPEI kuraklık sınıfına ve yağış eksi bitki su ihtiyacı dengesine bakın.</p>' +
      tablo(["Bölge", "7 gün yağış", "SPEI 3 ay", "Su dengesi", "Kuraklık sınıfı", "Durum"], satir) +
      '<p class="trz-dip">SPEI, yağış ile bitkinin su ihtiyacı farkının uzun dönem karşılaştırmasıdır. Su dengesi, yılbaşından düne yağış eksi FAO-56 su ihtiyacıdır. SPEI ve yıllık denge kayıtlı günlük dosyadan gelir; canlı yenileme bunları değiştirmez.</p></section>';
  }
  function katmanC(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.C_ilaclama;
      return "<tr>" + satirTh(b) +
        "<td>" + tam(x.uygun_saat) + " saat</td>" +
        "<td>" + tam(x.dikkatli_saat) + " saat</td>" +
        "<td>" + e(x.en_iyi_zaman) + "</td>" +
        "<td>" + e(x.ana_kisit) + "</td>" +
        "<td>" + rozet(x.durum) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-C"><h3>Genel ilaçlama ve saha çalışma penceresi (7 günlük)</h3>' +
      '<p class="trz-ne">Bu tablo tarlada ilaçlama veya açık saha işi için uygun saatleri gösterir. Uygun saat sayısına, en iyi aralığa ve işi kesen ana kısıta bakın.</p>' +
      tablo(["Bölge", "Uygun saat", "Dikkatli saat", "En iyi aralık", "Ana kısıt", "Durum"], satir) +
      '<p class="trz-dip">Gündüz 06.00 ile 19.00 TSİ arası. Uygun: rüzgâr 15 km/s altında, yağış yok ve sonraki 6 saatte 0,5 mm altında, sıcaklık 5 ile 28 °C arası, nem yüzde 40 ile 85 arası, don yok, çiy yok. Rüzgâr 15 ile 20 km/s arası, nem yüzde 40 altında veya çiy varsa dikkatli sayılır.</p></section>';
  }
  function katmanD(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.D_uydu;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.ndvi_ortalama, 3) + "</td>" +
        "<td>" + sayi(x.ndvi_medyan, 3) + "</td>" +
        "<td>" + e(x.ortu_sinifi) + "</td>" +
        "<td>" + sayi(x.delta_ndvi, 3) + "</td>" +
        "<td>" + e(x.degisim) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-D"><h3>Uydu bitki örtüsü (NDVI) ve değişim anomalisi</h3>' +
      '<p class="trz-ne">Bu tablo uydudan görülen yeşil örtünün ne kadar sık olduğunu ve bir önceki bulutsuz geçişe göre artıp azaldığını gösterir. Örtü sınıfına ve değişim etiketine bakın.</p>' +
      tablo(["Bölge", "NDVI ortalama", "NDVI ortanca", "Örtü sınıfı", "NDVI farkı", "Değişim"], satir) +
      '<p class="trz-dip">Kaynak: Sentinel-2 L2A, ' + e((rapor.uydu && rapor.uydu.guncel_gecis) || "") +
      " geçişi; karşılaştırma " + e((rapor.uydu && rapor.uydu.onceki_gecis) || "") +
      ". Fark +0,05 ve üstü artış, −0,05 ve altı düşüş, arası stabil sayılır. Sayılar günlük veri dosyasındaki kayıttır. Uydu katmanı canlı hava yenilemesiyle değişmez.</p></section>";
  }
  function katmanE(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.E_hastalik_zararli;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.mantari_nem_basinci, 0) + "</td>" +
        "<td>" + e(x.mantari_seviye) + "</td>" +
        "<td>" + tam(x.mantari_gelecek7_saat) + " saat</td>" +
        "<td>" + sayi(x.zararli_aktivite_indeksi, 0) + "</td>" +
        "<td>" + e(x.zararli_aktivite_seviye) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-E"><h3>Genel iklimsel hastalık ve zararlı basıncı</h3>' +
      '<p class="trz-ne">Bu tablo nemli ve ılık havanın mantar baskısını, sıcaklığın da zararlı hareketini nasıl etkilediğini gösterir. Mantar seviyesine ve zararlı etkinlik etiketine bakın. Ürün adı yoktur; genel tarla koşuludur.</p>' +
      tablo(["Bölge", "Mantar basıncı", "Mantar seviyesi", "Gelecek 7 gün nem saati", "Zararlı etkinliği", "Zararlı seviyesi"], satir) +
      '<p class="trz-dip">Mantar saati: nem yüzde 80 ve üstü veya yağış veya çiy, ve sıcaklık 10 ile 25 °C arası. 7 günde 84 saat 100 kabul edilir. Zararlı etkinliği gelecek 7 gün ortalama sıcaklığına göredir: 5 °C ve altı 0, 30 °C ve üstü 100.</p></section>';
  }
  function katmanF(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.F_sicak_vpd_firtina;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.Tmax_7gun) + " °C</td>" +
        "<td>" + sayi(x.maks_vpd_kpa, 2) + " kPa</td>" +
        "<td>" + sayi(x.maks_hamle_kmh) + " km/s</td>" +
        "<td>" + e(x.one_cikan) + "</td>" +
        "<td>" + rozet(x.durum) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-F"><h3>Sıcak hava dalgası, kuru sıcak (VPD) ve fırtına hamlesi</h3>' +
      '<p class="trz-ne">Bu tablo önümüzdeki 7 günde aşırı sıcak, kurutucu hava ve sert rüzgâr hamlesi olup olmadığını gösterir. En yüksek sıcaklığa, VPD değerine ve hamle rüzgârına bakın.</p>' +
      tablo(["Bölge", "7 gün en yüksek", "En yüksek VPD", "En sert hamle", "Öne çıkan", "Durum"], satir) +
      '<p class="trz-dip">VPD, havanın bitkiden su çekme gücüdür; yükseldikçe yaprak daha hızlı su kaybeder. Hamle, kısa süreli en sert rüzgârdır.</p></section>';
  }
  function katmanG(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.G_toprak_tavi;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.toprak_nemi_0_7cm_m3m3, 3) + "</td>" +
        "<td>" + sayi(x.gelecek_3_gun_yagis_mm) + " mm</td>" +
        "<td>" + e(x.tarlaya_giris) + "</td>" +
        "<td>" + e(x.gubre_yikanma_riski) + "</td>" +
        "<td>" + rozet(x.durum) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-G"><h3>Toprak tavı, tarlaya giriş ve gübre yıkanma penceresi</h3>' +
      '<p class="trz-ne">Bu tablo traktörün tarlaya girip giremeyeceğini ve gübrenin yağışla yıkanma riskini gösterir. Tarlaya giriş satırına ve gübre yıkanma riskine bakın.</p>' +
      tablo(["Bölge", "Toprak nemi 0 ile 7 cm", "3 gün yağış", "Tarlaya giriş", "Gübre yıkanma", "Durum"], satir) +
      '<p class="trz-dip">Çamurlu / Bekle: nem 0,38 ve üstü veya son 5 gün 40 mm ve üstü. Nemli / Dikkatli: nem 0,30 ve üstü veya son 5 gün 20 mm veya gelecek 3 gün 10 mm. Aksi halde ekipman girebilir. Gübre yıkanma: gelecek 3 gün 25 mm ve üstü yüksek, 10 mm ve üstü orta.</p></section>';
  }
  function katmanH(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.H_saganak_dolu;
      return "<tr>" + satirTh(b) +
        "<td>" + sayi(x.maks_saatlik_yagis_mm) + " mm</td>" +
        "<td>" + sayi(x.maks_24s_yagis_mm) + " mm</td>" +
        "<td>" + sayi(x.maks_cape_jkg, 0) + " J/kg</td>" +
        "<td>" + sayi(x.maks_hamle_kmh) + " km/s</td>" +
        "<td>" + rozet(x.uyari === "Yok" ? "Rahat" : x.uyari) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-H"><h3>Ani sağanak, dolu ve su baskını göstergesi</h3>' +
      '<p class="trz-ne">Bu tablo kısa sürede düşecek yağışı ve fırtına enerjisini gösterir. Saatlik en yüksek yağışa, 24 saat toplamına ve uyarı etiketine bakın.</p>' +
      tablo(["Bölge", "Saatlik en yüksek", "24 saat en yüksek", "CAPE", "Hamle", "Uyarı"], satir) +
      '<p class="trz-dip">Yüksek: saatlik 20 mm ve üstü veya 24 saatte 75 mm ve üstü. Dikkat: saatlik 7,5 mm, 24 saatte 40 mm, CAPE 1000 J/kg, veya CAPE 500 ve hamle 60 km/s. CAPE, havanın gök gürültülü fırtına üretme enerjisidir.</p></section>';
  }
  function katmanI(rapor, liste) {
    var satir = liste.map(function (b) {
      var x = b.I_sera_gece;
      return "<tr>" + satirTh(b) +
        "<td>" + tam(x.yogusma_saat) + " saat</td>" +
        "<td>" + tam(x.isitma_saat) + " saat</td>" +
        "<td>" + sayi(x.gece_basina_yogusma_saat) + " saat</td>" +
        "<td>" + sayi(x.gece_min_sicaklik) + " °C</td>" +
        "<td>" + rozet(x.durum) + "</td></tr>";
    });
    return '<section class="trz-katman" id="katman-I"><h3>Örtüaltı / sera gece yoğuşma ve ısıtma takibi</h3>' +
      '<p class="trz-ne">Bu tablo sera içinde gece yaprak ıslanması ve dışarıda ısıtma gerekebilecek soğuk saatleri gösterir. Yoğuşma saatine, ısıtma saatine ve gece en düşük sıcaklığa bakın.</p>' +
      tablo(["Bölge", "Yoğuşma saati", "Isıtma saati", "Gece başı yoğuşma", "Gece en düşük", "Durum"], satir) +
      '<p class="trz-dip">Gece 20.00 ile 07.00 TSİ arası. Yoğuşma: sıcaklık ile çiy noktası farkı 2 °C veya daha az. Isıtma: dış sıcaklık 6 °C ve altı.</p></section>';
  }

  function ozetKart(rapor, secili) {
    var o = rapor.genel_ozet || {};
    var b = secili && secili !== "hepsi" ? bolgeBul(rapor, secili) : null;
    if (b) {
      return '<div class="trz-ozet" id="trz-ozet"><h3>' + e(b.kisa_ad) + "</h3>" +
        "<p>" + e(b.kisa_ad) + " · " + e(b.tarim_kusagi) + " · rakım " + sayi(b.rakim_m, 0) + " m. " +
        "7 günde en düşük " + sayi(b.A_ayaz.Tmin_7gun) + " °C (" + e(b.A_ayaz.en_soguk_an) + "). Ayaz durumu: " + e(b.A_ayaz.durum) +
        ". Tarlaya giriş: " + e(b.G_toprak_tavi.tarlaya_giris) + ".</p>" +
        '<p class="trz-ozet-rozet">' + rozet(b.A_ayaz.durum) + " " + rozet(b.G_toprak_tavi.durum) + "</p></div>";
    }
    return '<div class="trz-ozet" id="trz-ozet"><h3>Tarsus geneli (8 bölge)</h3>' +
      "<p>Ayaz veya don uyarısı olan bölge sayısı: " + tam(o.ayaz_don_uyarisi_olan_bolge) +
      ". 7 günün en düşük sıcaklığı " + e(o.en_dusuk_sicaklik_bolge) + " bölgesinde " + sayi(o.en_dusuk_sicaklik) +
      " °C (" + e(o.en_dusuk_sicaklik_zamani) + "). En geniş ilaçlama penceresi " + e(o.en_genis_ilaclama_bolge) +
      " bölgesinde " + tam(o.en_genis_ilaclama_penceresi_saat) + " saat.</p></div>";
  }

  function secici(rapor, secili) {
    var dugmeler = ['<button type="button" data-bolge="hepsi" aria-pressed="' + (secili === "hepsi" || !secili) + '">Tarsus Geneli (8 Bölge)</button>'];
    (rapor.bolgeler || []).forEach(function (b) {
      dugmeler.push('<button type="button" data-bolge="' + e(b.id) + '" aria-pressed="' + (secili === b.id) + '">' + e(b.kisa_ad) + "</button>");
    });
    return '<div class="trz-sec" role="group" aria-label="Bölge seçimi">' + dugmeler.join("") + "</div>";
  }

  function ciz(rapor, geo, secili) {
    secili = secili || "hepsi";
    var liste = bolgeler(rapor, secili);
    return '<section class="trz" id="tarsus"><div class="kap">' +
      '<p class="trz-etiket">Tarsus tarım arazileri</p>' +
      "<h2>Tarsus geneli 8 bölgeli ayaz ve tarım risk sistemi</h2>" +
      '<p class="trz-giris">Bu bölüm tek bir ürüne bağlı değildir. Tarsus genelindeki tarım arazileri için ayaz, yağış, ilaçlama, uydu örtüsü, hastalık baskısı, sıcak, toprak tavı, sağanak ve sera gecesini ayrı tablolarda gösterir. Veri zamanı: ' +
      e(rapor.uretim_zamani_tsi) + ". Tahmin aralığı: " + e(rapor.tahmin_araligi_metin) + ".</p>" +
      '<p class="trz-ne">Önce bölge seçin. Tarsus geneli bütün bölgeleri yan yana koyar; tek bölge seçilince tablolar yalnız o yeri gösterir. Haritada bir bölgeye dokununca özeti açılır.</p>' +
      secici(rapor, secili) +
      '<div class="trz-canli"><button type="button" id="trz-canli">Canlı veriyi güncelle</button>' +
      '<p id="trz-canli-durum" role="status">Kayıtlı günlük veri gösteriliyor. Canlı yenileme Open-Meteo 7 günlük saatlik tahmini kullanır; kaynak yanıt vermezse bu tablo yerinde kalır.</p></div>' +
      '<div class="trz-harita-satir"><div class="trz-harita">' + haritaSvg(rapor, geo, secili) +
      '<p class="trz-dip">Harita temsilî 8 tarım bölgesidir. Renk, o bölgenin ayaz durumudur: yeşil rahat, sarı dikkat, kiremit yüksek risk. Sınırlar kesin kadastro değildir.</p></div>' +
      ozetKart(rapor, secili) + "</div>" +
      '<figure class="trz-uydu"><picture><source srcset="/ayaz/tarsus-harita-ndvi-ayaz.webp?v=2" type="image/webp">' +
      '<img src="/ayaz/tarsus-harita-ndvi-ayaz.jpg?v=2" width="1400" height="1571" alt="Tarsus geneli Sentinel-2 NDVI uydu görüntüsü, 8 tarım bölgesi sınırı ve ayaz riski haritası" loading="lazy"></picture>' +
      "<figcaption>Uydu NDVI haritası: 18 Aralık 2026 sahnesi, 8 bölge sınırı ve 25 ile 31 Aralık ayaz riski. Yeşil alan daha sık bitki örtüsünü gösterir.</figcaption></figure>" +
      '<nav class="trz-katman-nav" aria-label="Risk katmanları">' +
      KATMANLAR.map(function (k) { return '<a href="#katman-' + k.id + '">' + e(k.kisa) + "</a>"; }).join("") +
      "</nav>" +
      katmanA(rapor, liste) + katmanB(rapor, liste) + katmanC(rapor, liste) + katmanD(rapor, liste) +
      katmanE(rapor, liste) + katmanF(rapor, liste) + katmanG(rapor, liste) + katmanH(rapor, liste) + katmanI(rapor, liste) +
      '<p class="trz-kaynak">Kaynaklar: ' + e(rapor.kaynaklar.tahmin) + "; " + e(rapor.kaynaklar.uydu) + "; " + e(rapor.kaynaklar.sinir) +
      '. Ham veri: <a href="/ayaz/tarsus-gunluk.json">tarsus-gunluk.json</a>. Bu tablo resmî uyarı değildir; tarla ölçümü ve Meteoroloji duyurusu esas alınır.</p>' +
      "</div></section>";
  }

  function diziMi(v) { return Object.prototype.toString.call(v) === "[object Array]"; }

  function saatlikAl(yanit, i) {
    var paket = diziMi(yanit) ? yanit[i] : yanit;
    return paket && paket.hourly ? paket.hourly : null;
  }

  function pencereYagis(saatler, yagis, bas, n) {
    var t = 0;
    for (var i = bas; i < saatler.length && i < bas + n; i++) t += Number(yagis[i] || 0);
    return t;
  }

  function bolgeyiIsle(bolge, h, calismaGunu) {
    if (!h || !h.time) return bolge;
    var time = h.time, T = h.temperature_2m, nem = h.relative_humidity_2m, cig = h.dew_point_2m;
    var yag = h.precipitation, bulut = h.cloud_cover, ruz = h.wind_speed_10m, hamle = h.wind_gusts_10m;
    var vpd = h.vapour_pressure_deficit, cape = h.cape, toprak = h.soil_moisture_0_to_7cm;
    var i, p, sinif, enKotu = "Yok", tmin = 99, tminIso = "", tminCig = null, tminRuz = null, tminBulut = null;
    var radyatif = 0, soguk = 0, hafif = 0, orta = 0, siddet = 0, ilk = null;
    var gunlukMap = {};
    var uygun = 0, dikkatli = 0, gunduz = 0, kisit = {};
    var araliklar = [], acik = null;
    var mantarGelecek = 0, sicakTop = 0, sicakN = 0;
    var tmax = -99, tmaxIso = "", vpdMax = -1, vpdIso = "", hamleMax = -1, hamleIso = "", ruzMax = -1, sicak35 = 0;
    var saatlikMax = -1, saatlikIso = "", capeMax = -1, capeIso = "";
    var yogusma = 0, isitma = 0, geceSaat = 0, geceMin = 99, geceMap = {};
    var yag3 = 0, yag7 = 0, yag5 = 0;
    var toprakNem = null, toprakZaman = "";
    var gelecekBas = -1;

    for (i = 0; i < time.length; i++) {
      p = saatParca(time[i]);
      if (p.tarih >= calismaGunu && gelecekBas < 0) gelecekBas = i;
    }
    if (gelecekBas < 0) gelecekBas = 0;

    for (i = 0; i < time.length; i++) {
      p = saatParca(time[i]);
      var t = Number(T[i]), n = Number(nem[i]), c = Number(cig[i]), ya = Number(yag[i] || 0);
      var bu = Number(bulut[i]), rz = Number(ruz[i]), hm = Number(hamle[i] || 0);
      var gelecek = p.tarih >= calismaGunu;
      if (!gelecek) {
        if (p.tarih >= kaydirGun(calismaGunu, -5)) yag5 += ya;
        continue;
      }
      sinif = ayazSinif(t, bu, rz);
      if (SIRA_SINIF[sinif] > SIRA_SINIF[enKotu]) enKotu = sinif;
      if (sinif !== "Yok" && !ilk) ilk = time[i];
      if (sinif === "Radyatif Ayaz") radyatif++;
      if (t <= 2) soguk++;
      if (t <= 0) hafif++;
      if (t <= -2) orta++;
      if (t <= -4) siddet++;
      if (t < tmin) { tmin = t; tminIso = time[i]; tminCig = c; tminRuz = rz; tminBulut = bu; }
      if (!gunlukMap[p.tarih]) gunlukMap[p.tarih] = { tarih: p.tarih, gun: gunAd(p.tarih), Tmin: t, Tmin_saati: p.saat, Tmin_aninda_cig_noktasi: c, Tmin_aninda_ruzgar_kmh: rz, Tmin_aninda_bulut_pct: bu, en_kotu_sinif: sinif };
      else {
        if (t < gunlukMap[p.tarih].Tmin) {
          gunlukMap[p.tarih].Tmin = t; gunlukMap[p.tarih].Tmin_saati = p.saat;
          gunlukMap[p.tarih].Tmin_aninda_cig_noktasi = c; gunlukMap[p.tarih].Tmin_aninda_ruzgar_kmh = rz; gunlukMap[p.tarih].Tmin_aninda_bulut_pct = bu;
        }
        if (SIRA_SINIF[sinif] > SIRA_SINIF[gunlukMap[p.tarih].en_kotu_sinif]) gunlukMap[p.tarih].en_kotu_sinif = sinif;
      }

      if (p.saatNo >= 6 && p.saatNo <= 19) {
        gunduz++;
        var sonraki = pencereYagis(time, yag, i + 1, 6);
        var ciy = (t - c) <= 1;
        var uygunMu = rz < 15 && ya === 0 && sonraki < 0.5 && t >= 5 && t <= 28 && n >= 40 && n <= 85 && t > 0 && !ciy;
        var dikkatMu = !uygunMu && rz < 20 && ya === 0 && t > 0 && ((rz >= 15 && rz < 20) || n < 40 || ciy);
        if (uygunMu) {
          uygun++;
          if (!acik) acik = { bas: time[i], son: time[i], sure: 1 };
          else { acik.son = time[i]; acik.sure++; }
        } else {
          if (acik) { araliklar.push(acik); acik = null; }
          if (dikkatMu) dikkatli++;
          if (ya > 0 || sonraki >= 0.5) kisit["Yağış"] = (kisit["Yağış"] || 0) + 1;
          else if (rz >= 15) kisit["Rüzgâr"] = (kisit["Rüzgâr"] || 0) + 1;
          else if (n > 85) kisit["Yüksek nem"] = (kisit["Yüksek nem"] || 0) + 1;
          else if (n < 40) kisit["Düşük nem"] = (kisit["Düşük nem"] || 0) + 1;
          else if (ciy) kisit["Çiy"] = (kisit["Çiy"] || 0) + 1;
        }
      } else if (acik) { araliklar.push(acik); acik = null; }

      if ((n >= 80 || ya > 0 || (t - c) <= 1) && t >= 10 && t <= 25) mantarGelecek++;
      sicakTop += t; sicakN++;
      if (t > tmax) { tmax = t; tmaxIso = time[i]; }
      if (t >= 35) sicak35++;
      if (vpd && vpd[i] != null && Number(vpd[i]) > vpdMax) { vpdMax = Number(vpd[i]); vpdIso = time[i]; }
      if (hm > hamleMax) { hamleMax = hm; hamleIso = time[i]; }
      if (rz > ruzMax) ruzMax = rz;
      if (ya > saatlikMax) { saatlikMax = ya; saatlikIso = time[i]; }
      if (cape && cape[i] != null && Number(cape[i]) > capeMax) { capeMax = Number(cape[i]); capeIso = time[i]; }
      yag7 += ya;
      if (p.tarih < kaydirGun(calismaGunu, 3)) yag3 += ya;
      if (toprak && toprak[i] != null && toprakNem == null) { toprakNem = Number(toprak[i]); toprakZaman = uzunSaat(time[i]); }

      var gece = p.saatNo >= 20 || p.saatNo <= 7;
      if (gece) {
        var geceId = p.saatNo <= 7 ? kaydirGun(p.tarih, -1) : p.tarih;
        if (!geceMap[geceId]) geceMap[geceId] = { yogusma_saat: 0, isitma_saat: 0, gece_min_sicaklik: t, gece_saat: 0 };
        geceMap[geceId].gece_saat++; geceSaat++;
        if (t < geceMap[geceId].gece_min_sicaklik) geceMap[geceId].gece_min_sicaklik = t;
        if (t < geceMin) geceMin = t;
        if ((t - c) <= 2) { yogusma++; geceMap[geceId].yogusma_saat++; }
        if (t <= 6) { isitma++; geceMap[geceId].isitma_saat++; }
      }
    }
    if (acik) araliklar.push(acik);
    araliklar.sort(function (a, b) { return b.sure - a.sure; });

    var gunluk = Object.keys(gunlukMap).sort().map(function (k) { return gunlukMap[k]; });
    bolge.A_ayaz = {
      Tmin_7gun: tmin, en_soguk_an: uzunSaat(tminIso), en_soguk_an_iso: tminIso.replace("T", " "),
      en_soguk_anda_cig_noktasi: tminCig, en_soguk_anda_ruzgar_kmh: tminRuz, en_soguk_anda_bulut_pct: tminBulut,
      en_dusuk_cig_noktasi_7gun: bolge.A_ayaz.en_dusuk_cig_noktasi_7gun,
      radyatif_ayaz_saat: radyatif, soguk_saat_T_2_alti: soguk, hafif_don_saat_T_0_alti: hafif,
      orta_don_saat_T_eksi2_alti: orta, siddetli_don_saat_T_eksi4_alti: siddet,
      ilk_risk_saati: ilk, risk_sinifi: enKotu, durum: ayazDurum(enKotu), gunluk: gunluk
    };
    var enIyi = araliklar[0];
    bolge.C_ilaclama.uygun_saat = uygun;
    bolge.C_ilaclama.dikkatli_saat = dikkatli;
    bolge.C_ilaclama.gunduz_saat_toplam = gunduz;
    bolge.C_ilaclama.en_iyi_zaman = enIyi ? (uzunSaat(enIyi.bas).replace(/ \d{2}:\d{2}$/, "") + " " + saatParca(enIyi.bas).saat + " ile " + saatParca(enIyi.son).saat) : "Uygun aralık yok";
    bolge.C_ilaclama.ana_kisit = Object.keys(kisit).sort(function (a, b) { return kisit[b] - kisit[a]; })[0] || "Yok";
    bolge.C_ilaclama.durum = uygun >= 20 ? "Rahat" : uygun >= 8 ? "Dikkat" : "Yüksek Risk";
    bolge.C_ilaclama.gunluk = gunluk.map(function (g) { return { tarih: g.tarih, gun: g.gun, uygun_saat: 0, dikkatli_saat: 0 }; });

    var mantarIndeks = Math.min(100, Math.round(mantarGelecek / 84 * 100));
    bolge.E_hastalik_zararli.mantari_gelecek7_saat = mantarGelecek;
    bolge.E_hastalik_zararli.mantari_gelecek7_indeks = mantarIndeks;
    bolge.E_hastalik_zararli.mantari_nem_basinci = Math.round((Number(bolge.E_hastalik_zararli.mantari_son7_indeks || 0) + mantarIndeks) / 2);
    bolge.E_hastalik_zararli.mantari_seviye = bolge.E_hastalik_zararli.mantari_nem_basinci >= 60 ? "Yüksek" : bolge.E_hastalik_zararli.mantari_nem_basinci >= 30 ? "Orta" : "Düşük";
    var ortSic = sicakN ? sicakTop / sicakN : 0;
    bolge.E_hastalik_zararli.gelecek7_ort_sicaklik = Math.round(ortSic * 10) / 10;
    var akt = ortSic <= 5 ? 0 : ortSic >= 30 ? 100 : Math.round((ortSic - 5) / 25 * 100);
    bolge.E_hastalik_zararli.zararli_aktivite_indeksi = akt;
    bolge.E_hastalik_zararli.zararli_aktivite_seviye = akt >= 60 ? "Yüksek" : akt >= 30 ? "Orta" : "Düşük";

    bolge.F_sicak_vpd_firtina.Tmax_7gun = tmax;
    bolge.F_sicak_vpd_firtina.Tmax_zamani = uzunSaat(tmaxIso);
    bolge.F_sicak_vpd_firtina.sicak_stres_saat_35_ustu = sicak35;
    if (vpdMax >= 0) { bolge.F_sicak_vpd_firtina.maks_vpd_kpa = Math.round(vpdMax * 100) / 100; bolge.F_sicak_vpd_firtina.maks_vpd_zamani = uzunSaat(vpdIso); }
    bolge.F_sicak_vpd_firtina.maks_hamle_kmh = hamleMax;
    bolge.F_sicak_vpd_firtina.maks_hamle_zamani = uzunSaat(hamleIso);
    bolge.F_sicak_vpd_firtina.maks_ruzgar_kmh = ruzMax;
    bolge.F_sicak_vpd_firtina.one_cikan = sicak35 ? "Sıcak stres" : hamleMax >= 60 ? "Fırtına hamlesi" : "Yok";
    bolge.F_sicak_vpd_firtina.durum = (sicak35 || hamleMax >= 60) ? "Yüksek Risk" : (tmax >= 32 || hamleMax >= 50) ? "Dikkat" : "Rahat";

    if (toprakNem != null) {
      bolge.G_toprak_tavi.toprak_nemi_0_7cm_m3m3 = Math.round(toprakNem * 1000) / 1000;
      bolge.G_toprak_tavi.toprak_nemi_zamani = toprakZaman;
    }
    bolge.G_toprak_tavi.son_5_gun_yagis_mm = Math.round(yag5 * 10) / 10;
    bolge.G_toprak_tavi.gelecek_3_gun_yagis_mm = Math.round(yag3 * 10) / 10;
    bolge.G_toprak_tavi.gelecek_7_gun_yagis_mm = Math.round(yag7 * 10) / 10;
    var nemT = bolge.G_toprak_tavi.toprak_nemi_0_7cm_m3m3;
    var giris = (nemT >= 0.38 || yag5 >= 40) ? "Çamurlu / Bekle" : (nemT >= 0.30 || yag5 >= 20 || yag3 >= 10) ? "Nemli / Dikkatli" : "Traktör/ekipman girebilir";
    bolge.G_toprak_tavi.tarlaya_giris = giris;
    bolge.G_toprak_tavi.gubre_yikanma_riski = yag3 >= 25 ? "Yüksek" : yag3 >= 10 ? "Orta" : "Düşük";
    bolge.G_toprak_tavi.durum = giris.indexOf("Çamurlu") === 0 || bolge.G_toprak_tavi.gubre_yikanma_riski === "Yüksek" ? "Yüksek Risk" : giris.indexOf("Nemli") === 0 ? "Dikkat" : "Rahat";

    bolge.B_yagis_kuraklik.gelecek_7_gun_yagis_mm = Math.round(yag7 * 10) / 10;
    bolge.B_yagis_kuraklik.son_7_gun_yagis_mm = Math.round(yag5 * 10) / 10;

    var yag24 = 0, yag24max = 0;
    for (i = gelecekBas; i < time.length; i++) {
      yag24 = pencereYagis(time, yag, i, 24);
      if (yag24 > yag24max) yag24max = yag24;
    }
    bolge.H_saganak_dolu.maks_saatlik_yagis_mm = Math.round(saatlikMax * 10) / 10;
    bolge.H_saganak_dolu.maks_saatlik_yagis_zamani = uzunSaat(saatlikIso);
    bolge.H_saganak_dolu.maks_24s_yagis_mm = Math.round(yag24max * 10) / 10;
    if (capeMax >= 0) { bolge.H_saganak_dolu.maks_cape_jkg = capeMax; bolge.H_saganak_dolu.maks_cape_zamani = uzunSaat(capeIso); }
    bolge.H_saganak_dolu.maks_hamle_kmh = hamleMax;
    bolge.H_saganak_dolu.uyari = (saatlikMax >= 20 || yag24max >= 75) ? "Yüksek" : (saatlikMax >= 7.5 || yag24max >= 40 || capeMax >= 1000 || (capeMax >= 500 && hamleMax >= 60)) ? "Dikkat" : "Yok";

    var geceSay = Object.keys(geceMap).length || 1;
    bolge.I_sera_gece.yogusma_saat = yogusma;
    bolge.I_sera_gece.isitma_saat = isitma;
    bolge.I_sera_gece.gece_saat_toplam = geceSaat;
    bolge.I_sera_gece.gece_sayisi = geceSay;
    bolge.I_sera_gece.gece_basina_isitma_saat = Math.round(isitma / geceSay * 10) / 10;
    bolge.I_sera_gece.gece_basina_yogusma_saat = Math.round(yogusma / geceSay * 10) / 10;
    bolge.I_sera_gece.gece_min_sicaklik = geceMin;
    bolge.I_sera_gece.durum = isitma >= 12 || geceMin <= 2 ? "Dikkat" : "Rahat";
    return bolge;
  }

  function kaydirGun(iso, n) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.toISOString().slice(0, 10);
  }

  function genelOzetYaz(rapor) {
    var en = null, ilac = null, uyari = [];
    rapor.bolgeler.forEach(function (b) {
      if (!en || b.A_ayaz.Tmin_7gun < en.A_ayaz.Tmin_7gun) en = b;
      if (!ilac || b.C_ilaclama.uygun_saat > ilac.C_ilaclama.uygun_saat) ilac = b;
      if (b.A_ayaz.durum !== "Rahat") uyari.push(b.kisa_ad);
    });
    rapor.genel_ozet = {
      ayaz_don_uyarisi_olan_bolge: uyari.length,
      ayaz_don_uyarisi_olan_bolgeler: uyari,
      en_dusuk_sicaklik: en.A_ayaz.Tmin_7gun,
      en_dusuk_sicaklik_bolge: en.kisa_ad,
      en_dusuk_sicaklik_zamani: en.A_ayaz.en_soguk_an,
      en_genis_ilaclama_penceresi_saat: ilac.C_ilaclama.uygun_saat,
      en_genis_ilaclama_bolge: ilac.kisa_ad,
      ortalama_bolge_ndvi: rapor.genel_ozet && rapor.genel_ozet.ortalama_bolge_ndvi
    };
  }

  function canliUrl(rapor) {
    var lat = [], lon = [];
    rapor.bolgeler.forEach(function (b) { lat.push(b.merkez_lat); lon.push(b.merkez_lon); });
    return "https://api.open-meteo.com/v1/forecast?latitude=" + lat.join(",") + "&longitude=" + lon.join(",") +
      "&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,precipitation,cloud_cover,wind_speed_10m,wind_gusts_10m,vapour_pressure_deficit,cape,soil_moisture_0_to_7cm" +
      "&timezone=Europe%2FIstanbul&forecast_days=7&past_days=5&wind_speed_unit=kmh";
  }

  function canliUygula(rapor, yanit) {
    var kopya = JSON.parse(JSON.stringify(rapor));
    kopya.bolgeler.forEach(function (b, i) {
      var h = saatlikAl(yanit, i);
      if (!h) throw new Error("saatlik yok");
      bolgeyiIsle(b, h, kopya.calisma_gunu);
    });
    genelOzetYaz(kopya);
    kopya.uretim_zamani_tsi = "Canlı Open-Meteo güncellemesi";
    kopya._canli = true;
    return kopya;
  }

  var durum = { rapor: null, geo: null, kayitli: null, secili: "hepsi" };

  function yenile() {
    var kokEl = document.getElementById("tarsus-kok");
    if (!kokEl || !durum.rapor) return;
    kokEl.innerHTML = ciz(durum.rapor, durum.geo, durum.secili);
    baglan();
  }

  function bolgeSec(id) {
    durum.secili = id || "hepsi";
    yenile();
  }

  function baglan() {
    var kokEl = document.getElementById("tarsus-kok");
    if (!kokEl || kokEl.getAttribute("data-bagli") === "1") {
      var btn0 = document.getElementById("trz-canli");
      if (btn0 && btn0.getAttribute("data-bagli") !== "1") {
        btn0.setAttribute("data-bagli", "1");
        btn0.addEventListener("click", canliYenile);
      }
      return;
    }
    kokEl.setAttribute("data-bagli", "1");
    kokEl.addEventListener("click", function (ev) {
      var el = ev.target.closest("[data-bolge]");
      if (!el || !kokEl.contains(el)) return;
      bolgeSec(el.getAttribute("data-bolge"));
    });
    kokEl.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var el = ev.target.closest("[data-bolge]");
      if (!el || !kokEl.contains(el)) return;
      ev.preventDefault();
      bolgeSec(el.getAttribute("data-bolge"));
    });
    var btn = document.getElementById("trz-canli");
    if (btn) {
      btn.setAttribute("data-bagli", "1");
      btn.addEventListener("click", canliYenile);
    }
  }

  function canliYenile() {
    var durumEl = document.getElementById("trz-canli-durum");
    if (durumEl) durumEl.textContent = "Canlı veri isteniyor…";
    fetch(canliUrl(durum.kayitli)).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (yanit) {
      durum.rapor = canliUygula(durum.kayitli, yanit);
      yenile();
      var d = document.getElementById("trz-canli-durum");
      if (d) d.textContent = "Canlı Open-Meteo 7 günlük saatlik tahmin gösteriliyor. SPEI, uydu NDVI ve yıllık su dengesi kayıtlı günlük dosyadan duruyor.";
    }).catch(function () {
      durum.rapor = JSON.parse(JSON.stringify(durum.kayitli));
      yenile();
      var d = document.getElementById("trz-canli-durum");
      if (d) d.textContent = "Canlı kaynak yanıt vermedi. Kayıtlı günlük veri gösterilmeye devam ediyor.";
    });
  }

  function baslat() {
    var kokEl = document.getElementById("tarsus-kok");
    if (!kokEl) return;
    Promise.all([
      fetch("/ayaz/tarsus-gunluk.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }),
      fetch("/ayaz/tarsus-bolgeler.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    ]).then(function (v) {
      durum.kayitli = v[0];
      durum.rapor = JSON.parse(JSON.stringify(v[0]));
      durum.geo = v[1];
      baglan();
    }).catch(function () {
      if (!kokEl.querySelector("#tarsus")) {
        kokEl.innerHTML = '<section class="trz"><div class="kap"><p>Tarsus bölge verisi şu an yüklenemedi. Biraz sonra yeniden deneyin.</p></div></section>';
      } else baglan();
    });
  }

  var api = { ciz: ciz, canliUygula: canliUygula, ayazSinif: ayazSinif, KATMANLAR: KATMANLAR };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat);
  else baslat();
})(typeof globalThis !== "undefined" ? globalThis : this);
