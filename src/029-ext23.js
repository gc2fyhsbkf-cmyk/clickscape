"use strict";
const SIG = { base: 6, exp: 0.3, powDiv: 1e3, powE: { prod: 0.8, xp: 0.77, cxp: 0.8 }, essDiv: 5 },
  TPOW = { prod: 1.4, xp: 1.25, cxp: 1.4 },
  APOW = { prod: 8, xp: 5, cxp: 8 },
  TRANS_T = { base: 4e4, growth: 40 },
  APO_T = { base: 150, growth: 8 };
for (const s of [PW, PWT, PWT2]) for (const e of ["prod", "xp", "cxp", "money"]) s[e] = 1;
{
  let s = 0;
  for (let e = 1; e < 2e3; e++)
    ((s += Math.floor(e + 300 * Math.pow(2, e / 7))), e + 1 >= XP_TABLE.length && (XP_TABLE[e + 1] = Math.floor(s / 4)));
}
const apoCount = () => S?.apo?.count || 0,
  capAsc = (s) => Math.round(90 * Math.log10(1 + s / 2.5)),
  capTrans = (s) => (s <= 10 ? 30 * s : Math.round(300 + 150 * Math.log10(s / 10)));
capBonus = function () {
  S;
  const e = tcount(),
    a = S?.trans?.perks?.caps || 0;
  return Math.min(1879, capTrans(e) + 5 * a + 60 * apoCount() + 60 * (S?.apo?.perks?.heavens || 0));
};
const ASC_F = { f0: 0.55, td: 0.08, step: 0.035, max: 0.92 },
  ascFrac = (s) => Math.min(ASC_F.max, ASC_F.f0 + ASC_F.td * tcount() + ASC_F.step * s);
ascReqCalc = function () {
  const s = SKILL_ORDER.reduce((s, e) => s + (MAX_LVL[e] || 99), 0),
    e = S?.trans?.perks?.pantheon || 0;
  return Math.round(s * ascFrac(S.asc?.count || 0) * (1 - 0.05 * e));
};
const sigils = () => S.asc.points || 0;
function sigilGain() {
  const s = S.stats.xpRun || 0,
    e = S.apo?.perks || {},
    a =
      SIG.base *
      Math.pow(Math.max(1, s / 1e6), SIG.exp) *
      (1 + 0.1 * (S.asc.count || 0)) *
      Math.pow(3, e.sigil || 0) *
      (1 + ("function" == typeof offerBonus ? offerBonus() : 0)) *
      (1 + 0.15 * ("function" == typeof bountiesDone ? bountiesDone() : 0));
  return Math.floor(a);
}
const sigilPow = (s) => Math.pow(1 + sigils() / SIG.powDiv, SIG.powE[s]);
function tierPow(s) {
  const e = S.apo?.perks || {};
  return sigilPow(s) * Math.pow(TPOW[s], tcount()) * Math.pow(APOW[s], apoCount()) * Math.pow(2, e.omni || 0);
}
((recalc4 = ((s) =>
  function () {
    if ((s(), !S?.asc)) return;
    const e = tierPow("prod");
    for (const s of STATION_ORDER) ((M.rate[s] *= e), (M.tap[s] *= e));
    ((M.xp *= tierPow("xp")), (M.cxp *= tierPow("cxp")), (M.depthPow = e), (M.rate.harbour = 0), (M.tap.harbour = 0));
  })(recalc4)),
  (ascend = ((s) =>
    function () {
      const e = S,
        a = S.asc.count,
        t = sigils(),
        n = sigilGain(),
        o = S.stats.runStart || S.lifetime.runStart || now();
      if ((s(), S === e || S.asc.count === a)) return;
      ((S.asc.points = t + n), (S.apo = e.apo), (S.auto = e.auto));
      {
        const s = S.asc.essence - (e.asc.essence || 0);
        s > 0 && (S.asc.essence = (e.asc.essence || 0) + Math.max(1, Math.floor(s / SIG.essDiv)));
      }
      const i = S.lifetime;
      i.ascs = (i.ascs || 0) + 1;
      const c = Math.max(30, (now() - o) / 1e3),
        r = (S.engine ||= {});
      ((!r.best || n / c > r.best) && (r.best = n / c), (r.lastGain = n), (S.stats.runStart = now()), recalc());
    })(ascend)));
