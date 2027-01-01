"use strict";
const HX_TITLE = (s) => s.replace(/^\p{Extended_Pictographic}️?\s*/u, ""),
  HX_PLANKS = [
    ["logs", "plank", "Plank", 0, 1],
    ["oak_logs", "oak_plank", "Spruce Plank", 0, 15],
    ["ash_logs", "ash_plank", "Ash Plank", 0, 30],
    ["elm_logs", "elm_plank", "Elm Plank", 0, 45],
    ["cedar_logs", "cedar_plank", "Cedar Plank", 0, 60],
    ["ironwood_logs", "ironwood_plank", "Ironwood Plank", 0, 75],
    ["redwood_logs", "redwood_plank", "Redwood Plank", 0, 90],
    ["willow_logs", "pine_plank", "Pine Plank", 1, 30],
    ["maple_logs", "birch_plank", "Birch Plank", 3, 35],
    ["mapleleaf_logs", "redmaple_plank", "Maple Plank", 4, 50],
    ["magic_logs", "magic_plank", "Magic Plank", 6, 75],
    ["elder_logs", "elder_plank", "Elder Plank", 7, 90],
    ["emagic_logs", "emagic_plank", "Eternal Magic Plank", 9, 90],
    ["starwood_logs", "starwood_plank", "Mystical Plank", 10, 104],
    ["ancient_starwood_logs", "ancient_starwood_plank", "Ancient Mystical Plank", 10, 119],
    ["ascended_logs", "ascended_plank", "Ascended Plank", 11, 129],
    ["exalted_logs", "exalted_plank", "Exalted Plank", 12, 179],
    ["divine_logs", "divine_plank", "Divine Plank", 12, 229],
    ["eternal_logs", "eternal_plank", "Eternal Plank", 13, 279],
    ["godforged_logs", "godforged_plank", "Godforged Plank", 14, 329],
    ["starmetal_logs", "starmetal_plank", "Starmetal Plank", 15, 379],
    ["voidsteel_logs", "voidsteel_plank", "Voidsteel Plank", 16, 429],
    ["primordial_logs", "primordial_plank", "Primordial Plank", 17, 479],
  ],
  HX_RENAME = [
    [/\bDracaena\b/g, "Birch"],
    [/\bAcacia Tortillis\b/g, "Maple"],
    [/\bEnchanted\b/g, "Magic"],
    [/\bCursed\b/g, "Elder"],
  ];
