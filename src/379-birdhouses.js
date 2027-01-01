"use strict";
const BH_WOOD = [
    ["logs", "Wooden", 5],
    ["oak_logs", "Spruce", 15],
    ["ash_logs", "Ash", 30],
    ["elm_logs", "Elm", 46],
    ["cedar_logs", "Cedar", 60],
    ["ironwood_logs", "Ironwood", 75],
    ["redwood_logs", "Redwood", 90],
  ],
  BH_QTY = [5, 6, 7, 8, 9, 10, 12],
  BH_FILL = 12e5,
  BH_NCAP = [1, 2, 2, 3, 4, 4, 5],
  BH_GEM = [1, 1, 2, 3, 4, 4, 5],
  BH_NEST = ["Fragile Nest", "Woven Nest", "Thick Nest", "Crunchy Nest", "Magic Nest"],
  BH_BED = [
    ["logs", "Wooden", 12, { badger_pelt: 2 }],
    ["elm_logs", "Elm", 47, { boar_hide: 2 }],
    ["ironwood_logs", "Ironwood", 81, { wolf_pelt: 1, wool: 2 }],
    // v14.83: Trapping pelts with no use; wood within 6 levels of the bed (anchor rule). [work, XP] fixed: XP = work x curve(level)
    ["cedar_logs", "Fox", 58, { fox_pelt: 2 }, [120, 2631]],
    ["ironwood_logs", "Otter", 70, { otter_pelt: 2 }, [128, 3694]],
    ["redwood_logs", "Bear", 90, { bear_pelt: 2 }, [150, 6431]],
  ];
(item("badger_pelt", "Badger Pelt", 14, { cat: "craft" }),
  item("deer_hide", "Deer Hide", 18, { cat: "craft" }),
  item("boar_hide", "Boar Hide", 40, { cat: "craft" }),
  item("raw_bird", "Raw Bird", 2, { cat: "food", kind: "raw" }),
  item("cooked_bird", "Cooked Bird", 3, { cat: "food", heal: 3 }),
  BH_NEST.forEach((n, i) => item(`nest_${i + 1}`, n, [20, 45, 90, 180, 400][i], { cat: "misc", nest: i + 1 })),
  BH_WOOD.forEach(([, w], i) => item(`bird_house_${i + 1}`, `${w} Bird House`, 30 * (i + 1) * (i + 1), { cat: "tool", bh: i + 1 })),
  BH_BED.forEach(([, w], i) => item(`camp_bed_${i + 1}`, `${w} Camp Bed`, [60, 400, 2e3, 900, 1500, 5e3][i], { cat: "misc", bed: i + 1, bedLv: BH_BED[i][2] })));
for (const id of [
  "badger_pelt",
  "deer_hide",
  "boar_hide",
  "raw_bird",
  "cooked_bird",
  "nest_1",
  "nest_2",
  "nest_3",
  "nest_4",
  "nest_5",
  ...BH_WOOD.map((_, i) => `bird_house_${i + 1}`),
  ...BH_BED.map((_, i) => `camp_bed_${i + 1}`),
])
  ITEM_ART[id] = { v: 1 };
const bhRef = (st, L) => {
    let best = null;
    for (const a of STATION_ACTIONS[st] || []) {
      if (!a || a.retired || Math.max(a._s0 || 0, a._s || 0) > 0 || !(a.xp > 0) || !(a.hp > 0) || /^(bind_|work_)/.test(a.id) || a.hx)
        continue;
      const d = Math.abs((a._L ?? a.lvl) - L);
      (!best || d < best[0]) && (best = [d, a]);
    }
    return best?.[1];
  },
  bhMk = (o) => {
    const a = { _s: 0, _s0: 0, _E: o.lvl, _L: o.lvl, icon: Object.keys(o.out)[0], ...o };
    act3(a);
    const L = o.lvl,
      g = () => L;
    try {
      (Object.defineProperty(a, "lvl", { get: g, set() {}, configurable: !0, enumerable: !0 }),
        Object.defineProperty(a, "_L", { get: g, set() {}, configurable: !0, enumerable: !0 }));
    } catch (e) {}
  };
