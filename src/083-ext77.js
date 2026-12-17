"use strict";
((SKILLS.archaeology.name = "Salvaging"),
  (SKILLS.archaeology.icon = "♻️"),
  Object.assign(STATIONS.dig, { name: "Salvage yard", verb: "Salvage", worker: "Scrapper", wicon: "🧑‍🏭", upg: "Scrapper's" }),
  Object.assign(STATIONS.restore, { name: "Workshop", verb: "Tinker", worker: "Tinkerer", wicon: "🧑‍🔧", upg: "Tinkerer's" }));
const COMPS = [
  ["metal_scrap", "Metal scrap", "🔩", "#9aa4b0"],
  ["fibre_bundle", "Fibre bundle", "🧶", "#a8c060"],
  ["render_oil", "Render oil", "🛢️", "#d8a040"],
  ["gem_dust", "Gem dust", "✨", "#c890e8"],
  ["arcane_essence", "Arcane essence", "🔮", "#6a8ae8"],
];
for (const [a, e, t, s] of COMPS)
  item(a, e, 2, { cat: "arch", kind: "component", emoji: t, tint: s, desc: "A salvaged component. The Workshop builds gadgets from it." });
const COMP_IDS = COMPS.map((a) => a[0]);
for (const a of Object.values(ITEMS)) "arch" === a.cat && "artifact" === a.kind && (a.rare = !1);
const SALV_KEEP = () => S.settings.salvKeep ?? 1e3,
  isRune = (a) => /_glyphstone$/.test(a),
  SALV = [
    {
      id: "sv_scrap",
      name: "Scrap old metal",
      lvl: 1,
      hp: 3,
      comp: "metal_scrap",
      icon: "metal_scrap",
      what: "outclassed gear and tools, spare ores and bars",
      gear: !0,
      take: (a) => "ore" === a.cat || "bar" === a.cat,
    },
    {
      id: "sv_fibre",
      name: "Strip plant fibre",
      lvl: 5,
      hp: 4,
      comp: "fibre_bundle",
      icon: "fibre_bundle",
      what: "spare logs, crops, flax and herbs",
      take: (a) =>
        "log" === a.cat || ("farm" === a.cat && !/_seed$/.test(a.id)) || "flax" === a.id || ("herb" === a.cat && "herb" === a.kind),
    },
    {
      id: "sv_oil",
      name: "Render fish oil",
      lvl: 15,
      hp: 6,
      comp: "render_oil",
      icon: "render_oil",
      what: "spare raw and burnt fish",
      take: (a) => "fish" === a.cat,
    },
    {
      id: "sv_dust",
      name: "Grind to dust",
      lvl: 25,
      hp: 8,
      comp: "gem_dust",
      icon: "gem_dust",
      what: "spare gems, bones, hides, old dig-site materials and artefacts",
      take: (a) => "gem" === a.cat || "drop" === a.cat || ("arch" === a.cat && ("material" === a.kind || "artifact" === a.kind)),
    },
    {
      id: "sv_arcane",
      name: "Distil arcane essence",
      lvl: 40,
      hp: 12,
      comp: "arcane_essence",
      icon: "arcane_essence",
      what: "spare spell scrolls, old runes, potions and essence",
      take: (a) =>
        "volcanic" === a.kind ||
        isRune(a.id) ||
        "scroll" === a.kind ||
        "potion" === a.kind ||
        (/essence$/.test(a.id) && "arcane_essence" !== a.id),
    },
  ];
