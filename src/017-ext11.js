"use strict";
const RELIC_TIERS = [0, 400, 900, 1500],
  GATHER = ["mine", "forest", "fish", "hunt", "dig"],
  PROCESS = ["furnace", "anvil", "craft", "fletch", "herb", "range", "fire", "sawmill", "workbench", "runealtar", "altar", "restore"],
  RELICS = [
    [
      { id: "harvest", icon: "🌾", name: "Endless Harvest", desc: "Gathering (mine, forest, fish, hunt, dig) ×2" },
      { id: "prodigy", icon: "🔨", name: "Production Prodigy", desc: "Processing (smelt, smith, craft, cook, brew…) ×2" },
      { id: "trickster", icon: "🦹", name: "Trickster", desc: "Thieving & Agility ×3" },
      { id: "thumb", icon: "🌱", name: "Green Thumb", desc: "Crops grow 3× faster, +50% yield" },
    ],
    [
      { id: "lucky", icon: "🍀", name: "Lucky", desc: "Rare drops ×1.5" },
      { id: "scholar", icon: "📚", name: "Scholar", desc: "All XP ×1.5" },
      { id: "banker", icon: "💰", name: "Banker", desc: "Sell prices ×1.5" },
      { id: "weapon", icon: "⚔️", name: "Weapon Master", desc: "Damage ×1.4, accuracy ×1.2" },
    ],
    [
      { id: "workforce", icon: "👷", name: "Workforce", desc: "Workers ×3 speed" },
      { id: "gloves", icon: "🧤", name: "Golden Gloves", desc: "Tap power ×5" },
      { id: "grit", icon: "💀", name: "Hunter's Resolve", desc: "Slayer XP ×3, Slayer points ×2" },
      { id: "fairy", icon: "🧚", name: "Fairy's Flight", desc: "+12h offline time this run" },
    ],
    [
      { id: "midas", icon: "🪙", name: "Golden Touch", desc: "All coins gained ×2" },
      { id: "avatar", icon: "🛡️", name: "Avatar", desc: "Combat XP ×3" },
      { id: "overgrowth", icon: "🌳", name: "Overgrowth", desc: "All production ×2" },
      { id: "echo", icon: "🔊", name: "Echo", desc: "This ascension gives +50% runes & essence" },
    ],
  ],
  relicOn = (e) => S.relic?.picks && Object.values(S.relic.picks).includes(e);
function rollRelicOffers() {
  const e = RELICS.map((e) =>
    [...e]
      .sort(() => rnd() - 0.5)
      .slice(0, 3)
      .map((e) => e.id),
  );
  S.relic = { offers: e, picks: {} };
}
const relicDef = (e) => RELICS.flat().find((a) => a.id === e);
function relicPanel() {
  S.relic || rollRelicOffers();
  const e = S.relic,
    a = totalLevel();
  return `<div class="panel relics"><h3>🔮 Run relics <small class="muted">· pick one per tier · new choices every ascension</small></h3>\n    ${RELIC_TIERS.map(
    (t, n) => {
      const i = e.picks[n],
        r = a >= t;
      return `<div class="relic-tier ${r ? "" : "locked"}"><b>Tier ${n + 1}</b> <small class="muted">${r ? (i ? "" : "choose one") : `unlocks at total level ${t}`}</small>\n        <div class="relic-row">${e.offers[
        n
      ]
        .map((e) => {
          const a = relicDef(e);
          return `<button class="relic ${i === e ? "on" : ""} ${i && i !== e ? "dim" : ""}" data-act="relic" data-i="${n}" data-id="${e}" ${!r || i ? "disabled" : ""}><span>${a.icon}</span><b>${a.name}</b><small>${a.desc}</small></button>`;
        })
        .join("")}</div></div>`;
    },
  ).join("")}</div>`;
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S.asc || !S.relic)) return;
    const a = relicOn;
    for (const e of STATION_ORDER) {
      let t = 1;
      (a("harvest") && GATHER.includes(e) && (t *= 2),
        a("prodigy") && PROCESS.includes(e) && (t *= 2),
        a("trickster") && ["thieve", "rooftop_course"].includes(e) && (t *= 3),
        a("overgrowth") && (t *= 2),
        (M.rate[e] *= t * (a("workforce") ? 3 : 1)),
        (M.tap[e] *= t * (a("gloves") ? 5 : 1)));
    }
    (a("thumb") && ((M.grow *= 1 / 3), (M.yield *= 1.5)),
      a("lucky") && (M.luck *= 1.5),
      a("scholar") && (M.xp *= 1.5),
      a("banker") && (M.sell *= 1.5),
      a("weapon") && ((M.dmg *= 1.4), (M.capeAcc *= 1.2)),
      a("avatar") && (M.cxp *= 3),
      a("grit") && ((M.sxp *= 3), (M.slayPts *= 2)));
    const t = S.lifetime.chal || {};
    if ((t.ironman && (M.luck *= 1 + 0.1 * Math.min(3, t.ironman)), t.lonewolf))
      for (const e of STATION_ORDER) M.tap[e] *= 1 + Math.min(3, t.lonewolf);
    if ((t.pacifist && (M.xp *= 1 + 0.1 * Math.min(3, t.pacifist)), t.warrior && (M.dmg *= 1 + 0.1 * Math.min(3, t.warrior)), t.hourglass))
      for (const e of STATION_ORDER) M.rate[e] *= 1 + 0.2 * Math.min(3, t.hourglass);
    t.hardcore && ((M.dmg *= 1 + 0.05 * Math.min(3, t.hardcore)), (M.luck *= 1 + 0.05 * Math.min(3, t.hardcore)));
    "warrior" === activeChal() && (M.cxp *= 1.5);
  })(recalc4)),
  (skillXpMult = ((e) =>
    function (a) {
      let t = e(a);
      return ("warrior" !== activeChal() || COMBAT_SKILLS.includes(a) || "prayer" === a || (t *= 0.5), t);
    })(skillXpMult)),
  (gainCoins = ((e) =>
    function (a) {
      return e(relicOn("midas") ? 2 * a : a);
    })(gainCoins)),
  (offlineHours = ((e) =>
    function () {
      return e() + (relicOn("fairy") ? 12 : 0);
    })(offlineHours)));