(BH_WOOD.forEach(([log, , L], i) => {
  const r = bhRef("fletch", L),
    q = BH_QTY[i];
  bhMk({
    id: `fl_bird_house_${i + 1}`,
    st: "fletch",
    name: `Carve ${ITEMS[`bird_house_${i + 1}`].name}`,
    lvl: L,
    xp: Math.round((r?.xp || 20) * q * 1.5),
    hp: Math.round((r?.hp || 6) * q * 1.5),
    inp: { [log]: q },
    out: { [`bird_house_${i + 1}`]: 1 },
  });
}),
  BH_BED.forEach(([log, , L, extra, fx], i) => {
    const r = bhRef("fletch", L);
    bhMk({
      id: `fl_camp_bed_${i + 1}`,
      st: "fletch",
      name: `Build ${ITEMS[`camp_bed_${i + 1}`].name}`,
      lvl: L,
      xp: fx ? fx[1] : Math.round(9 * (r?.xp || 20)),
      hp: fx ? fx[0] : Math.round(9 * (r?.hp || 6)),
      inp: { [log]: 6, ...extra },
      out: { [`camp_bed_${i + 1}`]: 1 },
    });
  }));
{
  const c = ACTIONS.c_chicken;
  c && bhMk({ ...c, id: "c_bird", name: "Cook Bird", inp: { raw_bird: 1 }, out: { cooked_bird: 1 }, icon: "cooked_bird" });
}
{
  const t = ACTIONS.cr_leather;
  t &&
    bhMk({
      ...t,
      id: "cr_deer_leather",
      name: "Tan Deer Hide",
      lvl: 20,
      _E: 20,
      _L: 20,
      inp: { deer_hide: 1 },
      out: { leather: 2 },
      icon: "leather",
      xp: Math.round(2.5 * (t.xp || 10)),
      hp: Math.round(2 * (t.hp || 5)),
    });
}
{
  const t = ACTIONS.cr_gb_bedroll;
  t &&
    bhMk({
      ...t,
      id: "cr_gb_bedroll_b",
      name: "Bedroll (badger)",
      inp: { leather: 2, badger_pelt: 1 },
      out: { gb_bedroll: 1 },
      icon: "gb_bedroll",
    });
}
try {
  const F = SM_TABS?.fletch;
  F &&
    !F.some((t) => "bh" === t[0]) &&
    F.splice(1, 0, [
      "bh",
      "Bird houses & beds",
      "bird_house_1",
      (a) => /^fl_(bird_house|camp_bed)_/.test(a?.id || ""),
      "Bird houses for Hunter (feathers, nests and more) and camp beds for Bedrooms and trainers.",
      null,
    ]);
} catch (e) {}
const BH_SPOTS = [
  ["h_baby_imp", "Badgers", "badger_pelt", {}],
  ["h_wagtail", "Red Deer", "deer_hide", {}],
  ["h_heron", "Wild Boar", "boar_hide", {}],
];
function bhSpots() {
  for (const [id, nm, out, inp] of BH_SPOTS) {
    const a = ACTIONS[id];
    a && ((a.name = nm), (a.out = { [out]: 1 }), (a.icon = out), (a.inp = inp));
  }
  for (const a of STATION_ACTIONS.hunt || [])
    if (
      a &&
      /^(pad_h_baby_imp|h_baby_imp_v|pad_h_wagtail|pad_h_heron|h_heron_v|h_wagtail_v)/.test(a.id) &&
      !Object.getOwnPropertyDescriptor(a, "retired")?.get
    )
      try {
        Object.defineProperty(a, "retired", { get: () => !0, set() {}, configurable: !0 });
      } catch (e) {}
}
(bhSpots(),
  setTimeout(bhSpots, 0),
  setTimeout(bhSpots, 200),
  setTimeout(bhSpots, 1300),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        bhSpots();
      } catch (e) {}
      return r;
    })(recalc)));
