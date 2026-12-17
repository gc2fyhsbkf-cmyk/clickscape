"use strict";
const TRIBUTE_POOL = [
  ["ancientmetal_bar", 40, 0],
  ["volcanic_bar", 25, 2],
  ["mapleleaf_logs", 150, 0],
  ["magic_logs", 80, 2],
  ["elder_logs", 40, 5],
  ["shark", 150, 1],
  ["manta_ray", 100, 3],
  ["halowort", 40, 0],
  ["briarrose", 30, 3],
  ["kingsroot", 20, 5],
  ["cut_ruby", 30, 0],
  ["cut_diamond", 25, 2],
  ["black_dragonhide", 30, 3],
  ["dragon_bones", 50, 2],
  ["prayer_potion", 25, 1],
  ["super_restore", 20, 4],
  ["super_combat", 10, 5],
  ["blood_glyphstone", 300, 3],
  ["nature_glyphstone", 400, 0],
  ["redmaple_plank", 60, 2],
  ["red_fuzzling", 60, 2],
  ["black_fuzzling", 40, 5],
  ["green_dragonhide", 60, 0],
  ["birch_plank", 100, 0],
  ["law_glyphstone", 300, 1],
].filter(([e]) => ITEMS[e]);
function tributeCoinsCalc(e) {
  return Math.round(15e5 * Math.pow(2.8, e));
}
const tributeCoins = (e = S.asc.count) => tributeCoinsCalc(e);
function rollTribute() {
  const e = S.asc.count || 0,
    t = TRIBUTE_POOL.filter((t) => t[2] <= e)
      .sort(() => rnd() - 0.5)
      .slice(0, 3);
  S.tribute = { items: t.map(([t, n]) => [t, Math.round(n * (1 + 0.5 * e))]), offer: 1 };
}
const tribHave = (e) => Math.max(0, have(e) - (S.bought?.[e] || 0)),
  tributeOk = () => S.tribute && S.coins >= tributeCoins() * (S.tribute.offer || 1) && S.tribute.items.every(([e, t]) => tribHave(e) >= t),
  OFFERS = [
    [1, 0],
    [2, 0.2],
    [5, 0.5],
    [10, 1],
  ],
  offerBonus = () => (OFFERS.find((e) => e[0] === (S.tribute?.offer || 1)) || OFFERS[0])[1];
function rollBounties() {
  const e = Math.min(10, S.asc.count || 0),
    t = [],
    n = new Set(),
    a = "function" == typeof maxCombat ? maxCombat() : 999,
    s = MONSTERS.filter(
      (e) =>
        e.boss &&
        !e.raid &&
        !e.season &&
        !e.transReq &&
        !e.ascReq &&
        "echo" !== e.area &&
        "minigames" !== e.area &&
        (e.minCombat || 0) <= a,
    ),
    o = ["chambers", "bloodhall", "sunvault", "gauntlet", "caves", "ba", "pc"].filter((e) => "pc" !== e),
    r = SKILL_ORDER.filter((e) => !["health"].includes(e)),
    i = [
      () => {
        const t = r[randInt(0, r.length - 1)];
        return {
          type: "lvl",
          key: t,
          n: Math.min(MAX_LVL[t], 55 + 4 * e + randInt(0, 20)),
          txt: (e) => `Reach ${SKILLS[t].icon} ${SKILLS[t].name} ${e}`,
        };
      },
      () => {
        const t = s[randInt(0, s.length - 1)];
        return { type: "kill", key: t.id, n: 10 + 5 * e, base: S.kills[t.id] || 0, txt: (e) => `Kill ${e} × ${t.name}` };
      },
      () => {
        const t = o[randInt(0, o.length - 1)];
        return {
          type: "raid",
          key: t,
          n: 2 + Math.floor(e / 2),
          base: S.raids?.[t] || 0,
          txt: (e) =>
            `Complete ${e} × ${{ chambers: "Chambers of Xeric", bloodhall: "Theatre of Blood", sunvault: "Tombs of Amascut", gauntlet: "Gauntlet", caves: "Fight Caves", ba: "Barbarian Assault" }[t]}`,
        };
      },
      () => ({
        type: "clue",
        key: "*",
        n: 4 + e,
        base: Object.values(S.clues.done).reduce((e, t) => e + t, 0),
        txt: (e) => `Complete ${e} clue scrolls`,
      }),
      () => ({ type: "coins", key: "*", n: Math.round(5e7 * Math.pow(2.2, e)), txt: (e) => `Earn 🪙${fmt(e)} this run` }),
      () => {
        const t = r[randInt(0, r.length - 1)];
        return {
          type: "lvl",
          key: t,
          n: Math.min(MAX_LVL[t], 70 + 4 * e + randInt(0, 15)),
          txt: (e) => `Reach ${SKILLS[t].icon} ${SKILLS[t].name} ${e}`,
        };
      },
    ];
  let l = 0;
  for (; t.length < 3 && l++ < 50;) {
    const e = i[randInt(0, i.length - 1)](),
      a = e.type + e.key;
    n.has(a) || (n.add(a), delete e.txt, t.push(e));
  }
  S.bounty = t;
}
function bountyText(e) {
  return "lvl" === e.type
    ? `Reach ${SKILLS[e.key].icon} ${SKILLS[e.key].name} ${e.n}`
    : "kill" === e.type
      ? `Kill ${e.n} × ${MONSTER_BY_ID[e.key]?.name || e.key}`
      : "raid" === e.type
        ? `Complete ${e.n} × ${{ chambers: "Chambers of Xeric", bloodhall: "Theatre of Blood", sunvault: "Tombs of Amascut", gauntlet: "Gauntlet", caves: "Fight Caves", ba: "Barbarian Assault" }[e.key]}`
        : "clue" === e.type
          ? `Complete ${e.n} clue scrolls`
          : `Earn 🪙${fmt(e.n)} this run`;
}
function bountyProg(e) {
  return "lvl" === e.type
    ? [LV[e.key], e.n]
    : "kill" === e.type
      ? [(S.kills[e.key] || 0) - e.base, e.n]
      : "raid" === e.type
        ? [(S.raids?.[e.key] || 0) - e.base, e.n]
        : "clue" === e.type
          ? [Object.values(S.clues.done).reduce((e, t) => e + t, 0) - e.base, e.n]
          : [S.stats.earned || 0, e.n];
}
const bountyDone = (e) => {
    const [t, n] = bountyProg(e);
    return t >= n;
  },
  bountiesDone = () => (S.bounty || []).filter(bountyDone).length;
