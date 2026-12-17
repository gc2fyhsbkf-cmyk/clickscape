"use strict";
for (const a of STATION_ACTIONS.workbench || []) !a || a.hx || a.hxSide || ((a.retired = !0), (a._furn = 1));
const AC_SHEDS = [
    ["mining", "pickaxe", "forge", "Pick Shed"],
    ["smithing", "hammer", "forge", "Hammer Rack"],
    ["woodcutting", "hatchet", "lodge", "Axe Shed"],
    ["construction", "saw", "lodge", "Saw Loft"],
    ["fishing", "rod", "dock", "Rod Cabin"],
    ["cooking", "pan", "dock", "Pan Larder"],
    ["farming", "hoe", "farm", "Hoe Barn"],
    ["brewing", "pestle", "farm", "Pestle Cupboard"],
    ["crafting", "needle", "works", "Needle Chest"],
    ["fletching", "knife", "works", "Knife Bench"],
    ["hunter", "binoculars", "den", "Trapper's Shed"],
    ["thieving", "lockpick", "den", "Lockpick Cache"],
    ["spellcraft", "chisel", "sanct", "Chisel Case"],
    ["darkmagic", "crucible", "lab", "Crucible Shelf"],
  ],
  acMakeable = (id) => Object.values(ACTIONS).some((a) => a && !a.retired && a.out?.[id] && "workbench" !== a.st),
  AC_TIERS = {};
for (const [sk, slot] of AC_SHEDS) {
  const lad = (TOOL_LADDER[slot] || []).filter((t) => t && !t.cosmetic);
  AC_TIERS[sk] = lad.filter((t, i) => "basic_rod" !== t.id && (0 === i || acMakeable(t.id)));
}
const acShed = (sk) => S?.sheds?.[sk] ?? null,
  acShedTool = (sk) => {
    const n = acShed(sk);
    return null == n ? null : AC_TIERS[sk]?.[Math.min(n, AC_TIERS[sk].length - 1)];
  },
  acStationsOf = (sk, slot) => STATION_ORDER.filter((st) => STATIONS[st]?.skill === sk && STATIONS[st]?.tool === slot);
function acInit() {
  if (!S) return;
  const wb = ACTIONS[S.target?.workbench];
  if (
    (!S.target ||
      (wb && !wb._furn) ||
      (S.target.workbench = (STATION_ACTIONS.workbench || []).find((a) => a && a.hx && !a.retired)?.id || "hx_bed_forge_1"),
    S.sheds && !S.shedKeep && S.equip)
  ) {
    S.shedKeep = {};
    for (const [sk, slot] of AC_SHEDS) ITEMS[S.equip[slot]] && (S.shedKeep[sk] = S.equip[slot]);
  }
  if (!S.sheds) {
    ((S.sheds = {}), (S.shedKeep = {}));
    for (const [sk, slot] of AC_SHEDS) {
      const T = AC_TIERS[sk] || [],
        eq = ITEMS[S.equip?.[slot]];
      let n = 0,
        eff = eq ? eq.mult || 1 : 0;
      try {
        eq && (eff *= gearFactor(eq));
      } catch (e) {}
      (eq &&
        T.forEach((t, i) => {
          (t.mult || 0) <= eff + 1e-9 && (n = i);
        }),
        (S.sheds[sk] = n),
        eq && (S.shedKeep[sk] = eq.id));
    }
    ((S.beds ||= {}), (S.kitchens ||= {}), (S.shops ||= {}));
  }
}
const AC_SLOT = Object.fromEntries(AC_SHEDS.map((x) => [x[0], x[1]])),
  acWorkerMult = (sk) => {
    if (S?.sheds && S.shedKeep && !(sk in S.shedKeep) && !S.shedDone?.[sk]) {
      const eq = ITEMS[S.equip?.[AC_SLOT[sk]]];
      if (eq) {
        S.shedKeep[sk] = eq.id;
        let eff = eq.mult || 1;
        try {
          eff *= gearFactor(eq);
        } catch (e) {}
        let n = 0;
        ((AC_TIERS[sk] || []).forEach((t, i) => {
          (t.mult || 0) <= eff + 1e-9 && (n = i);
        }),
          (S.sheds[sk] = n));
      }
    }
    let keep = 0;
    const k = ITEMS[S?.shedKeep?.[sk]];
    if (k)
      try {
        keep = (k.mult || 1) * gearFactor(k);
      } catch (e) {
        keep = k.mult || 1;
      }
    return Math.max(acShedTool(sk)?.mult || 1, keep);
  };
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (S?.sheds && M?.rate && !REFK_BUSY)
        for (const [sk, slot] of AC_SHEDS) {
          if (acShedTool(sk))
            for (const st of acStationsOf(sk, slot)) {
              const pm = toolMult(st);
              if (!(pm > 0 && M.rate[st])) continue;
              M.rate[st] *= acWorkerMult(sk) / pm;
              const cap = pcapFor(st);
              M.rate[st] > cap && (M.rate[st] = cap);
            }
        }
      if (S?.shops && M?.rate && !REFK_BUSY)
        for (const st of STATION_ORDER) {
          const h = HX_ST[st],
            n = (h && S.shops[h]) || 0;
          if (!n || !M.rate[st]) continue;
          M.rate[st] *= Math.pow(1.15, n);
          const cap = pcapFor(st);
          M.rate[st] > cap && (M.rate[st] = cap);
        }
    } catch (e) {}
    return r;
  })(recalc);