const BHS = () => (S.bh ||= { slots: [] }),
  bhSlots = () => Math.min(5, 1 + Math.floor((LV.hunter || 1) / 20)),
  bhTier = (id) => ITEMS[id]?.bh || 0,
  bhReqL = (t) => BH_WOOD[t - 1]?.[2] || 1,
  bhBaits = () =>
    Object.keys(S.bank || {})
      .filter(
        (id) =>
          "farm" === ITEMS[id]?.cat &&
          "seed" === ITEMS[id].kind &&
          have(id) > 0 &&
          !/(coop|pen|fold|sty|hive|nest_box|roost|kid|lamb|piglet|calf)/.test(id) &&
          !S.locked?.[id],
      )
      .sort((a, b) => (ITEMS[a].value || 0) - (ITEMS[b].value || 0)),
  bhState = (s) => (s?.h ? (s.t0 ? (Date.now() >= s.t0 + 12e5 ? "full" : "filling") : "idle") : "none");
function bhRefXp(L) {
  let best = null;
  for (const a of STATION_ACTIONS.hunt || []) {
    if (!a || a.retired || Math.max(a._s0 || 0, a._s || 0) > 0 || !(a.xp > 0)) continue;
    const l = a._L ?? a.lvl;
    l <= L && (!best || l > (best._L ?? best.lvl)) && (best = a);
  }
  return best?.xp || 20;
}
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function bhRoll(t) {
  const L = {},
    put = (k, n) => {
      n > 0 && (L[k] = (L[k] || 0) + n);
    };
  if ((put("feather", rint(8 + 4 * t, 16 + 8 * t)), Math.random() < 0.7 && put("raw_bird", rint(1, 2)), Math.random() < 0.4)) {
    const cap = BH_NCAP[t - 1];
    let n = 1;
    for (; n < cap && Math.random() < 0.35;) n++;
    put(`nest_${n}`, 1);
  }
  if (Math.random() < 0.06) {
    const r = Math.random();
    t >= 4 && r < 0.15 ? put("__jw_ring", 1) : r < 0.55 ? put(`__gem_c${BH_GEM[t - 1]}`, 1) : put("coins", rint(40, 160) * t);
  }
  return L;
}
function bhPlace(i, hid) {
  const b = BHS(),
    t = bhTier(hid);
  if (!t || !have(hid)) return;
  if ((LV.hunter || 1) < bhReqL(t)) return toast(`🐦 ${ITEMS[hid].name} needs Hunter ${bhReqL(t)}.`, "warn", 3e3);
  const old = b.slots[i];
  (old?.h && add(old.h, 1), remove(hid, 1), (b.slots[i] = { h: hid, t0: 0 }), bhSet(i, !0));
}
function bhSet(i, quiet) {
  const s = BHS().slots[i];
  if (!s?.h || s.t0) return;
  const bait = bhBaits()[0];
  if (!bait)
    return quiet
      ? toast("🐦 House placed. Add a seed as bait to set it.", "info", 3e3)
      : toast("🐦 You need a seed for bait. Grow or buy some.", "warn", 3e3);
  (remove(bait, 1),
    (s.t0 = Date.now()),
    (s.bait = bait),
    quiet || toast(`🐦 Set with ${ITEMS[bait].name}. Ready in 20 minutes.`, "info", 2500));
}
function bhCollect(i, reset = !0) {
  const s = BHS().slots[i];
  if ("full" !== bhState(s)) return null;
  const t = bhTier(s.h),
    L = bhRoll(t);
  for (const [k, n] of Object.entries(L)) "coins" === k ? gainCoins(n) : add(k, n);
  return (gainXP("hunter", 20 * bhRefXp(bhReqL(t))), (s.t0 = 0), reset && bhSet(i, !0), L);
}
function bhTakeDown(i) {
  const b = BHS(),
    s = b.slots[i];
  s?.h && ("full" === bhState(s) && bhCollect(i, !1), add(s.h, 1), (b.slots[i] = null));
}
function bhSeeds() {
  return Object.keys(ITEMS)
    .filter(
      (id) =>
        "farm" === ITEMS[id]?.cat &&
        "seed" === ITEMS[id].kind &&
        !/(coop|pen|fold|sty|hive|nest_box|roost|kid|lamb|piglet|calf)/.test(id) &&
        ITEMS[id].value > 0,
    )
    .sort((a, b) => ITEMS[a].value - ITEMS[b].value);
}
function bhSearch(id, all) {
  const t = ITEMS[id]?.nest;
  if (!t) return;
  const n = all ? have(id) : Math.min(1, have(id));
  if (!n) return;
  remove(id, n);
  const pool = bhSeeds(),
    got = {};
  for (let k = 0; k < n; k++) {
    const lo = Math.floor((pool.length * (t - 1)) / 6),
      hi = Math.max(lo + 1, Math.floor((pool.length * (t + 1)) / 6)),
      sd = pool[rint(lo, Math.min(pool.length - 1, hi))];
    (sd && (got[sd] = (got[sd] || 0) + rint(1, 1 + t)),
      Math.random() < 0.02 * t && (got[`__gem_c${Math.min(7, t + 1)}`] = (got[`__gem_c${Math.min(7, t + 1)}`] || 0) + 1));
  }
  for (const [k, q] of Object.entries(got)) add(k, q);
  toast(
    `🪺 Searched ${n} ${ITEMS[id].name}${n > 1 ? "s" : ""}: ${Object.entries(got)
      .map(([k, q]) => `${q}× ${ITEMS[k]?.name || "gem"}`)
      .slice(0, 4)
      .join(", ")}`,
    "rare",
    4e3,
  );
}
const bhImg = (id) => `<img class="bh-img" src="art/i/${id}.webp" alt="">`;
function bhSummary() {
  const S0 = BHS().slots.filter((s) => s?.h);
  if (!S0.length) return "No bird houses set";
  const f = S0.filter((s) => "full" === bhState(s)).length;
  return `${S0.length} set · ${f} full`;
}
function bhHTML() {
  const b = BHS(),
    n = bhSlots(),
    owned = Object.keys(S.bank || {})
      .filter((id) => bhTier(id) && have(id) > 0)
      .sort((a, b2) => bhTier(b2) - bhTier(a)),
    nests = Object.keys(S.bank || {}).filter((id) => ITEMS[id]?.nest && have(id) > 0),
    anyPlaced = b.slots.some((s) => s?.h);
  if (!owned.length && !anyPlaced)
    return `<div class="bh-wrap"><h2>🐦 Bird houses</h2><div class="bh-empty">${bhImg("bird_house_1")}<p><b>You have no bird houses.</b></p><p class="muted">Carve one at the Woodworking bench (Bird houses &amp; beds tab): a <b>Wooden Bird House</b> takes 5 Logs at Woodworking 5. Hang it here with a seed as bait and it fills with feathers, bird meat, nests and the odd shiny thing.</p></div><button class="btn" data-act="close">Close</button></div>`;
  const cells = Array.from({ length: n }, (_, i) => {
      const s = b.slots[i],
        st = bhState(s);
      if ("none" === st)
        return `<div class="bh-slot bhs-none"><div class="bh-pic bh-ghost">${bhImg("bird_house_1")}</div><b>Empty spot</b>${owned.length ? `<div class="bh-pick">${owned.map((id) => `<button class="btn small" data-act="bh-place" data-i="${i}" data-id="${id}" ${(LV.hunter || 1) < bhReqL(bhTier(id)) ? "disabled" : ""}>${itemIcon(id)} ${ITEMS[id].name.replace(" Bird House", "")} <small>×${have(id)}</small></button>`).join("")}</div>` : '<small class="muted">Carve a bird house to hang here.</small>'}</div>`;
      const left = s.t0 ? Math.max(0, s.t0 + 12e5 - Date.now()) : 0,
        pct = s.t0 ? Math.min(100, 100 - (100 * left) / 12e5) : 0,
        body =
          "full" === st
            ? `<button class="btn big vg-ok" data-act="bh-collect" data-i="${i}">Collect</button>`
            : "filling" === st
              ? `<div class="bh-bar"><i style="width:${pct.toFixed(1)}%"></i></div><small>Filling · ${Math.ceil(left / 6e4)} min left</small>`
              : `<button class="btn" data-act="bh-set" data-i="${i}">Set with a seed</button><small class="muted">${bhBaits().length ? `Bait: ${ITEMS[bhBaits()[0]].name}` : "No seeds for bait"}</small>`;
      return `<div class="bh-slot bhs-${st}"><div class="bh-pic">${bhImg(s.h)}${"full" === st ? '<span class="bh-full">FULL</span>' : ""}</div><b>${ITEMS[s.h].name}</b>${body}<button class="btn ghost small" data-act="bh-down" data-i="${i}">Take down</button></div>`;
    }).join(""),
    full = b.slots.filter((s) => "full" === bhState(s)).length;
  return `<div class="bh-wrap"><h2>🐦 Bird houses</h2><p class="small muted">${n} spot${n > 1 ? "s" : ""} (another every 20 Hunter levels, up to 5). A set house fills in 20 minutes, online or offline. Collecting resets it with your cheapest seed.</p>\n    ${full > 1 ? `<button class="btn big" data-act="bh-all">Collect all (${full})</button>` : ""}<div class="bh-grid">${cells}</div>\n    ${nests.length ? `<div class="bh-nests"><b>🪺 Nests</b>${nests.map((id) => `<div class="bh-nrow">${itemIcon(id)}<span>${ITEMS[id].name} ×${fmt(have(id))}</span><button class="btn small" data-act="bh-search" data-id="${id}">Search</button><button class="btn small" data-act="bh-search-all" data-id="${id}">All</button></div>`).join("")}</div>` : ""}\n    <button class="btn" data-act="close">Close</button></div>`;
}
function bhOpen() {
  (openModal(bhHTML()), (UI.bhOpen = !0));
}
function bhRefresh() {
  if (!UI.bhOpen) return;
  const m = document.querySelector("#modal .bh-wrap");
  m ? (m.outerHTML = bhHTML()) : (UI.bhOpen = !1);
}
setInterval(() => {
  try {
    bhRefresh();
  } catch (e) {}
}, 5e3);
const bhLootTxt = (L) =>
  Object.entries(L || {})
    .map(
      ([k, n]) => `${fmt(n)}× ${"coins" === k ? "coins" : /^__gem/.test(k) ? "cut gem" : "__jw_ring" === k ? "ring" : ITEMS[k]?.name || k}`,
    )
    .join(", ");