for (const a of SALV) {
  const e = {
    id: a.id,
    st: "dig",
    name: a.name,
    lvl: a.lvl,
    xp: Math.round(2.5 * a.hp),
    hp: a.hp,
    out: { [a.comp]: 1 },
    icon: a.icon,
    salv: a,
  };
  ACTIONS[e.id] = e;
}
function salvSafe(a) {
  const e = ITEMS[a];
  return !(
    !e ||
    !have(a) ||
    S.locked?.[a] ||
    S.fav?.[a] ||
    e.rare ||
    e.untradeable ||
    e.cosmetic ||
    e.outfit ||
    e.perk ||
    (e.hidden && "volcanic" !== e.kind) ||
    String(a).includes("__q") ||
    COMP_IDS.includes(a) ||
    "gadget" === e.kind ||
    a === S.combat?.food ||
    a === S.combat?.bag?.id ||
    Object.values(S.equip || {}).includes(a) ||
    ("function" == typeof isCarried && isCarried(a))
  );
}
STATION_ACTIONS.dig = SALV.map((a) => ACTIONS[a.id]);
const KEEP_ALL = -1;
function salvUsedBy(a) {
  const e = [];
  for (const t in S.target || {}) {
    const s = ACTIONS[S.target[t]];
    s?.inp?.[a] && STATIONS[t] && e.push(rebrand(SKILLS[STATIONS[t].skill]?.name || t));
  }
  return [...new Set(e)];
}
function salvKeepFor(a) {
  const e = S.salvKeep?.[a];
  return null != e
    ? -1 === e
      ? 1 / 0
      : e
    : ITEMS[a]?.slot || "artifact" === ITEMS[a]?.kind
      ? 0
      : salvUsedBy(a).length
        ? 10 * SALV_KEEP()
        : SALV_KEEP();
}
function salvKeepWhy(a) {
  const e = S.salvKeep?.[a];
  if (null != e) return -1 === e ? "never salvaged (your setting)" : `keep ${fmt(e)} (your setting)`;
  if (ITEMS[a]?.slot) return "outclassed: all copies go";
  if ("artifact" === ITEMS[a]?.kind) return "old artefact: no longer used, all go";
  const t = salvUsedBy(a);
  return t.length ? `keep ${fmt(10 * SALV_KEEP())} · used by ${t.join(", ")}` : `keep ${fmt(SALV_KEEP())} (default)`;
}
function salvAll(a) {
  const e = [],
    t = new Set();
  if (a.gear)
    try {
      for (const a of outclassed()) salvSafe(a) && (e.push(a), t.add(a));
    } catch (a) {}
  for (const s in S.bank) {
    const n = ITEMS[s];
    n && !n.slot && !t.has(s) && a.take(n) && salvSafe(s) && e.push(s);
  }
  return e.map((a) => [a, have(a), Math.max(0, have(a) - salvKeepFor(a))]);
}
function salvCands(a) {
  return salvAll(a)
    .filter((a) => a[2] > 0)
    .map((a) => [a[0], a[2]])
    .sort((a, e) => e[1] * (ITEMS[e[0]].value || 1) - a[1] * (ITEMS[a[0]].value || 1));
}
const salvLoad = () => 20 * Math.pow(1 + (LV.archaeology || 1) / 10, 2),
  salvXp = (a, e) => (3 * a.hp * (1 + (LV.archaeology || 1) / 80) * (1 + Math.log10(1 + e))) / 2;
let SALV_LAST = {};
const SALV_CACHE = {};
function salvYield(a, e, t, s = 1) {
  const n = e.salv,
    l = salvLoad();
  let o = t,
    i = 0,
    r = 0;
  const c = {},
    d = SALV_CACHE[n.id];
  let m;
  d && Math.abs(GT - d.t) < 5 ? (m = d.list) : ((m = salvCands(n)), (SALV_CACHE[n.id] = { t: GT, list: m }));
  for (const a of m) {
    const t = a[0],
      s = Math.min(a[1], Math.max(0, have(t) - salvKeepFor(t)));
    if (o <= 0) break;
    const n = Math.max(1, ITEMS[t].value || 1),
      d = ITEMS[t].slot ? 1 : Math.max(1, Math.ceil(l / n)),
      m = Math.min(o, Math.ceil(s / d));
    if (m <= 0) continue;
    const p = Math.min(s, m * d),
      u = (p / m) * n;
    (remove(t, p), (a[1] -= p), (c[t] = p), (o -= m), (i += m * Math.max(1, Math.round(2 * Math.log10(1 + u)))), (r += m * salvXp(e, u)));
  }
  const p = t - o;
  return p <= 0
    ? ((SALV_LAST[e.id] = { took: {}, comps: 0, t: GT, idle: !0 }), 0)
    : (n.herbOut ? n.herbOut(i) : add(n.comp, i),
      gainXP("archaeology", r * (s ?? 1)),
      track("yield", a, p),
      track("act", e.id, p),
      (SALV_LAST[e.id] = { took: c, comps: i, t: GT }),
      (S.lifetime.salvaged = (S.lifetime.salvaged || 0) + Object.values(c).reduce((a, e) => a + e, 0)),
      rollPet(a, p),
      p);
}
const CONTRAP = DIGSITES.map((a, e) => ({
    id: a.id,
    i: e,
    lvl: a.lvl,
    buff: a.buff,
    name:
      [
        "Ore crusher",
        "Tide pump",
        "Grow lamp",
        "Coin press",
        "Bellows engine",
        "War loom",
        "Thought engine",
        "Fortune wheel",
        "Rift dynamo",
      ][e] || "Contraption",
    emoji: ["⛏️", "🌊", "💡", "🪙", "🔥", "⚔️", "🧠", "🎡", "🌀"][e] || "⚙️",
    c1: COMP_IDS[e % 5],
    c2: COMP_IDS[(e + 1) % 5],
  })),
  contrapLvl = (a) => (S.museum?.[a.id] ? 1 : 0) + ((S.museum?.[a.id] && S.house?.shrines?.[a.id]) || 0),
  contrapCost = (a, e) => ({
    a: Math.round(500 * (1 + a.i) * Math.pow(3, e)),
    b: Math.round(250 * (1 + a.i) * Math.pow(3, e)),
    coins: Math.round((e ? 5e3 * Math.pow(12, e) : 25e3) * (1 + a.lvl / 20)),
    lvl: a.lvl + 10 * e,
  });
