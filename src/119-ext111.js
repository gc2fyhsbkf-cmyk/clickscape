"use strict";
RK.CB = 20;
for (const e of MONSTERS) e._hp15 || ((e.hp = Math.round(1.5 * e.hp)), (e._hp15 = 1));
const MON_TIER = [
  [1, 1],
  [10, 2],
  [40, 3.4],
  [92, 5],
  [140, 6],
  [276, 7],
  [380, 8],
  [700, 10],
  [1400, 13],
  [3e3, 16],
  [8e3, 20],
];
function lerpLog(e, t) {
  if (t <= e[0][0]) return e[0][1];
  for (let r = 1; r < e.length; r++)
    if (t <= e[r][0]) {
      const [n, i] = e[r - 1],
        [o, a] = e[r];
      return i + ((a - i) * Math.log(t / n)) / Math.log(o / n);
    }
  const [r, n] = e[e.length - 2],
    [i, o] = e[e.length - 1];
  return o + ((o - n) * Math.log(t / i)) / Math.log(i / r);
}
const mTier = (e) => (e ? Math.max(1, lerpLog(MON_TIER, e.lvl || 1) + 1.5 * ("function" == typeof monTier ? monTier(e) : 0)) : 1),
  REQ_TIER = [
    [1, 1],
    [5, 3],
    [20, 4],
    [30, 5],
    [40, 6],
    [60, 6.5],
    [65, 7],
    [70, 8],
    [99, 10],
    [200, 15],
  ];
function itemTier(e) {
  if (!e) return 0;
  if (null != e.tier && e.tier > 0) return e.tier;
  const t = Object.entries(e._req || e.req || {})
    .filter(([e, t]) => "number" == typeof t && ["attack", "strength", "defence", "ranged", "magic", "health", "prayer"].includes(e))
    .map(([, e]) => e);
  if (!t.length) return 1;
  let r = Math.max(...t);
  return r <= 1
    ? 1
    : (() => {
        for (let e = 1; e < REQ_TIER.length; e++)
          if (r <= REQ_TIER[e][0]) {
            const [t, n] = REQ_TIER[e - 1],
              [i, o] = REQ_TIER[e];
            return n + ((o - n) * (r - t)) / (i - t);
          }
        return 15 + (r - 200) / 20;
      })();
}
function effTier(e) {
  if (!e) return 0;
  const t = itemTier(e);
  if ("function" != typeof gearEff) return t;
  const r = gearEff(e);
  return "full" === r.mode ? t : "p75" === r.mode ? t - 0.5 : r.best ? Math.min(t, itemTier(r.best)) : t - 2;
}
const ARMOUR_W = { head: 0.15, body: 0.3, legs: 0.25, shield: 0.15, feet: 0.075, hands: 0.075 };
function armourTier() {
  let e = 0;
  for (const [t, r] of Object.entries(ARMOUR_W)) e += r * effTier(ITEMS[S.equip?.[t]]);
  const t = ITEMS[S.equip?.weapon];
  return (t?.twoHanded && (e += ARMOUR_W.shield * effTier(t) * 0.5), e);
}
const weaponTier = () => {
    const e = ITEMS[S.equip?.weapon];
    return e ? effTier(e) : 0.5;
  },
  TIER_STEP = 1.4,
  tierDealt = (e) => Math.max(0.08, Math.min(2.5, Math.pow(1.4, weaponTier() - mTier(e))));
function tierTaken(e) {
  return Math.max(0.35, Math.min(6, Math.pow(1.4, mTier(e) - armourTier())));
}
maxHit = ((e) =>
  function (t, r = curMon()) {
    const n = e(t, r);
    return r ? Math.max(1, Math.floor(n * tierDealt(r))) : n;
  })(maxHit);
const tierTxt = (e) => `T${(Math.round(10 * e) / 10).toString()}`;
function tierChip(e) {
  const t = tierDealt(e),
    r = tierTaken(e);
  return `<span class="cb-chip tier-chip ${t >= 1 && r <= 1 ? "cb-green" : t < 0.5 || r > 2 ? "cb-red" : "y"}" title="Your weapon ${tierTxt(weaponTier())} · armour ${tierTxt(armourTier())} vs monster ${tierTxt(mTier(e))}">⚔️ gear ${tierTxt(weaponTier())}/${tierTxt(armourTier())} vs ${tierTxt(mTier(e))}: dmg ×${fmtD(t)} · taken ×${fmtD(r)}</span>`;
}
((VIEWS.combat = ((e) =>
  function () {
    const t = e(),
      r = MONSTER_BY_ID?.[S.combat?.mon];
    return r ? t.replace(/(<div class="cb-chips">)/, `$1${tierChip(r)}`) : t;
  })(VIEWS.combat)),
  (VIEWS.combat = ((e) =>
    function () {
      return e().replace(/(data-act="mon" data-id="([a-z0-9_]+)">[\s\S]*?<span class="cb-[a-z]+">level-\d+<\/span>)/g, (e, t, r) => {
        const n = MONSTER_BY_ID?.[r];
        return n ? `${t} · ${tierTxt(mTier(n))}` : e;
      });
    })(VIEWS.combat)),
  (viewSig = ((e) =>
    function () {
      return "combat" === UI.view ? e() + "|t" + weaponTier().toFixed(1) + armourTier().toFixed(2) : e();
    })(viewSig)));
//# sourceURL=ext111.js
