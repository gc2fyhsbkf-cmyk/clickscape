"use strict";
const RK = { CSTEP: 1, STEP: 3, XPB: 4, NCAP: 25, MULT: 1.15, G: 1, TRIB: 0.1, CASH: 0.5, R0: 150, RI: 20, CB: 30, CBK: 0.7 },
  RANK_MULT = RK.MULT,
  MAX_STAR_TD = 7,
  SPREAD = 6,
  METAL_STAR = { bronze: 0, iron: 0, steel: 0, bluesteel: 1, ancientmetal: 2, volcanic: 3, dusksteel: 5, dragon: 6, primal: 7 },
  STAR_E = [1, 70, 85, 92, 100, 110, 120],
  starOfE = (t) => {
    let e = 0;
    for (; e + 1 < STAR_E.length && t >= STAR_E[e + 1];) e++;
    return e;
  },
  reqRank = starOfE,
  lvlOfE = (t, e) => (CAP99.includes(t) || e < 100 ? e : e < 110 ? e - 10 : e < 120 ? e - 20 : e - 21),
  rankOf = (t) => S?.rank?.[t] || 0,
  STAR_CAP_MAX = 18,
  starCap = () => Math.min(18, 10 + 2 * (S?.trans?.count || 0)),
  skReady = (t) => !!S?.xp && LV[t] >= MAX_LVL[t] && rankOf(t) < starCap(),
  skAtCap = () => !1,
  rkStars = (t) => (t ? `<small class="rk">★${t}</small>` : ""),
  skStr = (t) => `${rankOf(t) ? `★${rankOf(t)} · ` : ""}${LV[t]}`,
  lvFrac = (t) => {
    const e = LV[t],
      s = S.xp[t] || 0,
      n = xpT(t)[e] || 0,
      a = xpT(t)[e + 1];
    return e >= MAX_LVL[t] || !a ? 1 : Math.max(0, Math.min(1, (s - n) / Math.max(1, a - n)));
  },
  cbBonus = (t) => (t ? Math.round((RK.CB * (1 - Math.pow(RK.CBK, t))) / (1 - RK.CBK)) : 0),
  CB_STAR = ["attack", "strength", "defence", "health", "ranged", "magic"];
let CB_RAW = !1;
function cbLv(t) {
  return CB_RAW || !CB_STAR.includes(t) ? LV[t] : LV[t] + cbBonus(rankOf(t));
}
applyCaps = function () {
  for (const t of SKILL_ORDER) MAX_LVL[t] = 99 + capBonus();
  STARS_READY && applyStars();
};
let STARS_READY = !1;
const LOCK = 9999,
  REQ_INFO = new WeakMap(),
  SK_CEIL = {},
  TIER_E = {};
function fillTierE() {
  try {
    for (const t of METALS) null != t.tier && (TIER_E[t.tier] = t._E ?? t.lvl);
    TIER_E[7] = 92;
  } catch (t) {}
}
const actSkill = (t) => STATIONS[t.st]?.skill,
  STAR_MAP = {},
  metalE = (t) => {
    const e = METALS.find((e) => e.id === t);
    return e ? (e._E ?? e.lvl) : null;
  };