function bhBedInp(v) {
  if (!v?.gb_bedroll) return v;
  const n = v.gb_bedroll,
    tier = v.granite_slab ? 3 : v.sandstone_slab ? 2 : 1,
    o = { ...v };
  return (delete o.gb_bedroll, (o[`camp_bed_${tier}`] = Math.max(5, Math.round(n / 5))), o);
}
function bhBeds() {
  for (const a of STATION_ACTIONS.workbench || []) {
    if (!a || "beds" !== a.acK || Object.getOwnPropertyDescriptor(a, "inp")?.get?._bh) continue;
    let cur = bhBedInp(a.inp);
    const g = () => cur;
    g._bh = 1;
    try {
      Object.defineProperty(a, "inp", {
        get: g,
        set(v) {
          cur = bhBedInp(v);
        },
        configurable: !0,
        enumerable: !0,
      });
    } catch (e) {}
  }
}
(document.addEventListener(
  "click",
  (e) => {
    const x = e.target.closest?.('[data-act^="bh-"]');
    if (!x) return;
    e.stopImmediatePropagation();
    const a = x.dataset.act,
      i = +x.dataset.i;
    if ("bh-open" === a) return bhOpen();
    if ("bh-place" === a) bhPlace(i, x.dataset.id);
    else if ("bh-set" === a) bhSet(i);
    else if ("bh-collect" === a) {
      const L = bhCollect(i);
      L && toast(`🐦 ${bhLootTxt(L)}`, "rare", 4e3);
    } else if ("bh-all" === a) {
      const T = {};
      (BHS().slots.forEach((s, k) => {
        const L = "full" === bhState(s) && bhCollect(k);
        if (L) for (const [q, n] of Object.entries(L)) T[q] = (T[q] || 0) + n;
      }),
        toast(`🐦 ${bhLootTxt(T)}`, "rare", 5e3));
    } else
      "bh-down" === a
        ? bhTakeDown(i)
        : "bh-search" === a
          ? bhSearch(x.dataset.id, !1)
          : "bh-search-all" === a && bhSearch(x.dataset.id, !0);
    const m = document.querySelector("#modal .bh-wrap");
    (m && (m.outerHTML = bhHTML()), (UI.force = !0));
  },
  !0,
),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        if ("hunter" === UI.skill) {
          const btn = `<button class="btn bh-btn ${BHS().slots.filter((s) => "full" === bhState(s)).length ? "bh-hot" : ""}" data-act="bh-open">${bhImg("bird_house_1")}<span><b>Bird houses</b><small>${bhSummary()}</small></span></button>`,
            k = h.indexOf('data-act="f-layer"'),
            d = k > 0 ? h.lastIndexOf("<div", k) : -1;
          h = d > 0 ? h.slice(0, d) + btn + h.slice(d) : h + btn;
        }
      } catch (e) {}
      return h;
    })(VIEWS.skill)),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        if (ITEMS[id]?.nest) {
          const m = document.querySelector("#modal .item-modal, #modal > div");
          if (m && !m.querySelector(".bh-isearch")) {
            const b = document.createElement("div");
            ((b.className = "bh-isearch"),
              (b.innerHTML = `<button class="btn big" data-act="bh-search" data-id="${id}">🪺 Search the nest</button><button class="btn" data-act="bh-search-all" data-id="${id}">Search all (${fmt(have(id))})</button>`),
              m.prepend(b));
          }
        }
      } catch (e) {}
      return r;
    })(openItemModal)),
  bhBeds(),
  setTimeout(bhBeds, 300),
  setTimeout(bhBeds, 1300),
  (hxSync = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        bhBeds();
      } catch (e) {}
      return r;
    })(hxSync)));
