/* Arama metni normalleştirme: hem D1'e yazarken (araclar/d1-esitle.mjs) hem ararken (functions/api/ara.js) aynı kural.
   Türkçe küçük harf, şapka/çengel kaldırılır, harf ve rakam dışındaki her şey boşluk olur: "İlaç" -> "ilac", "B-Reçete" -> "b recete". */
var HARF = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
export function normallestir(s) {
  return String(s == null ? "" : s).toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, function (c) { return HARF[c]; })
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
/* Bir yazının aranacak metni: başlık, özet ve gövde. */
export function aramaMetni(y) {
  var govde = Array.isArray(y.govde) ? y.govde.join(" ") : (y.govde || "");
  return normallestir([y.baslik, y.seoBaslik, y.ozet, y.etiket, govde].filter(Boolean).join(" "));
}
