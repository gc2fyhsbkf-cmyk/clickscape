"use strict";
// v14.73: trinket set reward is +5% coins from everything (was +1% XP, removed in v14.68).
const TR_CASH = 1.05;
gainCoins = ((o) =>
  function (t) {
    try {
      t > 0 && typeof trDone === "function" && trDone() && (t *= TR_CASH);
    } catch (e) {}
    return o.call(this, t);
  })(gainCoins);
gwGive = ((o) =>
  function (x) {
    const r = o.apply(this, arguments);
    return "string" === typeof r ? r.replace("Trinket set complete: +1% XP in every skill, for good", "Trinket set complete: +5% coins from everything, for good") : r;
  })(gwGive);
//# sourceURL=v73.js
