/* TarımPusula B-Reçete · e-posta bildirim ucu (Cloudflare Worker, test sürümü)
   İstek: POST JSON {to, ad, konu_tipi: "recete"|"uygulama"|"hasat"|"cikis", alanlar:{...}}
   Yalnızca sitenin kökeninden kabul edilir; tek alıcı; metinler sabit şablondan üretilir.
   Brevo anahtarı Worker gizli değişkeni BREVO_API_KEY içinde durur. */
const ORIGINS = ["https://www.cukurovadefteri.com", "https://cukurovadefteri.com"];
const LIMIT_PER_MIN = 5, LIMIT_PER_DAY = 40;
const hits = new Map(); // IP başına basit bellek içi sayaç (örnek başına)

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...(origin ? cors(origin) : {}) }
  });
}
function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 120);
}
function rateLimited(ip) {
  const now = Date.now();
  const h = (hits.get(ip) || []).filter(t => now - t < 86400000);
  const lastMin = h.filter(t => now - t < 60000).length;
  if (lastMin >= LIMIT_PER_MIN || h.length >= LIMIT_PER_DAY) { hits.set(ip, h); return true; }
  h.push(now); hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return false;
}
const EMAIL_RE = /^[^\s@,;<>"]{1,64}@[^\s@,;<>"]{1,190}\.[a-zA-Z]{2,24}$/;
const NOT = "(TarımPusula test sürümü: bu ileti örnek veriyle gönderilmiştir. Gerçek kişi bilgisi kullanmayın.)";

function sablon(tip, ad, a, site) {
  const panel = site + "/ciftci-panel.html";
  const selam = "Merhaba" + (ad ? " " + ad : "") + ",";
  if (tip === "recete") {
    const no = clean(a.recete_no, 40) || "yeni";
    return {
      konu: "TarımPusula: " + no + " numaralı reçeteniz hazır",
      satirlar: [selam,
        (clean(a.bayi, 80) || "Bayiniz") + " size " + no + " numaralı reçeteyi gönderdi.",
        a.urun ? "Ürün: " + clean(a.urun, 60) + (a.parsel ? " · Parsel: " + clean(a.parsel, 80) : "") : "",
        a.ilaclar ? "İlaçlar: " + clean(a.ilaclar, 300) : "",
        "Reçeteyi görmek ve onaylamak için: " + panel]
    };
  }
  if (tip === "uygulama") {
    return {
      konu: "TarımPusula: ilaç uygulama hatırlatması",
      satirlar: [selam,
        "Reçetenizdeki uygulama zamanı yaklaştı.",
        a.recete_no ? "Reçete: " + clean(a.recete_no, 40) : "",
        a.ilac ? "İlaç: " + clean(a.ilac, 120) : "",
        a.parsel ? "Parsel: " + clean(a.parsel, 80) : "",
        a.tarih ? "Planlanan tarih: " + clean(a.tarih, 30) : "",
        "Uygulamayı yaptıktan sonra panelden işaretleyin: " + panel]
    };
  }
  if (tip === "hasat") {
    return {
      konu: "TarımPusula: hasat öncesi bekleme süresi hatırlatması",
      satirlar: [selam,
        "Son ilaç uygulamanızın hasat öncesi bekleme süresi devam ediyor.",
        a.ilac ? "İlaç: " + clean(a.ilac, 120) : "",
        a.parsel ? "Parsel: " + clean(a.parsel, 80) : "",
        a.tarih ? "Hasat için en erken tarih: " + clean(a.tarih, 30) : "",
        "Bu tarihten önce hasat yapmayın. Ayrıntılar için: " + panel]
    };
  }
  if (tip === "cikis") {
    const kalemler = Array.isArray(a.kalemler) ? a.kalemler.slice(0, 20).map(k => clean(k, 240)).filter(Boolean) : [];
    return {
      konu: "TarımPusula: ürün çıkışı için onayınız bekleniyor",
      satirlar: [selam,
        (clean(a.bayi, 80) || "Bayiniz") + " " + clean(a.tarih, 20) + " tarihinde size bitki koruma ürünü çıkışı yaptı. Bu ileti bir onay isteğidir.",
        a.urun ? "Önerilen bitki: " + clean(a.urun, 60) : "",
        a.parsel ? "Önerilen parsel: " + clean(a.parsel, 80) : "",
        ...kalemler,
        "Bu çıkış üretici kayıt defterinize işlendi ve şu an onay bekliyor. Ürünleri teslim aldığınızı ve uyguladığınız parseli beyan etmeniz isteniyor. Onayınızdan sonra kayıt çiftçi onaylı sayılır.",
        "Bu bağlantı 14 gün geçerlidir.",
        "Düğme açılmazsa çiftçi panelini açın: " + (site || "") + "/ciftci-panel.html"],
      dugme: guvenliHttps(a.onay_url) ? { metin: "Onayla", href: guvenliHttps(a.onay_url) } : null
    };
  }
  return null;
}

