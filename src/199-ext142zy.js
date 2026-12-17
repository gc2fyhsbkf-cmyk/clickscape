"use strict";
const TWIN = {
    void: ["nullstone", "Nullstone", "#3c4a5e"],
    ascended: ["haloguard", "Haloguard", "#c9b97a"],
    exalted: ["bastion", "Bastion", "#8a6a4a"],
    divine: ["aegisite", "Aegisite", "#d8d0b0"],
    eternal: ["everwall", "Everwall", "#5a7a6a"],
    godforged: ["titanite", "Titanite", "#6a5a8a"],
    starmetal: ["lunarite", "Lunarite", "#9aa8c8"],
    voidsteel: ["abyssguard", "Abyssguard", "#2a3a4a"],
    primordial: ["worldstone", "Worldstone", "#7a6a4a"],
  },
  TW_EDGE = { off: 1.15, def: 0.85, dmg: 0.04 },
  TW_BUL = { off: 0.85, def: 1.3, cut: 0.08 },
  TW_OFF = ["atk", "str", "ratk", "rstr", "matk", "mdmg"],
  TW_PAIR = {};
for (const [t, [e, a, n]] of Object.entries(TWIN)) {
  const r = METALS.find((e) => e.id === t)?.name || t;
  for (const s of Object.values(ACTIONS)) {
    if (!s || "anvil" !== s.st || s.variantOf || s.retired) continue;
    const o = Object.keys(s.out || {})[0],
      i = ITEMS[o];
    if (!i || !o.startsWith(t + "_") || "tool" === i.cat || !metalFam(i) || metalOfId(o) !== t) continue;
    if (!Object.keys(s.inp || {}).every((t) => t.endsWith("_bar"))) continue;
    const f = "weapon" === i.slot,
      l = `${e}_${o.slice(t.length + 1)}`;
    if (ITEMS[l]) continue;
    const c = item(l, i.name.replace(r, a), i.value, {
      ...JSON.parse(JSON.stringify(i)),
      id: l,
      name: i.name.replace(r, a),
      tint: n,
      trim: i.tint,
      twOf: o,
      twKind: "bulwark",
    });
    if ((delete c.req, delete c._req, i.req && (c.req = { ...i.req }), (i.twKind = "edge"), (TW_PAIR[o] = l), (TW_PAIR[l] = o), f)) {
      for (const t of TW_OFF)
        if ("number" == typeof i[t]) {
          const e = i[t];
          ((i[t] = Math.round(e * TW_EDGE.off)), (c[t] = Math.round(e * TW_BUL.off)));
        }
    } else {
      if ("number" == typeof i.def) {
        const t = i.def;
        ((i.def = Math.round(t * TW_EDGE.def)), (c.def = Math.round(t * TW_BUL.def)));
      }
      for (const t of TW_OFF) "number" == typeof c[t] && "str" !== t && (c[t] = Math.round(c[t] * TW_BUL.off));
      "number" == typeof c.str && (c.str = Math.round(c.str * TW_BUL.off));
    }
    const d = JSON.parse(JSON.stringify(s));
    (s.name.endsWith("⚔️") || (s.name += " ⚔️"),
      Object.assign(d, { id: "a_" + l, name: s.name.replace(r, a).replace(" ⚔️", " 🛡️"), out: { [l]: 1 }, icon: l, twOf: s.id }),
      act3(d));
  }
}
for (const t in STATION_ACTIONS) "anvil" === t && STATION_ACTIONS[t].sort((t, e) => t.lvl - e.lvl || (t.twOf ? 1 : 0) - (e.twOf ? 1 : 0));
const twBase = (t) => (t?.twOf && ITEMS[t.twOf]) || null,
  TW_ARM = ["head", "body", "legs", "shield", "hands", "feet"];
function twWorn() {
  const t = { edge: 0, bulwark: 0 };
  for (const e of TW_ARM) {
    const a = ITEMS[S.equip?.[e]],
      n = (a?.base && ITEMS[a.base]) || a;
    n?.twKind && t[n.twKind]++;
  }
  return t;
}
const twDealt = () => 1 + TW_EDGE.dmg * twWorn().edge,
  twTaken = () => Math.pow(1 - TW_BUL.cut, twWorn().bulwark);