function transCostCalc() {
  return Math.round(5e10 * Math.pow(4, S.trans?.count || 0));
}
((ascendGain = ((e) =>
  function () {
    return Math.floor(e() * (1 + offerBonus()) * (1 + 0.15 * bountiesDone() + (3 === bountiesDone() ? 0.25 : 0)));
  })(ascendGain)),
  (ascend = ((e) =>
    function () {
      if ((S.tribute || rollTribute(), totalLevel() >= ascReqTotal() && !tributeOk())) {
        const e = [],
          t = tributeCoins() * (S.tribute.offer || 1);
        return (
          S.coins < t && e.push(`🪙${fmt(t)}`),
          S.tribute.items.forEach(([t, n]) => {
            tribHave(t) < n && e.push(`${fmt(n - tribHave(t))} × ${ITEMS[t].name}`);
          }),
          closeModal(),
          toast(`🌀 The altar demands its tribute. Still missing: ${e.join(", ")}`, "warn", 7e3)
        );
      }
      const t = S,
        n = S.asc.count,
        a = bountiesDone(),
        s = S.tribute,
        o = tributeCoins() * (s.offer || 1);
      (e(),
        S !== t &&
          S.asc.count !== n &&
          ((S.lifetime.tributes = (S.lifetime.tributes || 0) + o),
          3 === a &&
            (add("mystery_box", 5),
            add("xp_lamp", 2),
            setTimeout(() => toast("🎯 All three bounties complete! Bonus: 5 mystery boxes and 2 Chance Cards.", "pet", 6e3), 900)),
          rollTribute(),
          rollBounties(),
          save()));
    })(ascend)),
  (viewAscension = ((e) =>
    function () {
      (S.tribute || rollTribute(), S.bounty || rollBounties());
      const t = S.tribute,
        n = tributeCoins(),
        a = n * (t.offer || 1),
        s = `<div class="panel"><h3>🌀 Ascension tribute <small class="muted">· required to ascend</small></h3>\n    <div class="trib ${S.coins >= a ? "ok" : ""}">🪙 <b>${fmt(a)}</b> coins <small>(have ${fmt(S.coins)})</small></div>\n    ${t.items.map(([e, t]) => `<div class="trib ${tribHave(e) >= t ? "ok" : ""}">${itemIcon(e)} <b>${fmt(t)} × ${ITEMS[e].name}</b> <small>(gathered ${fmt(tribHave(e))}${S.bought?.[e] ? ` · ${fmt(S.bought[e])} bought don't count` : ""})</small></div>`).join("")}\n    <p class="muted tiny">Tribute materials must be gathered, crafted or looted this run. Bought items don't count.</p>\n    <h3>Offering</h3><p class="muted small">Pay a bigger coin tribute for more runes & essence from this ascension.</p>\n    <div class="chips">${OFFERS.map(([e, a]) => `<button class="chip ${t.offer === e ? "on" : ""}" data-act="offer" data-id="${e}">×${e} · 🪙${fmt(n * e)}${a ? ` · +${100 * a}%` : ""}</button>`).join("")}</div></div>\n  <div class="panel"><h3>🎯 Run bounties <small class="muted">· +15% runes & essence each, +25% more for all three</small></h3>\n    ${S.bounty
          .map((e) => {
            const [t, n] = bountyProg(e),
              a = t >= n;
            return `<div class="trib ${a ? "ok" : ""}">${a ? "✔" : "○"} ${bountyText(e)} <small>(${fmt(Math.max(0, Math.min(t, n)))}/${fmt(n)})</small></div>`;
          })
          .join("")}</div>`;
      return e().replace('<div class="panel relics">', s + '<div class="panel relics">');
    })(viewAscension)));
