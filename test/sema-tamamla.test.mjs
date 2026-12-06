// Paketlenen her HTML sayfasında #kurulus ve #site atıfları aynı sayfada tanımlı olmalı (Search Console "creator" hatası).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { semayiTamamla, tanimsizAtiflar } from '../yayin/araclar/sema-tamamla.mjs';

const ld = (o) => '<script type="application/ld+json">' + JSON.stringify(o) + '</script>';
const K = 'https://www.cukurovadefteri.com/#kurulus';
const S = 'https://www.cukurovadefteri.com/#site';

test('Dataset creator atfı tanımlanır', () => {
  const html = ld({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Dataset', '@id': 'x#d', name: 'Soya', creator: { '@id': K } }] });
  assert.deepEqual(tanimsizAtiflar(html), [K]);
  const yeni = semayiTamamla(html);
  assert.deepEqual(tanimsizAtiflar(yeni), []);
  const graf = JSON.parse(yeni.match(/>(.*)</)[1])['@graph'];
  assert.equal(graf.find((n) => n['@id'] === K).name, 'Çukurova Defteri');
});

test('#site eklenince onun andığı #kurulus da eklenir', () => {
  const html = ld({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': 'x', isPartOf: { '@id': S } }] });
  const graf = JSON.parse(semayiTamamla(html).match(/>(.*)</)[1])['@graph'];
  assert.ok(graf.some((n) => n['@id'] === S) && graf.some((n) => n['@id'] === K));
});

test('tanımlıysa dokunulmaz, @graph olmayan belge de tamamlanır', () => {
  const tamam = ld({ '@context': 'https://schema.org', '@graph': [{ '@type': 'NewsMediaOrganization', '@id': K, name: 'A' }, { '@type': 'WebPage', publisher: { '@id': K } }] });
  assert.equal(semayiTamamla(tamam), tamam);
  const tek = ld({ '@context': 'https://schema.org', '@type': 'Article', publisher: { '@id': K } });
  assert.deepEqual(tanimsizAtiflar(semayiTamamla(tek)), []);
});
