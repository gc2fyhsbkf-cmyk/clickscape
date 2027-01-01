// node tools/freeze.js out.js : load the game (fresh save), wait for every start-up pass, and write the live numbers as literals.
// v14.87 (Daniel 23 Dec): "numbers fixed and not moving around because something got deleted".
const { chromium } = require("playwright"), fs = require("fs");
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto("http://localhost:8765/", { waitUntil: "domcontentloaded", timeout: 180000 });
  await p.waitForTimeout(30000); // after the periodic star pass has settled
  const d = await p.evaluate(() => {
    const R = (x) => (typeof x === "number" ? +x.toPrecision(10) : x);
    const A = {}, I = {}, MN = {};
    for (const a of Object.values(ACTIONS)) {
      if (!a || /^f_/.test(a.id)) continue;
      const s = a._s0 ?? a._s ?? 0;
      const tog = /^(hx|tc)_/.test(a.id); // house and camp recipes open and close with their building: retired stays live
      A[a.id] = [R(a.hp), a._L ?? null, !s && a.lvl < 9999 ? a.lvl : null, a.inp ? { ...a.inp } : null, a.out ? { ...a.out } : null, R(a.xp), tog ? null : a.retired ? 1 : 0];
    }
    const IF = ["def", "atk", "str", "tier", "mult", "ratk", "matk", "rstr", "spd", "mdmg", "heal", "hpb", "reduce", "work", "ammoCap"];
    for (const [id, it] of Object.entries(ITEMS)) {
      if (id.includes("__q")) continue;
      const o = {};
      for (const k of IF) typeof it[k] === "number" && (o[k] = R(it[k]));
      it.req && (o.req = { ...it.req });
      Object.keys(o).length && (I[id] = o);
    }
    for (const m of MONSTERS) {
      if (!m) continue;
      MN[m.id] = { lvl: R(m.lvl), hp: R(m.hp), atk: R(m.atk), def: R(m.def), mh: R(m.mh), spd: R(m.spd), drops: (m.drops || []).map((x) => x.slice()) };
    }
    return { A, I, MN };
  });
  const js =
    "// v14.87: every live number, fixed. Generated once by tools/freeze.js from a full start-up; applied at the end of loading\n" +
    "// and again after the start-up sweeps, so deleting old code or content can never move a level, work, input, output,\n" +
    "// gear stat or monster stat. Change a number here, or rerun the tool on purpose.\n" +
    "const FRZ_A = " + JSON.stringify(d.A) + ";\nconst FRZ_I = " + JSON.stringify(d.I) + ";\nconst FRZ_M = " + JSON.stringify(d.MN) + ";\n";
  fs.writeFileSync(process.argv[2], js);
  console.log("acts", Object.keys(d.A).length, "items", Object.keys(d.I).length, "mon", Object.keys(d.MN).length, "bytes", js.length);
  await b.close();
})();
