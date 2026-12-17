try {
  const T = SM_TABS.fletch,
    tab = (k) => T.find((t) => t[0] === k),
    wrap = (k, f) => {
      const t = tab(k);
      if (!t) return;
      const o = t[3];
      t[3] = (a) => o(a) || f(a);
    };
  (wrap("wtools", (a) => /^a_.*(harpoon|pestlegt|needlegt|symbolgt)$|^a_gt_(needle|pestle|symbol)_/.test(a.id)),
    wrap("bows", (a) => /^fl_rm_.*_(rbow|stave)$|^fl_.*_(bow|shortbow)$/.test(a.id)),
    wrap("staffs", (a) => /^fl_rm_.*_(mstaff|shaft)$/.test(a.id)));
  const ar = tab("arrows");
  ar &&
    ((ar[3] = (a) => /^fl_[a-z]+_arrow$|^fl_shafts_|^fl_sa_/.test(a.id)),
    (ar[4] = "Arrow shafts, arrows, and special arrows coated with brewed oils."));
} catch (e) {
  console.warn("arrows tabs", e);
}
const AR_METALS = ["steel", "bluesteel", "ancientmetal", "volcanic", "dusksteel", "dragon", "primal"];
function arSize() {
  const fix = (a, hp) => {
    if (!a || Object.getOwnPropertyDescriptor(a, "hp")?.get?._ar) return;
    const rate = a.xp / Math.max(1, a.hp),
      H = Math.max(1, Math.round(hp)),
      X = Math.max(1, Math.round(rate * H)),
      gh = () => H;
    gh._ar = 1;
    const gx = () => X;
    gx._ar = 1;
    try {
      (Object.defineProperty(a, "hp", { get: gh, set() {}, configurable: !0, enumerable: !0 }),
        Object.defineProperty(a, "xp", { get: gx, set() {}, configurable: !0, enumerable: !0 }));
    } catch (e) {}
  };
  AR_METALS.forEach((m, i) => {
    const k = Math.pow(1.5, i + 1);
    (fix(ACTIONS[`fl_${m}_arrow`], 3 * k), fix(ACTIONS[`a_${m}_arrowtips`], (ACTIONS.a_gold_arrowtips?.hp || 10) * k));
  });
  (STATION_ACTIONS.fletch || [])
    .filter((a) => a && /^fl_shafts_[a-z_]+logs$/.test(a.id) && (a._s ?? 0) > 0)
    .sort((x, y) => (x._s ?? 0) - (y._s ?? 0))
    .forEach((a, i) => fix(a, 20 * Math.pow(1.5, i + 1)));
  for (const id of "undefined" != typeof DM_TOTEMS ? DM_TOTEMS : []) {
    const log = id.slice(6),
      A = ACTIONS[`fl_totem_${log}`];
    if (!A || Object.getOwnPropertyDescriptor(A, "xp")?.get?._tl) continue;
    const SH = () => ACTIONS[`fl_shafts_${log}`];
    for (const k of ["lvl", "xp", "hp", "_s", "_s0", "_L", "_E"]) {
      const g = () => ("_s0" === k ? (SH()?._s0 ?? SH()?._s) : SH()?.[k]);
      g._tl = 1;
      try {
        Object.defineProperty(A, k, { get: g, set() {}, configurable: !0, enumerable: !0 });
      } catch (e) {}
    }
  }
}
for (const ms of [1100, 3e3, 8e3])
  setTimeout(() => {
    try {
      arSize();
    } catch (e) {}
  }, ms);
try {
  sxApply = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        arSize();
      } catch (e) {}
      return r;
    })(sxApply);
} catch (e) {}
try {
  globalThis.wxApply &&
    (globalThis.wxApply = ((o) =>
      function () {
        const r = o.apply(this, arguments);
        try {
          arSize();
        } catch (e) {}
        return r;
      })(globalThis.wxApply));
} catch (e) {}
try {
  applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        arSize();
      } catch (e) {}
      return r;
    })(applyStars);
} catch (e) {}
const AR_FX = [
    [
      "poison",
      "Poisoned",
      "coat_venom",
      "Arrow Venom",
      20,
      { mherb_1: 1, vial_of_water: 1 },
      "a hit poisons the target: 10% of the hit again every second for 5 s (it can’t land the kill)",
    ],
    [
      "hot",
      "Searing",
      "coat_pitch",
      "Searing Pitch",
      35,
      { mherb_1: 1, logs: 3 },
      "each shot strikes twice at 60% (120% in all)",
    ],
    [
      "heavy",
      "Heavy",
      "coat_temper",
      "Tempering Oil",
      50,
      { mherb_2: 1, iron_bar: 1 },
      "each shot hits 125% as hard but fires 20% slower",
    ],
  ],
  AR_SPEC = {};
