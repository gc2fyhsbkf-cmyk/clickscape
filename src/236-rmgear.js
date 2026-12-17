"use strict";
const RM_T = [
    { m: "bronze", log: "logs", hide: "leather", cloth: "linen" },
    { m: "iron", log: "oak_logs", hide: "leather", cloth: "wool_bolt" },
    { m: "steel", log: "willow_logs", hide: "hardened_leather", cloth: "silk_bolt" },
    { m: "bluesteel", log: "maple_logs", hide: "green_dragonhide", cloth: "blessed_silk" },
    { m: "ancientmetal", log: "mapleleaf_logs", hide: "blue_dragonhide", cloth: "sacred_silk" },
    { m: "volcanic", log: "magic_logs", hide: "red_dragonhide", cloth: "hellfire_silk" },
  ],
  RM_BOW_RSTR = [0, 0, 0, 0, 0, 0],
  RM_STAFF_MDMG = [0, 0, 0, 0, 0, 0],
  RM_PIECES = {
    r: [
      ["coif", "Studded Coif", "head", "coif", "full_helm", 1],
      ["body", "Studded Body", "body", "dhidebody", "platebody", 3],
      ["chaps", "Studded Chaps", "legs", "chaps", "platelegs", 2],
      ["vambs", "Studded Vambraces", "hands", "gloves", "gauntlets", 1],
      ["boots", "Studded Boots", "feet", "boots", "sabatons", 1],
    ],
    m: [
      ["hat", "Woven Hat", "head", "hat", "full_helm", 1],
      ["robe", "Woven Robe", "body", "robe", "platebody", 3],
      ["skirt", "Woven Robe Skirt", "legs", "robeskirt", "platelegs", 2],
      ["gloves", "Woven Gloves", "hands", "gloves", "gauntlets", 1],
      ["boots", "Woven Boots", "feet", "boots", "sabatons", 1],
    ],
  },
  RM_ACTS = [],
  RM_LOGNAME = (l) => (ITEMS[l]?.name || l).replace(/ Logs$/i, "").replace(/^Logs$/, "Wooden"),
  RM_METAL = (m) => (ITEMS[`${m}_bar`]?.name || m).replace(/ Bar$/i, ""),
  rm1 = (v) => Math.round(10 * v) / 10,
  rmReq = (it) => ({ ...(it._req || it.req || {}) });
