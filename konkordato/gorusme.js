/* Görüşme talebi formu: gönderiyi Brevo üzerinden Mehmet Salih Şahbaz'ın e-posta adresine iletir.
   Brevo anahtarı depoda değil: Worker'da BREVO_API_KEY varsa doğrudan, yoksa cukurovadefteri Worker'ının iç kapısı (POSTA servis bağlantısı) ile gönderilir.
   Gönderilen bilgi yalnızca e-postaya yazılır, hiçbir yerde saklanmaz. */
const ALICI = 'smmm.sahbaz33@hotmail.com';
const GONDEREN = { name: 'konkordatotakip.org form', email: 'bilgi@cukurovadefteri.com' };
const EPOSTA_RE = /^[^\s@,;<>"]{1,64}@[^\s@,;<>"]{1,190}\.[a-zA-Z]{2,24}$/;
const sayac = new Map();

const temiz = (v, s) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, s);
const html = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yanit = (g, d) => new Response(JSON.stringify(g), { status: d, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
function sinirda(ip) {
  const simdi = Date.now();
  const liste = (sayac.get(ip) || []).filter((t) => simdi - t < 3600000);
  if (liste.length >= 5) return true;
  liste.push(simdi); sayac.set(ip, liste);
  if (sayac.size > 5000) sayac.clear();
  return false;
}

export async function gorusmeGonder(request, env) {
  let g;
  try { g = await request.json(); } catch (e) { return yanit({ ok: false, hata: 'bicim' }, 400); }
  if (g.web) return yanit({ ok: true }, 200); /* tuzak alanı dolu: bot */
  if (sinirda(request.headers.get('CF-Connecting-IP') || 'bilinmiyor')) return yanit({ ok: false, hata: 'sik' }, 429);
  const ad = temiz(g.ad, 100), telefon = temiz(g.telefon, 30), eposta = temiz(g.eposta, 200), mesaj = temiz(g.mesaj, 5000), sayfa = temiz(g.sayfa, 200);
  if (!ad || telefon.replace(/\D/g, '').length < 7 || !mesaj || (eposta && !EPOSTA_RE.test(eposta))) return yanit({ ok: false, hata: 'eksik' }, 400);
  const satirlar = [['Ad soyad', ad], ['Telefon', telefon], ['E-posta', eposta || '-'], ['Sayfa', sayfa || '/']];
  const icerik = '<h2>Görüşme talebi</h2><table>' + satirlar.map(([k, v]) => '<tr><td><b>' + k + '</b></td><td>' + html(v) + '</td></tr>').join('') + '</table>' +
    '<h3>Mesaj</h3><p style="white-space:pre-wrap">' + html(mesaj) + '</p><p style="color:#777">konkordatotakip.org görüşme formundan geldi.</p>';
  const govde = { sender: GONDEREN, to: [{ email: ALICI, name: 'Mehmet Salih Şahbaz' }], subject: 'Görüşme talebi: ' + ad, htmlContent: icerik };
  if (eposta) govde.replyTo = { email: eposta, name: ad };
  let ok = false;
  if (env.BREVO_API_KEY) {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(govde)
    });
    ok = r.ok;
  } else if (env.POSTA) {
    ok = await env.POSTA.gonder(govde); /* cukurovadefteri Worker'ının iç e-posta kapısı */
  } else return yanit({ ok: false, hata: 'ayar' }, 500);
  return ok ? yanit({ ok: true }, 200) : yanit({ ok: false, hata: 'gonderim' }, 502);
}
