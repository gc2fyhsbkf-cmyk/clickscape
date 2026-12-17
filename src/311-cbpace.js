const CB_MET = { iron: 39, gold: 61 },
  CB_SK = ["attack", "strength", "defence", "ranged", "magic"];
function cbReqFix() {
  for (const it of Object.values(ITEMS)) {
    if (!it?.slot || !it.req || it.id.includes("__")) continue;
    const m = Object.keys(CB_MET).find((x) => it.id.startsWith(x + "_") || it.id.startsWith(`rm_${x}_`));
    if (!m) continue;
    const v = CB_MET[m];
    for (const R of [it.req, it._req])
      if (R) for (const k of CB_SK) "number" == typeof R[k] && R[k] > 1 && R[k] < 9999 && R[k] !== LOCK && (R[k] = Math.min(R[k], v));
  }
}
(cbReqFix(),
  (applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        cbReqFix();
      } catch (e) {}
      return r;
    })(applyStars)));
try {
  spGear = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        cbReqFix();
      } catch (e) {}
      return r;
    })(spGear);
} catch (e) {}
(setTimeout(() => {
  try {
    (cbReqFix(), recalc());
  } catch (e) {}
}, 0),
  MON_TIER.splice(
    0,
    MON_TIER.length,
    [1, 1],
    [38, 1.4],
    [39, 2],
    [60, 2.4],
    [61, 3],
    [99, 3.4],
    [100, 3.5],
    [114, 6],
    [115, 7],
    [150, 9.5],
    [200, 10],
    [300, 10.5],
    [600, 11],
    [1500, 12],
    [3100, 13],
    [8e3, 14],
  ),
  (spellFor = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (r && r[0] < 9999 && "number" == typeof r[2])
          return [r[0], r[1], r[2] + Math.floor(Math.max(0, (LV.magic || 1) - r[0]) / 8), ...r.slice(3)];
      } catch (e) {}
      return r;
    })(spellFor)));
const CB_DMG = 2;
maxHit = ((o) =>
  function () {
    const n = o.apply(this, arguments);
    return n > 0 ? Math.max(1, Math.round(2 * n)) : n;
  })(maxHit);
try {
  ((ltNeedAll = ((o) =>
    function () {
      try {
        return o.apply(this, arguments);
      } finally {
        SV_OFF = !0;
      }
    })(ltNeedAll)),
    (SV_OFF = !0));
} catch (e) {}
gainXP = ((o) =>
  function (sk, amt) {
    return CBX_HIT && amt > 0 && CB_OWN.has("strength" === sk ? "attack" : sk) ? o.call(this, sk, amt / 2) : o.apply(this, arguments);
  })(gainXP);
{
  const f = (L) => (L < 12 ? 1 : L <= 40 ? 0.65 : L < 50 ? 0.65 + (0.35 * (L - 40)) / 10 : 1);
  for (const sk in CXP_T) {
    const T = CXP_T[sk],
      N = [0, 0];
    for (let L = 1; L < T.length - 1; L++) N[L + 1] = N[L] + Math.round((T[L + 1] - T[L]) * f(L));
    CXP_T[sk] = N;
  }
  try {
    (refreshLevels(), recalc());
  } catch (e) {}
}
playerAttack = ((o) =>
  function (t, e, a, s) {
    const w = ITEMS[S.equip?.weapon],
      am = S.combat?.ammo,
      before = am ? have(am) : 0,
      r = o.apply(this, arguments);
    try {
      !s && w?.ammo && am && "ranged" === wclass() && have(am) === before && have(am) > 0 && rnd() < 0.75 && remove(am, 1);
    } catch (er) {}
    return r;
  })(playerAttack);
//# sourceURL=cbpace.js
