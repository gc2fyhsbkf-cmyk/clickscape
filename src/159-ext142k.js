"use strict";
const XPTR = { base: 3e3, perLv: 1.35, perStar: 1.25, P: 8 },
  xpTierRate = (t, e) => XPTR.base * Math.pow(XPTR.perLv, (Math.max(1, e) - 1) / 15) * Math.pow(XPTR.perStar, Math.max(0, t));
function unitEfforts() {
  const t = {},
    put = (e, o) => {
      e && o > 0 && (!(e in t) || o < t[e]) && (t[e] = o);
    };
  for (const t of Object.values(ACTIONS))
    if (t && !t.retired && !t.star && !VAR_OF[t.id] && t.hp > 0)
      if (t.spot) {
        const e = t.spot.reduce((t, e) => t + (e[1] || 1), 0);
        for (const [o, n] of t.spot) put(o, (3 * t.hp * e) / (n || 1) / t.spot.length);
      } else if (t.thieve?.loot)
        for (const [e, o, n, s] of t.thieve.loot) ITEMS[e] && o > 0 && put(e, t.hp / ((o * ((n || 1) + (s || 1))) / 2));
      else for (const [e, o] of Object.entries(t.out || {})) o > 0 && put(e, t.hp / o);
  for (const e in t) {
    const o = ITEMS[e];
    !o || ("gem" !== o.kind && "gem" !== o.cat) || o.cut || (t[e] = Math.min(t[e], 8));
  }
  return t;
}
function xpRetier() {
  let t = 0;
  for (let t = 0; t < 3; t++) {
    const t = unitEfforts();
    for (const e of Object.values(ACTIONS)) {
      if (!e || e.retired || e.star || !e.inp) continue;
      const o = STATIONS[e.st]?.skill;
      if (!o || PACE_CB.has(o) || "farming" === o) continue;
      let n = 0;
      for (const [o, s] of Object.entries(e.inp)) t[o] && (n += s * t[o]);
      n > 0 && (null == e.hpOld && (e.hpOld = e.hp), (e.hp = Math.max(1, Math.round(n))));
    }
  }
  for (const e of Object.values(ACTIONS)) {
    if (!e || e.retired || e.star) continue;
    const o = STATIONS[e.st]?.skill;
    if (!o || PACE_CB.has(o) || !(e.hp > 0)) continue;
    const n = Math.min(14, e._s ?? 0),
      s = e._L ?? ("number" == typeof e.lvl && e.lvl < LOCK ? e.lvl : 1);
    if (s > 2e3) continue;
    null == e.xpOld && (e.xpOld = e.xp);
    const r = Math.max(1, Math.round((((xpTierRate(n, s) / 60) * e.hp) / XPTR.P) * 10) / 10);
    ((e.xp = r),
      e.thieve && (e.thieve = { ...e.thieve, xp: r }),
      e.rooftop_course && (e.rooftop_course = { ...e.rooftop_course, xp: r }),
      t++);
  }
  for (const t in PACE.SKF) PACE.SKF[t] = 1;
  for (const t of SKILL_ORDER) PACE_CB.has(t) || (PACE_TWEAK[t] = 1);
  try {
    paceApply();
  } catch (t) {}
  console.log("v10.54 XP from tiers:", t, "actions");
}
gainXP = ((t) =>
  function (e, o) {
    try {
      S?.xp && e in S.xp && !PACE_CB.has(e) && !rankOf(e) && (o /= PACE.H[0][0]);
    } catch (t) {}
    return t.call(this, e, o);
  })(gainXP);
//# sourceURL=ext142k.js
