"use strict";
const HS_METALS = [
    "bronze",
    "iron",
    "steel",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "primal",
    "void",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ].filter((m) => ITEMS[`${m}_dfward`] && ITEMS[`${m}_dbward`]),
  HS_BONES = [10, 25, 60, 150, 400, 1e3];
for (; HS_BONES.length < HS_METALS.length;) {
  const v = 2.5 * HS_BONES[HS_BONES.length - 1],
    k = 10 ** (String(Math.round(v)).length - 2);
  HS_BONES.push(Math.round(v / k) * k);
}
const HS_LEGACY = { anti_dragon_shield: 0, dragonfire_shield: 4 },
  HS_FIRE_LVL = [120, 180, 240, 300, 400],
  hsMetalName = (m) => (ITEMS[`${m}_dfward`].name || "").replace(/ (Demonic Fire Ward|dragonfire ward|Demonic Guard)$/i, ""),
  hsIsDemon = (t) => !!t && (t.demon || /demon|fiend|\bimp\b/i.test(t.name0 || t.name || "")) && !/devil/i.test(t.name0 || t.name || ""),
  hsIsDragon = (t) => !!t && !!t.dragon;
function fireTier(t) {
  if (!t) return -1;
  if (!(hsIsDragon(t) || (hsIsDemon(t) && t.lvl >= 60))) return -1;
  const l = t.lvl || 0;
  let i = 0;
  for (; i < HS_FIRE_LVL.length && l >= HS_FIRE_LVL[i];) i++;
  return (l >= 400 && (i += Math.max(0, Math.floor((l - 400) / 100))), Math.min(HS_METALS.length - 1, i));
}
function fireProt(t) {
  const need = fireTier(t);
  if (need < 0) return 1;
  const id = S.equip?.shield || "",
    m = /^([a-z]+)_(dfward|dbward)$/.exec(id);
  let idx = -1,
    base = 0;
  return (
    m && HS_METALS.includes(m[1])
      ? ((idx = HS_METALS.indexOf(m[1])), (base = "dbward" === m[2] ? 1 : 0.75))
      : id in HS_LEGACY && ((idx = HS_LEGACY[id]), (base = 0.75)),
    idx < 0 ? 0 : Math.max(0, base - 0.25 * Math.max(0, need - idx))
  );
}
function fireTip(t) {
  const n = fireTier(t),
    what = hsIsDragon(t) ? "Dragonfire" : "Hellfire",
    p = Math.round(100 * fireProt(t));
  return `${what} ×${fireMult(t)}: a ${hsMetalName(HS_METALS[n])} (or better) Demonic Guard blocks 75%, a Holy Shield 100%.${p > 0 && p < 100 ? ` Your shield blocks ${p}%.` : ""}`;
}
function fireShieldUse(e) {
  const m = /^([a-z]+)_(dfward|dbward)$/.exec(e.id || "");
  if (!m) return { t: "🔥 Blocks 75% of dragon and demon fire", s: "Wear it in the shield slot" };
  return {
    t: `🔥 Blocks ${"dbward" === m[2] ? "all" : "75% of"} dragon and demon fire`,
    s: `Up to ${hsMetalName(m[1])}-tier fire; each tier above that blocks 25 points less`,
  };
}
((fireMult = function (t) {
  if (fireTier(t) < 0) return 1;
  let x = Math.round(100 * (1 + 2 * (1 - fireProt(t)))) / 100;
  return (hsIsDragon(t) && (S.combat?.boost?.dragonward || 0) > 0 && (x = Math.min(x, 1.5)), x);
}),
  (dragonfireMult = function () {
    try {
      return fireMult(curMon());
    } catch (e) {
      return 1;
    }
  }),
  item("demonic_skull", "Demonic Skull", 500, {
    cat: "drop",
    emoji: "💀",
    desc: "A horned skull. Add it to a kiteshield at the anvil to make a Demonic Guard.",
  }),
  item("demonic_bones", "Demonic bones", 40, {
    cat: "drop",
    kind: "bone",
    tint: "#6a2a24",
    desc: "Only demons drop these. Used to bless a Demonic Guard into a Holy Shield at the altar.",
  }),
  HS_METALS.forEach((m, i) => {
    const g = ITEMS[`${m}_dfward`],
      h = ITEMS[`${m}_dbward`],
      name = hsMetalName(m);
    ((g.name = `${name} Demonic Guard`),
      (h.name = `${name} Holy Shield`),
      delete h.dragonbane,
      delete h.rare,
      (h.value = Math.round(1.25 * g.value + 40 * HS_BONES[i])),
      (g.desc = `A ${name} kiteshield bound with a Demonic Skull. Blocks 75% of dragon and demon fire up to ${name}-tier.`),
      (h.desc = `A blessed ${name} Demonic Guard. Blocks all dragon and demon fire up to ${name}-tier.`));
    const a = ACTIONS[`a_dfw_${m}`];
    (a && ((a.name = g.name), (a.inp = { [`${m}_kiteshield`]: 1, demonic_skull: 1 })),
      (SOURCES[g.id] = [`Smith: ${name} kiteshield + Demonic Skull`]),
      (SOURCES[h.id] = [`Prayer (altar): bless a ${g.name} with ${HS_BONES[i]} Demonic bones`]),
      act3({
        id: `p_holy_${m}`,
        st: "altar",
        name: `Bless: ${name} Holy Shield`,
        icon: h.id,
        lvl: a ? (a._L ?? a.lvl) : 1,
        xp: a ? a.xp : 100,
        hp: Math.max(4, Math.round(HS_BONES[i] / 2)),
        inp: { [g.id]: 1, demonic_bones: HS_BONES[i] },
        out: { [h.id]: 1 },
        _E: 999,
      }));
  }));
