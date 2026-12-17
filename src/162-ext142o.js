"use strict";
const CBX = {
    R: [
      [1, 815],
      [5, 3300],
      [10, 4950],
      [17, 8100],
      [24, 14e3],
      [38, 18e3],
      [52, 21e3],
      [66, 24e3],
      [80, 3e4],
      [94, 35e3],
      [99, 37e3],
    ],
    starPow: 1.5,
  },
  cbxR = (t) => {
    const e = CBX.R;
    if (t <= e[0][0]) return e[0][1];
    for (let r = 1; r < e.length; r++)
      if (t <= e[r][0]) {
        const [n, c] = e[r - 1],
          [a, o] = e[r];
        return c * Math.pow(o / c, (t - n) / (a - n));
      }
    return e[e.length - 1][1];
  },
  cbxTier = (t) => {
    const e = Math.max(1, t?.lvl || 1);
    return e <= 99 ? xpTierRate(0, e) : xpTierRate(0, 99) * Math.pow(1.2, (e - 99) / 40);
  },
  CBX_SK = new Set(["attack", "strength", "defence", "health", "ranged", "magic"]);
function cbxStars() {
  const t = [1];
  for (let e = 1; e <= 14; e++) t[e] = 1 / Math.max(1, (xpcHours(e) / XPC.H[0]) * starMult(e) * Math.pow(CBX.starPow, Math.min(e, 10)));
  for (const e of CB_STAR) KT[e] = t.slice();
}
gainXP = ((t) =>
  function (e, r) {
    try {
      if (CBX_HIT && CBX_SK.has(e) && XPC_ON && XPC.perMin0) {
        curMon();
        const n = Math.min(XPC_TOPN - 1, LV[e] || 1);
        r = ((r / 4) * cbxTier({ lvl: XPC_ELL(n) }) * XPC.perMin0(n)) / cbxR(XPC_ELL(n)) / 60;
      }
    } catch (t) {}
    return t.call(this, e, r);
  })(gainXP);
try {
  cbxStars();
} catch (t) {
  console.warn("cbxStars", t);
}
//# sourceURL=ext142o.js