const engineLvl = () => S.trans?.perks?.engine || 0;
function engineRate() {
  const s = engineLvl();
  return s && S.engine?.best ? 0.02 * S.engine.best * Math.pow(3, s - 1) * Math.pow(10, S.apo?.perks?.engine || 0) : 0;
}
let engAcc = 0,
  autoT = 0;
function automationTick() {
  const s = S.trans?.perks || {},
    e = (S.auto ||= {}),
    a = totalLevel() >= 0.9 * ascReqTotal();
  if (s.foreman && !1 !== e.hire && !a) {
    let s = 0;
    for (; s++ < 50;) {
      let s = null,
        e = 1 / 0;
      for (const a of STATION_ORDER) {
        if ("harbour" === a || LV[STATIONS[a].skill] < (STATION_ACTIONS[a][0]?.lvl || 1)) continue;
        const t = hireCost(a, 1);
        t < e && ((e = t), (s = a));
      }
      if (!s || e > 0.3 * S.coins) break;
      hire(s, 1);
    }
  }
  if (s.quartermaster && !1 !== e.upg) {
    let s = 0;
    for (; s++ < 30;) {
      const s = UPGRADES.filter((s) => !has(s.id) && upgUnlocked(s) && canAffordUpg(s)).sort((s, e) => s.cost - e.cost)[0];
      if (!s || s.cost > 0.5 * S.coins) break;
      buyUpgrade(s.id);
    }
  }
  if (s.autoasc && !1 !== e.asc && !OFF_BLOCK() && totalLevel() >= ascReqTotal() && sigilGain() >= 1) {
    let s = "function" != typeof tributeOk || tributeOk();
    if (!s && S.tribute && "function" == typeof tributeCoins) {
      const e = tributeCoins() * (S.tribute.offer || 1);
      if (S.coins >= 3 * e) {
        S.coins -= 2 * e;
        for (const [s, e] of S.tribute.items) {
          const a = e - tribHave(s);
          a > 0 && add(s, a);
        }
        s = tributeOk();
      }
    }
    s && (ascend(), closeModal(), OFF || toast(`🌀 Auto-ascended (${fmt(S.asc.count)})`, "rare", 2500));
  }
  S.apo?.perks?.autotrans && !1 !== e.trans && shardGain() > 0 && transcend2(!0);
}
tickCore = ((s) =>
  function (e) {
    s(e);
    const a = engineRate();
    if (a > 0 && ((engAcc += a * e), engAcc >= 1)) {
      const s = Math.floor(engAcc);
      ((S.asc.points = sigils() + s), (engAcc -= s), (S.engine.made = (S.engine.made || 0) + s));
    }
    ((autoT += e), autoT >= 5 && ((autoT = 0), automationTick()));
    const t = S.apo?.perks?.shardengine || 0;
    if (t && S.trans?.lastGain && ((S.trans.shAcc = (S.trans.shAcc || 0) + 0.002 * S.trans.lastGain * t * e), S.trans.shAcc >= 1)) {
      const s = Math.floor(S.trans.shAcc);
      ((S.trans.shards += s), (S.trans.earned = (S.trans.earned || 0) + s), (S.trans.shAcc -= s));
    }
  })(tickCore);
const OFF_BLOCK = () => !!S.chal?.id && !S.chal.failed,
  lifeAsc = () => S.lifetime.ascs || 0,
  UNLOCKS = { ge: 1, academy: 1 },
  unlocked = (s) =>
    "autosupply" === s ? !(!S.trans?.perks?.supply && !apoCount()) : tcount() > 0 || apoCount() > 0 || lifeAsc() >= UNLOCKS[s];
