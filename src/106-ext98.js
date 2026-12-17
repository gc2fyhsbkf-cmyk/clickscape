"use strict";
(ITEMS.revenant_ether && (ITEMS.revenant_ether.value = 30),
  ITEMS.celestial_core && (ITEMS.celestial_core.value = 2e6),
  (SIG.powDiv = 250),
  Object.assign(SIG.powE, { prod: 0.8, xp: 0.85, cxp: 0.85 }),
  (ASC_F.first = 0.45),
  (ascReqCalc = ((t) =>
    function () {
      const e = t();
      if ((S?.asc?.count || 0) > 0) return e;
      const a = tcount();
      return Math.round((e * Math.min(ASC_F.max, ASC_F.first + ASC_F.td * a)) / Math.min(ASC_F.max, ASC_F.f0 + ASC_F.td * a));
    })(ascReqCalc)));
//# sourceURL=ext98.js
