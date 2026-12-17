"use strict";
const WT_SLOTS = { pestle: "Bowl", symbol: "Moonflame Brooch", needle: "Crafting Box", rod: "Fishing Rod" },
  wtS = (a) => Math.max(a?._s0 || 0, a?._s || 0),
  wtKeyA = (a) => 1e3 * wtS(a) + Math.min(999, null != a?._L && a._L < 9999 ? a._L : a?.lvl || 1),
  WT_MOVED = new Set(),
  WT_TOOL_RE = /^(gt_(pestle|symbol|needle)_(\d+|gold)|[a-z]+_harpoon)$/,
  wtSlotOf = (id) =>
    /^gt_pestle_/.test(id)
      ? "pestle"
      : /^gt_symbol_/.test(id)
        ? "symbol"
        : /^gt_needle_/.test(id)
          ? "needle"
          : /_harpoon$/.test(id)
            ? "rod"
            : null;
let WT_BAR = null,
  WT_TREES = null;
function wtMaps() {
  ((WT_BAR = {}), (WT_TREES = []));
  const LG = {};
  for (const a of Object.values(ACTIONS))
    if (a) {
      if ("furnace" === a.st)
        for (const o of Object.keys(a.out || {}))
          if (/_bar$/.test(o)) {
            const k = wtKeyA(a);
            (null == WT_BAR[o] || k < WT_BAR[o]) && (WT_BAR[o] = k);
          }
      if ("forest" === a.st && !a.hx) {
        const o = Object.keys(a.out || {})[0];
        if (o && /_logs$|^logs$/.test(o) && ITEMS[o]) {
          const k = wtKeyA(a);
          (null == LG[o] || k < LG[o]) && (LG[o] = k);
        }
      }
    }
  for (const [o, k] of Object.entries(LG)) WT_TREES.push([k, o]);
}
const wtLogFor = (bar) => {
    const A = { bronze_bar: "logs", iron_bar: "elm_logs", gold_bar: "ironwood_logs" }[bar];
    if (A && ITEMS[A]) return A;
    const k = WT_BAR?.[bar];
    if (null == k || !WT_TREES?.length) return "logs";
    let best = null;
    for (const [tk, o] of WT_TREES) {
      const d = Math.abs(tk - k);
      (!best || d < best[0] || (d === best[0] && tk < best[2])) && (best = [d, o, tk]);
    }
    return best[1];
  },
  wtWood = (log) => {
    const n = (ITEMS[log]?.name || "Wooden").replace(/\s*Logs?$/i, "").trim();
    return !n || /^logs?$/i.test(n) ? "Wooden" : n;
  },
  wtLogs = (bars) => {
    const inp = {};
    for (const [k, q] of Object.entries(bars || {}))
      if (/_bar$/.test(k)) {
        const lg = wtLogFor(k);
        inp[lg] = (inp[lg] || 0) + q;
      } else inp[k] = q;
    return inp;
  };