((maxHit = ((t) =>
  function (e, a) {
    const n = t.apply(this, arguments),
      r = twDealt();
    return r > 1 && n > 0 ? Math.max(1, Math.floor(n * r)) : n;
  })(maxHit)),
  (tierTaken = ((t) =>
    function (e) {
      return t.apply(this, arguments) * twTaken();
    })(tierTaken)),
  (itemStar = ((t) =>
    function (e) {
      const a = twBase(e);
      return a ? itemStar(a) : t.apply(this, arguments);
    })(itemStar)),
  (itemTier = ((t) =>
    function (e) {
      const a = twBase((e?.base && ITEMS[e.base]) || e);
      return a ? itemTier(a) : t.apply(this, arguments);
    })(itemTier)),
  (applyStars = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        for (const t of Object.values(ITEMS)) {
          const e = twBase(t);
          e && (e._req && (t._req = { ...e._req }), e.req && (t.req = { ...e.req }));
        }
      } catch (t) {}
      return e;
    })(applyStars)),
  (tdLayout = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        for (const t of Object.values(ACTIONS)) {
          if (!t?.twOf) continue;
          const e = ACTIONS[t.twOf];
          if (e) {
            for (const a of ["lvl", "_E", "_L", "_s", "_s0", "_lock", "hp", "xp", "imbue", "retired"]) a in e ? (t[a] = e[a]) : delete t[a];
            ((t.inp = { ...e.inp }), e.base && (t.base = JSON.parse(JSON.stringify(e.base))));
          }
        }
      } catch (t) {}
      return e;
    })(tdLayout)),
  (itemDesc = ((t) =>
    function (e) {
      let a = t.apply(this, arguments);
      try {
        const t = (e?.base && ITEMS[e.base]) || e,
          n = t?.twKind,
          r = ITEMS[TW_PAIR[t?.id]];
        if (!n || !r) return a;
        const s = "weapon" === t.slot,
          o = twWorn(),
          pc = (t) => Math.round(100 * t);
        a +=
          "edge" === n
            ? `<br><small>⚔️ <b>Edge</b> metal: ${s ? `attack and strength +${pc(TW_EDGE.off - 1)}%` : `+${pc(TW_EDGE.dmg)}% damage dealt per Edge armour piece (wearing ${o.edge}: +${pc(twDealt() - 1)}%), defence −${pc(1 - TW_EDGE.def)}%`}. Its 🛡️ Bulwark twin is <b>${r.name}</b> (same star and bars).</small>`
            : `<br><small>🛡️ <b>Bulwark</b> metal: ${s ? `attack and strength −${pc(1 - TW_BUL.off)}%` : `−${pc(TW_BUL.cut)}% damage taken per Bulwark armour piece (wearing ${o.bulwark}: −${pc(1 - twTaken())}%), defence +${pc(TW_BUL.def - 1)}%`}: slower kills, but it holds against stronger monsters. Its ⚔️ Edge twin is <b>${r.name}</b> (same star and bars).</small>`;
      } catch (t) {}
      return a;
    })(itemDesc)),
  (gearEff = ((t) =>
    function (e) {
      const a = twBase(e);
      if (!a) return t.apply(this, arguments);
      const n = t.call(this, a);
      return n.f >= 1 || !n.best ? n : { mode: n.mode, f: gearPow(n.best) / Math.max(1e-9, gearPow(a)) };
    })(gearEff)),
  (wornSet =
    (wornSet,
    function () {
      const t = SET_SLOTS.map((t) => {
        const e = ITEMS[S.equip[t]],
          a = (e?.base && ITEMS[e.base]) || e;
        return a?.twOf || S.equip[t];
      });
      return t.some((t) => !t) ? null : METALS.find((e) => t.every((t) => t.startsWith(e.id + "_"))) || null;
    })));
//# sourceURL=ext142zy.js