function contrapDesc(a, e) {
  if (!e) return "Not built";
  const t = a.buff,
    s = t.mult,
    n = e - 1,
    l = "grow" === t.type ? 1 - s + Math.min(0.7, 0.5 * (1 - s) * n) : (s - 1) * (1 + 0.5 * n);
  return t.desc.replace(/\d+%/, Math.round(100 * l) + "%");
}
function contrapPanel() {
  return `<div class="panel museum"><h3>⚙️ Contraptions <small class="muted">· permanent, kept through ascension</small></h3><p class="small muted">Build each one once from salvaged components, then upgrade it up to 5 times.</p><div class="list">${CONTRAP.map(
    (a) => {
      const e = contrapLvl(a),
        t = e >= 6,
        s = contrapCost(a, e),
        n = (LV.archaeology || 1) < s.lvl,
        l = !t && !n && have(a.c1) >= s.a && have(a.c2) >= s.b && S.coins >= s.coins,
        o = t
          ? '<b class="y">Fully upgraded</b>'
          : `<span class="${have(a.c1) >= s.a ? "" : "r"}">${itemIcon(a.c1)}${fmt(s.a)}</span> <span class="${have(a.c2) >= s.b ? "" : "r"}">${itemIcon(a.c2)}${fmt(s.b)}</span> <span class="${S.coins >= s.coins ? "" : "r"}">🪙${fmt(s.coins)}</span>${n ? ` · <span class="r">Salvaging ${s.lvl}</span>` : ""}`;
      return `<div class="upg ${e ? "got" : ""} ${n && !e ? "locked" : ""}"><div class="upg-icon">${a.emoji}</div><div class="upg-main"><b>${a.name} ${e && e > 1 ? "+" + (e - 1) : ""}</b><small>${contrapDesc(a, e)}${t ? "" : ` · next: ${contrapDesc(a, e + 1)}`}</small><small>${o}</small></div>${t ? "" : `<button class="btn small ${l ? "" : "disabled"}" data-act="contrap" data-id="${a.id}">${e ? "Upgrade" : "Build"}</button>`}</div>`;
    },
  ).join("")}</div></div>`;
}
(document.addEventListener(
  "click",
  (a) => {
    const e = a.target.closest('[data-act="contrap"]');
    if (!e) return;
    a.stopImmediatePropagation();
    const t = CONTRAP.find((a) => a.id === e.dataset.id);
    if (!t) return;
    const s = contrapLvl(t);
    if (s >= 6) return;
    const n = contrapCost(t, s);
    return (LV.archaeology || 1) < n.lvl
      ? toast(`⚙️ Needs Salvaging ${n.lvl}.`, "warn")
      : have(t.c1) < n.a || have(t.c2) < n.b || S.coins < n.coins
        ? toast(`⚙️ You need ${fmt(n.a)} ${ITEMS[t.c1].name}, ${fmt(n.b)} ${ITEMS[t.c2].name} and 🪙${fmt(n.coins)}.`, "warn")
        : (remove(t.c1, n.a),
          remove(t.c2, n.b),
          (S.coins -= n.coins),
          s ? ((S.house ||= {}), ((S.house.shrines ||= {})[t.id] = s)) : (S.museum[t.id] = !0),
          recalc(),
          SFX.play("ach"),
          toast(`⚙️ ${t.name} ${s ? "upgraded to +" + s : "built"}: ${contrapDesc(t, s + 1)}`, "pet", 4e3),
          (UI.force = !0),
          void render());
  },
  !0,
),
  (museumPanel = function () {
    return "";
  }),
  "function" == typeof shrinePanel &&
    (shrinePanel = function () {
      return "";
    }),
  (STATION_ACTIONS.restore = []));
