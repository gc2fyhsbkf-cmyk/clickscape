"use strict";
const GSM_METALS = ["bronze", "iron", "steel", "gold", "bluesteel", "ancientmetal", "volcanic"],
  GSM_SHARE = { gauntlets: 0.6, sabatons: 0.7 },
  GSM_VAL = {},
  GSM_HB = {};
function gsmSync() {
  for (const m of GSM_METALS) {
    const helm = ACTIONS[`a_${m}_full_helm`];
    if (!helm) continue;
    const [bar, hb] = Object.entries(helm.inp)[0];
    for (const [k, share] of Object.entries(GSM_SHARE)) {
      const id = `${m}_${k}`,
        a = ACTIONS[`a_${id}`];
      if (!a) continue;
      if (((a._lock = helm._lock), (a.lvl = helm._lock ? helm.lvl : Math.max(1, helm.lvl - 1)), a.base)) {
        a.base.val = GSM_VAL[id];
        const sc = GSM_HB[m] ? helm.inp[bar] / GSM_HB[m] : 1;
        ITEMS[id] && (ITEMS[id].value = Math.round(GSM_VAL[id] * sc));
        continue;
      }
      const bars = Math.max(1, Math.round(hb * share)),
        f = bars / hb;
      ((a._lock = helm._lock),
        (a.lvl = helm._lock ? helm.lvl : Math.max(1, helm.lvl - 1)),
        (a.inp = { [bar]: bars }),
        (a.xp = Math.round(helm.xp * f * 10) / 10),
        (a.hp = Math.max(1, Math.round(helm.hp * f))),
        null != GSM_VAL[id] && ITEMS[id] && (ITEMS[id].value = GSM_VAL[id]));
    }
  }
}
!(function () {
  const gh = ITEMS.gold_full_helm;
  if (gh && "undefined" != typeof GS_PIECES)
    for (const [k, p] of Object.entries(GS_PIECES)) {
      const id = `gold_${k}`;
      if (!ITEMS[id]) {
        item(id, `Gold ${p.label[0].toUpperCase()}${p.label.slice(1)}`, Math.max(5, Math.round((gh.value || 10) * p.val)), {
          cat: "gear",
          slot: p.slot,
          kind: p.kind,
          tint: gh.tint,
          trim: gh.trim,
          tier: gh.tier,
          ...p.st(gh.def || 1),
          req: gh.req ? { ...gh.req } : null,
          gsTier: "gold",
        });
        try {
          ITEMS[id]._star = gh._star;
        } catch (e) {}
        "undefined" != typeof ITEM_ORDER && (ITEM_ORDER[id] = (ITEM_ORDER.gold_full_helm || 0) + ("gauntlets" === k ? 0.01 : 0.02));
        try {
          GS_IDS.includes(id) || GS_IDS.push(id);
        } catch (e) {}
      }
    }
  for (const m of GSM_METALS) {
    const helm = Object.values(ACTIONS).find((a) => "anvil" === a.st && a.out && a.out[`${m}_full_helm`]);
    if (!helm) continue;
    const [bar, hb] = Object.entries(helm.inp)[0];
    GSM_HB[m] = hb;
    for (const [k, share] of Object.entries(GSM_SHARE)) {
      const id = `${m}_${k}`,
        it = ITEMS[id];
      if (!it || ACTIONS[`a_${id}`]) continue;
      GSM_VAL[id] = "gold" === m ? ("gauntlets" === k ? 47 : 55) : it.value;
      const bars = Math.max(1, Math.round(hb * share)),
        f = bars / hb,
        a = {
          id: `a_${id}`,
          st: "anvil",
          metal: helm.metal || m,
          name: it.name,
          lvl: helm._lock ? helm.lvl : Math.max(1, helm.lvl - 1),
          xp: Math.round(helm.xp * f * 10) / 10,
          hp: Math.max(1, Math.round(helm.hp * f)),
          inp: { [bar]: bars },
          out: { [id]: 1 },
          icon: id,
          _E: helm._E ?? helm.lvl,
          _L: helm._L ?? helm.lvl,
          _s: helm._s,
          _s0: helm._s0,
          _lock: helm._lock,
        };
      (null != helm.hpOld && (a.hpOld = Math.max(1, Math.round(helm.hpOld * f))),
        null != helm.xpOld && (a.xpOld = Math.round(helm.xpOld * f * 10) / 10),
        helm.base &&
          (a.base = {
            inp: Object.fromEntries(Object.entries(helm.base.inp).map(([b, n]) => [b, Math.max(1, Math.round(n * f))])),
            xp: helm.base.xp * f,
            hp: Math.max(1, Math.round(helm.base.hp * f)),
            imbue: 0,
            val: GSM_VAL[id],
          }),
        act3(a),
        (it.desc = `${it.name.replace(/ (gauntlets|sabatons)$/i, "")} armour for the ${it.slot}. Smithed at the anvil, and sometimes dropped by monsters.`),
        delete it.rare);
      const src = `Smithing (${it.name.replace(/ (Gauntlets|Sabatons)$/i, "")})`;
      (SOURCES[id] ||= []).includes(src) || SOURCES[id].unshift(src);
    }
  }
})();
try {
  spSmithPos = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      try {
        for (const m of GSM_METALS) for (const k of Object.keys(GSM_SHARE)) delete r.by[`${m}_${k}`];
      } catch (e) {}
      return r;
    })(spSmithPos);
} catch (e) {}
applyStars = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    try {
      gsmSync();
    } catch (e) {}
    return r;
  })(applyStars);
try {
  applyBarScale = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      try {
        gsmSync();
      } catch (e) {}
      return r;
    })(applyBarScale);
} catch (e) {}
try {
  recalc4 = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      try {
        gsmSync();
      } catch (e) {}
      return r;
    })(recalc4);
} catch (e) {}
setTimeout(() => {
  try {
    gsmSync();
  } catch (e) {}
}, 0);
//# sourceURL=gsmith.js
