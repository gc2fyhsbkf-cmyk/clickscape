(() => {
  const T = { m: "gold", log: "cedar_logs", hide: "leather", cloth: "wool_bolt" },
    { m: m } = T,
    M = RM_METAL(m),
    bar = `${m}_bar`,
    sc = ITEMS[`${m}_scimitar`],
    kite = ITEMS[`${m}_kiteshield`];
  if (!sc || !kite || ITEMS.rm_gold_r_body) return;
  const tier = sc.tier ?? 3,
    defReq = rmReq(ITEMS[`${m}_platebody`]),
    atkLvl = rmReq(sc).attack,
    ord = ITEM_ORDER[`${m}_platebody`] || 0,
    mk = (id, name, extra) => {
      const it = item(id, name, 1, { cat: "gear", tier: tier, tint: ITEMS[bar]?.tint || sc.tint, rmTier: 1.5, ...extra });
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
      rmAct(`cr_${id}`, "craft", `${M} ${label}`, { ["r" === style ? T.hide : T.cloth]: mats + 1, [bar]: bars }, { [id]: 1 }, sa);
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
      ammoCap: 2,
      twoHanded: !0,
      spd: 1,
      ratk: sc.atk,
      rstr: 0,
      req: { ranged: atkLvl },
      value: Math.round(1.3 * sc.value),
      desc: `${M}-tier bow. Fires arrows up to Ferrous. Worn with an Arm Guard.`,
    }),
    mk(`rm_${m}_mstaff`, `${M} Staff`, {
      slot: "weapon",
      kind: "staff",
      wclass: "magic",
      cast: "spell",
      twoHanded: !0,
      spd: 1,
      matk: sc.atk,
      mdmg: 0,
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
    rmAct(`fl_rm_${m}_mstaff`, "fletch", `${M} Staff`, { [`rm_${m}_staffhead`]: 1, [`rm_${m}_shaft`]: 1 }, { [`rm_${m}_mstaff`]: 1 }, sa));
  const ka = ACTIONS[`a_${m}_kiteshield`],
    kb = ka ? Object.values(ka.inp)[0] : 3,
    kHalf = Math.max(1, Math.ceil(kb / 2)),
    OH = [
      ["armguard", "Arm Guard", "ranged", "gauntlets", { def: rm1(0.4 * kite.def), ratk: rm1(0.2 * kite.def) }, "anvil", { [bar]: kHalf }],
      ["tome", "Tome", "magic", "orb", { def: rm1(0.25 * kite.def), matk: rm1(0.3 * kite.def) }, "craft", { [T.cloth]: 3, [bar]: kHalf }],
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
        value: Math.round(1.1 * kite.value + 400),
        desc: `Blessed: blocks all dragon and demon fire up to ${M}-tier.`,
      }),
      rmAct(`${"anvil" === station ? "a" : "cr"}_${base}`, station, `${M} ${label}`, inp, { [base]: 1 }, ka),
      rmAct(
        `${"anvil" === station ? "a" : "cr"}_${base}_d`,
        station,
        `${M} Demonic ${label}`,
        { [base]: 1, demonic_skull: 1 },
        { [`${base}_d`]: 1 },
        ka,
      ),
      rmAct(`p_${base}_h`, "altar", `Bless: ${M} Holy ${label}`, { [`${base}_d`]: 1, demonic_bones: 10 }, { [`${base}_h`]: 1 }, ka));
  }
  try {
    rmSync();
  } catch (e) {}
})();
for (const [id, name, gem, L, hp] of [
  ["m_ruby_vein", "Ruby Vein", "ruby", 85, 18],
  ["m_diamond_vein", "Diamond Vein", "diamond", 95, 20],
]) {
  if (ACTIONS[id]) continue;
  const xp = Math.round(spLine(0, L) * hp * 10) / 10;
  (act3({
    id: id,
    st: "mine",
    name: name,
    lvl: L,
    xp: xp,
    hp: hp,
    out: { [gem]: 1 },
    icon: gem,
    _s: 0,
    _s0: 0,
    _L: L,
    _E: L,
    _xpS: xp,
    _xpSet: xp,
  }),
    (SOURCES[gem] ||= []).unshift(`Mining: ${name}`));
  try {
    FIELD.mine.art[id] = [gem];
  } catch (e) {}
}
globalThis.__ladDirty = !0;
try {
  const S0 = [
    [13, 52],
    [17, 30],
    [20, 76],
    [28, 48],
    [32, 24],
    [36, 72],
    [42, 42],
    [48, 23],
    [57, 41],
    [64, 22],
    [66, 47],
    [70, 25],
    [72, 72],
    [74, 88],
  ];
  FIELD.mine.layerSlots ? (FIELD.mine.layerSlots[0] = S0) : (FIELD.mine.slots = S0);
} catch (e) {}
fieldHTML = ((o) =>
  function (st) {
    return o
      .apply(this, arguments)
      .replace(
        /<button class="fn([^"]*)" style="left:([\d.]+)%;top:([\d.]+)%;/g,
        (m, c, x, y) => `<button class="fn${c}" style="left:${x}%;top:${y}%;z-index:${10 + Math.round(+y)};`,
      );
  })(fieldHTML);
//# sourceURL=goldgear.js