((go = ((s) =>
  function (e, ...a) {
    const t = "ge" === e ? "ge" : "academy" === e ? "academy" : null;
    return t && !unlocked(t)
      ? toast(
          `🔒 ${"ge" === t ? "The Trading Post" : "The Combat academy"} opens after ${UNLOCKS[t]} ascension${UNLOCKS[t] > 1 ? "s" : ""}.`,
          "warn",
          4e3,
        )
      : s(e, ...a);
  })(go)),
  (openItemModal = ((s) =>
    function (e, a) {
      (s(e, a), unlocked("ge") || document.querySelectorAll('#modal [data-act="ge-x"]').forEach((s) => s.remove()));
    })(openItemModal)),
  (autoSupplyTick = ((s) =>
    function () {
      unlocked("autosupply") && s();
    })(autoSupplyTick)),
  (academyTick = ((s) =>
    function (e) {
      unlocked("academy") && s(e);
    })(academyTick)),
  (viewSkill = ((s) =>
    function () {
      const e = s();
      return unlocked("autosupply")
        ? e
        : e.replace(
            /<div class="panel autosup[\s\S]*?<\/button><\/div>/,
            '<div class="panel small muted">🔒 Auto-supply is a Pantheon perk (unlocked with divine shards after your first Transcendence).</div>',
          );
    })(viewSkill)),
  (VIEWS.skill = ((s) =>
    function () {
      return rebrand(s());
    })(viewSkill)),
  (tributeCoinsCalc = function () {
    return Math.max(75e4, Math.round(0.1 * (S.stats.earned || 0)));
  }),
  (transCostCalc = function () {
    return Math.max(5e6, Math.round(0.5 * (S.stats.earned || 0)));
  }));
const transTarget = () => Math.max(3, Math.round((10 + 5 * tcount()) / Math.pow(2, S.apo?.perks?.heavens || 0))),
  ascThisTD = () => S.asc?.count || 0,
  shardGain = () => {
    const s = ascThisTD(),
      e = transTarget();
    return s < e ? 0 : Math.floor(5 * (1 + 0.2 * (s - e)) * (1 + 0.25 * tcount()) * Math.pow(2, S.apo?.perks?.sigil || 0));
  };