const CHALLENGES = [
    {
      id: "ironman",
      icon: "⛓️",
      name: "Ironman",
      desc: "No shop or Grand Exchange buying.",
      reward: "+10% rare drops (stacks ×3)",
      mult: 2,
    },
    {
      id: "lonewolf",
      icon: "🐺",
      name: "Lone Wolf",
      desc: "No workers or combat trainers.",
      reward: "Tap power +100% (stacks ×3)",
      mult: 2,
    },
    { id: "pacifist", icon: "🕊️", name: "Pacifist", desc: "No combat at all.", reward: "+10% all XP (stacks ×3)", mult: 1.5 },
    {
      id: "warrior",
      icon: "🗡️",
      name: "Warrior's Path",
      desc: "Skilling XP halved, combat XP ×1.5.",
      reward: "+10% damage (stacks ×3)",
      mult: 1.5,
    },
    {
      id: "hourglass",
      icon: "⌛",
      name: "Hourglass",
      desc: "Ascend within 12 hours of starting the run.",
      reward: "+20% worker speed (stacks ×3)",
      mult: 2,
    },
    {
      id: "hardcore",
      icon: "💀",
      name: "Hardcore",
      desc: "Dying once fails the challenge.",
      reward: "+5% damage & rare drops (stacks ×3)",
      mult: 2.5,
    },
  ],
  activeChal = () => (S?.chal?.id && !S.chal.failed ? S.chal.id : null),
  chalDef = (e) => CHALLENGES.find((a) => a.id === e);
function chalFail(e) {
  S.chal?.id &&
    !S.chal.failed &&
    ((S.chal.failed = !0),
    OFF ? OFFLOG.push(`Challenge failed: ${e}`) : toast(`${chalDef(S.chal.id).icon} Challenge failed: ${e}`, "warn", 6e3));
}
function chalBlock(e) {
  const a = activeChal();
  if (!a) return !1;
  return (
    !!({ buy: ["ironman"], hire: ["lonewolf"], fight: ["pacifist"] }[e] || []).includes(a) &&
    (toast(`${chalDef(a).icon} ${chalDef(a).name} challenge: you can't do that this run.`, "warn"), !0)
  );
}
function chalPanel() {
  const e = S.lifetime.chal || {},
    a = S.chal;
  return `<div class="panel"><h3>🏁 Challenges <small class="muted">· optional rules for your next run</small></h3>\n    ${a?.id ? `<p class="small">This run: <b>${chalDef(a.id).icon} ${chalDef(a.id).name}</b> ${a.failed ? '<span class="cb-red">✗ failed</span>' : `<span class="cb-green">✔ on track · runes & essence ×${chalDef(a.id).mult}</span>`}${"hourglass" !== a.id || a.failed ? "" : ` · ${fmtTime(Math.max(0, 259200 - (now() - a.t) / 1e3))} left`}</p>` : ""}\n    <p class="muted small">Pick a challenge to start your <b>next</b> ascension with. Finish that run (ascend again) to earn a permanent reward that's kept forever, even through Transcendence.</p>\n    <div class="list">${CHALLENGES.map((a) => `<div class="upg ${S.nextChal === a.id ? "got" : ""}"><div class="upg-icon">${a.icon}</div><div class="upg-main"><b>${a.name} <small class="muted">· done ${e[a.id] || 0}×</small></b><small>${a.desc} Runes & essence ×${a.mult}.</small><small class="y">🎁 ${a.reward}</small></div>\n      <button class="btn small ${S.nextChal === a.id ? "danger" : ""}" data-act="chal-pick" data-id="${a.id}">${S.nextChal === a.id ? "Selected" : "Select"}</button></div>`).join("")}</div></div>`;
}
((buy = ((e) =>
  function (a, t, n) {
    if (!chalBlock("buy")) return e(a, t, n);
  })(buy)),
  (geBuy = ((e) =>
    function (a, t) {
      if (!chalBlock("buy")) return e(a, t);
    })(geBuy)),
  (hire = ((e) =>
    function (a, t) {
      if (!chalBlock("hire")) return e(a, t);
    })(hire)),
  (acadHire = ((e) =>
    function (a, t) {
      if (!chalBlock("hire")) return e(a, t);
    })(acadHire)),
  (startFight = ((e) =>
    function (a) {
      return "pacifist" === activeChal() ? (a || chalBlock("fight"), (S.combat.fighting = !1), !1) : e(a);
    })(startFight)),
  (die = ((e) =>
    function () {
      (e(), "hardcore" === activeChal() && chalFail("you died"));
    })(die)),
  (ascendGain = ((e) =>
    function () {
      let a = e();
      const t = activeChal();
      return (
        t && ("hourglass" !== t || now() - (S.chal.t || 0) <= 2592e5) && (a = Math.floor(a * chalDef(t).mult)),
        relicOn("echo") && (a = Math.floor(1.5 * a)),
        a
      );
    })(ascendGain)),
  (ascend = ((e) =>
    function () {
      const a = S,
        t = S.asc.count,
        n = activeChal(),
        i = n && ("hourglass" !== n || now() - (S.chal.t || 0) <= 2592e5),
        r = S.nextChal || null;
      if ((e(), S !== a && S.asc.count !== t)) {
        if (i) {
          const e = (S.lifetime.chal ||= {});
          ((e[n] = (e[n] || 0) + 1),
            setTimeout(
              () =>
                toast(
                  `${chalDef(n).icon} Challenge complete: <b>${chalDef(n).name}</b>! Permanent reward: ${chalDef(n).reward}.`,
                  "pet",
                  8e3,
                ),
              600,
            ));
        }
        ((S.chal = r ? { id: r, t: now(), failed: !1 } : null), (S.nextChal = null), rollRelicOffers(), recalc(), save());
      }
    })(ascend)),
  (viewAscension = ((e) =>
    function () {
      return e().replace('<div class="panel"><h3>✨ Essence perks', relicPanel() + chalPanel() + '<div class="panel"><h3>✨ Essence perks');
    })(viewAscension)),
  (viewSkills = ((e) =>
    function () {
      S.relic || rollRelicOffers();
      const a =
        "function" != typeof runOpen || runOpen("relics") ? RELIC_TIERS.filter((e, a) => totalLevel() >= e && !S.relic.picks[a]).length : 0;
      return (
        tutorialPanel() +
        (a
          ? `<div class="panel glow row-between"><div>🔮 <b>${a} relic${a > 1 ? "s" : ""} to choose!</b><br><small class="muted">Powerful bonuses for this run</small></div><button class="btn" data-act="hub" data-id="ascension">Choose</button></div>`
          : "") +
        e()
      );
    })(viewSkills)),
  it7("echo_shard", "Echo shard", 5e4, "shard", "#c8a8ff", { cat: "misc", untradeable: !0 }),
  gear("ring_of_echoes", "Ring of echoes", "ring", [12, 12, 12], null, {
    kind: "ring",
    tint: "#c8a8ff",
    ratk: 12,
    rstr: 4,
    matk: 12,
    mdmg: 4,
    untradeable: !0,
    value: 1,
  }),
  gear("echo_cape", "Echo cape", "cape", [10, 10, 15], null, {
    kind: "cape",
    tint: "#8a5ad8",
    trim: "#ffd84a",
    ratk: 10,
    rstr: 4,
    matk: 10,
    mdmg: 4,
    untradeable: !0,
    value: 1,
  }));
