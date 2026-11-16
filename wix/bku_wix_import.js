// BKÜ -> Wix CMS (tp-bku-urunler) sayfa aktarım fonksiyonu.
// Wix REST (wix-data v2) üzerinde çalışır. `files` girdisi 3 TSV içerir:
//   rows.tsv  : ad | I/M/- | R/X/K | aktif madde | firma kodu | gg.aa.yyyy | ruhsat no | formülasyon kodu (veya -)
//   firms.tsv : kod | firma adı | adres
//   forms.tsv : kod | açıklama
// Doğrulama hatası varsa hiçbir şey kaydetmez. Aynı (ruhsat no + ad) varsa atlar (tekrar çalıştırmak güvenli).
// Kayıt kimliği: "rn-<ruhsat no>" (çakışırsa Wix otomatik kimlik verir).
async function importPage(wix, files) {
  const COLLECTION_ID = "tp-bku-urunler";
  const byPath = {};
  for (const f of files) {
    byPath[f.path] = f.content.split("\n").filter(l => l.trim().length > 0).map(l => l.split("\t").map(c => c.trim()));
  }
  const firms = {};
  for (const r of byPath["firms.tsv"]) firms[r[0]] = { name: r[1], address: r[2] || "" };
  const forms = {};
  for (const r of byPath["forms.tsv"]) forms[r[0]] = r[1];
  const TYPES = { I: "İTHAL", M: "İMAL", "-": "" };
  const STATUSES = { R: "Ruhsatlı", X: "İptal Edildi", K: "Kısıtlı Kullanım" };
  const problems = [];
  const parsed = [];
  byPath["rows.tsv"].forEach((r, i) => {
    const line = i + 1;
    if (r.length !== 8) { problems.push("satır " + line + ": sütun sayısı " + r.length); return; }
    const firm = firms[r[4]];
    const dm = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(r[5]);
    if (!r[0]) problems.push("satır " + line + ": ad boş");
    if (!(r[1] in TYPES)) problems.push("satır " + line + ": tür " + r[1]);
    if (!(r[2] in STATUSES)) problems.push("satır " + line + ": durum " + r[2]);
    if (!firm) problems.push("satır " + line + ": firma kodu " + r[4]);
    if (r[5] && !dm) problems.push("satır " + line + ": tarih " + r[5]);
    if (r[6] && !/^\d+$/.test(r[6])) problems.push("satır " + line + ": ruhsat no " + r[6]);
    if (r[7] !== "-" && !(r[7] in forms)) problems.push("satır " + line + ": formülasyon " + r[7]);
    const data = { productName: r[0], registrationStatus: STATUSES[r[2]], activeIngredient: r[3] };
    if (TYPES[r[1]]) data.licenseType = TYPES[r[1]];
    if (firm) { data.companyName = firm.name; if (firm.address) data.companyAddress = firm.address; }
    if (dm) data.licenseDate = dm[3] + "-" + dm[2] + "-" + dm[1];
    if (r[6]) data.licenseNo = r[6];
    if (r[7] !== "-") { data.formulationCode = r[7]; data.formulationName = forms[r[7]]; }
    parsed.push(data);
  });
  if (problems.length > 0) return { ok: false, parsed: parsed.length, problems };

  const nos = Array.from(new Set(parsed.map(d => d.licenseNo).filter(Boolean)));
  const existing = [];
  for (let i = 0; i < nos.length; i += 50) {
    let offset = 0;
    while (true) {
      const q = await wix.request({
        method: "POST",
        url: "https://www.wixapis.com/wix-data/v2/items/query",
        body: {
          dataCollectionId: COLLECTION_ID,
          query: { filter: { licenseNo: { $in: nos.slice(i, i + 50) } }, paging: { limit: 100, offset } }
        }
      });
      const items = q.data.dataItems || [];
      for (const it of items) existing.push(it.data);
      if (items.length < 100) break;
      offset += 100;
    }
  }
  const existingKeys = new Set(existing.map(d => d.licenseNo + "|" + d.productName));
  const usedIds = new Set(existing.map(d => d._id));
  const toSave = [];
  let skipped = 0;
  for (const d of parsed) {
    const key = (d.licenseNo || "") + "|" + d.productName;
    if (existingKeys.has(key)) { skipped++; continue; }
    existingKeys.add(key);
    const item = { data: d };
    const id = d.licenseNo ? "rn-" + d.licenseNo : null;
    if (id && !usedIds.has(id)) { item.id = id; usedIds.add(id); }
    toSave.push(item);
  }
  let saved = 0;
  if (toSave.length > 0) {
    const res = await wix.request({
      method: "POST",
      url: "https://www.wixapis.com/wix-data/v2/bulk/items/save",
      body: { dataCollectionId: COLLECTION_ID, dataItems: toSave }
    });
    saved = res.data.bulkActionMetadata ? res.data.bulkActionMetadata.totalSuccesses : null;
  }
  const count = await wix.request({
    method: "POST",
    url: "https://www.wixapis.com/wix-data/v2/items/count",
    body: { dataCollectionId: COLLECTION_ID }
  });
  return { ok: true, parsed: parsed.length, saved, skippedExisting: skipped, totalCount: count.data.totalCount };
}