function transcend2(s) {
  const e = shardGain();
  if (!e)
    return void (
      s || toast(`You need ${fmt(transTarget())} ascensions this Transcendence to transcend (you have ${fmt(ascThisTD())}).`, "warn")
    );
  if (S.coins < transCost())
    return void (s || (closeModal(), toast(`✴️ Transcending needs an offering of 🪙${fmt(transCost())}.`, "warn", 6e3)));
  const a = S,
    t = a.trans || { count: 0, shards: 0, perks: {} };
  (t.count++, (t.shards += e), (t.earned = (t.earned || 0) + e), (t.lastGain = e), (t.best = Math.max(t.best || 0, e)));
  const n = {},
    o = [0, 0.25, 0.5, 1][t.perks.memory || 0];
  for (const s in a.asc.perks || {}) n[s] = Math.floor(a.asc.perks[s] * o);
  const i = {
    museum: a.museum,
    pets: a.pets,
    asc: { points: 0, count: 0, essence: 0, perks: n },
    lifetime: a.lifetime,
    settings: a.settings,
    clog: a.clog,
    ach: a.ach,
    ge: a.ge,
    loadouts: a.loadouts,
    cosmetic: a.cosmetic,
    locked: a.locked,
  };
  ((S = newState(i)),
    (S.trans = t),
    (S.apo = a.apo),
    (S.auto = a.auto),
    (S.autosell = a.autosell),
    (S.sboost = a.sboost || {}),
    (S.quests = {}),
    (S.diary = {}),
    (S.engine = { best: 0.02 * (a.engine?.best || 0) }));
  for (const s in a.bank) SEASON_KEEP.has(s) && add(s, a.bank[s]);
  (t.perks.estate
    ? ((S.house = a.house || {}), (S.guild = a.guild || 0), (S.academy = { t: {}, grounds: a.academy?.grounds || 0, on: !0 }))
    : ((S.house = {}), (S.guild = 0), (S.academy = { t: {}, grounds: 0, on: !0 })),
    (S.coins = [25, 1e6, 2e7, 5e8][t.perks.midas || 0]),
    (S.unlocks = {}),
    (S.raids = {}),
    (S.well = {}),
    (S.clues = { active: null, done: a.clues?.done || {} }),
    (S.ship = a.ship),
    (S.stats.runStart = now()),
    ensureTargets(),
    applyCaps(),
    refreshLevels(),
    recalc(),
    save(),
    s
      ? OFF || toast(`✴️ Auto-transcended (+${fmt(e)} shards)`, "rare", 3e3)
      : (closeModal(),
        go("transcend"),
        burst(),
        SFX.play("pet"),
        openModal(
          `<div class="item-modal"><h2>✴️ Transcendence ${fmt(t.count)}!</h2><p>Everything returns to dust… except you. You gain <b class="y">${fmt(e)}</b> divine shards (${fmt(t.shards)} to spend).</p><p class="small">Your next Transcendence needs <b>${fmt(transTarget())}</b> ascensions. Level caps rose by +${capTrans(t.count) - capTrans(t.count - 1)}. Each ascension past the requirement adds +20% shards.</p><button class="btn big" data-act="close">Begin again</button></div>`,
        )));
}
([
  {
    id: "supply",
    icon: "🛒",
    name: "Supply line",
    max: 1,
    cost: () => 2,
    desc: () => "Unlocks auto-supply: skills top up cheap basic ingredients (never herbs or crops)",
    keep: !0,
  },
  {
    id: "autoasc",
    icon: "🔁",
    name: "Auto-ascend",
    max: 1,
    cost: () => 2,
    desc: () => "Ascends for you whenever the requirement is met (pays triple coins if tribute materials are missing)",
    keep: !0,
  },
  {
    id: "engine",
    icon: "⚙️",
    name: "Echo engine",
    max: 6,
    cost: (s) => 2 + 2 * s,
    desc: (s) => `Passively makes sigils: ${fmtD(2 * Math.pow(3, s - 1))}% of your best sigils-per-second run`,
    keep: !0,
  },
  {
    id: "foreman",
    icon: "👷",
    name: "Foreman",
    max: 1,
    cost: () => 1,
    desc: () => "Automatically hires workers (up to 30% of your coins at a time)",
    keep: !0,
  },
  { id: "quartermaster", icon: "📦", name: "Quartermaster", max: 1, cost: () => 2, desc: () => "Automatically buys upgrades", keep: !0 },
  { id: "charter", icon: "🎓", name: "Academy charter", max: 5, cost: (s) => 1 + s, desc: (s) => `Academy trainers give ${1 + s}× XP` },
  {
    id: "licence",
    icon: "📈",
    name: "Trading licence",
    max: 2,
    cost: (s) => 2 + s,
    desc: (s) => `Trading Post markets are ${1 === s ? "2" : "4"}× deeper before prices drop`,
  },
].forEach((s) => {
  TRANS_PERKS.some((e) => e.id === s.id) || TRANS_PERKS.push(s);
}),
  (mktDepthCoins = ((s) =>
    function () {
      return s() * [1, 2, 4][S.trans?.perks?.licence || 0];
    })(mktDepthCoins)),
  (transcend = function () {
    transcend2(!1);
  }),
  (viewTranscend = function () {
    const s = S.trans || { count: 0, shards: 0, perks: {} },
      e = ascThisTD(),
      a = transTarget(),
      t = e >= a,
      n = Math.min(100, (100 * e) / a);
    return (
      subHead("✴️ Transcendence", "ascension") +
      `<div class="panel glow"><p>Transcending resets <b>everything</b>: levels, items, coins, ascensions, sigils, essence, house, quests and diaries, and it is the only way to raise your level caps. You keep pets, the collection log, achievements, the museum, your ship and the Pantheon.</p>\n      <div class="stats"><div>Transcendences</div><b>${fmt(s.count)}</b><div>Divine shards</div><b class="y">${fmt(s.shards)}</b><div>Ascensions this Transcendence</div><b>${fmt(e)} / ${fmt(a)}</b><div>Next level caps</div><b>+${capTrans(s.count + 1) - capTrans(s.count)}</b></div>\n      <div class="voy-bar"><div class="voy-fill" style="width:${n}%"></div></div>\n      <button class="btn big ${t ? "danger" : "disabled"}" data-act="trans2">${t ? `Transcend for ${fmt(shardGain())} shards…` : `Needs ${fmt(a)} ascensions`}</button>\n      <p class="small muted">Each ascension past the requirement adds +20% shards.</p></div>\n    <div class="panel"><h3>✴️ The Pantheon <small class="muted">· kept through Transcendence</small></h3>\n      ${TRANS_PERKS.map(
        (e) => {
          const a = s.perks[e.id] || 0,
            t = a >= e.max;
          return `<div class="upg ${a ? "got" : ""}"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} ${a}/${e.max}</b><small>${e.desc(Math.max(1, a))}</small></div>\n        ${t ? '<span class="y">MAX</span>' : `<button class="btn ${s.shards < e.cost(a) ? "poor" : ""}" data-act="tperk" data-id="${e.id}">${e.cost(a)} ✴️</button>`}</div>`;
        },
      ).join("")}</div>\n    ${apoPanel()}`
    );
  }),
  (VIEWS.transcend = ((s) =>
    function () {
      return rebrand(s());
    })(viewTranscend)));