const ECHO_SRC = ["wyrmking", "hive_queen", "rimewyrm", "serpenta", "behemoth", "nyxara", "ursa", "bloodhall_vexra"].filter(
  (e) => MONSTER_BY_ID[e],
);
(ECHO_SRC.forEach((e) => {
  const a = MONSTER_BY_ID[e];
  MON({
    ...a,
    id: "echo_" + e,
    name: "Echo " + a.name.replace(/^The /, ""),
    area: "echo",
    raid: void 0,
    order: void 0,
    boss: !0,
    hue: (a.hue || 0) + 180,
    lvl: 2 * a.lvl,
    hp: Math.round(2.5 * a.hp),
    atk: Math.round(1.6 * a.atk),
    def: Math.round(1.5 * a.def),
    mh: Math.round(1.4 * a.mh),
    transReq: 1,
    minCombat: 110,
    drops: [
      ["echo_shard", 1, 3, 8],
      ...a.drops.filter((e) => !e[0].startsWith("pet:") && e[1] < 1).map(([e, a, t, n]) => [e, Math.min(1, 3 * a), t, n]),
      ["ring_of_echoes", 1 / 300, 1, 1],
      ["echo_cape", 1 / 800, 1, 1],
    ],
  });
}),
  (canFight = ((e) =>
    function (a) {
      return a.transReq && (S.trans?.count || 0) < a.transReq ? `Requires ${a.transReq} Transcendence` : e(a);
    })(canFight)),
  AREAS.push(["echo", "✴️ Echoes"]));
const ECHO_PER_SHARD = 400;
((viewCombat = ((e) =>
  function () {
    const a = e();
    if ("echo" !== (UI.area || curMon().area) || "monsters" !== UI.ctab) return a;
    const i = `<div class="panel glow"><h3>✴️ Echoes</h3><p class="small">${S.trans?.count ? "Twisted reflections of the strongest bosses: 2.5× HP, harder hits, triple unique rates and <b>echo shards</b>." : "🔒 Echo bosses appear once you have Transcended."}</p>\n    <p class="small">Echo shards: <b class="y">${fmt(have("echo_shard"))}</b>. Trade 400 for a <b>divine shard</b> to spend in the Pantheon.</p>\n    <button class="btn ${have("echo_shard") >= 400 ? "" : "poor"}" data-act="echo-trade">Trade 400 → 1 ✴️ divine shard</button></div>`,
      r = a.indexOf('<div class="list">');
    return r > 0 ? a.slice(0, r) + i + a.slice(r) : a + i;
  })(viewCombat)),
  it7("obsidiancoin", "Tokkul", 1, "emblem", "#3a3a3a", { cat: "misc" }));
const CAVES = [],
  INFERNO = [];