function keyE(t) {
  if (t.metal) {
    const e = metalE(t.metal);
    if (null != e) return e;
  }
  const e = Object.keys(t.out || {})[0],
    s = e && e.match(/^([a-z]+)_bar$/);
  if (s) {
    const t = metalE(s[1]);
    if (null != t) return t;
  }
  return t._E ?? t.lvl;
}
const tdLimE = (t) => (CAP99.includes(t) ? 99 : 120);
function buildStarMaps() {
  for (const t of SKILL_ORDER) {
    const e = [
      ...new Set(
        (SKILL_STATIONS[t] || [])
          .flatMap((t) => STATION_ACTIONS[t] || [])
          .filter((t) => !t.star && "number" == typeof (t._E ?? t.lvl))
          .map(keyE)
          .filter((e) => e <= tdLimE(t)),
      ),
    ].sort((t, e) => t - e);
    if ("farming" === t)
      try {
        for (const t of CROPS) (t._E ?? t.lvl) <= 120 && !e.includes(t._E ?? t.lvl) && e.push(t._E ?? t.lvl);
        e.sort((t, e) => t - e);
      } catch (t) {}
    if ("smithing" === t) {
      e.length = 0;
      for (const t of METALS) {
        const s = t._E ?? t.lvl;
        "dragon" !== t.id && s <= 120 && !e.includes(s) && e.push(s);
      }
      e.sort((t, e) => t - e);
    }
    (e.length && (STAR_MAP[t] = e.map((t, s) => [t, Math.min(6, Math.floor((7 * s) / e.length))])),
      ("smithing" !== t && "mining" !== t) ||
        (STAR_MAP[t] = METALS.filter((t) => null != METAL_STAR[t.id] && "dragon" !== t.id)
          .map((t) => [t._E ?? t.lvl, METAL_STAR[t.id]])
          .sort((t, e) => t[0] - e[0])));
    const s = (SKILL_STATIONS[t] || []).flatMap((t) => STATION_ACTIONS[t] || []).filter((e) => !e.star && (e._E ?? e.lvl) <= tdLimE(t));
    if (s.length >= 4 && e.length < Math.min(5, s.length)) {
      const t = s.slice().sort((t, e) => (t.xp || 0) - (e.xp || 0));
      t.forEach((e, s) => (e._s = Math.min(6, Math.floor((7 * s) / t.length))));
    }
  }
}
function starFor(t, e) {
  const s = STAR_MAP[t];
  if (!s) return starOfE(e);
  if (e > tdLimE(t)) return 7;
  let n = 0;
  for (const [t, a] of s) {
    if (!(t <= e)) break;
    n = a;
  }
  return n;
}
function gateLvl(t, e, s = "lvl", n) {
  (null == t._E && (t._E = t[s]),
    null == t._L && (t._L = lvlOfE(e, t._E)),
    null == t._s && (t._s = starFor(e, n ?? ("lvl" === s && (t.st || t.metal) ? keyE(t) : t._E))));
  const a = rankOf(e) >= t._s;
  ((t._lock = !a), (t[s] = a ? t._L : LOCK));
}
function itemStar(t) {
  if (null != t._star) return t._star;
  const e = null != t.tier ? (TIER_E[t.tier] ?? (t.tier >= 9 ? 121 : null)) : null;
  return 7 === t.tier
    ? (t._star = METAL_STAR.dragon)
    : (t._star =
        null != e
          ? starFor("smithing", e)
          : Math.max(
              0,
              ...Object.entries(t._req || {})
                .filter(([t, e]) => "number" == typeof e && SKILLS[t])
                .map(([t, e]) => starFor(t, e)),
            ));
}
function applyStars() {
  if (S?.xp) {
    if ((TIER_E[1] || fillTierE(), !STAR_MAP.smithing)) {
      for (const t in ACTIONS) {
        const e = ACTIONS[t];
        null != e._E || "number" != typeof e.lvl || e.star || (e._E = e.lvl);
      }
      try {
        for (const t of METALS) t._E ??= t.lvl;
      } catch (t) {}
      buildStarMaps();
    }
    for (const t in ACTIONS) {
      const e = ACTIONS[t],
        s = actSkill(e);
      s && !e.star && "number" == typeof e.lvl && gateLvl(e, s);
    }
    try {
      for (const t of CROPS) gateLvl(t, "farming");
    } catch (t) {}
    try {
      for (const t of METALS) gateLvl(t, "smithing", "lvl", t._E ?? t.lvl);
    } catch (t) {}
    try {
      for (const t of MONSTERS) "number" == typeof t.sl && t.sl > 1 && gateLvl(t, "bosshunter", "sl");
    } catch (t) {}
    for (const t in ITEMS) {
      const e = ITEMS[t];
      if (!e.req || "object" != typeof e.req) continue;
      e._req || (e._req = { ...e.req });
      const s = itemStar(e),
        n = {};
      for (const [t, a] of Object.entries(e._req)) {
        if ("number" != typeof a || !SKILLS[t]) {
          n[t] = a;
          continue;
        }
        const l = lvlOfE(t, a),
          r = rankOf(t);
        n[t] = e.slot ? (l > MAX_LVL[t] || r < s ? LOCK : r === s ? l : 1) : r < s ? LOCK : r > s ? 1 : l;
      }
      ((e.req = n), REQ_INFO.set(n, { req: e._req, star: s }));
    }
    for (const t of SKILL_ORDER) {
      const e = (SKILL_STATIONS[t] || [])
        .flatMap((t) => STATION_ACTIONS[t] || [])
        .filter((e) => !e.star && !e._lock && "number" == typeof e.lvl && e.lvl <= MAX_LVL[t]);
      SK_CEIL[t] = e.length ? Math.max(...e.map((t) => t.lvl)) : 0;
    }
  }
}
const GEAR_KEYS = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg"];
function gearMode(t) {
  if (!t?._req || !S?.xp) return "full";
  let e = "full";
  const s = itemStar(t);
  for (const [n, a] of Object.entries(t._req)) {
    if ("number" != typeof a || !SKILLS[n]) continue;
    const t = lvlOfE(n, a),
      l = rankOf(n),
      r = LV[n];
    l < s || (l === s && r < t) ? (e = "cap") : l > s && r < t && "full" === e && (e = "p75");
  }
  return e;
}
const gearPow = (t) => (t.mult ? t.mult : GEAR_KEYS.reduce((e, s) => e + Math.abs(t[s] || 0), 0));
function gearBest(t) {
  const e = METALS.map((t) => t.id)
    .concat("dragon")
    .find((e) => t.id.startsWith(e + "_"));
  if (!e) return null;
  const s = t.id.slice(e.length + 1);
  let n = null;
  for (const e of METALS.map((t) => t.id).concat("dragon")) {
    const a = ITEMS[`${e}_${s}`];
    !a || a === t || !a.slot || "full" !== gearMode(a) || gearPow(a) >= gearPow(t) || ((!n || gearPow(a) > gearPow(n)) && (n = a));
  }
  return n;
}
function gearEff(t) {
  const e = gearMode(t);
  if ("full" === e) return { mode: e, f: 1 };
  if ("p75" === e) return { mode: e, f: 0.75 };
  const s = gearBest(t);
  return { mode: e, best: s, f: s ? gearPow(s) / Math.max(1e-9, gearPow(t)) : 0.4 };
}
const gearFactor = (t) => gearEff(t).f;
((recalc4 = ((t) =>
  function () {
    if ((t(), S?.asc)) {
      if (M.gear && S.equip)
        for (const t of GEAR_SLOTS) {
          const e = ITEMS[S.equip[t]];
          if (!e || e.mult) continue;
          const s = gearEff(e);
          if (!(s.f >= 1))
            for (const t in M.gear) M.gear[t] -= (e[t] || 0) - (s.best ? Math.min(e[t] || 0, s.best[t] || 0) : (e[t] || 0) * s.f);
        }
      for (const t of SKILL_ORDER) {
        const e = rankOf(t);
        if (!e) continue;
        const s = starMult(e);
        for (const e of SKILL_STATIONS[t] || []) (null != M.rate[e] && (M.rate[e] *= s), null != M.tap?.[e] && (M.tap[e] *= s));
      }
    }
  })(recalc4)),
  (maxCombat = ((t) =>
    function () {
      CB_RAW = !0;
      try {
        return t.apply(this, arguments);
      } finally {
        CB_RAW = !1;
      }
    })(maxCombat)),
  (toolMult = ((t) =>
    function (e) {
      const s = t(e),
        n = STATIONS[e]?.tool,
        a = n && ITEMS[S.equip?.[n]];
      return a ? s * gearFactor(a) : s;
    })(toolMult)),
  (boosted = ((t) =>
    function (e) {
      const s = t(e);
      return CB_STAR.includes(e) ? s + cbBonus(rankOf(e)) : s;
    })(boosted)));
