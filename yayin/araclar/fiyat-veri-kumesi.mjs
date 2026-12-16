// Her yayın paketinde aynı HTML tablosunu tanımlar. Ayrı bir fiyat kaynağı oluşturmaz.
const sayfalar = new Map([
  ['/hal/adana.html', 'Adana hali'],
  ['/hal/antalya.html', 'Antalya hali'],
  ['/hal/izmir.html', 'İzmir hali'],
  ['/hal/ankara.html', 'Ankara hali'],
  ['/hal/mersin.html', 'Mersin hali'],
  ['/borsa/bugday.html', 'Buğday'],
  ['/borsa/misir.html', 'Mısır'],
  ['/borsa/arpa.html', 'Arpa'],
  ['/borsa/pamuk.html', 'Pamuk'],
  ['/borsa/soya.html', 'Soya fasulyesi'],
  // Narenciye sayfaları /borsa/ altında durur ama verisi Mersin Büyükşehir hal bülteninden gelir.
  ['/borsa/limon.html', 'Limon'],
  ['/borsa/mandalina.html', 'Mandalina'],
  ['/borsa/portakal.html', 'Portakal'],
  ['/borsa/greyfurt.html', 'Greyfurt'],
]);
const halBulteni = new Set(['/borsa/limon.html', '/borsa/mandalina.html', '/borsa/portakal.html', '/borsa/greyfurt.html']);

export function fiyatVerisiniEkle(yol, html) {
  const ad = sayfalar.get(yol);
  if (!ad) return html;
  const etiket = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const eslesme = html.match(etiket);
  const url = 'https://www.cukurovadefteri.com' + yol;
  const belge = eslesme && JSON.parse(eslesme[1]);
  const sayfa = belge?.['@graph']?.find(kayit => kayit['@type'] === 'WebPage');
  if (sayfa?.url !== url || !/<table[ >]/.test(html) || !html.includes('rel="canonical" href="' + url + '"')) {
    throw new Error('Fiyat tablosu veya asıl sayfa adresi doğrulanamadı: ' + yol);
  }
  const hal = yol.startsWith('/hal/');
  const narenciye = halBulteni.has(yol);
  const veri = {
    '@type': 'Dataset', '@id': url + '#fiyat-verileri', url,
    name: ad + (hal || narenciye ? ' toptan fiyatları' : ' borsa fiyatları'),
    description: hal
      ? ad + ' için belediye hal bülteninden derlenen ürün ve fiyat aralıkları.'
      : narenciye
        ? ad + ' için Mersin Büyükşehir Belediyesi hal bülteninden derlenen cins cins toptan fiyatlar.'
        : ad + ' için ticaret borsalarının tarihli bültenlerinden derlenen kilogram fiyatları.',
    inLanguage: 'tr-TR', isPartOf: { '@id': sayfa['@id'] },
    creator: { '@id': 'https://www.cukurovadefteri.com/#kurulus' },
    variableMeasured: 'Toptan fiyat (TL/kg)',
  };
  belge['@graph'] = belge['@graph'].filter(kayit => kayit['@id'] !== veri['@id']);
  belge['@graph'].push(veri);
  return html.replace(etiket, () => '<script type="application/ld+json">' + JSON.stringify(belge).replaceAll('<', '\\u003c') + '</script>');
}