const GADGETS = [
    {
      g: "gather",
      name: "Gatherer's harness",
      emoji: "🎒",
      lvl: 1,
      inp: { metal_scrap: 36, fibre_bundle: 36 },
      desc: "+25% Mining, Woodcutting, Fishing, Hunter & Sailing speed",
      sts: ["mine", "forest", "fish", "hunt", "harbour"],
      mult: 1.25,
    },
    {
      g: "hearth",
      name: "Hearth bellows",
      emoji: "🔥",
      lvl: 10,
      inp: { render_oil: 45, fibre_bundle: 24 },
      desc: "+25% Cooking, Herbalism, Firemaking, Prayer & Glyphcraft speed",
      sts: ["range", "herb", "fire", "altar", "runealtar"],
      mult: 1.25,
    },
    {
      g: "forge",
      name: "Forge regulator",
      emoji: "⚙️",
      lvl: 25,
      inp: { metal_scrap: 60, render_oil: 30 },
      desc: "+25% Smelting, Smithing, Crafting, Fletching & Carpentry speed",
      sts: ["furnace", "anvil", "craft", "fletch", "sawmill", "workbench"],
      mult: 1.25,
    },
    {
      g: "war",
      name: "War whetstone",
      emoji: "🗡️",
      lvl: 40,
      inp: { metal_scrap: 45, gem_dust: 45 },
      desc: "+15% combat damage",
      dmg: 1.15,
    },
    {
      g: "luck",
      name: "Lucky compass",
      emoji: "🧭",
      lvl: 60,
      inp: { gem_dust: 60, arcane_essence: 60 },
      desc: "Rare drops 20% more likely",
      luck: 1.2,
    },
  ],
  GADGET_SEC = 60,
  GADGET_CAP = 120,
  gadgetCost = () => 1 + Math.floor((LV.archaeology || 1) / 25),
  gid = (a) => "gadget_" + a.g;
for (const a of GADGETS) {
  item(gid(a), a.name, 0, {
    emoji: a.emoji,
    cat: "arch",
    kind: "gadget",
    untradeable: !0,
    desc: `${a.desc} while you have any. One is used up every minute.`,
  });
  const e = {
    id: "wk_" + a.g,
    st: "restore",
    name: `${a.emoji} Build ${a.name.toLowerCase()}`,
    lvl: a.lvl,
    xp: 30 + 4 * a.lvl,
    hp: 40 + a.lvl,
    inp: { ...a.inp },
    out: { [gid(a)]: 1 },
    icon: gid(a),
    gadget: a,
  };
  ((ACTIONS[e.id] = e), STATION_ACTIONS.restore.push(e));
}
const gadgetOn = (a) => have(gid(a)) > 0;
function syncGadgetCost() {
  const a = gadgetCost();
  for (const e of GADGETS) {
    const t = ACTIONS["wk_" + e.g];
    for (const s in e.inp) t.inp[s] = e.inp[s] * a;
  }
}
((doYield = ((a) =>
  function (e, t, s, n) {
    if (t?.salv) {
      const a = salvYield(e, t, s, n);
      return (a > 0 && "undefined" != typeof LASTY && (LASTY[e] = GT), a);
    }
    if (t?.gadget) {
      const l = t.gadget,
        o = gadgetOn(l),
        i = 120 - have(gid(l));
      if (i <= 0) return 0;
      const r = a.call(this, e, t, Math.min(s, i), n);
      return (r > 0 && !o && recalc(), r);
    }
    return a.apply(this, arguments);
  })(doYield)),
  (recalc4 = ((a) =>
    function () {
      if ((a(), S?.bank))
        for (const a of GADGETS)
          if (gadgetOn(a)) {
            if (a.sts)
              for (const e of a.sts) (void 0 !== M.rate[e] && (M.rate[e] *= a.mult), void 0 !== M.tap?.[e] && (M.tap[e] *= a.mult));
            (a.dmg && (M.dmg *= a.dmg), a.luck && (M.luck *= a.luck));
          }
    })(recalc4)));
