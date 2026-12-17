"use strict";
const SIG_COST = 15e5,
  SIG_LVL = 45,
  EXP_COST = [6e5, 3e6, 15e6],
  EXP_LVL = [70, 80, 90],
  SIG_NEW = {
    hunt: ["🪤", "Master Trapper's Kit"],
    thieve: ["🧤", "Shadow Gloves"],
    rooftop_course: ["👟", "Spring-heeled Boots"],
    craft: ["🪡", "Master's Needle"],
    fletch: ["🪶", "Fletching Jig"],
    herb: ["⚗️", "Alchemist's Still"],
    altar: ["🕍", "Gilded Altar"],
    runealtar: ["🔮", "Runestone Lens"],
    sawmill: ["⚙️", "Steam Saw"],
    workbench: ["🧰", "Master's Bench"],
    field: ["🏡", "Greenhouse"],
    pasture: ["🐄", "Prize Breeding"],
  };
{
  const hasSig = (e) =>
    UPGRADES.some(
      (t) => 2 === t.eff?.mult && (("station" === t.eff.type && t.eff.st === e) || ("stations" === t.eff.type && t.eff.sts?.includes(e))),
    );
  for (const e of STATION_ORDER) {
    const t = STATIONS[e];
    if (t?.skill && SKILLS[t.skill] && !PACE_CB.has(t.skill)) {
      if (!hasSig(e) && SIG_NEW[e]) {
        const [s, l] = SIG_NEW[e];
        UPGRADES.push({
          id: `${e}_sig`,
          name: l,
          icon: s,
          desc: `${t.name} ×2 (tap & workers)`,
          cost: 15e5,
          req: { skill: t.skill, lvl: 45 },
          eff: { type: "station", st: e, mult: 2 },
        });
      }
      EXP_COST.forEach((s, l) => {
        const i = `${e}_mastery${l}`;
        let n = UPGRADES.find((e) => e.id === i);
        (n ||
          ((n = {
            id: i,
            name: `${t.upg || t.name} Expertise ${["I", "II", "III"][l]}`,
            icon: SKILLS[t.skill].icon,
            desc: `${t.name} ×1.5 (tap & workers)`,
            req: { skill: t.skill, lvl: EXP_LVL[l] },
            eff: { type: "station", st: e, mult: 1.5 },
          }),
          UPGRADES.push(n)),
          (n.cost = s));
      });
    }
  }
  for (const e of UPGRADES)
    2 !== e.eff?.mult ||
      ("station" !== e.eff.type && "stations" !== e.eff.type) ||
      "dig" === e.eff.st ||
      ((e.cost = 15e5), e.req?.skill && (e.req.lvl = 45));
  for (const e of UPGRADES) UPGRADE_BY_ID[e.id] = e;
}
for (const [e, t, s, l] of [
  [
    "h_pot_spirit_1",
    "h_cauldron",
    "Spirit tonic cauldron",
    [
      [40, 2],
      [55, 3],
      [70, 4],
      [85, 5],
      [95, 6],
    ],
  ],
  [
    "gl_lightning_1",
    "gl_bundle",
    "Lightning scroll bundle",
    [
      [40, 2],
      [55, 3],
      [70, 4],
      [85, 5],
      [95, 6],
    ],
  ],
]) {
  const i = ACTIONS[e];
  if (!i || ACTIONS[t]) continue;
  const mk = (e, t, l, n) => {
      const o = {
        ...i,
        id: e,
        lvl: t,
        _E: t,
        _L: t,
        _s: 0,
        inp: scaleQ(i.inp, l),
        out: scaleQ(i.out, l),
        hp: i.hp * l,
        name: `${s} ×${l}`,
      };
      return (delete o._lock, delete o.xpOld, delete o.hpOld, delete o.variantOf, n && (o.variantOf = n), A7(o), o);
    },
    [[n, o], ...r] = l;
  (mk(t, n, o),
    r.forEach(([e, s], l) => {
      const i = `${t}_v${l + 1}`;
      (mk(i, e, s, t), (VAR_OF[i] = t), (VARS[t] ||= []).push(i));
    }));
}
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext142p.js