const apoTarget = () => Math.round(APO_T.base * Math.pow(APO_T.growth, apoCount())),
  APO_TD = 20,
  divGain = () => {
    const s = S.trans?.earned || 0,
      e = apoTarget();
    return s < e || tcount() < APO_TD ? 0 : Math.floor(2 * Math.pow(s / e, 0.4) * (1 + 0.3 * apoCount()));
  },
  APO_PERKS = [
    {
      id: "omni",
      icon: "☀️",
      name: "Omnipotence",
      max: 20,
      cost: (s) => 1 + s,
      desc: (s) => `All production & XP ×${fmt(Math.pow(2, s))}`,
    },
    { id: "engine", icon: "⚙️", name: "Eternal engine", max: 10, cost: (s) => 1 + s, desc: (s) => `Echo engine ×${fmt(Math.pow(10, s))}` },
    {
      id: "sigil",
      icon: "🔆",
      name: "Radiance",
      max: 10,
      cost: (s) => 1 + s,
      desc: (s) => `Sigil gains ×${fmt(Math.pow(3, s))}, shard gains ×${fmt(Math.pow(2, s))}`,
    },
    {
      id: "heavens",
      icon: "🌌",
      name: "Open heavens",
      max: 5,
      cost: (s) => 2 + 2 * s,
      desc: (s) => `Level caps +${60 * s}, Transcendence target ÷${Math.pow(2, s)}`,
    },
    {
      id: "autotrans",
      icon: "🔄",
      name: "Auto-transcend",
      max: 1,
      cost: () => 3,
      desc: () => "Transcends for you whenever the sigil target is met",
    },
    {
      id: "shardengine",
      icon: "💠",
      name: "Shard engine",
      max: 5,
      cost: (s) => 2 + s,
      desc: (s) => `Passively makes ${fmtD(0.2 * s)}% of your last Transcendence's shards every second`,
    },
  ],
  apoPerk = (s) => S.apo?.perks?.[s] || 0;