const transCost = () => transCostCalc();
((transcend = ((e) =>
  function () {
    return (S.asc?.count || 0) >= TRANS_REQ && S.coins < transCost()
      ? (closeModal(), toast(`✴️ Transcending needs an offering of 🪙${fmt(transCost())}.`, "warn", 6e3))
      : e();
  })(transcend)),
  (viewTranscend = ((e) =>
    function () {
      return e().replace(
        '<div class="panel"><h3>✴️ The Pantheon',
        `<div class="panel small">✴️ Transcendence offering: <b class="${S.coins >= transCost() ? "cb-green" : "cb-red"}">🪙${fmt(transCost())}</b> (you have ${fmt(S.coins)}). Rises ×4 each time.</div><div class="panel"><h3>✴️ The Pantheon`,
      );
    })(viewTranscend)));
const BIRDHOUSES = [
    ["logs", "Bird house", 5, 280],
    ["oak_logs", "Oak bird house", 14, 420],
    ["willow_logs", "Willow bird house", 24, 560],
    ["maple_logs", "Maple bird house", 34, 700],
    ["mapleleaf_logs", "Yew bird house", 49, 960],
    ["magic_logs", "Magic bird house", 74, 1140],
    ["elder_logs", "Elder bird house", 89, 1200],
  ],
  BH_TIME = 3e6;
