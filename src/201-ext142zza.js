"use strict";
const PSTAR_ORIG = XPC.pStar.slice(),
  H_ORIG = XPC.H.slice(),
  PACE_STEPS = 3;
{
  const t = XPC.p0(99),
    p = 1.5;
  for (let c = 0; c < 3; c++) {
    const c = Math.sqrt(XPC.pStar[1] * t * p) / XPC.pStar[1];
    XPC.pStar = XPC.pStar.map((t, p) => (p ? t * c : t));
  }
  XPC.pStar = XPC.pStar.map((t, p) => (p >= 2 ? PSTAR_ORIG[p] : t));
}
const PACE_H = 0.6;
((XPC.H = XPC.H.map((t, p) => (p <= 1 ? 0.6 * t : t))),
  (gainXP = ((t) =>
    function (p, c) {
      return (CBX_HIT && PACE_CB.has(p) && "bosshunter" !== p && (c *= 0.6), t.call(this, p, c));
    })(gainXP)),
  (gearBoot = ((t) =>
    function () {
      try {
        if (S && 0.6 !== S.xpcH) {
          const t = XPC.H.slice(),
            c = (S.xpcH || 1) / 0.6;
          ((XPC.H = t.map((t, p) => (p <= 1 ? t * c : t))), xpcBuildFor());
          const e = XP_TABLE.slice();
          ((XPC.H = t), xpcBuildFor());
          for (const t in S.xp) CXP_T[t] || (S.xp[t] = Math.round(xpcConvert(S.xp[t], e, XP_TABLE)));
          ((S.xpcH = 0.6), refreshLevels(), paceApply(), recalc());
        }
        S && (S.xp.health || 0) < xpT("health")[10] && ((S.xp.health = xpT("health")[10]), refreshLevels(), recalc());
      } catch (t) {
        console.warn("pace", t);
      }
      return t.apply(this, arguments);
    })(gearBoot)),
  (newState = ((t) =>
    function () {
      const p = t.apply(this, arguments);
      return ((p.xpcH = 0.6), p);
    })(newState)));
//# sourceURL=ext142zza.js