const xpDiff = (t) => Math.max(1, (XP_TABLE[t + 1] || 0) - (XP_TABLE[t] || 0));
function ceilNorm(t) {
  const e = Math.max(SK_CEIL[t] || 0, 45),
    s = LV[t];
  return !SK_CEIL[t] || s <= e ? 1 : Math.min(RK.NCAP, xpDiff(s) / xpDiff(e) / Math.pow(RK.G, s - e));
}
const STAR_SPD_TOP = 10,
  starMult = (t) => Math.pow(RK.MULT, Math.min(t, 10)),
  KT = {};
SKILL_ORDER.forEach((t) => (KT[t] = []));
const kOf = (t, e) => {
    const s = KT[t];
    return e && s?.length ? s[Math.min(e, s.length - 1)] : 1;
  },
  STAR_TD_CAP = 10;
{
  const t = [1, 0.2, 0.03, 0.009, 0.003, 0.0012, 5e-4, 2e-4, 1e-4, 5e-5, 25e-6, 12e-6, 6e-6],
    e = t.map((t) => Math.pow(t, 0.7));
  for (const s of SKILL_ORDER) KT[s] = (CB_STAR.includes(s) || "bosshunter" === s ? e : t).slice();
}
const starXp = (t) => {
  const e = rankOf(t);
  return starMult(e) * kOf(t, e);
};
((gainXP = ((t) =>
  function (e, s) {
    return S?.xp && e in S.xp ? t.call(this, e, s) : t.apply(this, arguments);
  })(gainXP)),
  (levelUpToast = function (t, e) {
    const s = skReady(t);
    toast(
      `<span class="lu-icon">${SKILLS[t].icon}</span><span><b>${s ? "Ready to ascend!" : "Level up!"}</b> ${SKILLS[t].name} is now level <b>${e}</b>${rankOf(t) ? ` (★${rankOf(t)})` : ""}.${s ? " Ascend it on its skill page for the next star." : ""}</span>`,
      s ? "pet" : "rare",
      s ? 6e3 : 3e3,
    );
    try {
      (burst(), buzz(25), SFX.play("level"));
    } catch (t) {}
  }));
