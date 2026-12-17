"use strict";
function workerCap() {
  return lifeAsc() < 1 && !tcount() && !apoCount() ? 10 : 25 + Math.floor(capAsc(S.asc?.count || 0) / 2) + 25 * tcount() + 100 * apoCount();
}
const workerEff = () => Math.min(1, 0.7 + 0.1 * Math.min(3, lifeAsc() + 3 * tcount() + 3 * apoCount()));
((hire = ((e) =>
  function (t, a) {
    const s = workerCap(),
      o = s - (S.workers[t] || 0);
    if (o <= 0) return toast(`👷 ${STATIONS[t].name} is full (${s} workers). Ascend or Transcend to raise the cap.`, "warn", 4e3);
    if ("max" === a) {
      for (a = 0; a < o && hireCost(t, a + 1) <= S.coins;) a++;
      a || (a = 1);
    }
    return e(t, Math.min(a, o));
  })(hire)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S?.asc)) return;
      const t = workerEff();
      for (const e of STATION_ORDER) M.rate[e] *= t;
      M.workerEff = t;
    })(recalc4)),
  (viewSkill = ((e) =>
    function () {
      const t = e();
      if ("sailing" === UI.skill || COMBAT_SKILLS.includes(UI.skill)) return t;
      const a = `<div class="panel small muted worker-note">👷 Worker cap <b>${workerCap()}</b> per station · efficiency <b>${Math.round(100 * workerEff())}%</b> <span>(both rise with ascensions and Transcendence)</span></div>`;
      return t.replace('<div class="list">', a + '<div class="list">');
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)));
let TAPPING = !1;
for (const e of Object.values(ACTIONS)) e.crate && ((e.crateDef = e.crate), delete e.crate);
((tapStation = ((e) =>
  function (...t) {
    TAPPING = !0;
    try {
      return e(...t);
    } finally {
      TAPPING = !1;
    }
  })(tapStation)),
  (doYield = ((e) =>
    function (t, a, s, n) {
      const o = e(t, a, s, n);
      if (o > 0 && a.crateDef && TAPPING) {
        const e = rollCount(o, a.crateDef[1] * M.luck);
        e && (add(a.crateDef[0], e), toast(`📦 You earn ${e > 1 ? e + " × " : "a "}${ITEMS[a.crateDef[0]].name}!`, "rare"));
      }
      return o;
    })(doYield)));
for (const e in SOURCES) SOURCES[e] = SOURCES[e].map((e) => (/crate|pouch|cache|pool/i.test(e), e));
for (const e of Object.values(CRATES))
  (e.loot || []).forEach((e) => {
    "coins" === e[0] && ((e[1] = Math.round(e[1] / 2)), (e[2] = Math.round(e[2] / 2)));
  });
const MSG_LOG = [],
  FEED_BUF = { lvlup: [], rare: [] };
let feedFlushT = null;
function flushFeed() {
  feedFlushT = null;
  for (const e of ["lvlup", "rare"]) {
    const t = FEED_BUF[e];
    if (!t.length) continue;
    const a = t[0],
      s = t.length - 1;
    (toastRaw(s ? `${a} <small class="muted">+${s} more · see Messages</small>` : a, e, s ? 4500 : 3500), (FEED_BUF[e] = []));
  }
}
const toastRaw = toast;
function viewMsgLog() {
  const e = UI.logF || "all",
    t = { all: null, lvl: "lvlup", loot: "rare", pet: "pet", warn: "warn" }[e],
    a =
      MSG_LOG.filter((e) => !t || e.cls === t)
        .slice(0, 150)
        .map(
          (e) =>
            `<div class="log-row ${e.cls}"><small class="muted">${new Date(e.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small> <span>${e.html}</span></div>`,
        )
        .join("") || '<p class="muted pad">No messages yet.</p>';
  return (
    subHead("📜 Messages", "menu") +
    `<div class="tabs">${[
      ["all", "All"],
      ["lvl", "🎉 Levels"],
      ["loot", "✨ Loot"],
      ["pet", "🐾 Pets & rares"],
      ["warn", "⚠️ Warnings"],
    ]
      .map(([t, a]) => `<button class="tab ${e === t ? "on" : ""}" data-act="log-f" data-id="${t}">${a}</button>`)
      .join("")}</div><div class="panel msg-log">${a}</div>`
  );
}
((toast = function (e, t = "", a) {
  if (!OFF)
    return (
      MSG_LOG.unshift({ html: rebrand(String(e)), cls: t, t: Date.now() }),
      MSG_LOG.length > 300 && MSG_LOG.pop(),
      ("lvlup" !== t && "rare" !== t) || LOOT_MUTE
        ? toastRaw(e, t, "pet" === t ? Math.max(a || 0, 12e3) : a)
        : (FEED_BUF[t].push(e), void (feedFlushT || (feedFlushT = setTimeout(flushFeed, 1500))))
    );
}),
  (VIEWS.msglog = () => viewMsgLog()),
  "undefined" != typeof HUB_VIEWS && HUB_VIEWS.push("msglog"),
  (viewMenu = ((e) =>
    function () {
      return e().replace(
        '<div class="panel',
        '<div class="panel row-between"><div><b>📜 Messages</b><br><small class="muted">Everything the feed showed, including drops that flew past</small></div><button class="btn" data-nav="msglog">Open</button></div><div class="panel',
      );
    })(viewMenu)),
  (VIEWS.menu = ((e) =>
    function () {
      return rebrand(e());
    })(viewMenu)));
