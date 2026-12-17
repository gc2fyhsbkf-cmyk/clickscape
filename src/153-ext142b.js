"use strict";
const FLAT_STAR = { b: 50, g: 1.6 },
  flatShow = (t) => (t ? FLAT_STAR.b * Math.pow(FLAT_STAR.g, t - 1) : 1),
  flatTD = () => {
    const t = PACE.H;
    return (
      ((t[Math.min(tcount(), t.length - 1)][0] || t[0][0]) / t[0][0]) *
      (tcount() >= t.length ? Math.pow(PACE.TDX, tcount() - t.length + 1) : 1)
    );
  };
((paceApply = function () {
  PACE_KEY = tcount() + "|" + totalRanks();
  const t = flatTD();
  for (const n of SKILL_ORDER) PACE_CB.has(n) || (KT[n] = Array.from({ length: 60 }, (n, c) => (c ? t / flatShow(c) : 1)));
}),
  (gainXP = ((t) =>
    function (n, c) {
      if (S?.xp && n in S.xp && !PACE_CB.has(n)) {
        const t = rankOf(n),
          a = PACE.SKF[n] || 1;
        if (t) c *= a;
        else {
          const t = paceF(n, 0),
            o = PACE.H[0][0] * a;
          t > 0 && (c *= o / t);
        }
      }
      return t.call(this, n, c);
    })(gainXP)));
try {
  (paceApply(), recalc(), (UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext142b.js