const totalRanks = () => SKILL_ORDER.reduce((t, e) => t + Math.min(starCap(), rankOf(e)), 0),
  ranksToTD = () => {
    const t = tcount();
    return Math.min(Math.round(8.5 * SKILL_ORDER.length), Math.round(RK.R0 + RK.RI * t));
  },
  ranksPerLvl = () => ranksToTD() / transTarget();
function syncAscLevel() {
  if (!S?.asc) return;
  const t = Math.floor(totalRanks() / ranksPerLvl()),
    e = S.asc.count || 0;
  t > e &&
    ((S.asc.count = t),
    (S.lifetime.ascs = (S.lifetime.ascs || 0) + (t - e)),
    (S.ascPicks = (S.ascPicks || 0) + (t - e)),
    S.ascOffer || rollAscOffer(),
    S.trans?.perks?.autoasc && !1 !== S.auto?.asc && autoPickAsc(),
    grantAutoKeep(),
    recalc(),
    OFF ||
      setTimeout(
        () => toast(`⭐ <b>Star milestone ${t}!</b> Worker caps rise${1 === t ? " and the Trading Post opens" : ""}.`, "pet", 5e3),
        800,
      ));
}
ascend = ((t) =>
  function () {
    if (!S?.lifetime?.ranksV1) return t.apply(this, arguments);
  })(ascend);
const ASC_RUN_ONLY = new Set(["headstart", "veteran", "loyal", "toolkit", "armoury", "insight", "slayerkeep"]);
(ASC_PERKS.push({
  id: "muscle",
  name: "Muscle memory",
  icon: "💪",
  max: 5,
  cost: (t) => 6 * (t + 1) ** 2,
  desc: (t) => `Ascending a skill keeps ${6 * t}% of its levels: it restarts at level ${1 + Math.round(6 * t * 0.98)} instead of 1`,
}),
  TRANS_PERKS.push({
    id: "elderrobe",
    icon: "🧬",
    name: "Ancestral memory",
    max: 3,
    cost: (t) => 3 + t,
    desc: (t) => `Ascending a skill keeps ${10 * t}% more of its levels`,
  }),
  (rollAscOffer = ((t) =>
    function () {
      if ((t.apply(this, arguments), !S.ascOffer)) return;
      const e = ASC_PERKS.filter((t) => apLvl(t.id) < t.max && !isAutoKeep(t.id) && !ASC_RUN_ONLY.has(t.id)),
        s = S.ascOffer.length;
      ((S.ascOffer = shuffle(e)
        .slice(0, s)
        .map((t) => t.id)),
        S.ascOffer.length || ((S.ascOffer = null), (S.ascPicks = 0)));
    })(rollAscOffer)));
const keepPct = () =>
    Math.min(0.9, 0.02 * (S.sperks?.muscle || 0) + 0.06 * apLvl("muscle") + 0.1 * tperk("elderrobe") + (edictOn("swift") ? 0.2 : 0)),
  keepLvl = (t) => Math.max("health" === t ? 10 : 1, 1 + Math.round(98 * keepPct())),
  BONE_LADDER = [
    "bones",
    "big_bones",
    "dragon_bones",
    "deepkin_bones",
    "superior_dragon_bones",
    "ascended_bones",
    "celestial_bones",
  ].filter((t) => ITEMS[t]);
function skActs(t) {
  return (SKILL_STATIONS[t] || []).flatMap((t) => (STATION_ACTIONS[t] || []).map((e) => [t, e])).filter(([, t]) => !t.star && !t._lock);
}
const climbXp = (t) => XP_TABLE[MAX_LVL[t]] || 0;
function skCost(t) {
  const e = rankOf(t),
    s = skActs(t),
    n = [],
    a = RK.TRIB * (edictOn("legacy") ? 0.5 : 1),
    l = (SKILL_STATIONS[t] || [])[0],
    ok = ([, e]) => e.lvl <= LV[t] && e.out && Object.keys(e.out).some((t) => ITEMS[t]),
    r = (s.filter((t) => t[0] === l && ok(t)).length ? s.filter((t) => t[0] === l && ok(t)) : s.filter(ok)).sort(
      (t, e) => e[1].lvl - t[1].lvl,
    )[0];
  let o = 0;
  if (r) {
    const l = r[1],
      c = Object.keys(l.out).find((t) => ITEMS[t]),
      i = Math.max(l.xp || 1, ...s.filter(([, e]) => e.lvl <= LV[t]).map(([, t]) => t.xp || 0)),
      f = Math.max(10, Math.ceil(((a * climbXp(t)) / Math.max(1, i * SKILL_XP_RATE * starMult(e) * kOf(t, e))) * l.out[c]));
    (n.push([c, f]), (o = Math.round(RK.CASH * f * Math.max(1, ITEMS[c].value || 1))));
  } else if (COMBAT_SKILLS.includes(t) || "prayer" === t) {
    const t = BONE_LADDER[Math.min(e, BONE_LADDER.length - 1)];
    (t && n.push([t, Math.round(25 * (e + 1) * (edictOn("legacy") ? 0.5 : 1))]),
      (o = Math.round(4e3 * Math.pow(2.4, e) * (edictOn("legacy") ? 0.5 : 1))));
  } else o = Math.round(8e3 * Math.pow(2.4, e) * (edictOn("legacy") ? 0.5 : 1));
  return { items: n, coins: o, consume: [] };
}
function capTake() {
  return {};
}
const costOk = (t) => t.items.every(([t, e]) => have(t) >= e) && S.coins >= t.coins,
  sigFor = (t) =>
    Math.round(
      4 *
        Math.pow(Math.min(rankOf(t), starCap()) + 1, 1.5) *
        Math.pow(3, S.apo?.perks?.sigil || 0) *
        ("function" == typeof covOn && covOn("echo") ? 1.6 : 1) *
        (edictOn?.("echo") ? 1.5 : 1),
    );
