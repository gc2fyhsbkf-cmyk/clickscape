// node tools/precalc.js — after build.js: compute the start-up reference tables (worker power caps for every skill and
// star, the loot-tier fight table) once, here, and bake them into app.js, so no player's first launch has to.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('http://localhost:8765/', { waitUntil: 'domcontentloaded', timeout: 180000 });
  await p.waitForTimeout(6000);
  const c = await p.evaluate(() => {
    const keep = S, out = { h: BUILD_HASH };
    for (let t = 0; t <= 3; t++) {
      try { S.trans = Object.assign({}, S.trans || {}, { count: t }); } catch (e) {}
      for (const sk of SKILL_ORDER) { try { if (PACE_CB.has(sk) || !(SKILL_STATIONS[sk] || []).length) continue; } catch (e) { continue; } for (let k = 0; k <= 12; k++) { try { refKit(sk, k); } catch (e) {} } }
    }
    try { S.trans = keep.trans; } catch (e) {}
    out.refk = REFK; out.refkst = REFK_ST;
    try { if (!LT_NEED_ON) ltNeedAll(); out.lt = LT_NEED; out.ltT = (S?.trans?.count || 0); } catch (e) {}
    return out;
  });
  await b.close();
  const js = `try{var c=JSON.parse(localStorage.getItem('clickscape_calc_cache')||'null');if(!c||c.h!==BUILD_HASH)localStorage.setItem('clickscape_calc_cache',${JSON.stringify(JSON.stringify(c))});}catch(e){}\n//# sourceURL=precalc.js\n`;
  let app = fs.readFileSync(root + '/app.js', 'utf8');
  const i = app.indexOf('",\n') + 3;   // after the build-hash part
  app = app.slice(0, i) + JSON.stringify(js) + ',\n' + app.slice(i);
  fs.writeFileSync(root + '/app.js', app);
  console.log(`precalc: ${Object.keys(c.refk).length} reference kits, ${Object.keys(c.lt || {}).length} loot tiers, ${Math.round(js.length / 1024)} KB`);
})();