// v14.83 (Daniel): the yard's metal sets the bed. Bronze yard: any bed. Ferrous yard: a bed of Woodworking 46+ (Elm, Fox,
// Otter, Ironwood, Bear). Gold yard and up: 80+ (Ironwood, Bear). A hire uses the lowest bed that is good enough.
const BH_BEDS = BH_BED.map((b, i) => [`camp_bed_${i + 1}`, b[2]]).sort((x, y) => x[1] - y[1]),
  bhBedMin = (sk) => {
    const Y = sk ? tcYard(sk) : 0,
      m = Y < 0 ? 0 : Math.floor(Y / 3);
    return m >= 2 ? 80 : 1 === m ? 46 : 0;
  },
  bhBedOk = (sk) => BH_BEDS.filter(([, L]) => L >= bhBedMin(sk)).map(([id]) => id),
  bhBedFor = (sk) => bhBedOk(sk).find((id) => have(id) > 0),
  bhBedsN = (sk) => bhBedOk(sk).reduce((t, id) => t + have(id), 0),
  bhBedNeed = (sk) => {
    const L = bhBedMin(sk);
    return L ? `${ITEMS[BH_BEDS.find(([, l]) => l >= L)[0]].name} or better` : "any Camp Bed";
  };
((tcHire = ((o) =>
  function (sk, n) {
    const cr = tcCr(sk);
    if (cr.y < 0) return o.apply(this, arguments);
    const beds = bhBedsN(sk);
    if (!beds)
      return toast(`⛺ Each trainer in this yard needs a bed: ${bhBedNeed(sk)}. Build one at the Woodworking bench (Bird houses & beds tab).`, "warn", 4e3);
    const k = "max" === n ? Math.min(beds, Math.max(0, tcCapN(sk) - cr.n)) : Math.min(n, beds);
    if (!k) return o.call(this, sk, 1);
    const before = cr.n;
    o.call(this, sk, k);
    for (let u = cr.n - before; u > 0; u--) {
      const id = bhBedFor(sk);
      if (!id) break;
      remove(id, 1);
    }
  })(tcHire)),
  (tcCrewHTML = ((o) =>
    function (sk) {
      let h = o.apply(this, arguments);
      try {
        tcYard(sk) >= 0 &&
          (h = h.replace(
            '<div class="tc-hire">',
            `<small class="tc-beds">🛏️ Beds for this yard (${bhBedNeed(sk)}): <b>${bhBedsN(sk)}</b> in the bank, one per trainer</small><div class="tc-hire">`,
          ));
      } catch (e) {}
      return h;
    })(tcCrewHTML)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".bh-btn{display:flex!important;flex-direction:row!important;align-items:center;gap:10px;width:100%;margin:8px 0;padding:8px 12px;text-align:left}.bh-btn .bh-img{width:44px;height:44px}.bh-btn small{display:block;opacity:.8}\n.bh-btn.bh-hot{box-shadow:0 0 0 2px #7ad07a inset,0 0 12px rgba(120,220,120,.35)}\n.bh-wrap h2{margin:0 0 6px}.bh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:10px 0}\n.bh-slot{background:rgba(0,0,0,.25);border:1px solid var(--edge2,#665);border-radius:12px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}\n.bh-pic{position:relative;width:96px;height:96px}.bh-pic .bh-img{width:96px;height:96px}.bh-ghost{opacity:.25;filter:grayscale(1)}\n.bh-full{position:absolute;left:50%;bottom:-4px;transform:translateX(-50%);background:#5fbf5f;color:#082;font-weight:800;font-size:.7rem;color:#041;border-radius:8px;padding:1px 8px}\n.bh-slot.bhs-full{box-shadow:0 0 0 2px #6c6 inset,0 0 14px rgba(110,210,110,.35)}.bh-slot.bhs-full .bh-img{filter:drop-shadow(0 0 8px rgba(140,240,140,.7))}\n.bh-bar{width:100%;height:8px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden}.bh-bar i{display:block;height:100%;background:linear-gradient(90deg,#c8a050,#f0d080)}\n.bh-pick{display:flex;flex-direction:column;gap:4px;width:100%}.bh-pick .btn{display:flex!important;flex-direction:row!important;align-items:center;gap:6px;justify-content:flex-start}.bh-pick .btn img{width:22px;height:22px;margin:0}\n.bh-empty{text-align:center;padding:10px}.bh-empty .bh-img{width:110px;height:110px;opacity:.5;filter:grayscale(.6)}\n.tc-beds{display:block;margin:4px 0;color:var(--muted)}.bh-nests{margin:8px 0}.bh-nrow{display:flex;align-items:center;gap:8px;margin:4px 0}.bh-nrow span{flex:1}.bh-isearch{display:flex;gap:6px;margin-bottom:8px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=birdhouses.js