function rmAct(id, st, name, inp, out, ref, icon) {
  if (!ref || ACTIONS[id]) return null;
  const a = {
    id: id,
    st: st,
    name: name,
    metal: ("anvil" === st && ref.metal) || void 0,
    lvl: ref.lvl,
    xp: 1,
    hp: Math.max(1, ref.hp || 1),
    inp: inp,
    out: out,
    icon: icon || Object.keys(out)[0],
    _E: ref._E,
    _L: ref._L,
    _s: ref._s,
    _lock: ref._lock,
    rmg: 1,
  };
  (act3(a), RM_ACTS.push([a, ref, STATIONS[st].skill]));
  const o = Object.keys(out)[0];
  return ((SOURCES[o] ||= []).unshift(`${STATIONS[st].name}: ${name}`), a);
}
function rmSync() {
  for (const [a, ref, sk] of RM_ACTS) {
    ((a._s = ref._s), (a._L = ref._L), (a._E = ref._E), (a.hp = Math.max(1, ref.hp || 1)));
    const ok = ("function" == typeof rankOf ? rankOf(sk) : 0) >= (a._s || 0);
    ((a._lock = !ok), (a.lvl = ok ? (ref.lvl < LOCK ? ref.lvl : a._L) : LOCK), (a.xp = ref.xp));
  }
}
(item("linen", "Linen Bolt", 8, {
  cat: "craft",
  kind: "hide",
  tint: "#e8dcb8",
  desc: "A bolt of linen woven from flax. Bronze-tier robes.",
}),
  item("wool_bolt", "Wool Bolt", 30, {
    cat: "craft",
    kind: "hide",
    tint: "#b8a080",
    desc: "A bolt of wool cloth woven from balls of wool. Ferrous-tier robes.",
  }),
  item("silk_bolt", "Silk Bolt", 120, {
    cat: "craft",
    kind: "hide",
    tint: "#e8e8f4",
    desc: "A bolt of silk cloth. Steel-tier robes, and the base for blessed silks.",
  }),
  item("hardened_leather", "Hardened Leather", 60, {
    cat: "craft",
    kind: "hide",
    tint: "#7a4a22",
    desc: "Leather boiled and pressed hard. Steel-tier ranged armour.",
  }),
  item("blessed_silk", "Blessed Silk Bolt", 400, {
    cat: "craft",
    kind: "hide",
    tint: "#d8f0ff",
    desc: "A silk bolt blessed at the altar with Big bones. Blue Steel-tier robes.",
  }),
  item("sacred_silk", "Sacred Silk Bolt", 1200, {
    cat: "craft",
    kind: "hide",
    tint: "#f0d070",
    desc: "A silk bolt blessed with Dragon bones. Ancient-tier robes.",
  }),
  item("hellfire_silk", "Hellfire Silk Bolt", 3e3, {
    cat: "craft",
    kind: "hide",
    tint: "#3a1a1a",
    desc: "A silk bolt steeped with Demonic bones. Volcanic-tier robes.",
  }),
  RM_T.forEach((T, i) => {
    const { m: m } = T,
      M = RM_METAL(m),
      bar = `${m}_bar`,
      sc = ITEMS[`${m}_scimitar`],
      kite = ITEMS[`${m}_kiteshield`];
    if (!sc || !kite) return;
    const tier = sc.tier ?? i + 1,
      defReq = rmReq(ITEMS[`${m}_platebody`]),
      atkLvl = rmReq(sc).attack,
      ord = ITEM_ORDER[`${m}_platebody`] || 0,
      mk = (id, name, extra) => {
        const it = item(id, name, 1, { cat: "gear", tier: tier, tint: ITEMS[bar]?.tint || sc.tint, rmTier: i, ...extra });
        return ((ITEM_ORDER[id] = ord + 0.3 + 1e-6 * Object.keys(ITEMS).length), it);
      };
    for (const [style, list] of Object.entries(RM_PIECES))
      for (const [k, label, slot, kind, ref, mats] of list) {
        const r = ITEMS[`${m}_${ref}`];
        if (!r) continue;
        const id = `rm_${m}_${style}_${k}`,
          f = "r" === style ? 0.75 : 0.55,
          acc = "r" === style ? 0.2 : 0.3,
          st = { def: rm1((r.def || 0) * f) };
        ((st["r" === style ? "ratk" : "matk"] = rm1((r.def || 0) * acc + (r.atk || 0))),
          r.str && (st["r" === style ? "rstr" : "mdmg"] = r.str),
          mk(id, `${M} ${label}`, {
            slot: slot,
            kind: kind,
            ...st,
            req: { ...defReq },
            value: Math.round(0.8 * (r.value || 10)),
            desc:
              "r" === style
                ? `${M}-tier ranged armour: hard scaled leather with ${M} fittings.`
                : `${M}-tier magic robes, ${M} woven through the cloth.`,
          }));
        const sa = ACTIONS[`a_${m}_${ref}`],
          bars = Math.max(1, Math.round((sa ? Object.values(sa.inp)[0] : 3) / 3));
        rmAct(`cr_${id}`, "craft", `${M} ${label}`, { ["r" === style ? T.hide : T.cloth]: mats, [bar]: bars }, { [id]: 1 }, sa);
      }
    const sa = ACTIONS[`a_${m}_scimitar`],
      scBars = sa ? Object.values(sa.inp)[0] : 2,
      half = Math.max(1, Math.ceil(scBars / 2)),
      L = RM_LOGNAME(T.log);
    (mk(`rm_${m}_limbs`, `${M} Bow Limbs`, {
      cat: "craft",
      kind: "shaft",
      desc: `Smithed ${M} limb tips and riser. Fletch with a ${L} Bow Stave and a bowstring.`,
    }),
      mk(`rm_${m}_staffhead`, `${M} Staff Head`, { cat: "craft", kind: "orb", desc: `A ${M} staff head. Fletch onto a ${L} Staff Shaft.` }),
      mk(`rm_${m}_stave`, `${L} Bow Stave`, {
        cat: "craft",
        kind: "shaft",
        tint: "#a0703a",
        desc: `Carved from ${ITEMS[T.log]?.name || "logs"}.`,
      }),
      mk(`rm_${m}_shaft`, `${L} Staff Shaft`, {
        cat: "craft",
        kind: "shaft",
        tint: "#7a5a32",
        desc: `Carved from ${ITEMS[T.log]?.name || "logs"}.`,
      }),
      mk(`rm_${m}_rbow`, `${M} Bow`, {
        slot: "weapon",
        kind: "longbow",
        wclass: "ranged",
        ammo: "arrow",
        ammoCap: i + 1,
        twoHanded: !0,
        spd: 1,
        ratk: sc.atk,
        rstr: RM_BOW_RSTR[i],
        req: { ranged: atkLvl },
        value: Math.round(1.3 * sc.value),
        desc: `${M}-tier bow. Fires arrows up to ${RM_METAL(RM_T[i].m)}. Worn with an Arm Guard.`,
      }),
      mk(`rm_${m}_mstaff`, `${M} Staff`, {
        slot: "weapon",
        kind: "staff",
        wclass: "magic",
        cast: "spell",
        twoHanded: !0,
        spd: 1,
        matk: sc.atk,
        mdmg: RM_STAFF_MDMG[i],
        req: { magic: atkLvl },
        value: Math.round(1.3 * sc.value),
        desc: `${M}-tier staff. Held with a Tome.`,
      }),
      rmAct(`a_rm_${m}_limbs`, "anvil", `${M} Bow Limbs`, { [bar]: half }, { [`rm_${m}_limbs`]: 1 }, sa),
      rmAct(`a_rm_${m}_staffhead`, "anvil", `${M} Staff Head`, { [bar]: half }, { [`rm_${m}_staffhead`]: 1 }, sa),
      rmAct(`fl_rm_${m}_stave`, "fletch", `${L} Bow Stave`, { [T.log]: 1 }, { [`rm_${m}_stave`]: 1 }, sa),
      rmAct(`fl_rm_${m}_shaft`, "fletch", `${L} Staff Shaft`, { [T.log]: 1 }, { [`rm_${m}_shaft`]: 1 }, sa),
      rmAct(
        `fl_rm_${m}_rbow`,
        "fletch",
        `${M} Bow`,
        { [`rm_${m}_limbs`]: 1, [`rm_${m}_stave`]: 1, bowstring: 1 },
        { [`rm_${m}_rbow`]: 1 },
        sa,
      ),
      rmAct(
        `fl_rm_${m}_mstaff`,
        "fletch",
        `${M} Staff`,
        { [`rm_${m}_staffhead`]: 1, [`rm_${m}_shaft`]: 1 },
        { [`rm_${m}_mstaff`]: 1 },
        sa,
      ));
    const ka = ACTIONS[`a_${m}_kiteshield`],
      kb = ka ? Object.values(ka.inp)[0] : 3,
      kHalf = Math.max(1, Math.ceil(kb / 2)),
      dg = ACTIONS[`a_dfw_${m}`],
      hb = "undefined" != typeof HS_BONES && HS_METALS.includes(m) ? HS_BONES[HS_METALS.indexOf(m)] : 10,
      OH = [
        [
          "armguard",
          "Arm Guard",
          "ranged",
          "gauntlets",
          { def: rm1(0.4 * kite.def), ratk: rm1(0.2 * kite.def) },
          "anvil",
          { [bar]: kHalf },
        ],
        ["tome", "Tome", "magic", "orb", { def: rm1(0.25 * kite.def), matk: rm1(0.3 * kite.def) }, "craft", { [T.cloth]: 2, [bar]: kHalf }],
      ];
    for (const [k, label, wc, kind, st, station, inp] of OH) {
      const base = `rm_${m}_${k}`,
        common = { slot: "shield", kind: kind, offhand: wc, req: { ...defReq } };
      mk(base, `${M} ${label}`, {
        ...common,
        ...st,
        value: Math.round(0.7 * kite.value),
        desc: "armguard" === k ? `A wide ${M} forearm plate, worn with a bow.` : `A ${M}-bound spell tome, held with a staff.`,
      });
      const up = (f) => Object.fromEntries(Object.entries(st).map(([s, v]) => [s, rm1(v * f)]));
      (mk(`${base}_d`, `${M} Demonic ${label}`, {
        ...common,
        ...up(1.1),
        dragonward: !0,
        value: Math.round(0.9 * kite.value),
        desc: `Bound with a Demonic Skull: blocks 75% of dragon and demon fire up to ${M}-tier.`,
      }),
        mk(`${base}_h`, `${M} Holy ${label}`, {
          ...common,
          ...up(1.25),
          dragonward: !0,
          value: Math.round(1.1 * kite.value + 40 * hb),
          desc: `Blessed: blocks all dragon and demon fire up to ${M}-tier.`,
        }),
        rmAct(`${"anvil" === station ? "a" : "cr"}_${base}`, station, `${M} ${label}`, inp, { [base]: 1 }, ka),
        rmAct(
          `${"anvil" === station ? "a" : "cr"}_${base}_d`,
          station,
          `${M} Demonic ${label}`,
          { [base]: 1, demonic_skull: 1 },
          { [`${base}_d`]: 1 },
          dg || ka,
        ),
        rmAct(
          `p_${base}_h`,
          "altar",
          `Bless: ${M} Holy ${label}`,
          { [`${base}_d`]: 1, demonic_bones: hb },
          { [`${base}_h`]: 1 },
          dg || ka,
        ));
    }
  }),
  rmAct("cr_linen", "craft", "Weave: Linen Bolt", { flax: 2 }, { linen: 1 }, ACTIONS.a_bronze_full_helm),
  rmAct("cr_wool_bolt", "craft", "Weave: Wool Bolt", { ball_of_wool: 2 }, { wool_bolt: 1 }, ACTIONS.a_iron_full_helm),
  rmAct("cr_silk_bolt", "craft", "Weave: Silk Bolt", { silk: 2 }, { silk_bolt: 1 }, ACTIONS.a_steel_full_helm),
  rmAct("cr_hardened_leather", "craft", "Hardened Leather", { leather: 2 }, { hardened_leather: 1 }, ACTIONS.a_steel_full_helm),
  rmAct(
    "p_blessed_silk",
    "altar",
    "Bless: Blessed Silk Bolt",
    { silk_bolt: 1, big_bones: 2 },
    { blessed_silk: 1 },
    ACTIONS.a_bluesteel_full_helm,
  ),
  rmAct(
    "p_sacred_silk",
    "altar",
    "Bless: Sacred Silk Bolt",
    { silk_bolt: 1, dragon_bones: 1 },
    { sacred_silk: 1 },
    ACTIONS.a_ancientmetal_full_helm,
  ),
  rmAct(
    "p_hellfire_silk",
    "altar",
    "Steep: Hellfire Silk Bolt",
    { silk_bolt: 1, demonic_bones: 2 },
    { hellfire_silk: 1 },
    ACTIONS.a_volcanic_full_helm,
  ));