([
  ["fc_kih", "Tz-Kih", "🦇", 22, 20, 30, 20, 4],
  ["fc_kek", "Tz-Kek", "🪨", 45, 40, 50, 40, 7],
  ["fc_xil", "Tok-Xil", "🦂", 90, 60, 90, 70, 13],
  ["fc_mejkot", "Yt-MejKot", "🦍", 180, 120, 160, 120, 25],
  ["fc_zek", "Ket-Zek", "🔥", 360, 200, 280, 200, 40],
].forEach(([e, a, t, n, i, r, s, o], c) => {
  (MON({
    id: e,
    name: a,
    icon: t,
    lvl: n,
    hp: i,
    atk: r,
    def: s,
    mh: o,
    spd: 3,
    area: "minigames",
    raid: "caves",
    order: c,
    minCombat: 60,
    drops: [["obsidiancoin", 1, 2 * n, 4 * n]],
  }),
    CAVES.push(e));
}),
  MON({ ...MONSTER_BY_ID.magmor, id: "fc_magmor", area: "minigames", raid: "caves", order: CAVES.length, boss: !0, drops: [] }),
  CAVES.push("fc_magmor"),
  [
    ["inf_nibbler", "Jal-Nib", "🐜", 32, 40, 80, 60, 5],
    ["inf_bat", "Jal-MejRah", "🦇", 85, 80, 140, 100, 12],
    ["inf_blob", "Jal-Ak", "🫧", 165, 160, 220, 160, 25],
    ["inf_meleer", "Jal-ImKot", "🦍", 240, 220, 300, 220, 32],
    ["inf_ranger", "Jal-Xil", "🏹", 370, 260, 380, 260, 40, "ranged"],
    ["inf_mage", "Jal-Zek", "🧙", 490, 320, 440, 300, 48, "magic"],
  ].forEach(([e, a, t, n, i, r, s, o, c], l) => {
    (MON({
      id: e,
      name: a,
      icon: t,
      lvl: n,
      hp: i,
      atk: r,
      def: s,
      mh: o,
      spd: 3,
      atype: c,
      area: "minigames",
      raid: "inferno",
      order: l,
      minCombat: 100,
      drops: [["obsidiancoin", 1, 3 * n, 5 * n]],
    }),
      INFERNO.push(e));
  }),
  MON({
    ...MONSTER_BY_ID.pyraxis,
    id: "inf_pyraxis",
    area: "minigames",
    raid: "inferno",
    order: INFERNO.length,
    boss: !0,
    sacrifice: void 0,
    drops: [],
  }),
  INFERNO.push("inf_pyraxis"),
  gear(
    "bow_of_faerdhinen",
    "Bow of faerdhinen",
    "weapon",
    [0, 0, 0],
    { ranged: 80, rooftop: 70 },
    { kind: "longbow", tint: "#8ae8e8", wclass: "ranged", ratk: 128, rstr: 106, spd: 1, value: 1e8 },
  ),
  gear(
    "blade_of_saeldor",
    "Blade of saeldor",
    "weapon",
    [94, 89, 0],
    { attack: 75 },
    { kind: "sword", tint: "#8ae8e8", spd: 0.9, value: 3e7 },
  ),
  [
    ["crystal_helm", "Crystal helm", "head", "coif", 12, 30],
    ["crystal_body", "Crystal body", "body", "dhidebody", 46, 80],
    ["crystal_legs", "Crystal legs", "legs", "chaps", 26, 50],
  ].forEach(([e, a, t, n, i, r]) =>
    gear(e, a, t, [0, 0, r], { defence: 70, ranged: 70 }, { kind: n, tint: "#8ae8e8", ratk: i, rstr: 0, value: 2e7, crystal: !0 }),
  ),
  (PETS.crystalling = { name: "Youngllef", icon: "🐰", st: "combat", chance: 0, desc: "+3% combat max hit (Gauntlet pet)" }));
const GAUNT = [],
  CGAUNT = [];
([
  ["g_bear", "Crystalline bear", "🐻", 90, 120, 100, 80, 14],
  ["g_dragon", "Crystalline dragon", "🐉", 150, 180, 160, 120, 20],
  ["g_hunllef", "Crystalline Hunllef", "🐇", 674, 600, 300, 200, 36],
].forEach(([e, a, t, n, i, r, s, o], c) => {
  (MON({
    id: e,
    name: a,
    icon: t,
    hue: 160,
    lvl: n,
    hp: i,
    atk: r,
    def: s,
    mh: o,
    spd: 3,
    atype: 2 === c ? "magic" : "melee",
    area: "minigames",
    raid: "gauntlet",
    order: c,
    boss: 2 === c,
    minCombat: 90,
    drops: [],
  }),
    GAUNT.push(e));
}),
  [
    ["cg_bear", "Corrupted bear", "🐻", 180, 240, 200, 160, 24],
    ["cg_dragon", "Corrupted dragon", "🐉", 300, 360, 300, 220, 32],
    ["cg_hunllef", "Corrupted Hunllef", "🐇", 894, 1e3, 450, 280, 48],
  ].forEach(([e, a, t, n, i, r, s, o], c) => {
    (MON({
      id: e,
      name: a,
      icon: t,
      hue: 330,
      lvl: n,
      hp: i,
      atk: r,
      def: s,
      mh: o,
      spd: 3,
      atype: 2 === c ? "ranged" : "melee",
      area: "minigames",
      raid: "cgauntlet",
      order: c,
      boss: 2 === c,
      minCombat: 110,
      drops: [],
    }),
      CGAUNT.push(e));
  }));