for (let i = RECIPES.length - 1; i >= 0; i--) /_dbward$/.test(RECIPES[i].out) && RECIPES.splice(i, 1);
for (const t of MONSTERS) {
  t.drops = (t.drops || []).filter((d) => "dragonheart" !== d[0]);
  const dem = hsIsDemon(t),
    drg = hsIsDragon(t) || /dragon|wyrm|drake|vorkath/.test(t.id);
  if (!dem && !drg) continue;
  const r = t.boss ? 0.1 : 0.02;
  if ((t.drops.push(["demonic_skull", r, 1, 1]), (SOURCES.demonic_skull ||= []).push(`Drop: ${t.name} (1/${Math.round(1 / r)})`), dem)) {
    const n = t.boss ? 5 : 1;
    (t.drops.push(["demonic_bones", 1, n, n]), (SOURCES.demonic_bones ||= []).push(`Drop: ${t.name} (always${n > 1 ? `, ${n}` : ""})`));
  }
}
function hsSync() {
  HS_METALS.forEach((m) => {
    const a = ACTIONS[`a_dfw_${m}`],
      p = ACTIONS[`p_holy_${m}`];
    if (!a || !p) return;
    ((a.inp = { [`${m}_kiteshield`]: 1, demonic_skull: 1 }),
      (p._s = a._s),
      (p._L = a._L),
      (p.hp = Math.max(1, Math.round(1.5 * HS_BONES[HS_METALS.indexOf(m)] * (ACTIONS.p_bones?.hp || 7)))),
      (p.xp = Math.max(1, Math.round((((xpTierRate(Math.min(14, p._s || 0), p._L) / 60) * p.hp) / XPTR.P) * 10) / 10)));
    const ok = ("function" == typeof rankOf ? rankOf("prayer") : 0) >= (p._s || 0);
    ((p._lock = !ok), (p.lvl = ok ? p._L : LOCK));
  });
}
SOURCES.dragonheart = ["No longer drops."];
const hsHide = (fn) =>
  function () {
    const ps = HS_METALS.map((m) => ACTIONS[`p_holy_${m}`]).filter(Boolean);
    for (const p of ps) p.retired = !0;
    try {
      return fn.apply(this, arguments);
    } finally {
      for (const p of ps) delete p.retired;
    }
  };
try {
  spBuild = hsHide(spBuild);
} catch (e) {}
try {
  ladBuild = hsHide(ladBuild);
} catch (e) {}
try {
  fillBuild = hsHide(fillBuild);
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      hsSync();
    } catch (e) {}
    return r;
  })(applyStars);
try {
  recalc4 = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        hsSync();
      } catch (e) {}
      return r;
    })(recalc4);
} catch (e) {}
setTimeout(() => {
  try {
    (hsSync(), (USES = null));
  } catch (e) {}
}, 0);
//# sourceURL=holyshield.js
