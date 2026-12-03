const fs = require('fs');
const { loadV } = require('./lib.js');
const core = fs.readFileSync(__dirname + '/core.js', 'utf8');
const applyToParsed2 = new Function(core + '; return applyToParsed2;')();
function apply(file) {
  const { src, a, b, V } = loadV(file);
  const stats = applyToParsed2(V);
  const out = src.slice(0, a) + 'var VARLIKLAR = ' + JSON.stringify(V) + ';' + src.slice(b);
  return { out, stats, V, src };
}
module.exports = { apply };
if (require.main === module) {
  const { out, stats } = apply(process.argv[2]);
  fs.writeFileSync(process.argv[3], out);
  console.log(JSON.stringify({ bytes: out.length, stats }, null, 2));
}