const GAUNT_LOOT = [
  ["crystal_helm", 3],
  ["crystal_body", 3],
  ["crystal_legs", 3],
  ["blade_of_saeldor", 1],
  ["bow_of_faerdhinen", 1],
];
(gear(
  "inquisitors_great_helm",
  "Inquisitor's great helm",
  "head",
  [4, 4, 22],
  { defence: 30, strength: 70 },
  { kind: "full_helm", tint: "#d8d0c0", value: 4e7 },
),
  gear(
    "inquisitors_hauberk",
    "Inquisitor's hauberk",
    "body",
    [12, 6, 62],
    { defence: 30, strength: 70 },
    { kind: "platebody", tint: "#d8d0c0", value: 6e7 },
  ),
  gear(
    "inquisitors_plateskirt",
    "Inquisitor's plateskirt",
    "legs",
    [8, 4, 44],
    { defence: 30, strength: 70 },
    { kind: "platelegs", tint: "#d8d0c0", value: 5e7 },
  ),
  gear(
    "nightmare_staff",
    "Nightmare staff",
    "weapon",
    [0, 0, 0],
    { magic: 65 },
    { kind: "staff", tint: "#5a3a8a", wclass: "magic", cast: "spell", matk: 16, mdmg: 15, spd: 1, value: 4e7 },
  ),
  gear(
    "eldritch_nightmare_staff",
    "Eldritch nightmare staff",
    "weapon",
    [0, 0, 0],
    { magic: 75 },
    { kind: "staff", tint: "#3a8ad8", wclass: "magic", cast: "celestial", matk: 28, mdmg: 15, spd: 1, value: 15e7 },
  ),
  (PETS.little_nightmare = { name: "Little nightmare", icon: "👻", st: "combat", chance: 0, desc: "+3% combat max hit" }),
  MON({
    id: "nightmare",
    name: "The Nightmare",
    icon: "👁️‍🗨️",
    hue: 280,
    boss: !0,
    lvl: 814,
    hp: 1100,
    atk: 450,
    def: 300,
    mh: 42,
    spd: 3,
    coins: [2e4, 6e4],
    area: "bosses",
    weak: "melee",
    minCombat: 110,
    atype: "magic",
    drops: [
      ["dragon_bones", 1, 3, 5],
      ["inquisitors_great_helm", 1 / 150, 1, 1],
      ["inquisitors_hauberk", 1 / 150, 1, 1],
      ["inquisitors_plateskirt", 1 / 150, 1, 1],
      ["nightmare_staff", 1 / 120, 1, 1],
      ["eldritch_nightmare_staff", 1 / 900, 1, 1],
      ["clue_elite", 1 / 40, 1, 1],
      ["pet:little_nightmare", 4e-4, 1, 1],
    ],
  }),
  gear(
    "gladiator_torso",
    "Fighter torso",
    "body",
    [0, 4, 62],
    { defence: 40 },
    { kind: "platebody", tint: "#7a4a2a", untradeable: !0, value: 1 },
  ),
  gear(
    "penance_gloves",
    "Penance gloves",
    "hands",
    [6, 6, 6],
    { defence: 40 },
    { kind: "gloves", tint: "#5a3a2a", untradeable: !0, value: 1 },
  ),
  gear("fighter_hat", "Fighter hat", "head", [0, 3, 10], { defence: 45 }, { kind: "hat", tint: "#c84a2a", untradeable: !0, value: 1 }));
const BA_SHOP = [
    ["gladiator_torso", 150],
    ["penance_gloves", 80],
    ["fighter_hat", 120],
  ],
  BAWAVES = [];
for (let e = 1; e <= 9; e++)
  (MON({
    id: "ba_w" + e,
    name: `Penance wave ${e}`,
    icon: "👹",
    hue: 20 * e,
    lvl: 30 + 12 * e,
    hp: 40 + 18 * e,
    atk: 30 + 12 * e,
    def: 20 + 10 * e,
    mh: 4 + 2 * e,
    spd: 2.6,
    area: "minigames",
    raid: "ba",
    order: e - 1,
    minCombat: 40,
    drops: [],
  }),
    BAWAVES.push("ba_w" + e));
(MON({
  id: "ba_queen",
  name: "Penance Queen",
  icon: "👑",
  hue: 0,
  lvl: 209,
  hp: 400,
  atk: 180,
  def: 120,
  mh: 22,
  spd: 3,
  area: "minigames",
  raid: "ba",
  order: 9,
  boss: !0,
  minCombat: 40,
  drops: [],
}),
  BAWAVES.push("ba_queen"));