function skAscend(t, e) {
  if (!skReady(t)) return !1;
  const s = skCost(t);
  if (!costOk(s))
    return (
      e ||
        toast(
          `You need ${s.items.map(([t, e]) => `${fmt(e)} × ${ITEMS[t].name}`).join(", ")}${s.coins ? ` and 🪙${fmt(s.coins)}` : ""} to ascend ${SKILLS[t].name}.`,
          "warn",
        ),
      !1
    );
  for (const [t, e] of s.items) remove(t, e);
  s.coins && (S.coins -= s.coins);
  let n = 0;
  for (const [e, a] of Object.entries(capTake(t, s))) (remove(e, a), (n += a));
  S.capMade && delete S.capMade[t];
  const a = rankOf(t) + 1,
    l = sigFor(t);
  (((S.rank ||= {})[t] = a),
    (S.xp[t] = xpT(t)[keepLvl(t)] || 0),
    (S.asc.points = (S.asc.points || 0) + l),
    (S.skAsc = (S.skAsc || 0) + 1),
    (S.lifetime.skAsc = (S.lifetime.skAsc || 0) + 1),
    refreshLevels(),
    applyStars(),
    recalc(),
    syncAscLevel());
  const r = skActs(t).filter(([, t]) => t._s === a).length,
    o = `🌀 ${SKILLS[t].icon} <b>${SKILLS[t].name} ascended to ★${a}!</b> ×${starMult(a).toFixed(2)} speed · ×${Math.pow(1.05, a).toFixed(2)} XP pace · +${l} sigils${n ? ` · ${fmt(n)} items made at the cap went with it` : ""}${r ? ` · ${r} new thing${r > 1 ? "s" : ""} to unlock` : ""}.`;
  return (OFF || e ? OFFLOG.push?.(o.replace(/<[^>]+>/g, "")) : (toast(o, "pet", 6e3), skFireworks(t, a)), (UI.force = !0), !0);
}
function skAscModal(t) {
  if (!skReady(t)) return;
  const e = skCost(t),
    s = rankOf(t),
    n = costOk(e),
    a = keepLvl(t),
    l = skActs(t).filter(([, t]) => t._s === s + 1);
  var r;
  openModal(
    `<div class="item-modal sk-asc"><h2>🌀 Ascend ${SKILLS[t].icon} ${SKILLS[t].name}?</h2>\n    <p class="small">★${s} → <b>★${s + 1}</b>. Its level goes back to <b>${a}</b>${a > 1 ? " (muscle memory)" : ""} and you climb again, a little faster. Unlocks spread out again: the new ★${s + 1} tier opens at level 80 and everything you already had opens earlier. Proficiency in this skill starts over, with a higher cap.</p>\n    <div class="ska-grid"><div><b>Rewards</b><small>×${starMult(s + 1).toFixed(2)} ${SKILLS[t].name} speed · ×${Math.pow(1.05, s + 1).toFixed(2)} XP pace</small>${CB_STAR.includes(t) ? `<small>+${cbBonus(s + 1)} combat levels of power</small>` : ""}<small>+${sigFor(t)} sigils · +1 star towards Transcendence</small>${
      l.length
        ? `<small>Opens: ${l
            .slice(0, 3)
            .map(([, t]) => `${t.name} (Lv ${t._L})`)
            .join(", ")}${l.length > 3 ? "…" : ""}</small>`
        : s + 1 > 7
          ? '<small class="muted">No new content this Transcendence (counts towards it)</small>'
          : ""
    }</div>\n    <div><b>Cost</b>${e.items.map(([t, e]) => `<small class="${have(t) >= e ? "cb-green" : "cb-red"}">${itemIcon(t)} ${fmt(e)} × ${ITEMS[t].name} (have ${fmt(have(t))})</small>`).join("")}${e.coins ? `<small class="${S.coins >= e.coins ? "cb-green" : "cb-red"}">🪙${fmt(e.coins)}</small>` : ""}</div></div>\n    ${
      ((r = Object.entries(capTake(t, e))),
      r.length
        ? `<p class="small muted">Also taken (made while waiting at level ${MAX_LVL[t]}): ${r
            .slice(0, 6)
            .map(([t, e]) => `${fmt(e)} ${ITEMS[t].name}`)
            .join(", ")}${r.length > 6 ? "…" : ""}</p>`
        : "")
    }\n    <div class="row-btns"><button class="btn big ${n ? "" : "disabled"}" data-act="sk-asc-yes" data-id="${t}">${n ? "Ascend" : "Not enough materials"}</button><button class="btn" data-act="close">Not yet</button></div></div>`,
  );
}
function ranksMigrate() {
  if (S?.asc) {
    if (!S.lifetime?.ranksV3) {
      S.rank = {};
      for (const t of SKILL_ORDER) {
        const e = levelOf(S.xp[t] || 0, 2e3),
          s = starOfE(e),
          n = Math.max("health" === t ? 10 : 1, Math.min(99 + capBonus(), lvlOfE(t, e)));
        ((S.rank[t] = s), (S.xp[t] = xpT(t)[n] || 0));
      }
      ((S.lifetime.ranksV1 = 1), (S.lifetime.ranksV2 = 1), (S.lifetime.ranksV3 = 1));
    }
    (applyCaps(), refreshLevels(), applyStars(), recalc());
  }
}
((load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      ranksMigrate();
    } catch (t) {
      console.warn(t);
    }
    return e;
  })(load)),
  (transcend2 = ((t) =>
    function () {
      const e = tcount();
      (t.apply(this, arguments),
        tcount() > e && ((S.rank = {}), (S.skAsc = 0), (S.lifetime.ranksV3 = 1), applyCaps(), refreshLevels(), applyStars(), recalc()));
    })(transcend2)));
