const fs = require('fs');
const { loadV } = require('./lib.js');
const sablon = require('/workspace/fiyatlar/build/sablon.js');
const halCss = sablon.fiyatSablon({ esc: x => x, fmt: x => x, ad: x => x, birimEk: () => '', GUN_M: '', halKaynakNot: () => '' }).HAL_CSS;
const core = fs.readFileSync(__dirname + '/core6.js', 'utf8').replace('__HAL_CSS__', JSON.stringify(halCss));
const applyToParsed6 = new Function(core + '; return applyToParsed6;')();
module.exports = { halCss, core, applyToParsed6 };
if (require.main === module) {
  const { src, a, b, V } = loadV(process.argv[2]);
  const stats = applyToParsed6(V);
  fs.writeFileSync(process.argv[3], src.slice(0, a) + 'var VARLIKLAR = ' + JSON.stringify(V) + ';' + src.slice(b));
  console.log(JSON.stringify(stats));
}