const rmHide = (fn) =>
  function () {
    for (const [a] of RM_ACTS) a.retired = !0;
    try {
      return fn.apply(this, arguments);
    } finally {
      for (const [a] of RM_ACTS) delete a.retired;
    }
  };
try {
  spBuild = rmHide(spBuild);
} catch (e) {}
try {
  ladBuild = rmHide(ladBuild);
} catch (e) {}
try {
  fillBuild = rmHide(fillBuild);
} catch (e) {}
try {
  spSmithPos = rmHide(spSmithPos);
} catch (e) {}
try {
  xpRetier = rmHide(xpRetier);
} catch (e) {}
try {
  xpcBuild = rmHide(xpcBuild);
} catch (e) {}
try {
  xpcBuildTD = rmHide(xpcBuildTD);
} catch (e) {}
try {
  xpcBuildFor = rmHide(xpcBuildFor);
} catch (e) {}
try {
  xpcBestTable = rmHide(xpcBestTable);
} catch (e) {}
try {
  spCalib = rmHide(spCalib);
} catch (e) {}
try {
  spApply = rmHide(spApply);
} catch (e) {}
try {
  spGear = rmHide(spGear);
} catch (e) {}
try {
  tdLayout = rmHide(tdLayout);
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      rmSync();
    } catch (e) {}
    return r;
  })(applyStars);