const AC_SHOP_MAX = 30,
  acShopStar = (n) => Math.floor((n - 1) / 2),
  AC_ROOM_MAX = 25,
  acRoomStar = (n) => Math.floor((n - 1) / 3),
  acHouseOf = (st) => HX_ST[st],
  acKitchen = (h) => Math.max(0.5, 1 - 0.02 * (S?.kitchens?.[h] || 0));
function acMats(s, frac, n) {
  const P = HX_PLANKS.filter((p) => ITEMS[p[1]] && p[3] <= s),
    Q = HX_STONES.filter((x) => x[2] <= s),
    p = P[Math.min(P.length - 1, Math.floor(frac * (P.length - 1)))],
    q = Q[Math.min(Q.length - 1, Math.floor(frac * (Q.length - 1)))],
    inp = {};
  return (p && (inp[p[1]] = 2 * n), q && (inp[`${q[0]}_slab`] = n), { inp: inp, lvl: p?.[4] || 1 });
}
function acNeeds(a) {
  if ("shed" === a.acK) {
    const t = AC_TIERS[a.acSk][a.acN];
    let s = 0;
    try {
      s = itemStar(t);
    } catch (e) {}
    const m = acMats(s, 0.35 + (a.acN % 3) * 0.1, 20 + 10 * a.acN),
      req = Object.values(t._req || t.req || {}).find((v) => "number" == typeof v && v < 9999) || 1;
    return { s: s, inp: { [t.id]: 100 + 50 * (a.acN - 1), ...m.inp }, lvl: Math.min(99, Math.max(1, req)) };
  }
  if ("shops" === a.acK) {
    const s = acShopStar(a.acN),
      m = acMats(s, 0.8, 15 + 6 * a.acN);
    return { s: s, inp: m.inp, lvl: Math.min(99, Math.max(1, m.lvl)) };
  }
  const s = acRoomStar(a.acN),
    m = acMats(s, "beds" === a.acK ? 0.25 : 0.6, 20 + 8 * a.acN);
  return { s: s, inp: m.inp, lvl: Math.min(99, Math.max(1, m.lvl)) };
}
((mealRate = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    if (!(r > 0)) return r;
    let w = 0,
      f = 0;
    for (const st of STATION_ORDER) {
      const n = Math.max(0, S.workers?.[st] || 0);
      n && ((w += n), (f += n * (acHouseOf(st) ? acKitchen(acHouseOf(st)) : 1)));
    }
    return w ? (r * f) / w : r;
  })(mealRate)),
  (produce = ((o) =>
    function (t, e, a) {
      if (OFF && e > 0) {
        const h = acHouseOf(t);
        h && (e *= 1 + 0.01 * (S?.beds?.[h] || 0));
      }
      return o.call(this, t, e, a);
    })(produce)),
  (() => {
    for (const [sk, slot, h, name] of AC_SHEDS) {
      const T = AC_TIERS[sk] || [];
      for (let n = 1; n < T.length; n++)
        act3({
          id: `hx_s_${sk}_${n}`,
          st: "workbench",
          name: `🧰 ${name}: ${T[n].name}s`,
          lvl: 1,
          xp: 1,
          hp: 1,
          inp: {},
          out: {},
          icon: T[n].id,
          hx: "acc",
          acK: "shed",
          acSk: sk,
          acN: n,
          hxH: h,
          _s: 0,
          _s0: 0,
          _L: 1,
          _E: 1,
        });
    }
    for (const [h, hname] of HX_HOUSES)
      for (let n = 1; n <= 30; n++)
        act3({
          id: `hx_ws_${h}_${n}`,
          st: "workbench",
          name: `🛠️ ${hname}: Workshop ${n}`,
          lvl: 1,
          xp: 1,
          hp: 1,
          inp: {},
          out: {},
          icon: "plank",
          hx: "acc",
          acK: "shops",
          acN: n,
          hxH: h,
          _s: 0,
          _s0: 0,
          _L: 1,
          _E: 1,
        });
    for (const [h, hname] of HX_HOUSES)
      for (let n = 1; n <= 25; n++)
        (act3({
          id: `hx_bed_${h}_${n}`,
          st: "workbench",
          name: `🛏️ ${hname}: Bedrooms ${n}`,
          lvl: 1,
          xp: 1,
          hp: 1,
          inp: {},
          out: {},
          icon: "plank",
          hx: "acc",
          acK: "beds",
          acN: n,
          hxH: h,
          _s: 0,
          _s0: 0,
          _L: 1,
          _E: 1,
        }),
          act3({
            id: `hx_kit_${h}_${n}`,
            st: "workbench",
            name: `🍲 ${hname}: Kitchen ${n}`,
            lvl: 1,
            xp: 1,
            hp: 1,
            inp: {},
            out: {},
            icon: "plank",
            hx: "acc",
            acK: "kitchens",
            acN: n,
            hxH: h,
            _s: 0,
            _s0: 0,
            _L: 1,
            _E: 1,
          }));
  })());
