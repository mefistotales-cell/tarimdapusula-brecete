/* Sipariş formu: gönderiyi cukurovadefteri Worker'ının iç e-posta kapısı (POSTA servis bağlantısı) ile Brevo'dan e-postaya iletir.
   Bilgi yalnızca e-postaya yazılır, hiçbir yerde saklanmaz. Alıcı ayarlar.json'daki "eposta"dır. */
import AYAR from './ayarlar.json';
const sayac = new Map();
const temiz = (v, s) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, s);
const html = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yanit = (g, d) => new Response(JSON.stringify(g), { status: d, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
function sinirda(ip) {
  const simdi = Date.now(); const liste = (sayac.get(ip) || []).filter((t) => simdi - t < 3600000);
  if (liste.length >= 5) return true; liste.push(simdi); sayac.set(ip, liste); if (sayac.size > 5000) sayac.clear(); return false;
}
export async function siparisGonder(request, env) {
  let g; try { g = await request.json(); } catch (e) { return yanit({ ok: false, hata: 'bicim' }, 400); }
  if (g.web) return yanit({ ok: true }, 200);
  if (sinirda(request.headers.get('CF-Connecting-IP') || 'bilinmiyor')) return yanit({ ok: false, hata: 'sik' }, 429);
  const ad = temiz(g.ad, 100), telefon = temiz(g.telefon, 30), yer = temiz(g.yer, 120), paket = temiz(g.paket, 120), mesaj = temiz(g.mesaj, 3000);
  if (!ad || telefon.replace(/\D/g, '').length < 7) return yanit({ ok: false, hata: 'eksik' }, 400);
  if (!AYAR.eposta || !env.POSTA) return yanit({ ok: false, hata: 'ayar' }, 500);
  const satir = [['Ad soyad', ad], ['Telefon', telefon], ['İl / ilçe', yer || '-'], ['Paket ve adet', paket || '-']];
  const icerik = '<h2>Yeni sipariş</h2><table>' + satir.map(([k, v]) => '<tr><td><b>' + k + '</b></td><td>' + html(v) + '</td></tr>').join('') + '</table><h3>Not</h3><p style="white-space:pre-wrap">' + html(mesaj || '-') + '</p><p style="color:#777">saygitarim.com sipariş formundan geldi.</p>';
  const ok = await env.POSTA.gonder({ sender: { name: 'Saygı Tarım sipariş' }, to: [{ email: AYAR.eposta, name: 'Saygı Tarım' }], subject: 'Sipariş: ' + ad + (paket ? ' (' + paket + ')' : ''), htmlContent: icerik });
  return ok ? yanit({ ok: true }, 200) : yanit({ ok: false, hata: 'gonderim' }, 502);
}