const RUNS = {
  caves: {
    list: CAVES,
    name: "Fight Caves",
    icon: "🌋",
    done: (e) => (add("molten_cape", 1), logItem("molten_cape", 1), add("obsidiancoin", 8e3), "a Fire cape and 8,000 tokkul"),
    desc: "Five waves of TzHaar, then TzTok-Jad. Rewards a Fire cape and tokkul. Combat 60+.",
  },
  inferno: {
    list: INFERNO,
    name: "Inferno",
    icon: "☄️",
    need: () => have("molten_cape") || "molten_cape" === S.equip.cape,
    needTxt: "Bring a Fire cape (it is sacrificed)",
    start: () => {
      (have("molten_cape") ? remove("molten_cape", 1) : (S.equip.cape = null), recalc());
    },
    done: (e) => (
      add("hellsgate_cape", 1),
      logItem("hellsgate_cape", 1),
      add("obsidiancoin", 16e3),
      rnd() < 0.01 * M.luck && givePet("pyre_whelp"),
      "an Infernal cape and 16,000 tokkul"
    ),
    desc: "Six waves of Jal, then TzKal-Zuk. Costs a Fire cape. Rewards an Infernal cape. Combat 100+.",
  },
  gauntlet: {
    list: GAUNT,
    name: "The Gauntlet",
    icon: "🐇",
    done: () => gauntLoot(1 / 14, 5e-4),
    desc: "Crystalline creatures then the Hunllef. 1/14 chance per run of crystal armour, Blade of saeldor or Bow of faerdhinen. Combat 90+.",
  },
  cgauntlet: {
    list: CGAUNT,
    name: "Corrupted Gauntlet",
    icon: "🩸",
    need: () => (S.raids?.gauntlet || 0) >= 10,
    needTxt: "Complete the Gauntlet 10 times",
    done: () => gauntLoot(1 / 6, 1 / 800),
    desc: "The Corrupted Hunllef: much harder, 1/6 purple chance. Unlocks after 10 Gauntlet runs.",
  },
  ba: {
    list: BAWAVES,
    name: "Barbarian Assault",
    icon: "🪓",
    done: () => ((S.ba = (S.ba || 0) + 25), "25 honour points"),
    desc: "Nine Penance waves, then the Queen. 25 honour points per run for the Fighter torso, Penance gloves and Fighter hat. Combat 40+.",
  },
};
function gauntLoot(e, a) {
  if (rnd() < e * M.luck) {
    const e = pickWeighted(GAUNT_LOOT);
    return (rareGet(e, 1, "drop"), logItem(e, 1), rnd() < 50 * a && givePet("crystalling"), "💜 " + ITEMS[e].name);
  }
  const t = randInt(2e4, 6e4);
  return (gainCoins(t), add("cut_bloodstone", randInt(1, 3)), `🪙${fmt(t)} and dragonstones`);
}
((raidKill = ((e) =>
  function (a) {
    const t = RUNS[a.raid];
    if (!t) return e(a);
    if (a.order < t.list.length - 1) return ((S.combat.mon = t.list[a.order + 1]), void (UI.force = !0));
    const n = (S.raids ||= {});
    n[a.raid] = (n[a.raid] || 0) + 1;
    const i = t.done(a),
      r = `${t.icon} ${t.name} complete (${n[a.raid]}): ${i}`;
    (OFF ? OFFLOG.push(r) : (toast(r, String(i).startsWith("💜") || "inferno" === a.raid ? "pet" : "rare", 7e3), SFX.play("clue")),
      t.start || "caves" === a.raid || "inferno" === a.raid ? (retreat(), (S.combat.mon = t.list[0])) : (S.combat.mon = t.list[0]),
      (UI.force = !0));
  })(raidKill)),
  (viewCombat = ((e) =>
    function () {
      const a = e();
      if ("minigames" !== (UI.area || curMon().area) || "monsters" !== UI.ctab) return a;
      const n = S.raids || {},
        i = curMon(),
        r = Object.entries(RUNS)
          .map(([e, a]) => {
            const t = a.need && !a.need(),
              r = i.raid === e ? i.order : -1;
            return `<div class="panel"><h3>${a.icon} ${a.name} <small class="muted">· ${fmt(n[e] || 0)} completions</small></h3><p class="small">${a.desc}</p>\n      ${r >= 0 ? `<p class="small">Wave ${r + 1}/${a.list.length}: <b>${i.name}</b></p>` : ""}\n      ${"ba" === e ? `<p class="small">Honour points: <b class="y">${fmt(S.ba || 0)}</b></p><div class="chips">${BA_SHOP.map(([e, a]) => `<button class="chip ${(S.ba || 0) < a ? "locked" : ""}" data-act="ba-buy" data-id="${e}">${itemIcon(e)} ${ITEMS[e].name} · ${a}</button>`).join("")}</div>` : ""}\n      <button class="btn big ${t ? "disabled" : ""}" data-act="run-start" data-id="${e}">${t ? "🔒 " + a.needTxt : S.combat.fighting && i.raid === e ? "In progress…" : "Start"}</button></div>`;
          })
          .join(""),
        s = a.indexOf('<div class="list">');
      return s > 0 ? a.slice(0, s) + r + a.slice(s) : a + r;
    })(viewCombat)),
  (OUTFITS.smith = ["smithing", "#5a5a6a", "Smiths'"]),
  (OUTFITS.raiments = ["spellcraft", "#3ac8a8", "Raiments"]),
  ["smith", "raiments"].forEach((e) => {
    const [a, t, n] = OUTFITS[e];
    OUTFIT_PIECES.forEach(([a, i, r]) =>
      gear(`${e}_${a}`, `${n} ${a}`, i, [0, 0, 0], null, { kind: r, tint: t, outfit: e, untradeable: !0, value: 5e4, rare: !0 }),
    );
  }),
  it7("foundry_crate", "Kovac's crate", 1, "crate", "#5a5a6a", { cat: "misc", open: !0 }),
  it7("riftguard_pouch", "Rewards guardian pouch", 1, "crate", "#3ac8a8", { cat: "misc", open: !0 }),
  (PETS.voidborn_protector = { name: "Abyssal protector", icon: "👁️", st: null, chance: 0, desc: "+5% Runecrafting speed" }),
  (PETS.kovac = { name: "Little Kovac", icon: "🔨", st: null, chance: 0, desc: "+5% Smithing speed" }),
  (CRATES.foundry_crate = {
    outfit: "smith",
    pet: "kovac",
    loot: [
      ["coins", 500, 4e3],
      ["steel_bar", 5, 15],
      ["bluesteel_bar", 3, 10],
      ["ancientmetal_bar", 2, 6],
      ["volcanic_bar", 1, 2],
    ],
  }),
  (CRATES.riftguard_pouch = {
    outfit: "raiments",
    pet: "voidborn_protector",
    loot: [
      ["coins", 300, 3e3],
      ["nature_glyphstone", 20, 60],
      ["law_glyphstone", 15, 40],
      ["death_glyphstone", 10, 30],
      ["spirit_essence", 50, 150],
    ],
  }),
  A7({
    id: "a_giants_foundry",
    st: "anvil",
    name: "⚒️ Giants' Foundry commission",
    lvl: 15,
    xp: 140,
    hp: 14,
    inp: { steel_bar: 2 },
    out: {},
    icon: "foundry_crate",
    crate: ["foundry_crate", 1 / 8],
  }),
  A7({
    id: "rc_riftguard",
    st: "runealtar",
    name: "🌀 Guardians of the Rift",
    lvl: 27,
    xp: 55,
    hp: 8,
    inp: { spirit_essence: 2 },
    out: { cosmic_glyphstone: 1, nature_glyphstone: 1 },
    icon: "riftguard_pouch",
    crate: ["riftguard_pouch", 0.1],
  }),
  (recalc4 = ((e) =>
    function () {
      (e(),
        S.asc &&
          (S.pets.kovac && ((M.rate.anvil *= 1.05), (M.rate.furnace *= 1.05)), S.pets.voidborn_protector && (M.rate.runealtar *= 1.05)));
    })(recalc4)),
  QUESTS.push(
    {
      id: "fremmy",
      name: "The Fremennik Trials",
      icon: "🛶",
      qp: 3,
      req: { skills: { fletching: 25, crafting: 40, woodcutting: 40 } },
      xp: { strength: 2800, defence: 2800, attack: 2800 },
      give: { helm_of_neitiznot: 1 },
      buff: { sk: { crafting: 1.05 } },
      txt: "Helm of neitiznot · +5% Crafting XP",
    },
    {
      id: "sotf",
      name: "Sins of the Father",
      icon: "🧛",
      qp: 2,
      req: { qp: 35, skills: { woodcutting: 62, fletching: 60, crafting: 56, rooftop: 52, bosshunter: 50, magic: 49 } },
      xp: { woodcutting: 15e3, fletching: 15e3 },
      buff: { st: { forest: 1.1, fletch: 1.1 } },
      txt: "+10% Woodcutting & Fletching speed",
    },
    {
      id: "mm2",
      name: "Monkey Madness II",
      icon: "🦍",
      qp: 4,
      req: { qp: 40, skills: { bosshunter: 69, crafting: 70, hunter: 60, rooftop: 55, thieving: 55, darkmagic: 60 } },
      xp: { bosshunter: 25e3, rooftop: 2e4, thieving: 2e4, hunter: 2e4 },
      give: { sunstone_shard: 1 },
      buff: { st: { thieve: 1.1, hunt: 1.1 } },
      txt: "A zenyte shard · +10% Thieving & Hunter speed",
    },
    {
      id: "wgs",
      name: "While Guthix Sleeps",
      icon: "🌳",
      qp: 5,
      req: { qp: 60, skills: { thieving: 72, magic: 67, rooftop: 66, farming: 65, brewing: 65, hunter: 62 } },
      xp: { magic: 4e4, farming: 4e4, brewing: 4e4 },
      buff: { luck: 1.05, xp: 1.03 },
      txt: "+5% rare drops & +3% all XP",
    },
    {
      id: "legends",
      name: "Legends' Quest",
      icon: "🏆",
      qp: 4,
      req: {
        qp: 70,
        skills: {
          rooftop: 50,
          crafting: 50,
          brewing: 45,
          magic: 56,
          mining: 52,
          prayer: 42,
          smithing: 50,
          strength: 50,
          thieving: 50,
          woodcutting: 50,
        },
      },
      xp: { strength: 15e3, defence: 15e3, prayer: 15e3 },
      coins: 5e5,
      buff: { allst: 1.05 },
      txt: "Legends' cape · every worker +5%",
    },
  ),
  (QP_TOTAL = QUESTS.reduce((e, a) => e + a.qp, 0)));
