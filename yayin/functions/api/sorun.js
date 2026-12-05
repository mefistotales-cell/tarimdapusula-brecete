/* "Sorununu anlat" formu: gönderiyi Brevo üzerinden bilgi@cukurovadefteri.com adresine e-posta olarak iletir.
   Brevo anahtarı depoda değil; Worker'ın BREVO_API_KEY gizli değişkeninde durur. Gönderilen bilgi hiçbir yerde saklanmaz. */
var ALICI = "bilgi@cukurovadefteri.com";
var GONDEREN = { name: "\xC7ukurova Defteri form", email: "bilgi@cukurovadefteri.com" };
var EPOSTA_RE = /^[^\s@,;<>"]{1,64}@[^\s@,;<>"]{1,190}\.[a-zA-Z]{2,24}$/;
var sayac = /* @__PURE__ */ new Map();
function temiz(v, sinir) {
  return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, sinir);
}
function html(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function yanit(govde2, durum) {
  return new Response(JSON.stringify(govde2), { status: durum, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
function sinirda(ip) {
  const simdi = Date.now();
  const liste = (sayac.get(ip) || []).filter((t) => simdi - t < 36e5);
  if (liste.length >= 5) return true;
  liste.push(simdi);
  sayac.set(ip, liste);
  if (sayac.size > 5e3) sayac.clear();
  return false;
}
export async function onRequestPost({ request, env }) {
  let g;
  try {
    g = await request.json();
  } catch (e) {
    return yanit({ ok: false, hata: "bicim" }, 400);
  }
  if (g.web) return yanit({ ok: true }, 200);
  const ip = request.headers.get("CF-Connecting-IP") || "bilinmiyor";
  if (sinirda(ip)) return yanit({ ok: false, hata: "sik" }, 429);
  const ad = temiz(g.ad, 100);
  const yer = temiz(g.yer, 120);
  const eposta = temiz(g.eposta, 200);
  const telefon = temiz(g.telefon, 30);
  const konu = temiz(g.konu, 80) || "Di\u011Fer";
  const sorun = temiz(g.sorun, 5e3);
  if (!ad || !yer || !EPOSTA_RE.test(eposta) || sorun.length < 10) return yanit({ ok: false, hata: "eksik" }, 400);
  if (!env.BREVO_API_KEY) return yanit({ ok: false, hata: "ayar" }, 500);
  const satirlar = [["Ad soyad", ad], ["Yer", yer], ["E-posta", eposta], ["Telefon", telefon || "-"], ["Konu", konu]];
  const icerik = "<h2>Sorun bildirimi</h2><table>" + satirlar.map(([k, v]) => "<tr><td><b>" + k + "</b></td><td>" + html(v) + "</td></tr>").join("") + '</table><h3>Sorun</h3><p style="white-space:pre-wrap">' + html(sorun) + '</p><p style="color:#777">cukurovadefteri.com "Sorununu anlat" formundan geldi. Yan\u0131tla dedi\u011Finizde e-posta g\xF6nderen ki\u015Fiye gider.</p>';
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      sender: GONDEREN,
      to: [{ email: ALICI }],
      replyTo: { email: eposta, name: ad },
      subject: "Sorun bildirimi: " + konu + " (" + yer + ")",
      htmlContent: icerik
    })
  });
  if (!r.ok) return yanit({ ok: false, hata: "gonderim" }, 502);
  return yanit({ ok: true }, 200);
}