let rkT = 0;
((tickCore = ((t) =>
  function (e) {
    (t(e), (rkT += e), rkT < 5 || ((rkT = 0), S?.asc && syncAscLevel()));
  })(tickCore)),
  (reqText = function (t) {
    const e = REQ_INFO.get(t),
      s = e ? e.req : t;
    return Object.entries(s || {})
      .filter(([t]) => SKILLS[t])
      .map(([t, s]) => `${SKILLS[t].name} ${"number" == typeof s ? lvlOfE(t, s) : s}${e?.star ? ` ★${e.star}` : ""}`)
      .join(", ");
  }),
  (itemDesc = ((t) =>
    function (e) {
      let s = t(e);
      if (!e?._req || !S?.xp) return s;
      if (!e.slot) return s;
      const n = gearEff(e),
        a = itemStar(e),
        l = Object.entries(e._req)
          .filter(([t, e]) => SKILLS[t] && "number" == typeof e)
          .map(([t, e]) => `${SKILLS[t].name}${a ? ` ★${a}` : ""} level ${lvlOfE(t, e)}`)
          .join(" & ");
      return (
        "cap" === n.mode
          ? (s += `<br>⚠️ ${n.best ? `Performs like your ${n.best.name}` : "Works at 40% power"} until ${l}`)
          : "p75" === n.mode && (s += `<br>⚠️ 75% power until ${l.replace(/ ★\d+/g, "")}`),
        s
      );
    })(itemDesc)));