try {
  recalc4 = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        rmSync();
      } catch (e) {}
      return r;
    })(recalc4);
} catch (e) {}
function rmOffOk(shield, weapon) {
  const s = ITEMS[shield];
  return !s?.offhand || ITEMS[weapon]?.wclass === s.offhand;
}
((gearBest = ((o) =>
  function (t) {
    const mm = /^rm_([a-z]+)_(.+)$/.exec(t?.id || "");
    if (!mm) return o.apply(this, arguments);
    let n = null;
    for (const T of RM_T) {
      const a = ITEMS[`rm_${T.m}_${mm[2]}`];
      !a || a === t || "full" !== gearMode(a) || gearPow(a) >= gearPow(t) || ((!n || gearPow(a) > gearPow(n)) && (n = a));
    }
    return n;
  })(gearBest)),
  (equip = ((o) =>
    function (t) {
      const e = ITEMS[t];
      if (e?.offhand && have(t)) {
        if (!reqOk(e.req)) return o.apply(this, arguments);
        if ("function" == typeof kitActive && !KIT_DIRECT && kitActive() !== e.offhand) {
          const k = kitOf(e.offhand);
          if (k.weapon && ITEMS[k.weapon]?.wclass !== e.offhand)
            return toast("ranged" === e.offhand ? "Arm guards are worn with a bow." : "Tomes are held with a staff.", "warn");
          (remove(t, 1), k.shield && add(k.shield, 1), (k.shield = t), (UI.force = !0));
          const ks = KIT_STYLES.find((x) => x[0] === e.offhand);
          return toast(`${itemIcon(t)}<span>Added ${e.name} to your ${ks[1]} ${ks[2]} set</span>`);
        }
        return rmOffOk(t, S.equip.weapon)
          ? (remove(t, 1),
            S.equip.shield && add(S.equip.shield, 1),
            (S.equip.shield = t),
            recalc(),
            toast(`${itemIcon(t)}<span>Equipped ${e.name}</span>`))
          : toast("ranged" === e.offhand ? "Arm guards are worn with a bow." : "Tomes are held with a staff.", "warn");
      }
      const keep = "weapon" === e?.slot && ITEMS[S.equip.shield]?.offhand === e?.wclass ? S.equip.shield : null,
        r = o.apply(this, arguments);
      return (
        keep && S.equip.weapon === t && !S.equip.shield && have(keep) && (remove(keep, 1), (S.equip.shield = keep), recalc()),
        S.equip.shield && !rmOffOk(S.equip.shield, S.equip.weapon) && (add(S.equip.shield, 1), (S.equip.shield = null), recalc()),
        r
      );
    })(equip)));
