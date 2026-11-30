/* "Sorununu anlat" formu: gönderiyi Brevo üzerinden bilgi@cukurovadefteri.com adresine e-posta olarak iletir.
   Brevo anahtarı depoda değil; Cloudflare Pages ayarlarında BREVO_API_KEY gizli değişkeni olarak durur.
   Gönderilen bilgi yalnızca e-postaya yazılır, hiçbir yerde saklanmaz. */
const ALICI = 'bilgi@cukurovadefteri.com';
const GONDEREN = { name: 'Çukurova Defteri form', email: 'bilgi@cukurovadefteri.com' };
const EPOSTA_RE = /^[^\s@,;<>"]{1,64}@[^\s@,;<>"]{1,190}\.[a-zA-Z]{2,24}$/;
const sayac = new Map();

function temiz(v, sinir) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, sinir);
}
function html(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function yanit(govde, durum) {
  return new Response(JSON.stringify(govde), { status: durum, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
function sinirda(ip) {
  const simdi = Date.now();
  const liste = (sayac.get(ip) || []).filter((t) => simdi - t < 3600000);
  if (liste.length >= 5) return true;
  liste.push(simdi);
  sayac.set(ip, liste);
  if (sayac.size > 5000) sayac.clear();
  return false;
}

export async function onRequestPost({ request, env }) {
  let g;
  try { g = await request.json(); } catch (e) { return yanit({ ok: false, hata: 'bicim' }, 400); }
  if (g.web) return yanit({ ok: true }, 200); /* tuzak alanı dolu: bot. Sessizce kabul et, gönderme. */
  const ip = request.headers.get('CF-Connecting-IP') || 'bilinmiyor';
  if (sinirda(ip)) return yanit({ ok: false, hata: 'sik' }, 429);

  const ad = temiz(g.ad, 100);
  const yer = temiz(g.yer, 120);
  const eposta = temiz(g.eposta, 200);
  const telefon = temiz(g.telefon, 30);
  const konu = temiz(g.konu, 80) || 'Diğer';
  const sorun = temiz(g.sorun, 5000);
  if (!ad || !yer || !EPOSTA_RE.test(eposta) || sorun.length < 10) return yanit({ ok: false, hata: 'eksik' }, 400);
  if (!env.BREVO_API_KEY) return yanit({ ok: false, hata: 'ayar' }, 500);

  const satirlar = [['Ad soyad', ad], ['Yer', yer], ['E-posta', eposta], ['Telefon', telefon || '-'], ['Konu', konu]];
  const icerik = '<h2>Sorun bildirimi</h2><table>' + satirlar.map(([k, v]) => '<tr><td><b>' + k + '</b></td><td>' + html(v) + '</td></tr>').join('') + '</table>' +
    '<h3>Sorun</h3><p style="white-space:pre-wrap">' + html(sorun) + '</p><p style="color:#777">cukurovadefteri.com "Sorununu anlat" formundan geldi. Yanıtla dediğinizde e-posta gönderen kişiye gider.</p>';

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      sender: GONDEREN,
      to: [{ email: ALICI }],
      replyTo: { email: eposta, name: ad },
      subject: 'Sorun bildirimi: ' + konu + ' (' + yer + ')',
      htmlContent: icerik
    })
  });
  if (!r.ok) return yanit({ ok: false, hata: 'gonderim' }, 502);
  return yanit({ ok: true }, 200);
}