const STAR_TAG = (t) => `<b class="tease">★${t}</b>`;
((VIEWS.skill = ((t) =>
  function () {
    let e = t();
    const s = UI.skill;
    if (!SKILLS[s]) return e;
    for (const t of SKILL_STATIONS[s] || [])
      for (const s of STATION_ACTIONS[t] || [])
        s._lock &&
          (e = e.replace(
            new RegExp(`(data-id="${s.id}">[\\s\\S]*?)(🔒 )?Lv ${LOCK}( · <b class="tease">[^<]*</b>)?`),
            (t, e) => `${e}🔒 Lv ${s._L} · ${STAR_TAG(s._s)}`,
          ));
    ((e = e
      .replace(new RegExp(`at <b>${LOCK}</b>`, "g"), `at <b>★${rankOf(s) + 1}</b>`)
      .replace(new RegExp(`\\b${LOCK}\\b`, "g"), `★${rankOf(s) + 1}`)),
      (e = e.replace(/(<span class="lvlnum" data-lvl="(\w+)">\d+<\/span>)/g, (t, e, s) => e + rkStars(rankOf(s)))));
    const n = skReady(s) ? `<button class="btn small sk-asc-btn" data-act="sk-asc" data-id="${s}">🌀 Ascend</button>` : "";
    return (n && (e = e.replace(/(<div class="sh-title">[\s\S]*?<\/div>)/, `$1${n}`)), e);
  })(VIEWS.skill)),
  (VIEWS.skills = ((t) =>
    function () {
      let e = t();
      e = e.replace(/<span class="sc-lvl">([\s\S]*?<\/span>)<\/span>/g, (t, e) => {
        const s = (t.match(/data-(?:b?lvl|xp)="(\w+)"/) || [])[1];
        return s ? `<span class="sc-lvl">${e}${rkStars(rankOf(s))}${skReady(s) ? '<b class="sc-ready">Ascend</b>' : ""}</span>` : t;
      });
      const s = SKILL_ORDER.filter(skReady);
      return (
        s.length &&
          (e =
            `<div class="panel glow row-between"><div>🌀 <b>${s.length} skill${s.length > 1 ? "s" : ""} ready to ascend</b><br><small class="muted">${s
              .map((t) => SKILLS[t].name)
              .slice(0, 5)
              .join(", ")}${s.length > 5 ? "…" : ""}</small></div><button class="btn" data-nav="ascension">View</button></div>` + e),
        e
      );
    })(VIEWS.skills)));
const lockFix = (t) =>
  t
    .replace(new RegExp(`(Slayer(?: level)?) ${LOCK}`, "g"), (t, e) => `${e} ★${rankOf("bosshunter") + 1}`)
    .replace(new RegExp(`([A-Z][a-z]+) ${LOCK}\\b`, "g"), "$1 ★+");