function apotheosis() {
  const s = divGain();
  if (!s) return toast(`Apotheosis needs ${APO_TD} Transcendences and ${fmt(apoTarget())} shards earned this Apotheosis.`, "warn");
  const e = S,
    a = e.apo || { count: 0, div: 0, perks: {} };
  (a.count++, (a.div += s));
  const t = {};
  for (const s of TRANS_PERKS) s.keep && e.trans?.perks?.[s.id] && (t[s.id] = e.trans.perks[s.id]);
  const n = {
    museum: e.museum,
    pets: e.pets,
    asc: { points: 0, count: 0, essence: 0, perks: {} },
    lifetime: e.lifetime,
    settings: e.settings,
    clog: e.clog,
    ach: e.ach,
    ge: e.ge,
    loadouts: e.loadouts,
    cosmetic: e.cosmetic,
    locked: e.locked,
  };
  ((S = newState(n)),
    (S.apo = a),
    (S.trans = { count: 0, shards: 0, earned: 0, perks: t }),
    (S.auto = e.auto),
    (S.autosell = e.autosell),
    (S.ship = e.ship),
    (S.engine = {}),
    (S.academy = { t: {}, grounds: 0, on: !0 }),
    (S.stats.runStart = now()));
  for (const s in e.bank) SEASON_KEEP.has(s) && add(s, e.bank[s]);
  (ensureTargets(),
    applyCaps(),
    refreshLevels(),
    recalc(),
    save(),
    closeModal(),
    go("apotheosis"),
    burst(),
    SFX.play("pet"),
    openModal(
      `<div class="item-modal"><h2>☀️ Apotheosis ${a.count}!</h2><p>You rise above the Pantheon itself. You gain <b class="y">${fmt(s)}</b> divinity.</p><p class="small">Automation perks are kept. Everything else begins again, far stronger.</p><button class="btn big" data-act="close">Ascend to godhood</button></div>`,
    ));
}
function apoPanel() {
  const s = S.trans?.earned || 0,
    e = apoTarget(),
    a = S.apo || { count: 0, div: 0 };
  return tcount() || apoCount()
    ? `<div class="panel row-between"><div><b>☀️ Apotheosis ${a.count ? `· ${a.count}` : ""}</b><br><small class="muted">${divGain() ? `Ready for ${fmt(divGain())} divinity!` : `Needs ${APO_TD} Transcendences (${tcount()}) and ${fmt(e)} shards earned (${fmt(s)})`} · resets Transcendences</small></div><button class="btn" data-nav="apotheosis">Open</button></div>`
    : "";
}
function viewApotheosis() {
  const s = S.apo || { count: 0, div: 0, perks: {} },
    e = S.trans?.earned || 0,
    a = apoTarget(),
    t = divGain() > 0;
  return (
    subHead("☀️ Apotheosis", "transcend") +
    `<div class="panel glow"><p>Apotheosis resets your <b>Transcendences, shards and Pantheon</b> (automation perks are kept) for divinity, the power of a god.</p>\n    <div class="stats"><div>Apotheoses</div><b>${s.count}</b><div>Divinity</div><b class="y">${fmt(s.div)}</b><div>Shards earned</div><b>${fmt(e)} / ${fmt(a)}</b><div>Power per Apotheosis</div><b>×${fmt(APOW.prod)}</b></div>\n    <button class="btn big ${t ? "danger" : "disabled"}" data-act="apo">${t ? `Apotheosis for ${fmt(divGain())} divinity…` : `Needs ${APO_TD} Transcendences (${tcount()}) and ${fmt(a)} shards earned`}</button></div>\n    <div class="panel"><h3>☀️ Divine perks <small class="muted">· permanent forever</small></h3>${APO_PERKS.map(
      (e) => {
        const a = s.perks?.[e.id] || 0,
          t = a >= e.max;
        return `<div class="upg ${a ? "got" : ""}"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} ${a}/${e.max}</b><small>${e.desc(Math.max(1, a))}</small></div>\n      ${t ? '<span class="y">MAX</span>' : `<button class="btn ${s.div < e.cost(a) ? "poor" : ""}" data-act="aperk" data-id="${e.id}">${e.cost(a)} ☀️</button>`}</div>`;
      },
    ).join("")}</div>`
  );
}
((VIEWS.apotheosis = () => rebrand(viewApotheosis())),
  "undefined" != typeof HUB_VIEWS && HUB_VIEWS.push("apotheosis"),
  (viewAscension = ((s) =>
    function () {
      const e = sigils(),
        a = transTarget(),
        t = engineRate(),
        n = S.auto || {},
        o = S.trans?.perks || {},
        i = [
          ["autoasc", "asc", "🔁 Auto-ascend"],
          ["foreman", "hire", "👷 Auto-hire"],
          ["quartermaster", "upg", "📦 Auto-upgrades"],
        ]
          .filter(([s]) => o[s])
          .map(([, s, e]) => `<button class="chip ${!1 !== n[s] ? "on" : ""}" data-act="auto-tog" data-id="${s}">${e}</button>`)
          .join("");
      apoPerk("autotrans");
      const c = `<div class="panel small sigil-panel"><div class="row-between"><b>🔆 ${fmt(e)} sigils</b><small>production ×${fmt(sigilPow("prod"))} · XP ×${fmt(sigilPow("xp"))}</small></div>\n    <small>Next ascension: <b>+${fmt(sigilGain())}</b> sigils${t ? ` · ⚙️ engine +${fmtD(t)}/s (≈${fmtD(t / Math.max(1, S.engine.lastGain || 1))} ascensions/s)` : ""}</small>\n    <div class="voy-bar"><div class="voy-fill" style="width:${Math.min(100, (100 * ascThisTD()) / a)}%"></div></div><small class="muted">✴️ Transcendence at ${fmt(a)} ascensions (${fmt(ascThisTD())} so far) · tier power ×${fmt(tierPow("prod") / sigilPow("prod"))}</small>\n    ${i ? `<div class="chips">${i}</div>` : ""}</div>`;
      return s()
        .replace(/<div class="panel small depth-note">[\s\S]*?<\/div>/, "")
        .replace(
          /gain <b class="y">\+[^<]*<\/b> (runes|sigils) (&amp;|&) essence/,
          `gain <b class="y">+${fmt(sigilGain())}</b> sigils & <b class="y">+${fmt(Math.max(1, Math.floor(ascendGain() / SIG.essDiv)))}</b> essence`,
        )
        .replace(
          "raises level caps by 6 (Transcendence adds +60 more each time)",
          `doesn't raise level caps (only Transcendence does: +${capTrans(tcount() + 1) - capTrans(tcount())} next)`,
        )
        .replace(
          /<div class="panel row-between"><div><b>✴️ Transcendence<\/b>[\s\S]*?<\/button><\/div>/,
          `<div class="panel row-between"><div><b>✴️ Transcendence</b><br><small class="muted">${e >= a ? "Ready! A deeper reset for divine shards." : `At ${fmt(a)} sigils (${fmt(e)} now)`}</small></div><button class="btn" data-nav="transcend">Open</button></div>`,
        )
        .replace('<div class="ctabs asc-tabs">', c + '<div class="ctabs asc-tabs">');
    })(viewAscension)),
  (VIEWS.ascension = ((s) =>
    function () {
      return rebrand(s());
    })(viewAscension)),
  (viewSig = ((s) =>
    function () {
      return ["ascension", "transcend", "apotheosis"].includes(UI.view)
        ? s() + "|" + Math.floor(20 * Math.log10(1 + sigils())) + JSON.stringify(S.auto || {}) + (S.trans?.shards || 0) + (S.apo?.div || 0)
        : s();
    })(viewSig)),
  document.addEventListener(
    "click",
    (s) => {
      const e = s.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act,
        t = e.dataset;
      if (["trans2", "trans2-yes", "apo", "apo-yes", "aperk", "auto-tog"].includes(a)) {
        if ((s.stopImmediatePropagation(), "trans2" === a))
          openModal(
            `<h2>✴️ Transcend?</h2><p>This resets <b>everything</b>, including all ascensions, sigils, essence, house and quests, for <b class="y">${fmt(shardGain())}</b> divine shards.</p><button class="btn big danger" data-act="trans2-yes">Transcend</button><button class="btn" data-act="close">Not yet</button>`,
          );
        else {
          if ("trans2-yes" === a) return void transcend2(!1);
          if ("apo" === a)
            openModal(
              `<h2>☀️ Apotheosis?</h2><p>This resets your Transcendences, shards and Pantheon (automation perks are kept) for <b class="y">${fmt(divGain())}</b> divinity.</p><button class="btn big danger" data-act="apo-yes">Become a god</button><button class="btn" data-act="close">Not yet</button>`,
            );
          else {
            if ("apo-yes" === a) return void apotheosis();
            if ("aperk" === a) {
              const s = (S.apo ||= { count: 0, div: 0, perks: {} }),
                e = APO_PERKS.find((s) => s.id === t.id),
                a = s.perks[t.id] || 0;
              a < e.max &&
                s.div >= e.cost(a) &&
                ((s.div -= e.cost(a)),
                (s.perks[t.id] = a + 1),
                applyCaps(),
                refreshLevels(),
                recalc(),
                toast(`${e.icon} ${e.name} → ${a + 1}`, "rare"));
            } else if ("auto-tog" === a) {
              const s = (S.auto ||= {});
              s[t.id] = !1 === s[t.id];
            }
          }
        }
        ((UI.force = !0), render(), liveUpdate());
      }
    },
    !0,
  ),
  (relicNeed = ((s) =>
    function (e) {
      const a = s(e);
      return 0 !== e || lifeAsc() || tcount() || apoCount() ? a : Math.max(a, 250);
    })(relicNeed)));