const acLevel = (a) => ("shed" === a.acK ? (acShed(a.acSk) ?? 0) : S?.[a.acK]?.[a.hxH] || 0);
function acSync() {
  if (!S) return;
  acInit();
  let rkC = 0;
  try {
    rkC = rankOf("construction");
  } catch (e) {}
  for (const a of Object.values(ACTIONS)) {
    if ("acc" !== a?.hx) continue;
    const n = acNeeds(a),
      open = a.acN === acLevel(a) + 1 && rkC >= n.s;
    ((a.inp = n.inp),
      (a.lvl = open ? n.lvl : 9999),
      (a.retired = !open),
      (a._lock = !1),
      (a.hp = Math.max(30, Math.round(profReal(n.s, n.lvl) * ("shed" === a.acK ? 300 : 240) * HX_SLOW))));
    try {
      a.xp = Math.max(1, Math.round(spLine(rankOf("construction"), Math.max(1, Math.min(LV.construction || 1, 99))) * a.hp * 10) / 10);
    } catch (e) {}
  }
}
((hxSync = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      acSync();
    } catch (e) {
      console.warn("acc", e);
    }
    return r;
  })(hxSync)),
  (doYield = ((o) =>
    function (st, a, n, s) {
      const r = o.apply(this, arguments);
      try {
        if (r > 0 && "acc" === a?.hx) {
          if ("shed" === a.acK) {
            S.sheds[a.acSk] = Math.max(acShed(a.acSk) || 0, a.acN);
            const t = AC_TIERS[a.acSk][a.acN];
            OFF || toast(`🧰 ${SKILLS[a.acSk].name} workers now use <b>${t.name}s</b>.`, "pet", 5e3);
          } else
            (((S[a.acK] ||= {})[a.hxH] = Math.max(S[a.acK][a.hxH] || 0, a.acN)),
              OFF ||
                toast(
                  "shops" === a.acK
                    ? `🛠️ Workshop ${a.acN}: this house's workers work ${Math.round(100 * (Math.pow(1.04, a.acN) - 1))}% faster.`
                    : "beds" === a.acK
                      ? `🛏️ Better bedrooms (level ${a.acN}): this house's night teams work ${a.acN}% harder while you're away.`
                      : `🍲 Better kitchen (level ${a.acN}): this house's workers eat ${2 * a.acN}% less.`,
                  "pet",
                  5e3,
                ));
          (recalc(), hxSync(), (UI.force = !0));
        }
      } catch (e) {}
      return r;
    })(doYield)));
