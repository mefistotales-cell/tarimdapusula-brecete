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
      "<h1>Don ve Kuraklık Bülteni <span class=\"ayz-h1-alt\">Adana, Mersin, Hatay</span></h1>" +
      '<p class="ayz-tarih"><b>' + e(uzunTarih(b.tarih)) + "</b> · " + oglen + " · " + e(saat) + " güncellemesi</p>" +
      '<p class="ayz-ozet">' + e(b.ozet.don) + "</p>" +
      '<p class="ayz-ozet">' + e(b.ozet.kuraklik) + "</p>" +
      '</div><div class="ayz-iller" aria-label="İl özeti">' + iller + "</div></div></section>";
  }

  function hucre(g) {
    if (!g) return '<td class="ayz-hucre">–</td>';
    var alt = g.acik_sakin ? '<small>☾ açık, sakin</small>' : (g.nem_yuzde != null ? "<small>nem %" + Math.round(g.nem_yuzde) + "</small>" : "");
    var baslik = "En düşük " + sayi(g.en_dusuk_c) + " °C, saat " + g.saat +
      (g.nem_yuzde != null ? ", nem %" + Math.round(g.nem_yuzde) : "") +
      (g.ciy_noktasi_c != null ? ", çiy noktası " + sayi(g.ciy_noktasi_c) + " °C" : "") +
      (g.bulut_yuzde != null ? ", bulut %" + Math.round(g.bulut_yuzde) : "") +
      (g.ruzgar_ms != null ? ", rüzgâr " + sayi(g.ruzgar_ms) + " m/s" : "");
    return '<td class="ayz-hucre"><span class="ayz-sic ' + e(g.seviye) + '" title="' + e(baslik) + '">' +
      sayi(g.en_dusuk_c) + "°" + alt + "</span></td>";
  }

  function satir(n, geceler, ek) {
    var a = n.anlik || {};
    var gecemap = {};
    ((n.don && n.don.geceler) || []).forEach(function (g) { gecemap[g.gece] = g; });
    var yarin = (n.gunler || []).filter(function (g) { return g.adim >= 6; })[0];
    return '<tr class="' + (ek || "") + '" data-il="' + e(n.il) + '" data-seviye="' + e(enKotuSeviye(n)) + '">' +
      '<th scope="row"><span class="ayz-yer">' + e(n.ad) +
      (n.tur === "koy" ? "<small>" + e(n.ilce) + " köyü</small>" : "") + "</span>" + (n._koyDugme || "") + "</th>" +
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
      '<p class="ayz-bolum-alt">Her kutu o gecenin 18.00 ile ertesi sabah 09.00 arasındaki en düşük hava sıcaklığıdır. Renk don riskini gösterir. ' +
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
    var kartlar = b.iller.map(function (il) {
      var satirlar = il.noktalar.filter(function (n) { return n.tur !== "koy" && n.kuraklik && n.kuraklik.seviye !== "veri_yok"; }).map(function (n) {
        var k = n.kuraklik;
        var yz = Math.max(0, Math.min(100, k.yuzdelik));
        return '<div class="ayz-kur-satir"><div class="ayz-kur-ust">' + e(n.ad) + "<span>" + Math.round(k.yuzdelik) + ". yüzdelik</span></div>" +
          '<div class="ayz-cubuk" role="img" aria-label="' + e(n.ad + ": " + Math.round(k.yuzdelik) + ". yüzdelik, " + SEVIYE_AD[k.seviye]) + '"><i style="left:' + yz + '%"></i></div>' +
          '<div class="ayz-kur-alt">30 günde yağış <b>' + sayi(k.yagis_mm, 0) + " mm</b> (olağan " + sayi(k.iklim_yagis_medyan_mm, 0) + " mm) · " +
          "su ihtiyacı " + sayi(k.et0_mm, 0) + " mm · 7 günde beklenen yağış <b>" + sayi(n.yagis_7g_mm) + " mm</b></div></div>";
      }).join("");
      return '<div class="ayz-kur-il"><h3>' + e(il.il) + rozet(il.kuraklik_seviye) + "</h3>" + satirlar + "</div>";
    }).join("");
    var son = null;
    b.iller.forEach(function (il) { il.noktalar.forEach(function (n) { if (n.kuraklik && n.kuraklik.son_veri_gunu) son = n.kuraklik.son_veri_gunu; }); });
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><div><h2>Kuraklık: son 30 gün</h2>' +
      '<p class="ayz-bolum-alt">Son 30 günün su açığı (bitkinin su ihtiyacı eksi yağış), 2001–2025 arasındaki aynı dönemle karşılaştırılır. ' +
      "Nokta sağa gittikçe dönem olağandan kuraktır." + (son ? " Veri " + e(uzunTarih(son)) + " tarihine kadardır." : "") + "</p></div></div>" +
      '<div class="ayz-kur">' + kartlar + "</div></div></section>";
  }

  function anahtar(b) {
    return '<section class="ayz-bolum"><div class="kap"><div class="ayz-bolum-bas"><h2>Nasıl okunur?</h2></div><div class="ayz-anahtar">' +
      "<div>" + rozet("yuksek") + "<p>Gece en düşük sıcaklık 0 °C veya altında. Don bekleniyor.</p></div>" +
      "<div>" + rozet("orta") + "<p>0 ile 2 °C arası. Özellikle açık ve rüzgârsız gecede bitki seviyesinde don olabilir.</p></div>" +
      "<div>" + rozet("dusuk") + "<p>2 °C üstü. Don beklenmiyor.</p></div>" +
      '<div><span class="ayz-roz orta">Kuraklık</span><p>75. yüzdelik üstü orta, 90. yüzdelik üstü yüksek. Resmî kuraklık ilanı değildir.</p></div>' +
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

  function ciz(b) { return eskiUyari(b) + bas(b) + donTablosu(b) + kuraklik(b) + anahtar(b); }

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