let GAD_T = 0;
tickCore = ((a) =>
  function (e) {
    if ((a(e), (GAD_T += e), GAD_T < 60)) return;
    const t = Math.floor(GAD_T / 60);
    GAD_T -= 60 * t;
    let s = !1;
    for (const a of GADGETS) {
      const e = have(gid(a));
      e > 0 && (remove(gid(a), Math.min(e, t)), have(gid(a)) || (s = !0));
    }
    s && recalc();
  })(tickCore);
const gadgetTime = (a) => fmtTime(60 * have(gid(a)) - GAD_T);
function salvPanel() {
  const a = SALV_KEEP(),
    t = GADGETS.filter(gadgetOn),
    s = "dig" === (UI.station?.archaeology || "dig"),
    n = ACTIONS[S.target?.dig];
  let l = "";
  if (s && n?.salv) {
    const a = salvAll(n.salv).sort((a, e) => e[2] - a[2] || e[1] - a[1]),
      e = a.filter((a) => a[2] > 0).length,
      t = UI.salvAll ? a : a.slice(0, 8);
    l = `<h4 class="salv-h">${esc(n.name)}: what happens to each pile</h4>\n      ${e ? "" : '<div class="salv-idle">⚠️ <b>Idle:</b> nothing to salvage. Every pile this job eats is at or under what you keep, so it makes nothing.</div>'}\n      <div class="salv-rows">${t.map(([a, e, t]) => `<button class="salv-row ${t ? "go" : ""}" data-act="salv-item" data-id="${a}">${itemIcon(a)}<span class="sr-main"><b>${esc(ITEMS[a].name)}</b><small>${fmt(e)} owned · ${salvKeepWhy(a)}</small></span><span class="sr-out">${t ? `♻️ ${fmt(t)}` : '<small class="muted">kept</small>'}</span></button>`).join("") || `<small class="muted">You own nothing this job eats (${n.salv.what}).</small>`}</div>\n      ${a.length > 8 ? `<button class="btn small" data-act="salv-all">${UI.salvAll ? "Show fewer" : `Show all ${a.length}`}</button>` : ""}`;
  }
  return `<div class="panel small salv-panel"><b>♻️ Salvaging</b> <small class="muted">only ever eats the amount above what you keep. Tap any item to set its own keep amount. Locked, favourite, equipped, carried and rare items are never touched.</small>\n    ${s ? `<div class="row-btns">Default keep: ${[100, 1e3, 1e4, 1e5].map((e) => `<button class="btn small ${e === a ? "on" : ""}" data-act="salv-keep" data-v="${e}">${fmt(e)}</button>`).join("")}</div><small class="muted">Items a station is working with right now keep 10× the default unless you set them.</small>` : ""}\n    ${l}\n    <div class="salv-comps">${COMP_IDS.map((a) => `<span class="salv-chip" title="${esc(ITEMS[a].name)}">${itemIcon(a)}<small data-count="${a}">${fmt(have(a))}</small></span>`).join("")}</div>\n    <div class="salv-gad">${t.length ? t.map((a) => `<span class="gad-on">${a.emoji} <b>${a.name}</b> ×${fmt(have(gid(a)))} <small>(${gadgetTime(a)})</small></span>`).join("") : '<small class="muted">No gadgets in the bank: build them at the Workshop.</small>'}</div></div>`;
}
let SSIG = { t: -9, v: "" };
function salvSig() {
  if (Math.abs(GT - SSIG.t) < 2) return SSIG.v;
  const a = ACTIONS[S.target?.dig];
  return (
    (SSIG = {
      t: GT,
      v: a?.salv
        ? salvAll(a.salv)
            .map((a) => (a[2] > 0 ? 1 : 0))
            .join("")
        : "",
    }),
    SSIG.v
  );
}
function salvItemModal(a) {
  const e = S.salvKeep?.[a],
    t = [
      [0, "Salvage all"],
      [100, "100"],
      [1e3, "1,000"],
      [1e4, "10,000"],
      [1e5, "100,000"],
      [-1, "Never salvage"],
    ];
  openModal(
    `<div class="item-modal"><h2>${itemIcon(a)} ${esc(ITEMS[a].name)}</h2><p class="small">You own <b>${fmt(have(a))}</b>. Now: ${salvKeepWhy(a)}.</p><p class="small muted">How many should the Salvage yard always leave?</p>\n    <div class="row-btns wrap">${t.map(([t, s]) => `<button class="btn ${e === t ? "on" : ""}" data-act="salv-set" data-id="${a}" data-v="${t}">${s}</button>`).join("")}</div>\n    <div class="row-btns"><input type="number" min="0" step="1" id="salv-num" placeholder="Other amount" style="width:9em"><button class="btn" data-act="salv-set" data-id="${a}" data-v="num">Set</button></div>\n    <div class="row-btns"><button class="btn ${null == e ? "on" : ""}" data-act="salv-set" data-id="${a}" data-v="def">Use default</button><button class="btn" data-act="close">Done</button></div></div>`,
  );
}
((viewSkill = ((a) =>
  function () {
    let e = a();
    if ("archaeology" !== UI.skill) return e;
    const t = /<div class="list">/g;
    let s,
      n = -1;
    for (; (s = t.exec(e));)
      if (/data-act="target"/.test(e.slice(s.index, s.index + 400))) {
        n = s.index;
        break;
      }
    if (n >= 0) {
      const a = "restore" === (UI.station?.archaeology || "dig");
      let t = 0,
        s = -1;
      const l = /<\/?div\b[^>]*>/g;
      let o;
      for (l.lastIndex = n; (o = l.exec(e));)
        if (((t += "/" === o[0][1] ? -1 : 1), 0 === t)) {
          s = l.lastIndex;
          break;
        }
      (a && s > 0 && (e = e.slice(0, s) + contrapPanel() + e.slice(s)), (e = e.slice(0, n) + salvPanel() + e.slice(n)));
    }
    return (
      (e = e.replace(
        /(data-act="target" data-st="dig" data-id="(sv_[a-z]+)">[\s\S]*?<span class="ar-main">[\s\S]*?<\/small>)/g,
        (a, e, t) => {
          const s = ACTIONS[t]?.salv;
          return s ? `${e}<span class="ar-loot">Eats ${s.what}</span>` : a;
        },
      )),
      (e = e.replace(
        /(data-act="target" data-st="restore" data-id="(wk_[a-z]+)">[\s\S]*?<span class="ar-main">[\s\S]*?<\/small>)/g,
        (a, e, t) => {
          const s = ACTIONS[t]?.gadget;
          return s
            ? `${e}<span class="ar-loot">Each one gives ${s.desc} for 1 minute; one is used up every minute while you have any${gadgetOn(s) ? ` · <b class="y">${fmt(have(gid(s)))} in the bank (${gadgetTime(s)})</b>` : ""}</span>`
            : a;
        },
      )),
      e
    );
  })(viewSkill)),
  (VIEWS.skill = ((a) =>
    function () {
      return rebrand(a());
    })(viewSkill)),
  (viewSig = ((a) =>
    function () {
      return "skill" === UI.view && "archaeology" === UI.skill
        ? a() +
            "|sv" +
            SALV_KEEP() +
            JSON.stringify(S.salvKeep || {}) +
            !!UI.salvAll +
            (S.target?.dig || "") +
            salvSig() +
            GADGETS.map((a) => (gadgetOn(a) ? 1 : 0)).join("") +
            JSON.stringify(S.house?.shrines || {}) +
            CONTRAP.map((a) => (have(a.c1) >= contrapCost(a, contrapLvl(a)).a ? 1 : 0)).join("")
        : a();
    })(viewSig)),
  document.addEventListener(
    "click",
    (a) => {
      const e = a.target.closest('[data-act^="salv-"]');
      if (!e) return;
      const t = e.dataset.act;
      if (["salv-keep", "salv-item", "salv-set", "salv-all"].includes(t)) {
        a.stopImmediatePropagation();
        for (const a in SALV_CACHE) delete SALV_CACHE[a];
        if (((SSIG.t = -9), "salv-keep" === t)) S.settings.salvKeep = +e.dataset.v;
        else if ("salv-all" === t) UI.salvAll = !UI.salvAll;
        else {
          if ("salv-item" === t) return salvItemModal(e.dataset.id);
          {
            const a = e.dataset.id,
              t = e.dataset.v;
            if (((S.salvKeep ||= {}), "def" === t)) delete S.salvKeep[a];
            else if ("num" === t) {
              const e = Math.floor(+$("#salv-num")?.value);
              if (!(e >= 0)) return toast("Type an amount first.", "warn");
              S.salvKeep[a] = e;
            } else S.salvKeep[a] = +t;
            salvItemModal(a);
          }
        }
        ((UI.force = !0), render());
      }
    },
    !0,
  ));