const acRow = (label, lvl, max, effect, job) => {
  const a = job && ACTIONS[job],
    need =
      a && !a.retired
        ? Object.entries(a.inp)
            .map(
              ([id, q]) =>
                `<span class="hx-need ${have(id) >= q ? "ok" : ""}">${itemIcon(id)}<b>${stk(have(id), q)}/${fmt(q)}</b><small>${ITEMS[id]?.name || id}</small></span>`,
            )
            .join("")
        : "",
    lock = a && a.retired && lvl < max ? `<small class="muted">next needs ★${acNeeds(a).s} Carpentry</small>` : "";
  return `<div class="ac-row"><div class="ac-h"><b>${label}</b> <small>${lvl >= max ? "max" : `level ${lvl}`}</small><small class="ac-eff">${effect}</small></div>\n    ${need ? `<div class="hx-needs">${need}<button class="btn small" data-act="hx-go" data-id="${job}">🔨 Build</button></div>` : lock}</div>`;
};
VIEWS.village = ((o) =>
  function () {
    try {
      hxSync();
    } catch (e) {}
    let h = o.apply(this, arguments);
    for (const [hid] of HX_HOUSES) {
      let rows = "";
      for (const [sk, slot, house, name] of AC_SHEDS) {
        if (house !== hid) continue;
        const n = acShed(sk) ?? 0,
          T = AC_TIERS[sk],
          t = T[Math.min(n, T.length - 1)];
        rows += acRow(
          `🧰 ${name}`,
          n,
          T.length - 1,
          `${SKILLS[sk].name} workers: ${t ? t.name : "—"} (×${+acWorkerMult(sk).toFixed(2)})`,
          n + 1 < T.length ? `hx_s_${sk}_${n + 1}` : null,
        ).replace('<div class="ac-row">', `<div class="ac-row" data-sk="${sk}">`);
      }
      const b = S.beds?.[hid] || 0,
        k = S.kitchens?.[hid] || 0,
        w = S.shops?.[hid] || 0;
      ((rows += acRow("🛠️ Workshop", w, 30, `crew ×${Math.pow(1.04, w).toFixed(2)} speed`, w < 30 ? `hx_ws_${hid}_${w + 1}` : null)),
        (rows += acRow("🛏️ Bedrooms", b, 25, `+${b}% for night teams`, b < 25 ? `hx_bed_${hid}_${b + 1}` : null)),
        (rows += acRow("🍲 Kitchen", k, 25, `workers eat ${2 * k}% less`, k < 25 ? `hx_kit_${hid}_${k + 1}` : null)),
        (h = h.replace(
          new RegExp(`(<div class="panel hx-card" id="hx-${hid}">[\\s\\S]*?)(</div><div class="panel hx-card"|</div></div>$)`),
          (m, body, end) => `${body}<details class="ac-box"><summary>Accessories</summary>${rows}</details>${end}`,
        )));
      const badge = `<span class="ac-badges">🛠${w} 🧰${AC_SHEDS.filter((x) => x[2] === hid)
        .map((x) => acShed(x[0]) ?? 0)
        .join("/")} 🛏${b} 🍲${k}</span>`;
      h = h.replace(new RegExp(`(<button class="va-lab"[^>]*data-id="${hid}">[\\s\\S]*?)(</button>)`), `$1${badge}$2`);
    }
    return h;
  })(VIEWS.village);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".ac-box{margin-top:8px;border-top:1px solid rgba(160,122,48,.35);padding-top:6px}.ac-box summary{cursor:pointer;font-weight:700;color:#e8c070}\n.ac-row{padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)}.ac-h{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline}.ac-h small{color:var(--muted)}.ac-eff{color:#9fd0ff!important;margin-left:auto}\n.ac-badges{font-size:.85em;color:#cfe8ff;letter-spacing:.5px}"),
    document.head.appendChild(s));
}
((applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (acInit(), acSync());
    } catch (e) {}
    return r;
  })(applyStars)),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (acInit(), acSync(), recalc());
      } catch (e) {}
      return r;
    })(load)),
  setTimeout(() => {
    try {
      (acInit(), acSync(), recalc(), (globalThis.__ladDirty = !0), applyStars());
    } catch (e) {}
  }, 0));
//# sourceURL=accessories.js