function skRanksPanel() {
  const t = S.asc.count || 0,
    e = totalRanks(),
    s = ranksToTD(),
    n = ranksPerLvl(),
    a = transTarget(),
    l = SKILL_ORDER.map((t) => {
      const e = rankOf(t),
        s = skReady(t);
      return `<button class="skr-row ${s ? "ready" : ""}" data-act="${s ? "sk-asc" : "skill"}" data-id="${t}"><span class="skr-ic">${SKILLS[t].icon}</span><span class="skr-main"><b>${SKILLS[t].name}</b><span class="skr-bar"><i style="width:${((100 * (LV[t] - 1 + lvFrac(t))) / Math.max(1, MAX_LVL[t] - 1)).toFixed(1)}%"></i></span></span><span class="skr-lv">${e ? `★${e} · ` : ""}${LV[t]}</span><span class="skr-st">${s ? "🌀 Ascend" : ""}</span></button>`;
    }).join("");
  return `<div class="panel skr"><h3>🌀 Ascension level ${t} <small class="muted">· ${e}/${s} stars to Transcendence</small></h3>\n    <div class="voy-bar"><div class="voy-fill" style="width:${Math.min(100, (100 * e) / s)}%"></div></div>\n    <p class="small muted">Get a skill to level ${MAX_LVL.mining} and ascend it: it gains a star, goes back to level 1 and climbs again ×${RANK_MULT} faster per star. Each star opens that skill's next tier of content (better ores, logs, bones, metals…); past ★7 stars only count towards Transcendence. Every ${fmtD(n)} stars is an ascension level (a perk pick); Transcendence opens at <b>${s}</b> stars (ascension level ${a}) and raises the level cap.</p>\n    <div class="skr-list">${l}</div></div>`;
}
((VIEWS.combat = ((t) =>
  function () {
    return lockFix(t());
  })(VIEWS.combat)),
  (VIEWS.shop = ((t) =>
    function () {
      return lockFix(t());
    })(VIEWS.shop)),
  (viewSig = ((t) =>
    function () {
      return ["skills", "skill", "ascension", "home"].includes(UI.view)
        ? t() + "|rk" + JSON.stringify(S.rank || {}) + SKILL_ORDER.filter(skReady).join() + (S.asc?.count || 0)
        : t();
    })(viewSig)),
  (VIEWS.ascension = ((t) =>
    function () {
      const e = t();
      if ("ascend" !== (UI.ascTab || "ascend")) return e.replace(">🌀 Ascend<", ">🌀 Skills<");
      const s = document.createElement("template");
      s.innerHTML = e.replace(">🌀 Ascend<", ">🌀 Skills<");
      const n = s.content.querySelector(".ctabs.asc-tabs");
      if (n) {
        let t = n.nextElementSibling;
        const e = [];
        for (; t;) {
          const s = t.nextElementSibling;
          (t.classList.contains("relics") && !/runLock|locked/i.test(t.className) && e.push(t), t.remove(), (t = s));
        }
        const s = document.createElement("div");
        ((s.innerHTML = skRanksPanel()), n.after(...s.childNodes, ...e));
      }
      return (
        s.content.querySelectorAll(".sigil-panel small").forEach((t) => {
          t.innerHTML = t.innerHTML
            .replace(/Next ascension: <b>\+[^<]*<\/b> sigils[^<]*(<span[^>]*>[^<]*<\/span>)?/, "Sigils come from ascending skills")
            .replace(/(\d[\d,]*) ascensions \((\d[\d,]*) so far\)/, "ascension level $1 (now $2)");
        }),
        s.innerHTML
      );
    })(VIEWS.ascension)),
  (VIEWS.home = ((t) =>
    function () {
      const e = t(),
        s = document.createElement("template");
      s.innerHTML = e;
      const n = s.content.querySelector(".hh-asc");
      if (n) {
        const t = SKILL_ORDER.filter(skReady).length,
          e = S.asc.count || 0;
        (n.classList.toggle("ready", t > 0),
          (n.innerHTML = `<div class="hh-asc-top"><span>🌀 ${t ? `<b>${t} skill${t > 1 ? "s" : ""} ready to ascend!</b>` : `Ascension level ${e}`}</span><span><b>${totalRanks()}</b> / ${ranksToTD()} stars</span></div><div class="hh-bar"><i style="width:${Math.min(100, (100 * totalRanks()) / ranksToTD())}%"></i></div>`));
      }
      return s.innerHTML;
    })(VIEWS.home)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="sk-asc"],[data-act="sk-asc-yes"]');
      e &&
        (t.stopImmediatePropagation(),
        "sk-asc" === e.dataset.act ? skAscModal(e.dataset.id) : skAscend(e.dataset.id) && closeModal(),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (engineRate = () => 0));
try {
  ["engine", "pantheon"].forEach((t) => ROAD_PERKS.add(t));
} catch (t) {}
(EDICT_BY.swift && (EDICT_BY.swift.desc = "Ascending a skill keeps 20% more of its levels"),
  EDICT_BY.legacy && (EDICT_BY.legacy.desc = "Skill ascension tributes cost half"),
  (SIG.powDiv = 1e3));
{
  const t = JOURNEY.find((t) => "asc1" === t[0]);
  t &&
    ((t[1] = "🌀 Ascend a skill"),
    (t[2] =
      "Get any skill to level 99, then ascend it on its skill page: it gains a star, goes back to level 1 and climbs faster, with new tiers to unlock."),
    (t[3] = () => (S.lifetime.skAsc || 0) >= 1));
}
function skFireworks(t, e) {
  try {
    (SFX.play("ach"), setTimeout(() => SFX.play("rare"), 350), buzz([40, 60, 40, 60, 120]));
  } catch (t) {}
  const s = document.createElement("div");
  s.className = "skfw";
  const n = ["#ffd040", "#ff6a8a", "#7ae8ff", "#a08aff", "#7aff9a", "#ffffff"];
  let a = "";
  for (let t = 0; t < 6; t++) {
    const e = 12 + 76 * Math.random(),
      s = 14 + 44 * Math.random(),
      l = 0.22 * t,
      r = n[t % n.length];
    a +=
      `<div class="fw-burst" style="left:${e}%;top:${s}%;animation-delay:${l}s">` +
      Array.from({ length: 14 }, (t, e) => `<i style="--a:${(360 * e) / 14}deg;--c:${r};animation-delay:${l}s"></i>`).join("") +
      "</div>";
  }
  ((a += `<div class="fw-card"><div class="fw-ic">${SKILLS[t].icon}</div><b>${SKILLS[t].name}</b><span>★${e}</span><small>×${starMult(e).toFixed(2)} speed · ×${Math.pow(1.05, e).toFixed(2)} XP pace · back to level 1</small></div>`),
    (s.innerHTML = a),
    document.body.appendChild(s),
    s.addEventListener("click", () => s.remove()),
    setTimeout(() => s.remove(), 3600));
}
try {
  const t = ROAD.find((t) => 1 === t[0]);
  t &&
    ((t[2] = "Supply line & perk autopilot"),
    (t[3] = "Stations top up cheap ingredients, and ascension perks pick themselves (switch it off any time)"));
} catch (t) {}
try {
  const t = TRANS_PERKS.find((t) => "autoasc" === t.id);
  t && ((t.name = "Perk autopilot"), (t.desc = () => "Ascension perks pick themselves when you reach a new ascension level"));
} catch (t) {}
VIEWS.ascension = ((t) =>
  function () {
    return t().replace("🔁 Auto-ascend", "🔁 Auto-pick perks");
  })(VIEWS.ascension);
//# sourceURL=ext104.js