const _actInfo77 = actInfo;
function migrateSalv() {
  const a = S.target || {};
  if (
    (a.dig && !ACTIONS[a.dig]?.salv && (a.dig = "sv_scrap"),
    a.restore && !STATION_ACTIONS.restore.some((e) => e.id === a.restore) && (a.restore = "wk_gather"),
    S.gadgets)
  ) {
    for (const a of GADGETS) {
      const e = Math.ceil((S.gadgets[a.g] || 0) / 60);
      e > 0 && add(gid(a), Math.min(120, e));
    }
    delete S.gadgets;
  }
}
actInfo = function (a) {
  _actInfo77(a);
  const e = ACTIONS[a],
    t = $("#modal .act-info");
  if (!t || (!e?.salv && !e?.gadget)) return;
  const s = e.salv,
    n = e.gadget;
  t.insertAdjacentHTML(
    "beforeend",
    s
      ? `<h3>How salvaging works</h3><p class="small">Eats ${s.what}, biggest pile first, only the amount above what you keep (tap items on the Salvage yard to set each one). With nothing spare it stands idle. Each job breaks down about 🪙${fmt(salvLoad())} worth and gives ${itemIcon(s.comp)} ${ITEMS[s.comp].name}: more for pricier junk. About 1 job in 15 turns up a damaged artefact for the Workshop.</p>`
      : `<h3>Gadget</h3><p class="small">Builds a ${n.name} into your bank. While you have any: ${n.desc}. One is used up every minute (stock up to 120, 8 hours). Costs grow every 25 Salvaging levels.</p>`,
  );
};
let SALV_LV = 0;
tickCore = ((a) =>
  function (e) {
    (a(e), (LV.archaeology || 1) !== SALV_LV && ((SALV_LV = LV.archaeology || 1), syncGadgetCost()));
  })(tickCore);
