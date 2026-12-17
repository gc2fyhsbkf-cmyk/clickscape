"use strict";
const SP_MET = ["bronze", "iron", "gold", "steel", "bluesteel", "ancientmetal", "volcanic"],
  spTierOf = (name) => {
    for (const k in G_TN) {
      const i = G_TN[k].indexOf(name);
      if (i >= 0) return i + 1;
    }
    return 0;
  };
function spSync() {
  let rk = 0;
  try {
    rk = rankOf("spellcraft");
  } catch (e) {}
  G_EL.forEach(([el], e) => {
    const base0 = ("undefined" != typeof UL && UL[`gl_${el}_1`]) || G_UNL[e] || 1;
    for (let i = 1; i <= 7; i++) {
      const a = ACTIONS[`gl_${el}_${i}`],
        ref = ACTIONS[`fl_rm_${SP_MET[i - 1]}_mstaff`];
      if (!a || !ref) continue;
      if (a.variantOf) {
        const c = a.variantOf;
        (delete a.variantOf, delete VAR_OF[a.id], VARS[c] && (VARS[c] = VARS[c].filter((x) => x !== a.id)));
      }
      const s = ref._s || 0,
        ok = rk >= s,
        rl = ref.lvl < LOCK ? ref.lvl : (ref._L ?? 1),
        lv = Math.max(base0, 1 === i ? 1 : rl);
      ((a._s = a._s0 = s), (a._L = a._E = lv), (a._lock = !ok), (a.lvl = ok ? lv : LOCK), (a.retired = !1));
    }
  });
  for (const sp of SPELLS) {
    const t = spTierOf(sp[1]);
    if (!t) continue;
    const st = ITEMS[`rm_${SP_MET[t - 1]}_mstaff`],
      r = st?.req?.magic;
    null != r && (sp[0] = 1 === t ? 1 : r);
  }
}
const spTierPow = (name) => {
  const t = spTierOf(name);
  return t ? (MT_POW[SP_MET[t - 1]] ?? t) : null;
};
((maxHit = ((o) =>
  function (t, m = curMon()) {
    const n = o.apply(this, arguments);
    try {
      if (!(m && n > 0 && standardMagic())) return n;
      const p = spTierPow(spellFor()[1]);
      if (null == p) return n;
      const w = weaponTier(),
        k = Math.pow(1.4, Math.min(w, p) - w);
      return k >= 1 ? n : Math.max(1, Math.floor(n * k));
    } catch (e) {
      return n;
    }
  })(maxHit)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        spSync();
      } catch (e) {
        console.warn("spells", e);
      }
      return r;
    })(recalc)));
for (const [el] of G_EL)
  for (let i = 1; i <= 7; i++) {
    const it = ITEMS[`scroll_${el}_${i}`];
    it &&
      !it._spT &&
      ((it._spT = 1),
      (it.desc = `${it.desc ? it.desc + " " : ""}${mtName(SP_MET[i - 1])}-tier spell: strongest against ${mtName(SP_MET[i - 1])} monsters and below.`));
  }
try {
  recalc();
} catch (e) {}
//# sourceURL=spelltiers.js