(() => {
  const saw = () => (STATION_ACTIONS.sawmill || []).filter((a) => a && !a.retired),
    ref = saw().find((a) => a.out?.redwood_plank) || saw()[0],
    tint = ITEMS.redwood_plank?.tint || "#b07040";
  for (const [log, pid, pname, s, L] of HX_PLANKS) {
    if (!ITEMS[log]) continue;
    ITEMS[pid]
      ? (ITEMS[pid].name = pname)
      : item(pid, pname, Math.round(1.6 * (ITEMS[log].value || 10)), { cat: "craft", kind: "plank", tint: ITEMS[log].tint || tint });
    let r = saw().find((a) => !a.variantOf && !VAR_OF?.[a.id] && a.inp?.[log] && 1 === Object.keys(a.inp).length);
    if (r) {
      const was = Object.entries(r.out || {})[0];
      (was && was[0] !== pid && (r.out = { [pid]: 1 }), (r.name = pname), (r.icon = pid), (r._s = r._s0 = s), (r._L = r._E = L));
    } else
      ref &&
        act3({
          id: `sw_hx_${pid}`,
          st: "sawmill",
          name: pname,
          lvl: L,
          xp: ref.xp,
          hp: ref.hp,
          inp: { [log]: 1 },
          out: { [pid]: 1 },
          icon: pid,
          hxSide: 1,
          retired: !0,
          _s: s,
          _s0: s,
          _L: L,
          _E: L,
        });
    (SOURCES[pid] ||= []).includes(`Sawmill: ${pname}`) || SOURCES[pid].push(`Sawmill: ${pname}`);
  }
  for (const a of STATION_ACTIONS.workbench || []) {
    if (!a?.inp?.elder_plank || !a.out) continue;
    const bar = Object.keys(a.inp).find((k) => /_bar$/.test(k) && "gold_bar" !== k),
      pl = bar && `${bar.replace(/_bar$/, "")}_plank`;
    if (pl && ITEMS[pl]) {
      const q = a.inp.elder_plank;
      (delete a.inp.elder_plank, (a.inp[pl] = Math.max(1, Math.round(q / 2))));
    }
  }
  for (const a of Object.values(ACTIONS))
    if (a && /^(workbench|sawmill)$/.test(a.st)) for (const [re, to] of HX_RENAME) a.name = a.name.replace(re, to);
  for (const it of Object.values(ITEMS))
    if (it && /(plank|table|bench|wardrobe|throne|portal|frame|chair|shelf|statue)/i.test(it.id))
      for (const [re, to] of HX_RENAME) it.name = it.name.replace(re, to);
})();
const HX_STONES = [
  ["limestone", "Limestone", 0, 5, "#d8cfb4"],
  ["sandstone", "Sandstone", 0, 45, "#d8b46a"],
  ["granite", "Granite", 0, 75, "#9a948c"],
  ["marble", "Marble", 1, 40, "#eeeae4"],
  ["slate", "Slate", 2, 45, "#5a6470"],
  ["basalt", "Basalt", 3, 50, "#3c3c40"],
  ["obsidian", "Obsidian", 4, 55, "#2a1c30"],
  ["moonstone", "Moonstone", 5, 55, "#c8d4ec"],
  ["shadowstone", "Shadowstone", 6, 60, "#4a3a5c"],
  ["ironstone", "Ironstone", 7, 60, "#7a4a3a"],
  ["voidstone", "Voidstone", 8, 65, "#3a2a5a"],
  ["riftstone", "Riftstone", 9, 65, "#c04a8a"],
  ["dawnstone", "Dawnstone", 10, 70, "#f0d8a0"],
  ["skystone", "Skystone", 11, 70, "#9ad0f0"],
  ["halostone", "Halostone", 12, 75, "#f4ecc0"],
  ["everstone", "Everstone", 13, 75, "#a8d8e8"],
  ["emberstone", "Emberstone", 14, 80, "#d8602a"],
  ["starstone", "Starstone", 15, 80, "#5a5ab0"],
  ["nullstone", "Nullstone", 16, 85, "#2a2a3a"],
  ["primal_stone", "Primal Stone", 17, 85, "#6a9a4a"],
];
(() => {
  const mines = (STATION_ACTIONS.mine || []).filter((a) => a && !a.retired && !a.star && !profIsVar(a) && a.hp > 0),
    saw = (STATION_ACTIONS.sawmill || []).find((a) => a && a.out?.plank);
  for (const [id, name, s, L, tint] of HX_STONES) {
    const sid = `${id}_block`,
      slab = `${id}_slab`;
    (ITEMS[sid] || item(sid, `${name} block`, 6 + 4 * s, { cat: "ore", emoji: "🪨", tint: tint }),
      ITEMS[slab] || item(slab, `${name} slab`, 14 + 9 * s, { cat: "craft", emoji: "🧱", tint: tint }));
    const near =
      mines.filter((a) => (a._s0 ?? a._s ?? 0) === s).sort((a, b) => Math.abs((a._L || 0) - L) - Math.abs((b._L || 0) - L))[0] ||
      mines.filter((a) => (a._s0 ?? a._s ?? 0) <= s).sort((a, b) => (b._s ?? 0) - (a._s ?? 0) || (b._L || 0) - (a._L || 0))[0];
    (ACTIONS[`m_q_${id}`] ||
      act3({
        id: `m_q_${id}`,
        st: "mine",
        name: `${name} Quarry`,
        lvl: L,
        xp: near?.xp || 30,
        hp: near?.hp || 10,
        out: { [sid]: 1 },
        icon: sid,
        quarry: 1,
        hxSide: 1,
        retired: !0,
        _s: s,
        _s0: s,
        _L: L,
        _E: L,
      }),
      !ACTIONS[`sw_q_${id}`] &&
        saw &&
        act3({
          id: `sw_q_${id}`,
          st: "sawmill",
          name: `${name} slab`,
          lvl: L,
          xp: saw.xp,
          hp: 2 * saw.hp,
          inp: { [sid]: 2 },
          out: { [slab]: 1 },
          icon: slab,
          hxSide: 1,
          retired: !0,
          _s: s,
          _s0: s,
          _L: L,
          _E: L,
        }),
      (SOURCES[sid] ||= []).push(`Mining ${L} (${name} Quarry)`),
      (SOURCES[slab] ||= []).push(`Sawmill: ${name} slab`));
  }
  for (const st of ["mine", "sawmill"]) STATION_ACTIONS[st].sort((a, b) => (a.lvl || 0) - (b.lvl || 0));
  globalThis.__ladDirty = !0;
})();
try {
  const F = FIELD.mine,
    up = F.layers[0][1],
    deep = F.layers[1][1];
  ((F.layers = [
    [F.layers[0][0], (a) => !a.quarry && up(a)],
    [F.layers[1][0], (a) => !a.quarry && deep(a)],
    ["🪨 Quarry", (a) => !!a.quarry],
  ]),
    (F.layerBg = [F.layerBg?.[0] || null, F.layerBg?.[1] || null, null]));
  const q = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) q.push([14 + 13 * c + (r % 2) * 6, 30 + 15 * r]);
  F.layerSlots = [F.layerSlots?.[0] || null, F.layerSlots?.[1] || null, q];
} catch (e) {}
const HX_HOUSES = [
    ["forge", "Forge House", "⚒️", ["mine", "furnace", "anvil"], ["mine", "anvil"], ["Heartstone geode", "Forged heartstone"]],
    ["lodge", "Timber Lodge", "🪵", ["forest", "sawmill", "workbench"], ["forest", "workbench"], ["Ancient burl", "Carved burl totem"]],
    ["dock", "Fisher's Hall", "🐟", ["fish", "range"], ["fish", "range"], ["Giant trophy fish", "Roasted trophy fish"]],
    ["farm", "Farmstead", "🌾", ["field", "pasture", "herb"], ["field", "herb"], ["Prize gourd", "Gourd tincture"]],
    ["works", "Artisans' Row", "🧵", ["craft", "fletch"], ["craft", "fletch"], ["Gilded grip", "Ceremonial bow"]],
    ["den", "Hunters' Den", "🦊", ["hunt", "thieve"], ["hunt", "thieve"], ["Golden pelt", "Smuggled golden pelt"]],
    ["sanct", "Sanctum", "✨", ["runealtar", "altar"], ["runealtar", "altar"], ["Inscribed tablet", "Blessed tablet"]],
    ["lab", "Dark Magic Tower", "🔮", ["fire"], ["fire", "fire"], ["Volatile animus", "Stabilised animus"]],
  ],
  HX_ST = {};
