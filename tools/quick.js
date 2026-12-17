// node tools/quick.js — DEV ONLY: re-inject the last precalc tables (tools/calc.json) under the new build hash, to time
// loads without the 5-minute precalc. Ship builds always run the full tools/ship.sh.
const fs = require('fs'), root = require('path').join(__dirname, '..');
const c = JSON.parse(fs.readFileSync(root + '/tools/calc.json', 'utf8'));
let app = fs.readFileSync(root + '/app.js', 'utf8');
c.h = (app.match(/BUILD_HASH='([0-9a-f]+)'/) || [])[1];
const js = `try{var c=JSON.parse(localStorage.getItem('clickscape_calc_cache')||'null');if(!c||c.h!==BUILD_HASH)localStorage.setItem('clickscape_calc_cache',${JSON.stringify(JSON.stringify(c))});}catch(e){}\n//# sourceURL=precalc.js\n`;
const i = app.indexOf('",\n') + 3;
fs.writeFileSync(root + '/app.js', app.slice(0, i) + JSON.stringify(js) + ',\n' + app.slice(i));
console.log('quick precalc injected', c.h);