try {
  const ref = ACTIONS.h_oil_beast_1;
  for (const [fx, pre, cid, cname, lv, inp, txt] of AR_FX) {
    (item(cid, cname, 12 + lv, {
      cat: "herb",
      kind: "potion",
      tint: "poison" === fx ? "#4ab84a" : "hot" === fx ? "#e8702a" : "#8a8a9a",
      desc: `Brewed for arrows. Coat 25 arrows at the Woodworking bench: ${txt}.`,
    }),
      (ITEMS[cid].blurb = ITEMS[cid].desc),
      (ITEM_ART[cid] = { v: 1 }),
      Object.keys(inp).every((i) => ITEMS[i]) &&
        act3({
          id: `h_${cid}`,
          st: "herb",
          name: `Brew ${cname}`,
          lvl: lv,
          xp: Math.round((ref?.xp || 150) * (1 + lv / 25)),
          hp: Math.round((ref?.hp || 48) * (1 + lv / 40)),
          inp: inp,
          out: { [cid]: 1 },
          icon: cid,
          _s: 0,
          _s0: 0,
          _L: lv,
          _E: lv,
        }));
    for (const m of ["bronze", "iron", "gold", ...AR_METALS]) {
      const base = `${m}_arrow`,
        B = ITEMS[base],
        ba = ACTIONS[`fl_${m}_arrow`];
      if (!B || !ba) continue;
      const id = `${m}_arrow_${fx}`;
      (item(id, `${pre} ${B.name}`, Math.round(1.6 * (B.value || 1)), {
        ...Object.fromEntries(Object.entries(B).filter(([k]) => !["id", "name", "value", "desc", "blurb"].includes(k))),
        arrowFx: fx,
        desc: `${B.name} with a ${cname.toLowerCase()} coating: ${txt}.`,
      }),
        (ITEMS[id].blurb = ITEMS[id].desc),
        ITEM_ART[base] && (ITEM_ART[id] = { v: 1, as: ITEM_ART[base].as || base }),
        (AR_SPEC[id] = { fx: fx, base: base }));
      const off = "poison" === fx ? 2 : "hot" === fx ? 4 : 6,
        a2 =
          (act3({
            id: `fl_sa_${m}_${fx}`,
            st: "fletch",
            name: `Coat ${pre} ${B.name}s`,
            lvl: Math.max(lv, (ba._L ?? ba.lvl) + off),
            xp: 0,
            hp: 1,
            inp: { [base]: 25, [cid]: 1 },
            out: { [id]: 25 },
            icon: id,
            _s: ba._s,
            _s0: ba._s0 ?? ba._s,
            _L: Math.max(lv, (ba._L ?? ba.lvl) + off),
            _E: ba._E,
          }),
          ACTIONS[`fl_sa_${m}_${fx}`]),
        BA = () => ACTIONS[`fl_${m}_arrow`] || ba;
      for (const k of ["xp", "hp"])
        Object.defineProperty(a2, k, { get: () => ("xp" === k ? 4 * BA().xp : 4 * BA().hp), set() {}, configurable: !0, enumerable: !0 });
      for (const k of ["_s", "_s0"])
        Object.defineProperty(a2, k, { get: () => BA()[k] ?? BA()._s, set() {}, configurable: !0, enumerable: !0 });
    }
  }
  const bt = SM_TABS.herb?.find((t) => "brew" === t[0]);
  if (bt) {
    const o = bt[3];
    bt[3] = (a) => o(a) || /^h_coat_/.test(a.id);
  }
  AL_SRC = null;
} catch (e) {
  console.warn("arrows special", e);
}
const arFx = () => {
  try {
    return ("ranged" === wclass() && ITEMS[S.combat.ammo]?.arrowFx) || null;
  } catch (e) {
    return null;
  }
};
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      "heavy" === arFx() && (M.wspd *= 1.2);
    } catch (e) {}
    return r;
  })(recalc)),
  (playerAttack = ((o) =>
    function (t, e = 1, a = 1, s) {
      const fx = arFx();
      if ("hot" === fx) {
        return (o.call(this, t, 0.6 * e, a, s) || 0) + ((S.combat.mhp > 0 ? o.call(this, t, 0.6 * e, a, !0) : 0) || 0);
      }
      if ("heavy" === fx) return o.call(this, t, 1.25 * e, a, s);
      if ("poison" === fx) {
        const before = S.combat.mhp,
          r = o.apply(this, arguments),
          d = before - S.combat.mhp;
        return (d > 0 && S.combat.mhp > 0 && (S.combat.psn = { d: 0.1 * d, t: 5, acc: 0, carry: S.combat.psn?.carry || 0 }), r);
      }
      return o.apply(this, arguments);
    })(playerAttack)),
  (combatTick = ((o) =>
    function (t) {
      const r = o.apply(this, arguments);
      try {
        const c = S.combat,
          p = c.psn;
        if (p && c.fighting && c.mhp > 1 && p.t > 0) {
          for (p.acc += t; p.acc >= 1 && p.t > 0 && c.mhp > 1;) {
            ((p.acc -= 1), p.t--, (p.carry = (p.carry || 0) + p.d));
            const d = Math.min(Math.floor(p.carry), c.mhp - 1);
            if (!(d <= 0) && ((p.carry -= d), (c.mhp -= d), !OFF))
              try {
                const m = document.querySelector("#mstage");
                m && floater(m.getBoundingClientRect().left + 60, m.getBoundingClientRect().top + 30, `☠️ ${d}`, "bad");
              } catch (x) {}
          }
          p.t <= 0 && (c.psn = null);
        } else p && (c.mhp <= 0 || !c.fighting) && (c.psn = null);
      } catch (e) {}
      return r;
    })(combatTick)),
  (bestAmmo = function () {
    const t = ITEMS[S.equip.weapon];
    return (
      (t?.ammo &&
        Object.keys(S.bank)
          .filter((e) => have(e) > 0 && ITEMS[e]?.ammo === t.ammo && ITEMS[e].tier <= (t.ammoCap || 9))
          .sort((x, y) => ITEMS[y].rstr - ITEMS[x].rstr || (ITEMS[x].arrowFx ? 1 : 0) - (ITEMS[y].arrowFx ? 1 : 0))[0]) ||
      null
    );
  }));
//# sourceURL=arrows.js
