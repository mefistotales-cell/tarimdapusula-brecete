/* /api/ara?q=...: yazılarda arama. Veriyi D1'deki yazilar tablosundan (bağlama: DB) okur.
   Tablo her yayında araclar/d1-esitle.mjs ile haber/icerik.json'dan güncellenir. */
import { normallestir } from "./arama-ortak.js";

function json(veri, durum, onbellek) {
  return new Response(JSON.stringify(veri), {
    status: durum || 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": onbellek || "no-store", "X-Content-Type-Options": "nosniff" }
  });
}
export async function araIstek(istek, env) {
  const url = new URL(istek.url);
  const ham = (url.searchParams.get("q") || "").slice(0, 80);
  /* D1, LIKE kalıbını 50 baytla sınırlar ("% " + kelime + "%"); daha uzun kelime sorguyu düşürüp 503 verdiriyordu.
     Normalleştirilmiş kelime yalnız a-z0-9'dur (1 bayt). Kelime başı eşleşmesi olduğu için kırpılan kelime yine bulur. */
  const kelimeler = normallestir(ham).split(" ").filter((k) => k.length >= 2).slice(0, 5).map((k) => k.slice(0, 40));
  if (!kelimeler.length) return json({ sorgu: ham, sonuclar: [], hata: "En az 2 harf yazın." }, 400);
  if (!env || !env.DB) return json({ sorgu: ham, sonuclar: [], hata: "Arama şu an kullanılamıyor." }, 503);
  /* LIKE özel karakterleri kaçırılır. Her kelime bir sözcüğün başında geçmeli ("ilaç" -> "ilaçlama" evet, "toplatılacak" hayır).
     Başlıkta geçenler öne alınır. */
  const kalip = kelimeler.map((k) => "% " + k.replace(/[\\%_]/g, (c) => "\\" + c) + "%");
  const kosul = kalip.map(() => "(' ' || arama) LIKE ? ESCAPE '\\'").join(" AND ");
  const sql = "SELECT id, baslik, ozet, tarih, kategori, etiket FROM yazilar WHERE durum = 'yayinda' AND " + kosul +
    " ORDER BY ((' ' || baslik_arama) LIKE ? ESCAPE '\\') DESC, tarih DESC LIMIT 30";
  try {
    const { results } = await env.DB.prepare(sql).bind(...kalip, kalip[0]).all();
    return json({ sorgu: ham, sonuclar: results || [] }, 200, "public, max-age=300");
  } catch (e) {
    return json({ sorgu: ham, sonuclar: [], hata: "Arama şu an kullanılamıyor." }, 503);
  }
}
