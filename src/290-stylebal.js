const SB_SPD = { ranged: 1.6 / 2.4 },
  SB_HIT = { ranged: 1.33, magic: 1.15 };
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const k = SB_SPD[wclass()];
      k && M.wspd > 0 && (M.wspd *= k);
    } catch (e) {}
    return r;
  })(recalc);
try {
  recalc();
} catch (e) {}
maxHit = ((o) =>
  function () {
    const n = o.apply(this, arguments);
    try {
      const k = SB_HIT[wclass()];
      return k && n > 0 ? Math.max(1, Math.round(n * k)) : n;
    } catch (e) {
      return n;
    }
  })(maxHit);
//# sourceURL=stylebal.js
