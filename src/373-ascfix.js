function sfxXp(d) {
  if (d > 0)
    try {
      for (const [sk, e] of STYLE_XP[S.combat.style] || STYLE_XP.attack) gainXP(sk, d * e);
      gainXP("health", (4 * d) / 3);
    } catch (e) {}
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      for (const sk of SKILL_ORDER) {
        const rk = rankOf(sk);
        if (!(rk > 0)) continue;
        const m = starMult(rk);
        for (const st of SKILL_STATIONS[sk] || []) (null != M.rate?.[st] && (M.rate[st] *= m), null != M.tap?.[st] && (M.tap[st] *= m));
      }
    } catch (e) {}
    return r;
  })(recalc)),
  (combatTick = ((o) =>
    function () {
      const c = S?.combat,
        b = c?.burn,
        n0 = b?.n || 0,
        dmg = b?.dmg || 0,
        hp0 = c?.mhp,
        r = o.apply(this, arguments);
      try {
        if (b && c && c.burn === b) {
          const ticks = n0 - (b.n || 0);
          ticks > 0 && sfxXp(Math.min(ticks * dmg, Math.max(0, hp0)));
        } else b && n0 > 0 && c && c.burn !== b && hp0 > 0 && c.mhp <= 0 && sfxXp(Math.min(n0 * dmg, hp0));
      } catch (e) {}
      return r;
    })(combatTick)),
  (spEffect = ((o) =>
    function (el, dmg, c) {
      const h0 = c?.mhp,
        r = o.apply(this, arguments);
      try {
        "storm" === el && h0 > 0 && c.mhp < h0 && sfxXp(h0 - Math.max(0, c.mhp));
      } catch (e) {}
      return r;
    })(spEffect)));
//# sourceURL=ascfix.js