for (const h of HX_HOUSES) for (const st of h[3]) HX_ST[st] = h[0];
const HX_CAP = [3, 5, 8, 12], // v14.75: was 3, 5, 7, 10
  HX_SLOW = 1;
for (let s = 1; s <= 17; s++) HX_CAP.push(10 * s + 3, 10 * s + 6, 10 * s + 10);
const HX_MAX = HX_CAP.length - 1,
  hxStar = (L) => (L <= 3 ? 0 : Math.floor((L - 4) / 3) + 1),
  hxStep = (L) => (L <= 3 ? L : ((L - 4) % 3) + 1),
  hxLast = (L) => (L <= 3 ? 3 === L : 3 === hxStep(L)),
  hxLvl = (h) => S.housing?.[h] ?? 0,
  hxCapOf = (st) => {
    const h = HX_ST[st];
    return h ? HX_CAP[hxLvl(h)] : 1 / 0;
  },
  hxTiers = (list, s) => list.filter((x) => x[3] <= s);
function hxNeeds(L) {
  const s = hxStar(L),
    k = hxStep(L),
    P = HX_PLANKS.map((p) => [p[1], p[2], p[0], p[3], p[4]]).filter((p) => ITEMS[p[0]] && p[3] <= s),
    Q = HX_STONES.filter((x) => x[2] <= s).map((x) => [`${x[0]}_slab`, x[1], x[2], x[3]]),
    pick = (arr) => {
      const n = arr.length;
      return n
        ? 0 === s
          ? arr[Math.min(n - 1, [0, 0, Math.floor(n / 3), n - 1][k])]
          : arr[Math.min(n - 1, [0, Math.floor(0.5 * n), Math.floor(0.75 * n), n - 1][k])]
        : null;
    },
    p = pick(P),
    q = pick(Q),
    inp = {};
  return (
    p && (inp[p[0]] = 20 + 10 * L),
    q && (inp[q[0]] = 10 + 5 * L),
    { s: s, k: k, inp: inp, plankLv: p?.[4] || 1, slabLv: q?.[3] || 1 }
  );
}
const hxTrophy = (h, s) => [`hxt_${h}_${s}`, `hxr_${h}_${s}`];
(() => {
  for (const [h, hname, emo, , [gst, fst], [rawN, finN]] of HX_HOUSES) {
    for (let s = 0; s <= 17; s++) {
      const [fin, raw] = hxTrophy(h, s),
        tag = s ? ` (★${s})` : "";
      (item(raw, rawN + tag, 50 * (s + 1), { cat: "trophy", emoji: emo, untradeable: !0 }),
        item(fin, finN + tag, 200 * (s + 1), { cat: "trophy", emoji: "🏆", untradeable: !0 }),
        act3({
          id: `hx_g_${h}_${s}`,
          st: gst,
          name: `🏆 ${rawN}${tag}`,
          lvl: 1,
          xp: 1,
          hp: 1,
          out: { [raw]: 1 },
          icon: raw,
          hx: "trophy",
          hxH: h,
          hxS: s,
          _s: s,
          _s0: s,
          _L: 1,
          _E: 1,
        }),
        act3({
          id: `hx_f_${h}_${s}`,
          st: fst,
          name: `🏆 ${finN}${tag}`,
          lvl: 1,
          xp: 1,
          hp: 1,
          inp: { [raw]: 1 },
          out: { [fin]: 1 },
          icon: fin,
          hx: "trophy",
          hxH: h,
          hxS: s,
          _s: s,
          _s0: s,
          _L: 1,
          _E: 1,
        }));
    }
    for (let L = 1; L <= HX_MAX; L++)
      act3({
        id: `hx_b_${h}_${L}`,
        st: "workbench",
        name: `🏠 ${hname}: ${HX_CAP[L - 1]} → ${HX_CAP[L]} workers`,
        lvl: 1,
        xp: 1,
        hp: 1,
        inp: {},
        out: {},
        icon: "plank",
        hx: "build",
        hxH: h,
        hxL: L,
        _s: hxStar(L),
        _s0: hxStar(L),
        _L: 1,
        _E: 1,
      });
  }
})();
const hxActs = () => Object.values(ACTIONS).filter((a) => a?.hx || a?.hxSide),
  hxHide = (fn) =>
    function () {
      const xs = hxActs(),
        was = xs.map((a) => a.retired);
      for (const a of xs) a.retired = !0;
      try {
        return fn.apply(this, arguments);
      } finally {
        xs.forEach((a, i) => {
          a.retired = was[i];
        });
      }
    };