const TUT = [
  ["Tap the Mine 10 times", () => S.lifetime.taps >= 10, 100],
  ["Hire your first worker", () => Object.values(S.workers).some((e) => e > 0), 200],
  ["Smelt a bronze bar", () => have("bronze_bar") || LV.smithing >= 2, 300],
  ["Equip a weapon", () => !!S.equip.weapon, 300],
  ["Kill a monster", () => S.lifetime.kills >= 1, 400],
  ["Buy an upgrade", () => Object.keys(S.upgrades).length >= 1, 500],
  ["Reach total level 100", () => totalLevel() >= 100, 2e3],
];
function tutorialPanel() {
  const e = (S.lifetime.tut ||= {});
  if (e.done || S.asc.count > 0 || (S.trans?.count || 0) > 0) return "";
  let a = !1;
  return (
    TUT.forEach(([t, n, i], r) => {
      !e[r] && n() && ((e[r] = 1), gainCoins(i), (a = !0), OFF || toast(`✅ ${t}: +🪙${i}`, "rare"));
    }),
    TUT.every((a, t) => e[t])
      ? ((e.done = 1), add("xp_lamp", 2), toast("🎓 Tutorial complete! Have 2 Chance Cards.", "pet"), "")
      : `<div class="panel tut"><h3>🎓 Getting started</h3>${TUT.map(([a, , t], n) => `<div class="${e[n] ? "cb-green" : ""}">${e[n] ? "✔" : "○"} ${a} <small class="muted">+🪙${t}</small></div>`).join("")}</div>`
  );
}
!(function () {
  const page = (e, a, t, n, i) => CLOG.push({ id: e, name: a, icon: t, cat: n, items: i });
  (page("echo", "Echoes", "✴️", "Bosses", ["ring_of_echoes", "echo_cape"]),
    page("gauntlet", "The Gauntlet", "🐇", "Minigames", [...GAUNT_LOOT.map((e) => e[0]), "pet:youngllef"]),
    page("nightmare", "The Nightmare", "👁️‍🗨️", "Bosses", [
      "inquisitors_great_helm",
      "inquisitors_hauberk",
      "inquisitors_plateskirt",
      "nightmare_staff",
      "eldritch_nightmare_staff",
      "pet:little_nightmare",
    ]),
    page(
      "ba",
      "Barbarian Assault",
      "🪓",
      "Minigames",
      BA_SHOP.map((e) => e[0]),
    ),
    page("skillmini", "Foundry & Rift", "⚒️", "Skilling", [
      ...["smith", "raiments"].flatMap((e) => OUTFIT_PIECES.map(([a]) => `${e}_${a}`)),
      "pet:kovac",
      "pet:voidborn_protector",
    ]),
    CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)));
  const addS = (e, a) => (SOURCES[e] ||= []).push(a);
  (GAUNT_LOOT.forEach(([e]) => addS(e, "The Gauntlet / Corrupted Gauntlet")),
    BA_SHOP.forEach(([e, a]) => addS(e, `Barbarian Assault (${a} honour points)`)),
    ["smith", "raiments"].forEach((e) =>
      OUTFIT_PIECES.forEach(([a]) =>
        addS(`${e}_${a}`, ("smith" === e ? "Giants' Foundry crates" : "Guardians of the Rift pouches") + " · +2.5% XP each (just own it)"),
      ),
    ),
    addS("echo_shard", "Echo bosses (after Transcending)"),
    addS("ring_of_echoes", "Echo bosses (1/300)"),
    addS("echo_cape", "Echo bosses (1/800)"),
    addS("molten_cape", "Fight Caves run"),
    addS("hellsgate_cape", "Inferno run"),
    ach("relic_4", "Relic Hunter", "Pick all four relics in one run", "🔮", (e) => Object.keys(e.S.relic?.picks || {}).length >= 4, 15),
    ach("chal_1", "Challenger", "Complete an ascension challenge", "🏁", (e) => Object.keys(e.S.lifetime.chal || {}).length >= 1, 20),
    ach("chal_all", "Master of Trials", "Complete every challenge", "🏆", (e) => CHALLENGES.every((a) => e.S.lifetime.chal?.[a.id]), 75),
    ach("inferno_run", "Into the Fire", "Complete an Inferno run", "☄️", (e) => (e.S.raids?.inferno || 0) >= 1, 40),
    ach("cg_1", "Corrupted", "Complete the Corrupted Gauntlet", "🩸", (e) => (e.S.raids?.cgauntlet || 0) >= 1, 30),
    ach("echo_kill", "Echo Slayer", "Defeat an Echo boss", "✴️", (e) => Object.keys(e.S.kills).some((e) => e.startsWith("echo_")), 30));
})();
for (const e of MONSTERS) MONSTER_BY_ID[e.id] = e;
Object.keys(ITEMS).forEach((e) => {
  e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
});
for (const e of [
  "bow_of_faerdhinen",
  "blade_of_saeldor",
  "crystal_helm",
  "crystal_body",
  "crystal_legs",
  "inquisitors_great_helm",
  "inquisitors_hauberk",
  "inquisitors_plateskirt",
  "nightmare_staff",
  "eldritch_nightmare_staff",
])
  GE_SET.has(e) || (GE_ITEMS.push(e), GE_SET.add(e));