const css77 = document.createElement("style");
function boot77() {
  (boot76(), migrateSalv(), syncGadgetCost(), recalc(), (UI.force = !0), render());
}
((css77.textContent =
  ".salv-panel .row-btns{margin:6px 0;gap:4px;align-items:center}.salv-panel .btn.on{outline:2px solid var(--gold,#e8c060)}\n.salv-next,.salv-comps,.salv-gad{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px}\n.salv-chip{display:inline-flex;align-items:center;gap:2px}.salv-chip small{font-variant-numeric:tabular-nums}\n.salv-h{margin:8px 0 4px}.salv-idle{background:rgba(232,120,60,.15);border-radius:8px;padding:6px 8px;margin:4px 0}.salv-rows{display:flex;flex-direction:column;gap:4px}.salv-row{display:flex;align-items:center;gap:8px;text-align:left;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:5px 8px;color:inherit;font:inherit}.salv-row.go{border-color:rgba(120,200,120,.35)}.sr-main{flex:1;display:flex;flex-direction:column;min-width:0}.sr-main small{opacity:.75}.sr-out{font-variant-numeric:tabular-nums;white-space:nowrap}.row-btns.wrap{flex-wrap:wrap}\n.gad-on{background:rgba(232,192,96,.12);border-radius:8px;padding:2px 6px}\n.fish-cnt{display:inline-flex;align-items:center;gap:1px;margin-right:4px}.fish-cnt small{font-variant-numeric:tabular-nums;opacity:.85}"),
  document.head.appendChild(css77));
//# sourceURL=ext77.js
