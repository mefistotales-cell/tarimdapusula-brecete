async () => {
  const C = "tp-bku-kullanim";
  const rows = JSON.parse(files.find(f => f.path === "rows.json").content);
  // Claude'un daha önce elle yüklediği (bkuId'siz) satırlarla çakışanları atla
  const nos = Array.from(new Set(rows.map(r => r.licenseNo)));
  const eski = new Set();
  for (let i = 0; i < nos.length; i += 100) {
    let offset = 0;
    while (true) {
      const q = await wix.request({
        method: "POST",
        url: "https://www.wixapis.com/wix-data/v2/items/query",
        body: {
          dataCollectionId: C,
          query: {
            filter: { licenseNo: { $in: nos.slice(i, i + 100) }, bkuId: { $exists: false } },
            paging: { limit: 1000, offset: offset }
          }
        }
      });
      const items = q.data.dataItems || [];
      items.forEach(it => eski.add(it.data.licenseNo + "|" + (it.data.crop || "").trim() + "|" + (it.data.pest || "").trim()));
      if (items.length < 1000) break;
      offset += 1000;
    }
  }
  const kayit = rows.filter(r => !eski.has(r.licenseNo + "|" + (r.crop || "") + "|" + (r.pest || "")));
  let basarili = 0, hatali = 0;
  const hatalar = [];
  for (let i = 0; i < kayit.length; i += 1000) {
    const parca = kayit.slice(i, i + 1000).map(r => {
      const d = Object.assign({}, r);
      const id = d.id;
      delete d.id;
      return { id: id, data: d };
    });
    const res = await wix.request({
      method: "POST",
      url: "https://www.wixapis.com/wix-data/v2/bulk/items/save",
      body: { dataCollectionId: C, dataItems: parca }
    });
    const m = res.data.bulkActionMetadata || {};
    basarili += m.totalSuccesses || 0;
    hatali += m.totalFailures || 0;
    (res.data.results || []).filter(x => x.itemMetadata && x.itemMetadata.success === false).slice(0, 3).forEach(x => hatalar.push(x.itemMetadata.error));
  }
  const n = await wix.request({ method: "POST", url: "https://www.wixapis.com/wix-data/v2/items/count", body: { dataCollectionId: C } });
  return { gelen: rows.length, atlananEski: rows.length - kayit.length, basarili: basarili, hatali: hatali, hatalar: hatalar, toplam: n.data.totalCount };
}
