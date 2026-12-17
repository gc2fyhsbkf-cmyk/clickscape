"use strict";
function capId(o, t) {
  const e = famOf(o);
  if (!e || "metal" !== e.fam || e.lv <= t) return o;
  let f = null;
  for (const o of MT_ORDER) {
    if ("dragon" === o || MT_LV[o] > t) continue;
    const r = o + "_" + e.rest;
    ITEMS[r] && (f = r);
  }
  return f || o;
}
for (const o of MONSTERS)
  if ("echo" === o.area && o.d0) {
    for (const t of o.d0) ITEMS[t[0]]?.slot && "metal" === famOf(t[0])?.fam && (t[0] = capId(t[0], 150));
    ((o.echoTier = !0), (o.tierV = -1));
  }
tierDrops = ((o) =>
  function (t, e) {
    if (!t.echoTier) return o(t, e);
    const f = Math.max(0, tierAdd(e) - tierAdd(1));
    return t.d0.map(([o, t, e, r]) => [ITEMS[o]?.slot && "metal" === famOf(o)?.fam ? shiftId(o, f) : o, t, e, r]);
  })(tierDrops);
const BASE_CAP = 125;
for (const o of MONSTERS) {
  if (o.echoTier || !o.d0) continue;
  let t = !1;
  for (const e of o.d0) {
    const o = famOf(e[0]);
    if (!o || "solver" === o.fam || o.lv <= 125) continue;
    let f = e[0];
    if ("metal" === o.fam) ((f = capId(e[0], 125)), f === e[0] && /_bones$/.test(e[0]) && ITEMS.ascended_bones && (f = "ascended_bones"));
    else for (const t of LADDER_ORDER[o.fam] || []) LADDERS[o.fam][t] <= 125 && ITEMS[t] && (f = t);
    f !== e[0] && ((e[0] = f), (t = !0));
  }
  t && (o.tierV = -1);
}
{
  const o = MONSTER_BY_ID.avatar_of_ascension,
    t = o?.d0?.find((o) => "celestial_core" === o[0]);
  (t && (t[1] = 1 / 150), o && (o.tierV = -1));
}
for (const o of MONSTERS) {
  const t = o.d0?.find((o) => "sunstone_shard" === o[0] && o[1] >= 1 / 12);
  t && ((t[1] = 1 / 30), (o.tierV = -1));
}
for (const o of MONSTERS)
  if (!o.echoTier && o.d0) {
    let t = !1;
    for (const e of o.d0) /^(torva|zaryte)_/.test(e[0]) && e[1] > 1 / 180 && ((e[1] = 1 / 180), (t = !0));
    t && (o.tierV = -1);
  }
for (const o of MONSTERS)
  if (/^rev_/.test(o.id) && o.d0) {
    for (const t of o.d0) t[1] < 1 && (ITEMS[t[0]]?.value || 0) >= 1e5 && (t[1] /= 2);
    o.tierV = -1;
  }
//# sourceURL=ext90.js