try {
  kitPut = ((o) =>
    function (style, id) {
      const i = ITEMS[id],
        k = kitOf(style);
      if (i?.offhand)
        return (
          (!k.weapon || ITEMS[k.weapon]?.wclass === i.offhand) && !!remove(id, 1) && (k.shield && add(k.shield, 1), (k.shield = id), !0)
        );
      const keep = "weapon" === i?.slot && ITEMS[k.shield]?.offhand && ITEMS[k.shield].offhand === i.wclass ? k.shield : null,
        r = o.apply(this, arguments);
      return (
        keep && !k.shield && have(keep) && (remove(keep, 1), (k.shield = keep)),
        k.shield && !rmOffOk(k.shield, k.weapon) && (add(k.shield, 1), (k.shield = null)),
        r
      );
    })(kitPut);
} catch (e) {}
"function" == typeof fireProt &&
  (fireProt = ((o) =>
    function (t) {
      const id = S.equip?.shield || "",
        mm = /^rm_([a-z]+)_(armguard|tome)_(d|h)$/.exec(id);
      if (!mm || !HS_METALS.includes(mm[1])) return o.apply(this, arguments);
      const need = fireTier(t);
      return need < 0 ? 1 : Math.max(0, ("h" === mm[3] ? 1 : 0.75) - 0.25 * Math.max(0, need - HS_METALS.indexOf(mm[1])));
    })(fireProt));