const SHRINES = DIGSITES.map((e) => {
    const t = ACTIONS["d_" + e.id],
      a = t && Object.keys(t.out)[0],
      s = (STATION_ACTIONS.restore || []).filter((e) => a && e.inp[a]).map((e) => Object.keys(e.out)[0]);
    return a ? { id: e.id, name: rebrand(e.name || cap1(e.id)), mat: a, arts: s, buff: e.buff, lvl: t.lvl } : null;
  }).filter(Boolean),
  shrineLvl = (e) => S.house?.shrines?.[e] || 0,
  shrineCost = (e, t) => ({
    mat: Math.round(60 * Math.pow(4, t)),
    art: t + 1,
    coins: Math.round(5e3 * Math.pow(12, t) * (1 + e.lvl / 20)),
  }),
  shrineGain = (e, t) => {
    const a = e.buff;
    return "grow" === a.type ? 1 - Math.min(0.7, 0.5 * (1 - a.mult) * t) : 1 + 0.5 * (a.mult - 1) * t;
  },
  artsHave = (e) => e.arts.reduce((e, t) => e + have(t), 0);
function shrinePanel() {
  return `<div class="panel"><h3>⛩️ Shrines <small class="muted">· built from Archaeology finds, kept through ascension</small></h3><div class="list">${SHRINES.map(
    (e) => {
      const t = shrineLvl(e.id),
        a = t >= 5,
        s = shrineCost(e, t),
        n = have(e.mat) >= s.mat && artsHave(e) >= s.art && S.coins >= s.coins,
        o = LV.archaeology < e.lvl,
        r = t ? e.buff.desc.replace(/\d+%/, (a) => Math.round(100 * Math.abs(shrineGain(e, t) - 1)) + "%") : "Not built";
      return `<div class="upg ${t ? "got" : ""} ${o ? "locked" : ""}"><div class="upg-icon">${itemIcon(e.mat)}</div><div class="upg-main"><b>Shrine of the ${e.name} ${t}/5</b><small>${r}</small>\n      ${a ? "" : `<small><span class="${have(e.mat) >= s.mat ? "" : "cb-red"}">${fmt(s.mat)} ${ITEMS[e.mat].name.toLowerCase()}</span> · <span class="${artsHave(e) >= s.art ? "" : "cb-red"}">${s.art} restored artefact${s.art > 1 ? "s" : ""} from this site</span> · 🪙${fmt(s.coins)}</small>`}</div>\n      ${a ? '<span class="y">MAX</span>' : o ? `<span class="muted">Arch ${e.lvl}</span>` : `<button class="btn ${n ? "" : "poor"}" data-act="shrine" data-id="${e.id}">Build</button>`}</div>`;
    },
  ).join("")}</div></div>`;
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S?.house?.shrines))
      for (const e of SHRINES) {
        const t = shrineLvl(e.id);
        if (!t) continue;
        const a = shrineGain(e, t),
          s = e.buff;
        if ("station" === s.type && void 0 !== M.rate[s.st]) ((M.rate[s.st] *= a), (M.tap[s.st] *= a));
        else if ("stations" === s.type) for (const e of s.sts) void 0 !== M.rate[e] && ((M.rate[e] *= a), (M.tap[e] *= a));
        else
          "grow" === s.type
            ? (M.grow *= a)
            : "sell" === s.type
              ? (M.sell *= a)
              : "damage" === s.type
                ? (M.dmg *= a)
                : "xp" === s.type
                  ? (M.xp *= a)
                  : "luck" === s.type && (M.luck *= a);
      }
  })(recalc4)),
  (viewHouse = ((e) =>
    function () {
      return e() + shrinePanel();
    })(viewHouse)),
  (VIEWS.house = ((e) =>
    function () {
      return rebrand(e());
    })(viewHouse)));
for (const e of SHRINES)
  ((SOURCES[e.mat] ||= []).push(`Builds the Shrine of the ${e.name} (House)`),
    e.arts.forEach((t) => (SOURCES[t] ||= []).push(`Offer at the Shrine of the ${e.name} (House)`)));
