"use strict";
const STAR_XP = 4;
paceApply = function () {
  PACE_KEY = tcount() + "|" + totalRanks();
  for (const t of SKILL_ORDER) PACE_CB.has(t) || (KT[t] = Array.from({ length: 60 }, (t, c) => Math.pow(4, -c)));
};
const xpFlat = () => {
  try {
    for (let t = 0; t < XPC_F.length; t++) Array.isArray(XPC_F[t]) && (XPC_F[t] = XPC_F[t].map(() => 1));
  } catch (t) {}
};
((xpcBuild = ((t) =>
  function () {
    const c = t.apply(this, arguments);
    return (xpFlat(), c);
  })(xpcBuild)),
  (xpcBuildFor = ((t) =>
    function () {
      const c = t.apply(this, arguments);
      return (xpFlat(), c);
    })(xpcBuildFor)));
try {
  (xpFlat(), paceApply());
} catch (t) {}
//# sourceURL=ext142zzg.js