((ensureTargets = ((e) =>
  function () {
    e();
    for (const e of STATION_ORDER) (S.target[e] && ACTIONS[S.target[e]]) || (S.target[e] = STATION_ACTIONS[e][0].id);
  })(ensureTargets)),
  Object.assign(VIEWS, { ascension: viewAscension, combat: viewCombat, skills: viewSkills }),
  (viewSig = ((e) =>
    function () {
      return "ascension" === UI.view
        ? e() + JSON.stringify(S.relic || {}) + JSON.stringify(S.chal || {}) + S.nextChal + totalLevel()
        : "skills" === UI.view
          ? e() +
            JSON.stringify(S.relic?.picks || {}) +
            RELIC_TIERS.filter((e) => totalLevel() >= e).length +
            JSON.stringify(S.lifetime.tut || {})
          : "combat" === UI.view && "monsters" === UI.ctab
            ? e() + JSON.stringify(S.raids || {}) + (S.ba || 0) + have("echo_shard") + have("molten_cape")
            : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const a = e.target.closest("[data-act]");
      if (!a) return;
      const t = a.dataset;
      let n = !0;
      switch (t.act) {
        case "relic": {
          const e = +t.i;
          if (!S.relic || S.relic.picks[e] || totalLevel() < RELIC_TIERS[e]) break;
          ((S.relic.picks[e] = t.id), recalc());
          const a = relicDef(t.id);
          (toast(`${a.icon} Relic chosen: <b>${a.name}</b> (${a.desc})`, "pet"), SFX.play("ach"));
          break;
        }
        case "chal-pick":
          S.nextChal = S.nextChal === t.id ? null : t.id;
          break;
        case "echo-trade":
          if (have("echo_shard") < 400) {
            toast("You need 400 echo shards.", "warn");
            break;
          }
          (remove("echo_shard", 400),
            (S.trans ||= { count: 0, shards: 0, perks: {} }).shards++,
            toast("✴️ The shards fuse into a divine shard!", "pet"),
            SFX.play("pet"));
          break;
        case "run-start": {
          const e = RUNS[t.id];
          if (!e) break;
          const a = curMon();
          if (S.combat.fighting && a.raid === t.id) break;
          if (e.need && !e.need()) {
            toast("🔒 " + e.needTxt, "warn");
            break;
          }
          (S.combat.fighting && retreat(), e.start?.(), (S.combat.mon = e.list[0]), startFight());
          break;
        }
        case "ba-buy": {
          const e = BA_SHOP.find((e) => e[0] === t.id);
          if ((S.ba || 0) < e[1]) {
            toast(`You need ${e[1]} honour points.`, "warn");
            break;
          }
          ((S.ba -= e[1]), add(e[0], 1), logItem(e[0], 1), toast(`🪓 You receive a ${ITEMS[e[0]].name}.`, "rare"));
          break;
        }
        default:
          n = !1;
      }
      n && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext11.js