const barScale = () => (1 + capAsc(S?.asc?.count || 0) / 30) * Math.pow(4, tcount()) * Math.pow(10, apoCount());
function applyBarScale() {
  const s = barScale();
  for (const e of STATION_ACTIONS.anvil) {
    if (!e.base) continue;
    for (const a in e.base.inp) e.inp[a] = Math.max(1, Math.round(e.base.inp[a] * s));
    ((e.xp = e.base.xp * s), (e.hp = Math.round(e.base.hp * Math.sqrt(s))), e.base.imbue && (e.imbue = Math.round(e.base.imbue * s)));
    const a = ITEMS[Object.keys(e.out)[0]];
    a && e.base.val && (a.value = Math.round(e.base.val * s));
  }
}
(!(function () {
  const s = Object.fromEntries(ATIERS.map((s, e) => [s.id, e]));
  for (const e of STATION_ACTIONS.anvil) {
    const a = Object.keys(e.inp || {}).find((s) => s.endsWith("_bar"));
    if (!a) continue;
    const t = METALS.find((s) => a === s.id + "_bar");
    if (!t || t.lvl < 85) continue;
    e.base = { inp: { ...e.inp }, xp: e.xp, hp: e.hp, imbue: e.imbue || 0, val: ITEMS[Object.keys(e.out)[0]]?.value || 0 };
    const n = s[t.id];
    n >= 3 && ATIERS[n - 1] && (e.base.inp[ATIERS[n - 1].id + "_bar"] = Math.ceil(0.5 * e.inp[a]));
  }
})(),
  (recalc4 = ((s) =>
    function () {
      (s(), S?.asc && applyBarScale());
    })(recalc4)),
  (autoSupplyTick = ((s) =>
    function () {
      if (!S.autoSupply) return s();
      const crop = (s) => "herb" === ITEMS[s]?.kind || "seed" === ITEMS[s]?.kind || CROPS.some((e) => (e.cropItem || e.id) === s),
        e = {};
      for (const s in S.autoSupply) {
        const a = ACTIONS[S.target[s]];
        S.autoSupply[s] && a?.inp && Object.keys(a.inp).some(crop) && ((e[s] = !0), (S.autoSupply[s] = !1));
      }
      s();
      for (const s in e) S.autoSupply[s] = !0;
    })(autoSupplyTick)));
