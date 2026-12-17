"use strict";
const gearBase = (t) => {
  const e = t?.mtOf && ITEMS[t.mtOf] ? ITEMS[t.mtOf] : t;
  return (e?.base && ITEMS[e.base]) || e;
};
function gearMetalNow(t) {
  const e = gearBase(t);
  return e ? (metalFam(e) ? metalOfId(e.id) : eqMetalNow(e)) : null;
}
((itemStar = ((t) =>
  function (e) {
    try {
      const t = gearMetalNow(e);
      if (t) {
        const e = metalLadder().gear[t];
        if (null != e) return e;
      }
    } catch (t) {}
    return t.apply(this, arguments);
  })(itemStar)),
  (itemTier = ((t) =>
    function (e) {
      try {
        if (e?.mtOf && ITEMS[e.mtOf]) return itemTier(ITEMS[e.mtOf]);
        const t = (e?.base && ITEMS[e.base]) || e;
        if (t?.eqTier) {
          const e = eqMetalNow(t);
          return e === t.eqMetal ? t.eqTier : Math.min(t.eqTier, tierG(METAL_TIER[e]));
        }
        if (t && "number" != typeof t.tier && metalFam(t)) {
          const e = metalOfId(t.id);
          return tierG("gold" === e ? 3.5 : METAL_TIER[e]);
        }
      } catch (t) {}
      return tierG(t.apply(this, arguments));
    })(itemTier)));
{
  const t = {
      head: "full_helm",
      body: "platebody",
      legs: "platelegs",
      shield: "kiteshield",
      weapon: "scimitar",
      hands: "gauntlets",
      feet: "sabatons",
    },
    e = QT_ORDER.filter((t) => "voidforged" !== t && "gold" !== t),
    o = [],
    pw = (t) => Math.max((t.atk || 0) + (t.str || 0), (t.ratk || 0) + (t.rstr || 0), (t.matk || 0) + 2 * (t.mdmg || 0)) + (t.def || 0);
  for (const a of Object.values(ITEMS)) {
    if (!a || a.id.includes("__") || !t[a.slot] || "tool" === a.cat || metalFam(a)) continue;
    const r = pw(a);
    if (!(r > 0)) continue;
    let s = null,
      n = 1 / 0;
    for (const o of e) {
      const e = ITEMS[`${o}_${t[a.slot]}`];
      if (!e) continue;
      const l = Math.abs(Math.log((pw(e) + 1) / (r + 1)));
      l < n && ((n = l), (s = o));
    }
    if (a.twoHanded && "weapon" === a.slot) {
      let t = null,
        o = 1 / 0;
      for (const a of e) {
        const e = ITEMS[`${a}_scimitar`];
        if (!e) continue;
        const s = Math.abs(Math.log((1.5 * pw(e) + 1) / (r + 1)));
        s < o && ((o = s), (t = a));
      }
      s = t || s;
    }
    const l = s ? tierG(METAL_TIER[s]) : 0,
      c = itemTier(a),
      i = Math.max(c, Math.min(l, c + 2));
    o.push([a, i]);
  }
  const a =
      /_(full_helm|med_helm|great_helm|helmet|helm|hood|hat|coif|mask|cowl|platebody|chestplate|chainbody|hauberk|body|torso|top|robe_top|robetop|shirt|platelegs|plateskirt|chainskirt|tassets|robe_bottom|robeskirt|skirt|legs|chaps|bottom|robe|kiteshield|sq_shield|shield|defender|ward|vambraces|bracers|gloves|gauntlets|boots|sabatons|treads|greataxe|warspear|hammers|crossbow|staff|flail|sword|scimitar|longsword|dagger|mace|bow|wand)(_[a-z0-9]+)?$/,
    setKey = (t) => {
      const e = a.exec(t.id);
      return e ? t.id.slice(0, e.index) : t.id;
    },
    r = {};
  for (const [t, e] of o) (r[setKey(t)] ||= []).push([t, e]);
  for (const t of Object.values(r)) {
    const o = t.map((t) => t[1]).sort((t, e) => t - e),
      a = o[Math.floor(o.length / 2)];
    let r = null,
      s = 1 / 0;
    for (const t of e) {
      const e = Math.abs(tierG(METAL_TIER[t]) - a);
      e < s && ((s = e), (r = t));
    }
    for (const [e] of t) ((e.eqMetal = r), (e.eqTier = a), (e.eqSet = setKey(e)));
  }
}
function eqTopNow() {
  const t = metalLadder();
  let e = "bronze";
  for (const o of Object.keys(METAL_TIER)) t.gear[o] <= 10 && METAL_TIER[o] > METAL_TIER[e] && (e = o);
  return e;
}
function eqMetalNow(t) {
  const e = (t?.base && ITEMS[t.base]) || t;
  if (!e?.eqMetal) return null;
  return metalLadder().gear[e.eqMetal] <= 10 ? e.eqMetal : eqTopNow();
}
const TD_GEAR = 0.03,
  tdGearK = () => 1 + 0.03 * tcount();
((recalc = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      const t = tdGearK();
      if (t > 1 && M?.gear)
        for (const e of ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg"]) "number" == typeof M.gear[e] && (M.gear[e] *= t);
    } catch (t) {}
    return e;
  })(recalc)),
  (itemDesc = ((t) =>
    function (e) {
      let o = t.apply(this, arguments);
      try {
        e?.slot &&
          !e.cosmetic &&
          "tool" !== e.cat &&
          tcount() &&
          /⚔️|🛡️|🎯|🔮/.test(o) &&
          (o += `<br><small class="muted">✴️ Transcendence ${tcount()}: worn gear stats +${Math.round(0.03 * tcount() * 100)}%</small>`);
      } catch (t) {}
      return o;
    })(itemDesc)));
//# sourceURL=ext142zr.js