function guvenliHttps(url) {
  const s = clean(url, 800);
  return /^https:\/\/[^\s]+$/i.test(s) ? s : "";
}

function htmlOf(lines, dugme) {
  const e = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const attr = s => e(s).replace(/"/g, "&quot;");
  const btn = dugme && dugme.href
    ? '<p style="margin:16px 0"><a href="' + attr(dugme.href) + '" style="display:inline-block;background:#123c2c;color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;line-height:1.2;padding:14px 22px;border-radius:10px">' + e(dugme.metin || "Onayla") + "</a></p>"
    : "";
  return '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#1f2a1f">' +
    lines.map(l => "<p style=\"margin:0 0 8px\">" + e(l) + "</p>").join("") + btn + "</div>";
}

export { sablon, htmlOf };

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const okOrigin = ORIGINS.includes(origin) ? origin : "";
    if (req.method === "OPTIONS") {
      return okOrigin ? new Response(null, { status: 204, headers: cors(okOrigin) }) : new Response(null, { status: 403 });
    }
    if (req.method !== "POST") return json({ ok: false, hata: "Yalnızca POST kabul edilir." }, 405, okOrigin);
    if (!okOrigin) return json({ ok: false, hata: "İzin verilmeyen köken." }, 403, "");
    const ip = req.headers.get("CF-Connecting-IP") || "yok";
    if (rateLimited(ip)) return json({ ok: false, hata: "Çok fazla istek. Biraz sonra yeniden deneyin." }, 429, okOrigin);
    let b;
    try { b = await req.json(); } catch (e) { return json({ ok: false, hata: "Geçersiz JSON." }, 400, okOrigin); }
    const to = clean(b && b.to, 254);
    if (Array.isArray(b && b.to) || !EMAIL_RE.test(to)) return json({ ok: false, hata: "Tek ve geçerli bir e-posta adresi gerekli." }, 400, okOrigin);
    const t = sablon(clean(b.konu_tipi, 20), clean(b.ad, 60), (b.alanlar && typeof b.alanlar === "object") ? b.alanlar : {}, env.SITE_URL || ORIGINS[0]);
    if (!t) return json({ ok: false, hata: "Bilinmeyen konu tipi (recete, uygulama, hasat, cikis)." }, 400, okOrigin);
    if (!env.BREVO_API_KEY || !env.SENDER_EMAIL) return json({ ok: false, hata: "Sunucu ayarı eksik." }, 500, okOrigin);
    const lines = t.satirlar.filter(Boolean).concat(["", NOT]);
    const payload = {
      sender: { email: env.SENDER_EMAIL, name: env.SENDER_NAME || "TarımPusula B-Reçete" },
      to: [{ email: to }],
      subject: t.konu,
      textContent: lines.join("\n"),
      htmlContent: htmlOf(lines.filter(Boolean), t.dugme),
      tags: ["brecete", clean(b.konu_tipi, 20)]
    };
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    });
    const txt = await r.text();
    let data; try { data = JSON.parse(txt); } catch (e) { data = { raw: txt.slice(0, 300) }; }
    if (!r.ok) return json({ ok: false, hata: "Brevo gönderimi reddetti.", brevo_durum: r.status, brevo: data }, 502, okOrigin);
    return json({ ok: true, messageId: data.messageId || null }, 200, okOrigin);
  }
};