const fhN = () => S.farmhands || 0,
  fhCost = (s = 1) => {
    const e = fhN();
    return Math.ceil((2500 * Math.pow(1.3, e) * (Math.pow(1.3, s) - 1)) / 0.3);
  };
function boot23() {
  (boot22(),
    (S.lifetime.ascs ??= (S.asc?.count || 0) + 10 * tcount()),
    (S.stats.runStart ||= now()),
    applyCaps(),
    refreshLevels(),
    recalc(),
    (UI.force = !0),
    render());
}
((recalc4 = ((s) =>
  function () {
    (s(), S?.asc && (M.grow *= Math.max(0.4, 1 - 0.01 * fhN())));
  })(recalc4)),
  (harvest = ((s) =>
    function (e) {
      const a = S.plots[e];
      if (!plotReady(a)) return 0;
      const t = CROP_BY_ID[a.c],
        n = S.xp.farming,
        o = s(e);
      if (!o || !fhN()) return o;
      const i = 0.1 * fhN(),
        c = Math.floor(o * i);
      c && add(t.cropItem || t.id, c);
      const r = S.xp.farming - n;
      return (r > 0 && (S.xp.farming = Math.min(1e300, S.xp.farming + r * i)), o + c);
    })(harvest)),
  (viewFarming = ((s) =>
    function () {
      const e = farmMult(),
        a = fhN(),
        t = `<div class="panel small"><div class="row-between"><div><b>🧑‍🌾 Farmhands: ${a}</b><br><small>+${10 * a}% crops & Farming XP · crops grow ${Math.round(100 - 100 * Math.max(0.4, 1 - 0.01 * a))}% faster</small><br><small class="muted">Your workforce also boosts harvests ×${fmtD(e)} (more gathering workers = bigger farms)</small></div>\n    <span><button class="btn ${S.coins < fhCost(1) ? "poor" : ""}" data-act="farmhand" data-k="1">Hire<small>🪙${fmt(fhCost(1))}</small></button><button class="btn ${S.coins < fhCost(10) ? "poor" : ""}" data-act="farmhand" data-k="10">×10<small>🪙${fmt(fhCost(10))}</small></button></span></div></div>`;
      return s().replace('<div class="plots', t + '<div class="plots');
    })(viewFarming)),
  document.addEventListener(
    "click",
    (s) => {
      const e = s.target.closest('[data-act="farmhand"]');
      if (!e) return;
      s.stopImmediatePropagation();
      const a = +e.dataset.k,
        t = fhCost(a);
      (S.coins < t
        ? toast("You don't have enough coins.", "warn")
        : ((S.coins -= t), (S.farmhands = fhN() + a), recalc(), toast(`🧑‍🌾 Hired ${a} farmhand${a > 1 ? "s" : ""}.`)),
        (UI.force = !0),
        render(),
        liveUpdate());
    },
    !0,
  ),
  (viewSig = ((s) =>
    function () {
      return "farming" === UI.skill ? s() + fhN() : s();
    })(viewSig)),
  ach("apo_1", "Godhood", "Reach Apotheosis", "☀️", (s) => (s.S.apo?.count || 0) >= 1, 100),
  ach("sig_1m", "Sigil hoard", "Hold a million sigils", "🔆", (s) => (s.S.asc?.points || 0) >= 1e6, 25));
//# sourceURL=ext23.js
