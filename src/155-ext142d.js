"use strict";
function fixTarget(t) {
  const r = S.target?.[t],
    e = ACTIONS[r];
  if (!e || e.star || vOpen2(r)) return !1;
  const n = VAR_OF[r] || r;
  let i = [n, ...(VARS[n] || [])]
    .filter((t) => ACTIONS[t])
    .filter(vOpen2)
    .pop();
  if (!i) {
    const r = (STATION_ACTIONS[t] || [])
      .filter((t) => !VAR_OF[t.id] && !t.star && !t.crate && vOpen2(t.id))
      .sort((t, r) => (r._L ?? r.lvl) - (t._L ?? t.lvl))[0];
    r && (i = [r.id, ...(VARS[r.id] || [])].filter(vOpen2).pop() || r.id);
  }
  if (!i || i === r) return !1;
  ((S.target[t] = i), (S.prog[t] = 0));
  const f = VAR_OF[i] || i;
  return (VARS[f] && ((S.varPick ||= {})[f] = i), !0);
}
skAscend = ((t) =>
  function (r, e) {
    const n = t.apply(this, arguments);
    try {
      let t = 0;
      for (const e of SKILL_STATIONS[r] || []) fixTarget(e) && t++;
      t && (recalc(), (UI.force = !0));
    } catch (t) {}
    return n;
  })(skAscend);
let FIX_T = 0;
tickCore = ((t) =>
  function (r) {
    if ((t(r), (FIX_T += r || 0) < 2)) return;
    if (((FIX_T = 0), "undefined" != typeof BOOT_DEFER && BOOT_DEFER.on)) return;
    let e = 0;
    try {
      for (const t of STATION_ORDER) fixTarget(t) && e++;
    } catch (t) {}
    if (e) {
      try {
        recalc();
      } catch (t) {}
      UI.force = !0;
    }
  })(tickCore);
//# sourceURL=ext142d.js