for (const fn of ["spBuild", "ladBuild", "fillBuild", "xpcBuild", "spCalib", "tdLayout"])
  if ("function" == typeof globalThis[fn])
    try {
      eval(`${fn} = hxHide(${fn})`);
    } catch (e) {}
function hxSync() {
  if (!S) return;
  S.housing ||= {};
  let rkC = 0;
  try {
    rkC = rankOf("construction");
  } catch (e) {}
  for (const a of hxActs()) {
    if (a.hxSide) {
      hxSide(a);
      continue;
    }
    const h = a.hxH,
      L = hxLvl(h);
    let open = !1;
    if ("build" === a.hx) {
      if (((open = a.hxL === L + 1 && rkC >= hxStar(a.hxL)), open || !a._set)) {
        const n = hxNeeds(a.hxL);
        ((a.inp = { ...n.inp }), hxLast(a.hxL) && (a.inp[hxTrophy(h, n.s)[0]] = 1), (a.lvl = Math.max(1, Math.min(n.plankLv, 99))));
        const secs = 0 === hxStar(a.hxL) ? [0, 120, 300, 600][hxStep(a.hxL)] : [0, 300, 450, 600][hxStep(a.hxL)];
        ((a.hp = Math.max(30, Math.round(profReal(hxStar(a.hxL), a.lvl) * secs * HX_SLOW))), (a._set = 1));
      }
    } else {
      const next = L + 1,
        n = next <= HX_MAX ? hxNeeds(next) : null,
        sk = STATIONS[a.st]?.skill;
      let rk = 0;
      try {
        rk = rankOf(sk);
      } catch (e) {}
      const [fin, raw] = hxTrophy(h, a.hxS);
      ((open =
        !!n &&
        hxLast(next) &&
        n.s === a.hxS &&
        rk >= a.hxS &&
        rkC >= a.hxS &&
        have(fin) < 1 &&
        (!a.id.startsWith("hx_g_") || have(raw) < 1)),
        // v14.80 (Daniel): a trophy is a hard job: 3x the work (about an hour of a starting crew), and a tap on it is a
        // plain tap, not scaled up by the recipe's work (288-tooltier.js).
        (a.lvl = 1),
        (a.hp = Math.max(180, Math.round(3 * profReal(a.hxS, 50) * (a.hxS ? 3600 : 1800) * HX_SLOW))));
    }
    ((a.retired = !open), (a._lock = !1), open || (a.lvl = 9999));
    try {
      // v14.71: XP fixed per recipe (its own star and level), never the player's level or rank
      const bld = "build" === a.hx,
        sx = bld ? hxStar(a.hxL) : a.hxS || 0,
        lx = Math.max(1, Math.min(hxNeeds(bld ? a.hxL : 3 + 3 * sx).plankLv, 99)); // a trophy uses the level of the house step it finishes
      a.xp = Math.max(1, Math.round(spLine(sx, lx) * a.hp * 10) / 10);
    } catch (e) {}
  }
  for (const st in S.target || {}) {
    const a = ACTIONS[S.target[st]];
    if (a?.hx && a.retired) {
      const f = (STATION_ACTIONS[st] || []).find((x) => x && !x.retired && !x._lock && (x.lvl || 1) <= (LV[STATIONS[st].skill] || 1));
      f && (S.target[st] = f.id);
    }
  }
}
function hxSide(a) {
  if (profIsVar(a)) return void (a.retired = !0);
  const sk = STATIONS[a.st]?.skill,
    s = a._s0 ?? a._s ?? 0;
  let rk = 0;
  try {
    rk = rankOf(sk);
  } catch (e) {}
  if (!a._kx) {
    a._hp0 ||= a.hp;
    let k = 1;
    if (a.quarry) k = s >= 1 ? Math.max(1, Math.round(profPref(s, a._L) / (a._hp0 * (PROF.target / 60)))) : 1;
    else {
      const src = Object.keys(a.inp || {})[0],
        g = Object.values(ACTIONS).find((x) => x && !x.retired && !x.variantOf && x.out?.[src] && (x._k || x.quarry));
      k = g?._k || g?._kq || 1;
    }
    ((a.hp = Math.round(a._hp0 * k * 10) / 10), (a._kq = k), (a._kx = 1));
  }
  const open = rk >= s;
  ((a.retired = !1), (a._lock = !open), (a.lvl = open ? a._L : 9999));
  try {
    open && (a.xp = Math.max(1, Math.round(spLine(s, Math.min(a._L, 99)) * a.hp * 10) / 10));
  } catch (e) {}
  for (const v of VARS?.[a.id] || []) ACTIONS[v] && (ACTIONS[v].retired = !0);
}
function hxInit() {
  if (S && !S.housing) {
    S.housing = {};
    for (const [h, , , sts] of HX_HOUSES) {
      const need = Math.max(0, ...sts.map((st) => S.workers?.[st] || 0));
      let L = 0;
      for (; L < HX_MAX && HX_CAP[L] < need;) L++;
      S.housing[h] = L;
    }
  }
}
((doYield = ((o) =>
  function (st, a, n, s) {
    a?.hx && (n = Math.min(n, 1));
    const r = o.call(this, st, a, n, s);
    try {
      if (r > 0 && "build" === a?.hx) {
        S.housing[a.hxH] = Math.max(hxLvl(a.hxH), a.hxL);
        const H = HX_HOUSES.find((x) => x[0] === a.hxH);
        (OFF
          ? OFFLOG.push(`🏠 ${H[1]} built up: ${HX_CAP[a.hxL]} workers per station.`)
          : toast(
              `🏠 <b>${H[1]}</b> built up! ${H[3].map((x) => STATIONS[x].name).join(", ")} can now hire up to <b>${HX_CAP[a.hxL]}</b> workers.`,
              "pet",
              6e3,
            ),
          hxSync(),
          (UI.force = !0));
      } else r > 0 && "trophy" === a?.hx && (hxSync(), (UI.force = !0));
    } catch (e) {}
    return r;
  })(doYield)),
  (hire = ((o) =>
    function (st, n) {
      const cap = hxCapOf(st),
        cur = S.workers?.[st] || 0;
      if (cur >= cap) {
        const H = HX_HOUSES.find((x) => x[0] === HX_ST[st]);
        return toast(`🏠 The <b>${H[1]}</b> is full (${cap} per station). Build it up in Carpentry (Workbench) to hire more.`, "warn", 5e3);
      }
      if ("max" === n) {
        let k = 0;
        for (; k < cap - cur && hireCost(st, k + 1) <= S.coins;) k++;
        n = Math.max(1, k);
      } else "number" == typeof n && (n = Math.min(n, cap - cur));
      return o.call(this, st, n);
    })(hire)),
  (applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (hxInit(), hxSync());
      } catch (e) {
        console.warn("housing", e);
      }
      return r;
    })(applyStars)),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (hxInit(), hxSync());
      } catch (e) {}
      return r;
    })(load)),
  "function" == typeof ascend &&
    (ascend = ((o) =>
      function () {
        const keep = S.housing,
          r = o.apply(this, arguments);
        keep && S.housing !== keep && (S.housing = { ...keep });
        try {
          hxSync();
        } catch (e) {}
        return r;
      })(ascend)));