[
  {
    id: "goose",
    name: "Goose",
    icon: "🪿",
    lvl: 2,
    hp: 6,
    atk: 1,
    def: 1,
    mh: 1,
    drops: [
      ["bones", 1, 1, 1],
      ["feather", 1, 15, 40],
      ["raw_chicken", 0.5, 1, 1],
    ],
  },
  {
    id: "imp",
    name: "Imp",
    icon: "😈",
    lvl: 4,
    hp: 10,
    atk: 3,
    def: 2,
    mh: 1,
    coins: [2, 20],
    drops: [
      ["eye_of_newt", 0.5, 1, 3],
      ["vial_of_water", 0.4, 2, 6],
      ["bowstring", 0.2, 1, 3],
      ["ashes", 0.5, 1, 2],
    ],
  },
  {
    id: "giant_frog",
    name: "Giant frog",
    icon: "🐸",
    lvl: 7,
    hp: 16,
    atk: 5,
    def: 4,
    mh: 2,
    drops: [
      ["big_bones", 1, 1, 1],
      ["eye_of_newt", 1, 2, 5],
      ["raw_trout", 0.3, 1, 2],
    ],
  },
  {
    id: "scarecrow",
    name: "Scarecrow",
    icon: "🎃",
    lvl: 9,
    hp: 18,
    atk: 6,
    def: 6,
    mh: 2,
    drops: [
      ["flax", 1, 4, 12],
      ["potato_seed", 0.3, 2, 5],
      ["cabbage_seed", 0.2, 1, 3],
      ["limpwurt_seed", 0.05, 1, 1],
    ],
  },
  {
    id: "boar",
    name: "Wild boar",
    icon: "🐗",
    lvl: 11,
    hp: 24,
    atk: 8,
    def: 7,
    mh: 3,
    drops: [
      ["bones", 1, 1, 1],
      ["cowhide", 1, 1, 2],
      ["raw_beef", 1, 1, 2],
      ["leather", 0.2, 1, 2],
    ],
  },
  {
    id: "druid",
    name: "Druid",
    icon: "🧙",
    lvl: 15,
    hp: 30,
    atk: 10,
    def: 9,
    mh: 3,
    coins: [5, 40],
    drops: [
      ["bones", 1, 1, 1],
      ["ghostsage", 0.3, 1, 2],
      ["embercress", 0.2, 1, 2],
      ["limpwurt_root", 0.15, 1, 1],
      ["white_berries", 0.08, 1, 1],
      ["ghostsage_seed", 0.1, 1, 2],
    ],
  },
].forEach((e) => {
  if (MONSTER_BY_ID[e.id]) return;
  ((e.drops = e.drops.filter(([e]) => ITEMS[e])), Object.assign(e, { spd: 2.4, area: "overworld" }));
  let t = MONSTERS.length;
  for (let a = MONSTERS.length - 1; a >= 0; a--)
    if ("overworld" === MONSTERS[a].area && MONSTERS[a].lvl <= e.lvl) {
      t = a + 1;
      break;
    }
  (MONSTERS.splice(t, 0, e),
    (MONSTER_BY_ID[e.id] = e),
    e.drops.forEach(([t]) => (SOURCES[t] ||= []).push(`Drop: ${e.name} (level ${e.lvl})`)));
});
const FIGHT_XP = 5;
let FIGHT_HIT = !1;
function boot24() {
  (boot23(), (S.house ||= {}), recalc(), (UI.force = !0), render());
}
((playerAttack = ((e) =>
  function (...t) {
    FIGHT_HIT = !0;
    try {
      return e(...t);
    } finally {
      FIGHT_HIT = !1;
    }
  })(playerAttack)),
  (gainXP = ((e) =>
    function (t, a) {
      return e(t, FIGHT_HIT && COMBAT_SKILLS.includes(t) ? 5 * a : a);
    })(gainXP)),
  (maxHit = ((e) =>
    function (t, a = curMon()) {
      const s = e(t, a),
        n = "function" == typeof combatLevel ? combatLevel() : 1;
      return a && !a.boss && n > 2 * a.lvl ? Math.max(s, Math.ceil(a.hp / 2)) : s;
    })(maxHit)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset.act;
      if (["shrine", "log-f"].includes(a)) {
        if ((e.stopImmediatePropagation(), "log-f" === a)) UI.logF = t.dataset.id;
        else {
          const e = SHRINES.find((e) => e.id === t.dataset.id),
            a = shrineLvl(e.id),
            s = shrineCost(e, a);
          if (a >= 5) return;
          if (have(e.mat) < s.mat || artsHave(e) < s.art || S.coins < s.coins)
            toast(
              `You need ${fmt(s.mat)} ${ITEMS[e.mat].name}, ${s.art} restored artefact${s.art > 1 ? "s" : ""} from this site and 🪙${fmt(s.coins)}.`,
              "warn",
            );
          else {
            (remove(e.mat, s.mat), (S.coins -= s.coins));
            let t = s.art;
            for (const a of e.arts) {
              const e = Math.min(t, have(a));
              e && (remove(a, e), (t -= e));
            }
            (((S.house.shrines ||= {})[e.id] = a + 1),
              recalc(),
              SFX.play("ach"),
              toast(`⛩️ Shrine of the ${e.name} → level ${a + 1}`, "pet"));
          }
        }
        ((UI.force = !0), render(), liveUpdate());
      }
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return "msglog" === UI.view
        ? e() + MSG_LOG.length + (UI.logF || "")
        : "house" === UI.view
          ? e() + JSON.stringify(S.house?.shrines || {})
          : e();
    })(viewSig)));
//# sourceURL=ext24.js