function bestBirdhouse() {
  let e = null;
  for (const t of BIRDHOUSES) LV.hunter >= t[2] && (e = t);
  return e;
}
function birdPanel() {
  const e = S.bird,
    t = bestBirdhouse();
  if (e) {
    const t = e.t + 3e6 - now();
    return `<div class="panel"><h3>🏠 Bird house run</h3><p class="small">4 × ${e.name} set up. ${t > 0 ? `Ready in <b>${fmtTime(t / 1e3)}</b>.` : '<b class="y">Ready to collect!</b>'}</p>${t <= 0 ? '<button class="btn big" data-act="bird-collect">Collect bird houses</button>' : ""}</div>`;
  }
  return t
    ? `<div class="panel"><h3>🏠 Bird house run</h3><p class="small">Build 4 × <b>${t[1]}</b> (4 ${ITEMS[t[0]].name.toLowerCase()} + 40 seeds). In 50 minutes they fill up with feathers, bird nests and ${fmt(4 * t[3])} Hunter XP. Works offline.</p>\n    <button class="btn big ${have(t[0]) >= 4 ? "" : "poor"}" data-act="bird-set">Set up bird houses</button></div>`
    : '<div class="panel muted small">🏠 Bird house runs unlock at Hunter 5.</div>';
}
function seedTotal() {
  return Object.keys(S.bank)
    .filter((e) => /_seed$/.test(e) && !CROP_BY_ID[e.replace(/_seed$/, "")]?.livestock)
    .reduce((e, t) => e + have(t), 0);
}
function takeSeeds(e) {
  for (const t of Object.keys(S.bank)
    .filter((e) => /_seed$/.test(e) && !CROP_BY_ID[e.replace(/_seed$/, "")]?.livestock)
    .sort((e, t) => ITEMS[e].value - ITEMS[t].value)) {
    const n = Math.min(e, have(t));
    if ((remove(t, n), !(e -= n))) break;
  }
}
function newContract() {
  const e = CROPS.filter((e) => !e.livestock && e.lvl <= LV.farming && e.lvl >= Math.max(1, LV.farming - 40)),
    t = e[randInt(0, e.length - 1)] || CROPS[0];
  S.fcon = { c: t.id, n: Math.max(10, Math.round(10 + LV.farming / 3)), prog: 0 };
}
(it7("seed_pack", "Seed pack", 1, "seed", "#c8a83a", { cat: "misc", open: !0 }),
  (harvest = ((e) =>
    function (t) {
      const n = S.plots[t],
        a = e(t);
      if (a && n && S.fcon && n.c === S.fcon.c && ((S.fcon.prog += a), S.fcon.prog >= S.fcon.n)) {
        const e = 1 + Math.floor(LV.farming / 30);
        (add("seed_pack", e),
          gainXP("farming", (150 * LV.farming) / SKILL_XP_RATE / 10),
          OFF || toast(`🌱 Farming contract complete! You receive ${e} seed pack${e > 1 ? "s" : ""}.`, "pet", 5e3),
          (S.fcon = null));
      }
      return a;
    })(harvest)),
  (openItem = ((e) =>
    function (t, n = 1) {
      if ("seed_pack" !== t) return e(t, n);
      if ((n = Math.min(n, have(t))) <= 0) return;
      remove(t, n);
      const a = CROPS.filter((e) => !e.livestock && e.lvl <= LV.farming + 10);
      for (let e = 0; e < n; e++)
        for (let e = 0; e < 4; e++) {
          const e = a[Math.min(a.length - 1, Math.floor(Math.pow(rnd(), 0.6) * a.length))];
          add(e.id + "_seed", randInt(1, 3));
        }
    })(openItem)),
  (viewFarming = ((e) =>
    function () {
      const t = S.fcon,
        n = t && CROP_BY_ID[t.c],
        a = `<div class="panel"><h3>📜 Farming contract</h3>${t ? `<p class="small">Grow <b>${t.n} × ${n.name}</b> · ${fmt(Math.min(t.prog, t.n))}/${t.n}</p><div class="hpbar pp"><i style="width:${Math.min(100, (t.prog / t.n) * 100)}%"></i><span>${fmt(t.prog)} / ${t.n}</span></div>` : '<p class="small">Take a contract from the Farming Guild: grow a set number of a crop for <b>seed packs</b> (rare seeds) and bonus XP.</p><button class="btn" data-act="fcon-new">Get a contract</button>'}</div>`;
      return e().replace('<div class="plots">', a + '<div class="plots">');
    })(viewFarming)),
  (viewSkill = ((e) =>
    function () {
      const t = e();
      return "hunter" === UI.skill ? t.replace('<div class="list">', birdPanel() + '<div class="list">') : t;
    })(viewSkill)),
  (VIEWS.skill = viewSkill),
  ach(
    "bounty_3",
    "Bounty Hunter",
    "Finish all three run bounties",
    "🎯",
    (e) => 3 === (e.S.bounty || []).length && 3 === bountiesDone(),
    20,
  ),
  ach("offer_10", "Big Spender", "Ascend with a ×10 offering", "💸", (e) => (e.S.lifetime.tributes || 0) >= 1e9, 20),
  ach("birdman", "Birdman", "Collect 50 bird house runs", "🏠", (e) => (e.S.lifetime.birdruns || 0) >= 50, 15),
  (SOURCES.seed_pack ||= []).push("Farming contracts"),
  (viewSig = ((e) =>
    function () {
      return "ascension" === UI.view
        ? e() +
            JSON.stringify(S.tribute || {}) +
            (S.bounty || []).map((e) => bountyProg(e)[0] >= e.n).join() +
            Math.floor(4 * Math.log10(Math.max(1, S.coins)))
        : "skill" === UI.view && "hunter" === UI.skill
          ? e() + JSON.stringify(S.bird || {}) + (S.bird && now() >= S.bird.t + 3e6)
          : "skill" === UI.view && "farming" === UI.skill
            ? e() + JSON.stringify(S.fcon || {})
            : "transcend" === UI.view
              ? e() + (S.coins >= transCost())
              : e();
    })(viewSig)),
  Object.assign(VIEWS, { ascension: viewAscension, transcend: viewTranscend }),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const n = t.dataset;
      let a = !0;
      switch (n.act) {
        case "offer":
          S.tribute.offer = +n.id;
          break;
        case "bird-set": {
          const e = bestBirdhouse();
          if (!e) break;
          if (have(e[0]) < 4) {
            toast(`You need 4 × ${ITEMS[e[0]].name}.`, "warn");
            break;
          }
          if (seedTotal() < 40) {
            toast("You need 40 seeds (any kind) to fill the bird houses.", "warn");
            break;
          }
          (remove(e[0], 4),
            takeSeeds(40),
            (S.bird = { t: now(), name: e[1], xp: e[3] }),
            toast("🏠 Bird houses set. Come back in 50 minutes.", "rare"));
          break;
        }
        case "bird-collect": {
          const e = S.bird;
          if (!e || now() < e.t + 3e6) break;
          const t = randInt(80, 240);
          add("feather", t);
          const n = randInt(1, 6);
          (add("bird_nest", n),
            gainXP("hunter", (4 * e.xp) / (M.xp * SKILL_XP_RATE)),
            (S.lifetime.birdruns = (S.lifetime.birdruns || 0) + 1),
            (S.bird = null),
            toast(`🏠 Bird houses collected: ${t} feathers, ${n} bird nests and Hunter XP.`, "rare"));
          break;
        }
        case "fcon-new":
          newContract();
          break;
        default:
          a = !1;
      }
      a && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext13.js