function wtApply() {
  WT_BAR || wtMaps();
  let ready = !1;
  try {
    ready = !!STAR_MAP?.smithing;
  } catch (e) {}
  if (ready)
    for (const a of [...(STATION_ACTIONS.anvil || [])]) {
      if (!a || /^(bind_|work_)/.test(a.id) || /gild/.test(a.id)) continue;
      const id = Object.keys(a.out || {})[0];
      id &&
        WT_TOOL_RE.test(id) &&
        ITEMS[id] &&
        1 === Object.keys(a.out).length &&
        null != a._s &&
        null != a._L &&
        ((a._wtBars = { ...a.inp }),
        (a._wwTool = 1),
        (a._wtOut = id),
        STATION_ACTIONS.anvil.splice(STATION_ACTIONS.anvil.indexOf(a), 1),
        (a.st = "fletch"),
        (STATION_ACTIONS.fletch ||= []).push(a),
        WT_MOVED.add(a.id));
    }
  for (const a of STATION_ACTIONS.fletch || []) {
    if (!a?._wwTool) continue;
    let st = 0;
    try {
      st = itemStar(ITEMS[a._wtOut]) || 0;
    } catch (e) {}
    if (((a._s = a._s0 = st), st > 0 && !Object.getOwnPropertyDescriptor(a, "lvl")?.get?._wtg)) {
      const L = a._L < 9999 ? a._L : 1,
        g = () => {
          let r = 0;
          try {
            r = rankOf("fletching") || 0;
          } catch (e) {}
          return r >= st ? L : 9999;
        };
      g._wtg = 1;
      try {
        Object.defineProperty(a, "lvl", { get: g, set() {}, configurable: !0, enumerable: !0 });
      } catch (e) {}
    }
  }
  const list = (STATION_ACTIONS.fletch || []).filter((a) => a?._wwTool).sort((x, y) => wtKeyA(x) - wtKeyA(y)),
    used = {},
    WT_NM = {};
  for (const a of list) {
    if (!Object.getOwnPropertyDescriptor(a, "inp")?.get?._wt) {
      const g = function () {
        return this._wtInp || this._wtBars;
      };
      g._wt = 1;
      try {
        Object.defineProperty(a, "inp", {
          get: g,
          set(v) {
            v && "object" == typeof v && Object.keys(v).some((k) => /_bar$/.test(k))
              ? ((this._wtBars = { ...v }), (this._wtInp = wtLogs(v)))
              : (this._wtInp = v);
          },
          configurable: !0,
          enumerable: !0,
        });
      } catch (e) {}
    }
    a._wtInp = wtLogs(a._wtBars);
    const main = Object.keys(a._wtBars).find((k) => /_bar$/.test(k)),
      wood = wtWood(main ? wtLogFor(main) : "logs");
    let nm = WT_NM[a._wtOut];
    nm ||
      ((nm = `${wood} ${WT_SLOTS[wtSlotOf(a._wtOut)]}`),
      (used[nm] = (used[nm] || 0) + 1),
      used[nm] > 1 && (nm += ` ${["", "", "II", "III", "IV", "V", "VI", "VII"][used[nm]] || used[nm]}`),
      (WT_NM[a._wtOut] = nm));
    const it = ITEMS[a._wtOut];
    if (it)
      try {
        Object.defineProperty(it, "name", { value: nm, writable: !0, configurable: !0, enumerable: !0 });
      } catch (e) {
        try {
          it.name = nm;
        } catch (x) {}
      }
    try {
      Object.defineProperty(a, "name", { value: `Carve ${nm}`, writable: !0, configurable: !0, enumerable: !0 });
    } catch (e) {}
  }
  for (const a of STATION_ACTIONS.fletch || []) {
    const m = /^fl_rm_([a-z]+)_(stave|shaft)$/.exec(a?.id || "");
    if (!m) continue;
    const bar = `${m[1]}_bar`,
      i = ST_LADDER.indexOf(m[1]);
    null == WT_BAR[bar] || i < 0 || (a.inp = { [wtLogFor(bar)]: Math.min(5, i + 1) });
  }
}
function wtStaveLv() {
  for (const [m, L] of [
    ["iron", SMT_I + 1],
    ["gold", SMT_G + 1],
  ])
    for (const k of ["stave", "shaft"]) {
      const a = ACTIONS[`fl_rm_${m}_${k}`];
      if (!a) continue;
      if (Object.getOwnPropertyDescriptor(a, "lvl")?.get?._wt && a.lvl === L) continue;
      const g = () => L;
      ((g._wt = 1), smtFix(a, "lvl", g), smtFix(a, "_L", g));
    }
}
try {
  wtStaveLv();
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      ((WT_BAR = null), wtApply(), wtStaveLv());
    } catch (e) {
      console.warn("wt", e);
    }
    return r;
  })(applyStars);
for (const t of [0, 400, 1300])
  setTimeout(() => {
    try {
      ((WT_BAR = null), wtApply(), wtStaveLv());
    } catch (e) {}
  }, t);
try {
  const F = SM_TABS?.fletch;
  F &&
    !F.some((t) => "wtools" === t[0]) &&
    F.unshift([
      "wtools",
      "Tools",
      "gt_pestle_0",
      (a) => !!a?._wwTool,
      "Bowls, brooches, crafting boxes and fishing rods: tools for Brewing, Spiritualism, Crafting and Fishing.",
      "tier",
    ]);
} catch (e) {}
function wtMig() {
  if (S) {
    WT_MOVED.has(S.target?.anvil) && (S.target.anvil = "a_bronze_scimitar");
    for (const q of Object.values(S.queue || {}))
      if (Array.isArray(q)) for (let i = q.length - 1; i >= 0; i--) WT_MOVED.has(q[i]?.id || q[i]?.a || q[i]) && q.splice(i, 1);
  }
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      ((WT_BAR = null), wtApply(), wtMig());
    } catch (e) {}
    return r;
  })(load);
try {
  (wtApply(), wtMig());
} catch (e) {}
//# sourceURL=woodtools.js