try {
  for (const k in _iconCache) delete _iconCache[k];
} catch (e) {}
setTimeout(() => {
  try {
    (rmSync(), (USES = null), (UI.force = !0), render());
  } catch (e) {}
}, 0);
const RM_ARMOUR = new Set(["head", "body", "legs", "shield", "hands", "feet"]);
var RM_REQ_SIG = null;
function rmReqSync() {
  if ("function" != typeof spSmithPos || "function" != typeof spOn || !spOn()) return;
  const met = spSmithPos()?.met || {};
  {
    const sig = JSON.stringify(met);
    if (sig === RM_REQ_SIG) return;
    RM_REQ_SIG = sig;
  }
  for (const T of RM_T) {
    const m = T.m,
      lv = met[m];
    if (null == lv) continue;
    const ref = ITEMS[`${m}_platebody`],
      refV = ref?.req?.defence;
    if (null == refV) continue;
    const st = (v) => (v === LOCK || 1 === v ? v : lv);
    for (const id in ITEMS) {
      const it = ITEMS[id];
      if (!it?.req || !RM_ARMOUR.has(it.slot) || id.includes("__")) continue;
      const isRm = id.startsWith(`rm_${m}_`),
        isMelee = metalOfId?.(id) === m && metalFam(it);
      (isRm || isMelee) && ("defence" in it.req && (it.req.defence = st(isRm ? refV : it.req.defence)), isRm && (it._star = itemStar(ref)));
    }
    const sw = ITEMS[`${m}_scimitar`]?.req?.attack;
    null != sw &&
      (ITEMS[`rm_${m}_rbow`] &&
        ((ITEMS[`rm_${m}_rbow`].req = { ranged: sw }), (ITEMS[`rm_${m}_rbow`]._star = itemStar(ITEMS[`${m}_scimitar`]))),
      ITEMS[`rm_${m}_mstaff`] &&
        ((ITEMS[`rm_${m}_mstaff`].req = { magic: sw }), (ITEMS[`rm_${m}_mstaff`]._star = itemStar(ITEMS[`${m}_scimitar`]))));
  }
}
function rmWeaponReq() {
  for (const T of RM_T)
    for (const [k, sk] of [
      ["rbow", "ranged"],
      ["mstaff", "magic"],
    ]) {
      const it = ITEMS[`rm_${T.m}_${k}`],
        sw = ITEMS[`${T.m}_scimitar`];
      if (!it || !sw?._req?.attack) continue;
      const s = itemStar(sw),
        r = rankOf(sk),
        l = lvlOfE(sk, sw._req.attack),
        melee = sw.req?.attack;
      it.req = { [sk]: r < s ? LOCK : r > s ? 1 : rankOf("attack") === r && null != melee && melee !== LOCK && 1 !== melee ? melee : l };
    }
}
try {
  spGear = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (rmReqSync(), rmWeaponReq());
      } catch (e) {}
      return r;
    })(spGear);
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (rmReqSync(), rmWeaponReq());
    } catch (e) {}
    return r;
  })(applyStars);
try {
  reqText = ((o) =>
    function (t) {
      const e = REQ_INFO.get(t);
      return e && t
        ? Object.entries(t)
            .filter(([k]) => SKILLS[k])
            .map(([k, v]) => `${SKILLS[k].name} ${v === LOCK ? `(★${e.star})` : v}${e.star ? ` ★${e.star}` : ""}`)
            .join(", ")
        : o.apply(this, arguments);
    })(reqText);
} catch (e) {}
//# sourceURL=rmgear.js