const hxNeedRow = (inp) =>
  Object.entries(inp)
    .map(
      ([id, q]) =>
        `<span class="hx-need ${have(id) >= q ? "ok" : ""}">${itemIcon(id)}<b>${stk(have(id), q)}/${fmt(q)}</b><small>${ITEMS[id]?.name || id}</small></span>`,
    )
    .join("");
((VIEWS.village = function () {
  hxSync();
  let rkC = 0;
  try {
    rkC = rankOf("construction");
  } catch (e) {}
  return `<div class="panel"><h2>🏘️ Village</h2><p class="muted small">Each house holds the workers of its skills' stations. Build them up in Carpentry (Workbench) with planks, stone slabs and, at the end of each Carpentry star, a trophy both skills work on. Your star still caps workers too.</p></div><div class="hx-grid">${HX_HOUSES.map(
    ([h, name, emo, sts, [gst, fst], [rawN, finN]]) => {
      const L = hxLvl(h),
        next = L + 1,
        cap = HX_CAP[L],
        skills = [...new Set(sts.map((st) => STATIONS[st].skill))]
          .map((sk) => `<i class="gi gi-sk-${sk}"></i>${SKILLS[sk].name}`)
          .join(" · ");
      let body;
      if (next > HX_MAX) body = '<p class="muted">Fully built.</p>';
      else {
        const n = hxNeeds(next),
          b = ACTIONS[`hx_b_${h}_${next}`],
          inp = { ...n.inp },
          tro = hxLast(next) ? hxTrophy(h, n.s) : null;
        tro && (inp[tro[0]] = 1);
        const lockStar = rkC < hxStar(next);
        body = `<div class="hx-next">Next: <b>${cap} → ${HX_CAP[next]}</b> workers per station ${lockStar ? `<span class="cb-red">· needs ★${hxStar(next)} Carpentry</span>` : `· Carpentry Lv ${b?.lvl || 1}`}</div>\n        <div class="hx-needs">${hxNeedRow(inp)}</div>\n        ${tro ? `<p class="small muted">🏆 Trophy: ${STATIONS[gst].name} → <b>${rawN}</b>, then ${STATIONS[fst].name} → <b>${finN}</b> (★${n.s}, about an hour each).</p>` : ""}\n        ${lockStar ? "" : `<button class="btn" data-act="hx-go" data-id="hx_b_${h}_${next}">🔨 Build at the Workbench</button>`}`;
      }
      return `<div class="panel hx-card"><div class="hx-head"><span class="hx-emo">${emo}</span><div><h3>${name}</h3><small>${skills}</small></div><span class="hx-cap"><b>${cap}</b><small>workers / station</small></span></div>${body}</div>`;
    },
  ).join("")}</div>`;
}),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="hx-go"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = ACTIONS[b.dataset.id];
      if (!a || a.retired) return;
      ((S.target.workbench = a.id), S.prog && (S.prog.workbench = 0));
      try {
        recalc();
      } catch (er) {}
      const q = document.createElement("button");
      ((q.dataset.act = "quick-st"),
        (q.dataset.sk = "construction"),
        (q.dataset.st = "workbench"),
        (q.hidden = !0),
        document.body.appendChild(q),
        q.click(),
        q.remove());
    },
    !0,
  ),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const st = UI.curStation,
          cap = hxCapOf(st);
        Number.isFinite(cap) &&
          (h = h.replace(/Worker cap <b>(\d+)<\/b>/, (m, n) => `Worker cap <b>${Math.min(+n, cap)}</b>${cap < +n ? " 🏠" : ""}`));
      } catch (e) {}
      return h;
    })(VIEWS.skill)));
{
  const i = NAV.findIndex((n) => "skills" === n[0]);
  i >= 0 && !NAV.some((n) => "village" === n[0]) && NAV.splice(i + 1, 0, ["village", "🏘️", "Village"]);
  try {
    renderNav();
  } catch (e) {}
}
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.hx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:10px}\n.hx-card{margin:0}.hx-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}.hx-head h3{margin:0}.hx-head small{color:var(--muted)}\n.hx-head .gi{width:16px;height:16px}.hx-emo{font-size:2rem}.hx-head>div{flex:1}\n.hx-cap{text-align:center;border:1px solid #c89a3a;border-radius:8px;padding:2px 10px;background:rgba(0,0,0,.25)}.hx-cap b{display:block;font:700 1.4rem Cinzel,Georgia,serif;color:#ffd86a}.hx-cap small{font-size:.65rem;color:var(--muted)}\n.hx-next{font-size:.85rem;margin:4px 0}.hx-needs{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}\n.hx-need{display:flex;align-items:center;gap:4px;padding:3px 7px;border:1px solid rgba(232,192,96,.25);border-radius:7px;background:rgba(0,0,0,.25);font-size:.78rem}\n.hx-need .ico{width:22px;height:22px}\n.fr-row>:first-child{width:30px;height:30px;flex:none;display:grid;place-items:center;font-size:20px}.fr-row span{text-align:left}.hx-need b{color:#e07a5a}.hx-need.ok b{color:#6ad07a}.hx-need small{color:var(--muted)}"),
    document.head.appendChild(s));
}
setTimeout(() => {
  try {
    (hxInit(), hxSync());
  } catch (e) {}
}, 0);
//# sourceURL=housing.js
