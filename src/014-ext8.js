"use strict";
function permBuffs() {
  const e = [];
  for (const t of QUESTS) S.quests?.[t.id] && e.push(t.buff || {});
  for (const t of DIARIES)
    t.tiers.forEach((a, s) => {
      S.diary?.[t.id + s] && e.push(a.buff || {});
    });
  return e;
}
function masteryLvl(e) {
  if (!S?.xp || !LV[e] || LV[e] < MAX_LVL[e]) return 0;
  const t = S.xp[e] - XP_TABLE[MAX_LVL[e]];
  return t > 0 ? Math.min(50, Math.floor(Math.sqrt(t / 25e4))) : 0;
}
function masteryXp(e) {
  return 1 + 0.01 * masteryLvl(e);
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S.asc)) {
      for (const e of permBuffs()) {
        if (
          (e.xp && (M.xp *= e.xp),
          e.cxp && (M.cxp *= e.cxp),
          e.luck && (M.luck *= e.luck),
          e.sell && (M.sell *= e.sell),
          e.dmg && (M.dmg *= e.dmg),
          e.st)
        )
          for (const t in e.st) void 0 !== M.rate[t] && ((M.rate[t] *= e.st[t]), (M.tap[t] *= e.st[t]));
        if (e.allst) for (const t of STATION_ORDER) M.rate[t] *= e.allst;
      }
      for (const e of STATION_ORDER) {
        const t = 1 + 0.01 * masteryLvl(STATIONS[e].skill);
        ((M.rate[e] *= t), (M.tap[e] *= t));
      }
    }
  })(recalc4)),
  (skillXpMult = ((e) =>
    function (t) {
      let a = e(t);
      for (const e of permBuffs()) e.sk?.[t] && (a *= e.sk[t]);
      return a;
    })(skillXpMult)),
  (offlineHours = ((e) =>
    function () {
      return e() + permBuffs().reduce((e, t) => e + (t.offline || 0), 0);
    })(offlineHours)),
  (weaponVs = ((e) =>
    function (t) {
      let a = e(t);
      if (t?.dragon) for (const e of permBuffs()) e.dragon && (a *= e.dragon);
      return a;
    })(weaponVs)),
  (skillHead = ((e) =>
    function (t) {
      const a = e(t);
      if (LV[t] < MAX_LVL[t]) return a;
      const s = masteryLvl(t),
        n = Math.max(0, S.xp[t] - XP_TABLE[MAX_LVL[t]]),
        i = 25e4 * Math.pow(s + 1, 2);
      return (
        a +
        `<div class="panel glow small">✨ <b>${SKILLS[t].name} overflow ${s}/50</b> <small class="muted">(XP past the cap)</small> · +${s}% speed & XP · ${s >= 50 ? "MAXED" : `${fmt(Math.max(0, i - n))} XP to overflow ${s + 1}`}</div>`
      );
    })(skillHead)));
const QUESTS = [
  {
    id: "cook",
    name: "Cook's Assistant",
    icon: "🍳",
    qp: 1,
    req: { skills: { cooking: 5 } },
    give: { egg: 0 },
    cost: { raw_chicken: 0 },
    xp: { cooking: 300 },
    buff: { sk: { cooking: 1.05 } },
    txt: "+5% Cooking XP",
  },
  {
    id: "doric",
    name: "Doric's Quest",
    icon: "⛏️",
    qp: 1,
    req: { skills: { mining: 15 } },
    cost: { copper_ore: 6, iron_ore: 4 },
    xp: { mining: 1300 },
    coins: 1800,
    buff: { st: { anvil: 1.05 } },
    txt: "Doric's anvil: +5% Anvil speed",
  },
  {
    id: "glyph_myst",
    name: "Rune Mysteries",
    icon: "🌀",
    qp: 1,
    req: { skills: { spellcraft: 1 } },
    cost: { spirit_essence: 25 },
    xp: { spellcraft: 250 },
    buff: { st: { runealtar: 1.1 } },
    txt: "Air talisman: +10% Runecrafting speed",
  },
  {
    id: "waterfall",
    name: "Waterfall Quest",
    icon: "💧",
    qp: 1,
    req: { skills: { attack: 20 } },
    cost: { rope: 0 },
    xp: { attack: 13750, strength: 13750 },
    give: { cut_diamond: 2, gold_bar: 2 },
    txt: "Diamonds, gold bars & big Attack/Strength XP",
  },
  { id: "witch", name: "Witch's House", icon: "🏚️", qp: 4, req: { skills: { health: 25 } }, xp: { health: 6325 }, txt: "Hitpoints XP" },
  {
    id: "eagle",
    name: "Eagles' Peak",
    icon: "🦅",
    qp: 2,
    req: { skills: { hunter: 27 } },
    cost: { feather: 50 },
    xp: { hunter: 2500 },
    buff: { st: { hunt: 1.1 } },
    txt: "+10% Hunter speed",
  },
  {
    id: "lostcity",
    name: "Lost City",
    icon: "🧚",
    qp: 3,
    req: { skills: { crafting: 31, woodcutting: 36 } },
    xp: { crafting: 2e3 },
    buff: { luck: 1.05 },
    txt: "Zanaris: rare drops +5% more likely",
  },
  {
    id: "dragon1",
    name: "Dragon Slayer I",
    icon: "🐉",
    qp: 2,
    req: { qp: 10, combat: 40, kills: { green_dragon: 1 } },
    cost: { anti_dragon_shield: 0 },
    xp: { strength: 18650, defence: 18650 },
    buff: { dragon: 1.05 },
    txt: "+5% damage against dragons",
  },
  {
    id: "mm1",
    name: "Monkey Madness I",
    icon: "🐒",
    qp: 3,
    req: { qp: 15, skills: { rooftop: 30 }, combat: 50 },
    xp: { attack: 35e3, defence: 35e3 },
    give: { dragon_scimitar: 1 },
    buff: { cxp: 1.05 },
    txt: "Dragon scimitar · +5% combat XP",
  },
  {
    id: "fairy2",
    name: "Fairytale II",
    icon: "🍄",
    qp: 2,
    req: { qp: 15, skills: { farming: 49, brewing: 57 } },
    xp: { farming: 3500, brewing: 3500 },
    buff: { offline: 2 },
    txt: "Fairy rings: +2h offline progress",
  },
  {
    id: "dt1",
    name: "Desert Treasure I",
    icon: "🏜️",
    qp: 3,
    req: { qp: 20, skills: { magic: 50, thieving: 53, darkmagic: 50, bosshunter: 10 }, kills: { deepkin_rex: 1 } },
    cost: { blood_glyphstone: 50, death_glyphstone: 100 },
    xp: { magic: 2e4 },
    buff: { ancients: !0 },
    txt: "Ancient Magicks: magic max hit +15%",
  },
  {
    id: "rfd",
    name: "Recipe for Disaster",
    icon: "🍲",
    qp: 10,
    req: {
      qp: 25,
      skills: {
        cooking: 70,
        rooftop: 48,
        mining: 50,
        fishing: 53,
        thieving: 53,
        brewing: 25,
        magic: 59,
        smithing: 40,
        darkmagic: 50,
        ranged: 40,
        crafting: 40,
        fletching: 10,
        woodcutting: 36,
      },
    },
    xp: { cooking: 2e4 },
    give: { crypt_gloves: 1 },
    buff: { st: { range: 1.1 } },
    txt: "Barrows gloves · +10% Cooking speed",
  },
  {
    id: "moonlit",
    name: "Lunar Diplomacy",
    icon: "🌙",
    qp: 2,
    req: { qp: 30, skills: { magic: 65, crafting: 61, mining: 60, woodcutting: 55, darkmagic: 49, defence: 40, brewing: 5 } },
    cost: { astral_glyphstone: 50 },
    xp: { magic: 5e3, spellcraft: 5e3 },
    buff: { sk: { brewing: 1.1, farming: 1.1 } },
    txt: "Lunar spells: +10% Herblore & Farming XP",
  },
  {
    id: "construct",
    name: "Love Story",
    icon: "🏡",
    qp: 2,
    req: { qp: 20, skills: { construction: 68, crafting: 67, magic: 77 } },
    cost: { redmaple_plank: 20 },
    xp: { construction: 15e3 },
    buff: { st: { workbench: 1.15, sawmill: 1.15 } },
    txt: "+15% Construction speed",
  },
  {
    id: "dt2",
    name: "Desert Treasure II",
    icon: "💀",
    qp: 5,
    req: { qp: 45, skills: { darkmagic: 75, magic: 75, thieving: 70, brewing: 62, spellcraft: 60, construction: 60 }, combat: 100 },
    cost: { blood_glyphstone: 500, soul_glyphstone: 500 },
    xp: { magic: 6e4, bosshunter: 3e4 },
    buff: { dmg: 1.05 },
    txt: "+5% damage with everything",
  },
  {
    id: "ds2",
    name: "Dragon Slayer II",
    icon: "🐲",
    qp: 5,
    req: {
      qp: 50,
      skills: { magic: 75, smithing: 70, mining: 68, crafting: 62, rooftop: 60, thieving: 60, construction: 50, health: 50 },
      kills: { rimewyrm: 1 },
    },
    xp: { smithing: 25e3, mining: 18e3, rooftop: 15e3 },
    coins: 25e4,
    buff: { dragon: 1.15 },
    txt: "+15% damage against dragons",
  },
  {
    id: "sote",
    name: "Song of the Elves",
    icon: "🧝",
    qp: 1,
    req: {
      qp: 55,
      skills: { rooftop: 70, construction: 70, farming: 70, brewing: 70, hunter: 70, mining: 70, smithing: 70, woodcutting: 70 },
    },
    xp: { rooftop: 2e4, construction: 2e4, farming: 2e4, brewing: 2e4, hunter: 2e4, mining: 2e4, smithing: 2e4, woodcutting: 2e4 },
    buff: { allst: 1.1 },
    txt: "Prifddinas: every worker +10% faster",
  },
];
gear("quest_cape", "Quest point cape", "cape", [0, 0, 9], null, {
  kind: "cape",
  tint: "#2a5ad8",
  trim: "#e8e8e8",
  untradeable: !0,
  value: 1,
});
let QP_TOTAL = QUESTS.reduce((e, t) => e + t.qp, 0);
const questPoints = () => QUESTS.reduce((e, t) => e + (S.quests?.[t.id] ? t.qp : 0), 0);
function questReqs(e) {
  const t = [],
    a = e.req || {};
  (a.qp && t.push([`${a.qp} quest points`, questPoints() >= a.qp]), a.combat && t.push([`Combat ${a.combat}`, combatLevel() >= a.combat]));
  for (const e in a.skills || {}) t.push([`${SKILLS[e].icon} ${SKILLS[e].name} ${a.skills[e]}`, LV[e] >= a.skills[e]]);
  for (const e in a.kills || {}) MONSTER_BY_ID[e] && t.push([`Defeat ${MONSTER_BY_ID[e].name}`, (S.kills[e] || 0) >= a.kills[e]]);
  for (const a in e.cost || {}) e.cost[a] > 0 && ITEMS[a] && t.push([`${e.cost[a]} × ${ITEMS[a].name}`, have(a) >= e.cost[a]]);
  return t;
}
function doQuest(e) {
  const t = QUESTS.find((t) => t.id === e);
  if (t && !S.quests[e]) {
    if (!questReqs(t).every((e) => e[1])) return toast("You don’t meet the requirements yet.", "warn");
    for (const e in t.cost || {}) t.cost[e] > 0 && remove(e, t.cost[e]);
    S.quests[e] = Date.now();
    for (const e in t.xp || {}) gainXP(e, t.xp[e] / (M.xp * (COMBAT_SKILLS.includes(e) ? M.cxp : SKILL_XP_RATE)));
    for (const e in t.give || {}) t.give[e] > 0 && ITEMS[e] && (add(e, t.give[e]), logItem(e, t.give[e]));
    (t.coins && gainCoins(t.coins),
      questPoints() >= QP_TOTAL && !have("quest_cape") && (add("quest_cape", 1), logItem("quest_cape", 1)),
      recalc(),
      SFX.play("ach"),
      burst(),
      openModal(
        `<div class="item-modal"><h2>${t.icon} Quest complete!</h2><p>Congratulations, you have completed <b>${t.name}</b>.</p><p class="y">+${t.qp} quest point${t.qp > 1 ? "s" : ""} (${questPoints()}/${QP_TOTAL})</p><p class="small">${t.txt}</p>${questPoints() >= QP_TOTAL ? "<p>🧣 You earned the <b>Quest point cape</b>!</p>" : ""}<button class="btn big" data-act="close">Excellent!</button></div>`,
      ));
  }
}
function viewQuests() {
  const e = questPoints();
  return (
    subHead("🗺️ Quests") +
    `<div class="panel"><p>Quest points: <b class="y">${e}/${QP_TOTAL}</b>. Quests give XP, items and <b>permanent bonuses</b>. They stay complete through ascension.</p></div>\n    <div class="list">${QUESTS.map(
      (e) => {
        const t = S.quests?.[e.id],
          a = questReqs(e),
          s = a.every((e) => e[1]);
        return `<div class="upg ${t ? "got" : s ? "" : "locked"}"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} <small class="muted">· ${e.qp} QP</small></b><small>🎁 ${e.txt}</small>\n        ${t ? "" : `<small>${a.map(([e, t]) => `<span class="${t ? "cb-green" : "cb-red"}">${t ? "✔" : "✗"} ${e}</span>`).join(" · ") || "No requirements"}</small>`}</div>\n        ${t ? '<span class="y">✔ Done</span>' : `<button class="btn ${s ? "" : "poor"}" data-act="quest" data-id="${e.id}">Start</button>`}</div>`;
      },
    ).join("")}</div>`
  );
}
maxHit = ((e) =>
  function (t, a) {
    const s = e(t, a);
    return S.quests?.dt1 && "magic" === wclass() ? Math.floor(1.15 * s) : s;
  })(maxHit);
const kc = (e) => S.kills[e] || 0,
  lt = (e) => S.lifetime[e] || 0,
  DIARIES = [
    {
      id: "lumb",
      name: "Lumbridge",
      icon: "🏰",
      tiers: [
        {
          tasks: [
            ["Kill 25 cows", () => kc("cow") >= 25],
            ["Reach Cooking 15", () => LV.cooking >= 15],
            ["Reach Woodcutting 15", () => LV.woodcutting >= 15],
          ],
          coins: 5e3,
          buff: { sk: { cooking: 1.03 } },
          txt: "+3% Cooking XP",
        },
        {
          tasks: [
            ["Reach Runecrafting 20", () => LV.spellcraft >= 20],
            ["Reach Firemaking 40", () => LV.darkmagic >= 40],
            ["Complete Rune Mysteries", () => S.quests?.glyph_myst],
          ],
          coins: 25e3,
          buff: { st: { runealtar: 1.05 } },
          txt: "+5% Runecrafting speed",
        },
        {
          tasks: [
            ["Reach Cooking 70", () => LV.cooking >= 70],
            ["Reach Woodcutting 70", () => LV.woodcutting >= 70],
            ["Complete Recipe for Disaster", () => S.quests?.rfd],
          ],
          coins: 15e4,
          buff: { st: { range: 1.1, forest: 1.05 } },
          txt: "+10% Cooking & +5% Woodcutting speed",
        },
        {
          tasks: [
            ["Reach Runecrafting 77", () => LV.spellcraft >= 77],
            ["Reach Woodcutting 99", () => LV.woodcutting >= 99],
            ["Reach Cooking 99", () => LV.cooking >= 99],
          ],
          coins: 1e6,
          buff: { allst: 1.05 },
          txt: "Explorer’s ring 4: every worker +5%",
        },
      ],
    },
    {
      id: "varrock",
      name: "Varrock",
      icon: "⚒️",
      tiers: [
        {
          tasks: [
            ["Reach Mining 15", () => LV.mining >= 15],
            ["Reach Smithing 15", () => LV.smithing >= 15],
            ["Complete Doric’s Quest", () => S.quests?.doric],
          ],
          coins: 5e3,
          buff: { st: { furnace: 1.05 } },
          txt: "Varrock armour 1: +5% Furnace speed",
        },
        {
          tasks: [
            ["Reach Smithing 40", () => LV.smithing >= 40],
            ["Reach Thieving 25", () => LV.thieving >= 25],
            ["Smelt or smith 2,000 items", () => lt("smith") >= 2e3 || LV.smithing >= 50],
          ],
          coins: 25e3,
          buff: { st: { furnace: 1.1 } },
          txt: "Varrock armour 2: +10% Furnace speed",
        },
        {
          tasks: [
            ["Reach Smithing 70", () => LV.smithing >= 70],
            ["Reach Mining 70", () => LV.mining >= 70],
            ["Reach Construction 50", () => LV.construction >= 50],
          ],
          coins: 15e4,
          buff: { st: { furnace: 1.15, anvil: 1.1 } },
          txt: "Varrock armour 3: +15% Furnace, +10% Anvil",
        },
        {
          tasks: [
            ["Reach Smithing 99", () => LV.smithing >= 99],
            ["Reach Mining 99", () => LV.mining >= 99],
            ["Reach Construction 85", () => LV.construction >= 85],
          ],
          coins: 1e6,
          buff: { st: { furnace: 1.2, anvil: 1.2, mine: 1.1 } },
          txt: "Varrock armour 4: +20% smithing, +10% mining",
        },
      ],
    },
    {
      id: "kandarin",
      name: "Kandarin",
      icon: "🎣",
      tiers: [
        {
          tasks: [
            ["Reach Fishing 20", () => LV.fishing >= 20],
            ["Reach Fletching 20", () => LV.fletching >= 20],
            ["Reach Agility 15", () => LV.rooftop >= 15],
          ],
          coins: 5e3,
          buff: { st: { fish: 1.05 } },
          txt: "+5% Fishing speed",
        },
        {
          tasks: [
            ["Reach Fishing 46", () => LV.fishing >= 46],
            ["Reach Hunter 40", () => LV.hunter >= 40],
            ["Fight Tempoross 50 times", () => (S.clog.reward_pool || 0) >= 1 || LV.fishing >= 60],
          ],
          coins: 25e3,
          buff: { st: { fish: 1.1, hunt: 1.05 } },
          txt: "+10% Fishing, +5% Hunter speed",
        },
        {
          tasks: [
            ["Reach Fishing 76", () => LV.fishing >= 76],
            ["Reach Fletching 75", () => LV.fletching >= 75],
            ["Reach Agility 60", () => LV.rooftop >= 60],
          ],
          coins: 15e4,
          buff: { st: { fletch: 1.1, rooftop_course: 1.1 } },
          txt: "+10% Fletching & Agility speed",
        },
        {
          tasks: [
            ["Reach Fishing 99", () => LV.fishing >= 99],
            ["Reach Fletching 99", () => LV.fletching >= 99],
            ["Reach Hunter 90", () => LV.hunter >= 90],
          ],
          coins: 1e6,
          buff: { sk: { fishing: 1.1, fletching: 1.1, hunter: 1.1 } },
          txt: "+10% XP in Fishing, Fletching & Hunter",
        },
      ],
    },
    {
      id: "morytania",
      name: "Morytania",
      icon: "🦇",
      tiers: [
        {
          tasks: [
            ["Reach Slayer 15", () => LV.bosshunter >= 15],
            ["Reach Prayer 20", () => LV.prayer >= 20],
            ["Kill 50 monsters", () => S.stats.kills >= 50],
          ],
          coins: 5e3,
          buff: { sk: { prayer: 1.05 } },
          txt: "+5% Prayer XP",
        },
        {
          tasks: [
            ["Reach Slayer 50", () => LV.bosshunter >= 50],
            ["Open 5 Barrows chests", () => (S.crypt?.chests || 0) >= 5],
            ["Reach Herblore 40", () => LV.brewing >= 40],
          ],
          coins: 25e3,
          buff: { sk: { bosshunter: 1.05 } },
          txt: "+5% Slayer XP",
        },
        {
          tasks: [
            ["Reach Slayer 75", () => LV.bosshunter >= 75],
            ["Open 25 Barrows chests", () => (S.crypt?.chests || 0) >= 25],
            ["Complete a Theatre of Blood", () => (S.raids?.bloodhall || 0) >= 1],
          ],
          coins: 15e4,
          buff: { luck: 1.05 },
          txt: "Morytania legs 3: +5% rare drops",
        },
        {
          tasks: [
            ["Reach Slayer 95", () => LV.bosshunter >= 95],
            ["Kill the Abyssal Sire", () => kc("voidborn_sire") >= 1],
            ["Complete 25 Theatres", () => (S.raids?.bloodhall || 0) >= 25],
          ],
          coins: 1e6,
          buff: { dmg: 1.05, luck: 1.05 },
          txt: "+5% damage & +5% rare drops",
        },
      ],
    },
    {
      id: "wildy",
      name: "Wilderness",
      icon: "☠️",
      tiers: [
        {
          tasks: [
            ["Kill a Revenant goblin", () => kc("rev_goblin") >= 1],
            ["Reach combat 30", () => combatLevel() >= 30],
            ["Reach Magic 20", () => LV.magic >= 20],
          ],
          coins: 5e3,
          buff: { sell: 1.02 },
          txt: "+2% sell prices",
        },
        {
          tasks: [
            ["Kill 25 revenants", () => kc("rev_goblin") + kc("rev_hobgoblin") + kc("rev_knight") + kc("rev_dragon") >= 25],
            ["Kill the Chaos Fanatic", () => kc("chaos_fanatic") >= 1],
            ["Reach combat 70", () => combatLevel() >= 70],
          ],
          coins: 25e3,
          buff: { luck: 1.03 },
          txt: "+3% rare drops",
        },
        {
          tasks: [
            ["Kill Scorpia", () => kc("scorpix") >= 1],
            ["Kill a Revenant dragon", () => kc("rev_dragon") >= 1],
            ["Reach combat 100", () => combatLevel() >= 100],
          ],
          coins: 15e4,
          buff: { dmg: 1.03 },
          txt: "+3% damage",
        },
        {
          tasks: [
            ["Kill Callisto, Venenatis & Vet'ion", () => ["ursa", "venomira", "vethor"].every((e) => kc(e))],
            ["Kill 500 revenants", () => kc("rev_knight") + kc("rev_dragon") + kc("rev_hobgoblin") >= 500],
            ["Reach combat 120", () => combatLevel() >= 120],
          ],
          coins: 1e6,
          buff: { luck: 1.1 },
          txt: "Wilderness sword 4: +10% rare drops",
        },
      ],
    },
  ],
  TIER_N = ["Easy", "Medium", "Hard", "Elite"];
function diaryClaim(e, t) {
  const a = DIARIES.find((t) => t.id === e),
    s = a?.tiers[t];
  if (s && !S.diary[e + t]) {
    if (t > 0 && !S.diary[e + (t - 1)]) return toast("Finish the previous tier first.", "warn");
    if (
      !s.tasks.every(([, e]) => {
        try {
          return e();
        } catch (e) {
          return !1;
        }
      })
    )
      return toast("Not every task is done yet.", "warn");
    ((S.diary[e + t] = Date.now()),
      gainCoins(s.coins),
      add("xp_lamp", t + 1),
      recalc(),
      toast(
        `${a.icon} ${a.name} ${TIER_N[t]} diary complete! ${s.txt} · 🪙${fmt(s.coins)} · ${t + 1} Chance Card${t ? "s" : ""}`,
        "pet",
        7e3,
      ),
      SFX.play("ach"));
  }
}
function viewDiaries() {
  const e = Object.keys(S.diary || {}).length,
    t = 4 * DIARIES.length;
  return (
    subHead("📔 Achievement diaries") +
    `<div class="panel small">Finish every task in a tier to claim coins, Chance Cards and a <b>permanent bonus</b>. ${e}/${t} tiers complete. Diaries stay complete through ascension.</div>` +
    DIARIES.map(
      (e) =>
        `<div class="panel"><h3>${e.icon} ${e.name}</h3>${e.tiers
          .map((t, a) => {
            const s = S.diary?.[e.id + a],
              n = t.tasks.map(([e, t]) => {
                let a = !1;
                try {
                  a = !!t();
                } catch (e) {}
                return [e, a];
              }),
              i = n.every((e) => e[1]);
            return `<div class="diary ${s ? "got" : ""}"><div class="row-between"><b>${TIER_N[a]}</b>${s ? '<span class="y">✔ Claimed</span>' : `<button class="btn small ${i ? "" : "poor"}" data-act="diary" data-id="${e.id}" data-i="${a}">Claim</button>`}</div>\n        <small>${n.map(([e, t]) => `<span class="${t || s ? "cb-green" : "muted"}">${t || s ? "✔" : "○"} ${e}</span>`).join("<br>")}</small><small class="y">🎁 ${t.txt} · 🪙${fmt(t.coins)}</small></div>`;
          })
          .join("")}</div>`,
    ).join("")
  );
}
function ensureTargets() {
  S.target ||= {};
  for (const e of STATION_ORDER) ACTIONS[S.target[e]] || (S.target[e] = STATION_ACTIONS[e][0].id);
}
function downloadSave() {
  save();
  const e = new Blob([localStorage.getItem(SAVE_KEY)], { type: "application/json" }),
    t = document.createElement("a");
  ((t.href = URL.createObjectURL(e)),
    (t.download = `clickscape-save-${dayKey()}.json`),
    document.body.appendChild(t),
    t.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(t.href), t.remove());
    }, 500),
    toast("💾 Save file downloaded."));
}
function loadSaveFile(e) {
  const t = new FileReader();
  ((t.onload = () => {
    try {
      const e = JSON.parse(t.result);
      if (!e || !e.xp) throw 0;
      ((SAVE_LOCK = !0),
        localStorage.setItem(SAVE_KEY, t.result),
        toast("💾 Save loaded, reloading…"),
        setTimeout(() => location.reload(), 300));
    } catch (e) {
      toast("That file is not a Clickscape save.", "warn");
    }
  }),
    t.readAsText(e));
}
((viewSkill = ((e) =>
  function () {
    return (ensureTargets(), e());
  })(viewSkill)),
  (VIEWS.skill = viewSkill),
  (ascend = ((e) =>
    function () {
      const t = S,
        a = S.asc.count;
      (e(), S !== t && S.asc.count !== a && ((S.quests = t.quests || {}), (S.diary = t.diary || {}), ensureTargets(), recalc(), save()));
    })(ascend)),
  document.addEventListener("change", (e) => {
    "savefile" === e.target.id && e.target.files[0] && loadSaveFile(e.target.files[0]);
  }));
const MUTE_KINDS = [
  ["lvlup", "🎉 Level-ups"],
  ["rare", "✨ Loot & drops"],
  ["", "💬 General messages"],
];
function applyCompact() {
  document.body.classList.toggle("compact", !!S.settings.compact);
}
((toast = ((e) =>
  function (t, a = "", s) {
    const n = S?.settings?.mute;
    return n && n[a || "gen"] && "warn" !== a && "pet" !== a ? e(t, a, 0) : e(t, a, s);
  })(toast)),
  (viewSettings = ((e) =>
    function () {
      const t = S.settings,
        a = t.mute || {};
      return e().replace(
        '<div class="panel"><h3>💾 Save</h3>',
        `<div class="panel"><h3>🎛️ Display</h3>\n      <label class="toggle"><input type="checkbox" data-act="compact" ${t.compact ? "checked" : ""}> Compact mode (smaller spacing, fewer animations)</label>\n      <h3>Bottom message bar</h3><p class="muted small">Hidden messages still appear in More → Game messages.</p>\n      ${MUTE_KINDS.map(([e, t]) => `<label class="toggle"><input type="checkbox" data-act="mutekind" data-id="${e || "gen"}" ${a[e || "gen"] ? "" : "checked"}> Show ${t}</label>`).join("")}</div>\n    <div class="panel"><h3>📁 Save file</h3><p class="muted small">Download a backup file, or load one on another device.</p>\n      <div class="row-btns"><button class="btn" data-act="savefile-dl">⬇️ Download save file</button><label class="btn">⬆️ Load save file<input type="file" id="savefile" accept=".json,application/json" hidden></label></div></div>\n    <div class="panel"><h3>💾 Save</h3>`,
      );
    })(viewSettings)));
const XPT = { start: Date.now(), x0: null, samples: [] };
function xptSample() {
  if (!S) return;
  const e = {};
  for (
    SKILL_ORDER.forEach((t) => (e[t] = S.xp[t])), XPT.x0 || (XPT.x0 = { ...e }), XPT.samples.push({ t: Date.now(), x: e });
    XPT.samples.length > 41;
  )
    XPT.samples.shift();
}
function viewTracker() {
  const e = Date.now(),
    t = XPT.samples[0] || { t: XPT.start, x: XPT.x0 || S.xp },
    a = Math.max(30, (e - t.t) / 1e3),
    s = SKILL_ORDER.map((e) => {
      const s = S.xp[e] - (t.x[e] || 0),
        n = S.xp[e] - ((XPT.x0 || {})[e] ?? S.xp[e]),
        i = (s / a) * 3600,
        o = MAX_LVL[e],
        r = LV[e];
      return { s: e, g: s, ses: n, ph: i, need: r < o ? xpT(e)[r + 1] - S.xp[e] : 0, L: r, cap: o };
    })
      .filter((e) => e.ses > 0.5 || e.ph > 0.5)
      .sort((e, t) => t.ph - e.ph);
  return (
    subHead("📈 XP tracker") +
    `<div class="panel small">Rates use the last ${fmtTime(a)} (rolling 20 minutes). Session started ${fmtTime((e - XPT.start) / 1e3)} ago.</div>\n    <div class="list">${s.map((e) => `<div class="upg"><div class="upg-icon">${SKILLS[e.s].icon}</div><div class="upg-main"><b>${SKILLS[e.s].name} ${e.L}</b><small><b class="y">${fmt(e.ph)}</b> XP/h · session +${fmt(e.ses)}</small>\n      <small>${e.L >= e.cap ? `✨ Overflow ${masteryLvl(e.s)}` : `Level ${e.L + 1} in ${e.ph > 0 ? fmtTime((e.need / e.ph) * 3600) : "—"} (${fmt(e.need)} XP)`}</small></div></div>`).join("") || '<div class="panel muted">Gain some XP and come back in a minute.</div>'}</div>`
  );
}
setInterval(xptSample, 3e4);
const bulkStations = () =>
    STATION_ORDER.filter((e) => (S.workers[e] || 0) > 0 || LV[STATIONS[e].skill] >= (STATION_ACTIONS[e][0]?.lvl || 1)),
  bulkCost = (e) => bulkStations().reduce((t, a) => t + hireCost(a, e), 0);
function bulkHire(e) {
  const t = bulkCost(e);
  if (S.coins < t) return toast(`You need 🪙${fmt(t)} to hire ${e} at every station.`, "warn");
  (bulkStations().forEach((t) => hire(t, e)),
    toast(`👷 Hired ${e} worker${e > 1 ? "s" : ""} at ${bulkStations().length} stations.`, "rare"));
}
viewUpgrades = ((e) =>
  function () {
    return (
      `<div class="panel row-between"><div><b>👷 Bulk hire</b><br><small class="muted">Hire at every station you can use (${bulkStations().length})</small></div><div class="shop-btns"><button class="btn" data-act="bulkhire" data-k="1" data-afford="${bulkCost(1)}">+1 · 🪙${fmt(bulkCost(1))}</button><button class="btn" data-act="bulkhire" data-k="10" data-afford="${bulkCost(10)}">+10</button></div></div>` +
      e()
    );
  })(viewUpgrades);
const EV_GAMES = ["sandwich", "drill", "quiz"];
let EVP = null;
function evPick(e) {
  const t = EVP;
  t &&
    ((EVP = null),
    closeModal(),
    e === t.ans
      ? (t.orig(t.ev, t.fake),
        t.orig({ icon: t.ev.icon, name: t.ev.name }, document.createElement("i")),
        toast("🎉 Correct! You earn a double reward.", "pet"))
      : (toast("❌ Wrong answer! The event vanishes in a puff of smoke.", "warn"), S.stats.events++));
}
claimEvent = ((e) =>
  function (t, a) {
    if (OFF || rnd() < 0.4 || UI.modal) return e(t, a);
    (a.remove(), (activeEvent = null));
    const s = EV_GAMES[randInt(0, 2)],
      n = document.createElement("i");
    if (((EVP = { ev: t, orig: e, fake: n, g: s }), "sandwich" === s)) {
      const e = [
        ["🥖", "baguette"],
        ["🍫", "chocolate bar"],
        ["🍩", "doughnut"],
        ["🥧", "meat pie"],
        ["🍕", "pizza"],
        ["🥨", "pretzel"],
        ["🧀", "cheese"],
        ["🍌", "banana"],
      ]
        .sort(() => rnd() - 0.5)
        .slice(0, 4);
      ((EVP.ans = randInt(0, 3)),
        openModal(
          `<div class="item-modal"><h2>🥪 The Sandwich Lady</h2><p>“Have a <b>${e[EVP.ans][1]}</b>, dearie! Go on, take it!”</p><div class="ev-grid">${e.map((e, t) => `<button class="btn ev-btn" data-act="evpick" data-i="${t}">${e[0]}</button>`).join("")}</div></div>`,
        ));
    } else if ("drill" === s) {
      const e = [
        ["🏃", "run on the spot"],
        ["🤸", "star jumps"],
        ["💪", "push-ups"],
        ["🦵", "sit-ups"],
      ].sort(() => rnd() - 0.5);
      ((EVP.ans = randInt(0, 3)),
        openModal(
          `<div class="item-modal"><h2>🪖 Sergeant Damien</h2><p>“Private! Give me <b>${e[EVP.ans][1]}</b>! NOW!”</p><div class="ev-grid">${e.map((e, t) => `<button class="btn ev-btn" data-act="evpick" data-i="${t}">${e[0]}<small>${e[1]}</small></button>`).join("")}</div></div>`,
        ));
    } else {
      const e = [
          ["🐟", "🐠", "🦈", "🦐"],
          ["⚔️", "🗡️", "🪓", "🔪"],
          ["💎", "💍", "📿", "👑"],
          ["🍎", "🍌", "🍇", "🍒"],
          ["🐶", "🐱", "🐭", "🐹"],
        ],
        t = randInt(0, e.length - 1);
      let a;
      do {
        a = randInt(0, e.length - 1);
      } while (a === t);
      const s = e[t]
        .slice(0, 3)
        .concat(e[a][randInt(0, 3)])
        .sort(() => rnd() - 0.5);
      ((EVP.ans = s.findIndex((a) => !e[t].includes(a))),
        openModal(
          `<div class="item-modal"><h2>🎩 The Quiz Master</h2><p>“Which one is the <b>odd one out</b>?”</p><div class="ev-grid">${s.map((e, t) => `<button class="btn ev-btn" data-act="evpick" data-i="${t}">${e}</button>`).join("")}</div></div>`,
        ));
    }
  })(claimEvent);
const STREAK_REWARDS = [
  ["coins", 1],
  ["xp_lamp", 1],
  ["casket", 3],
  ["coins", 2],
  ["mystery_box", 1],
  ["clue_medium", 1],
  ["chest", 1],
];
function checkStreak() {
  if (!S) return;
  const e = S.lifetime,
    t = dayKey();
  if (((e.streak ||= { day: null, n: 0, best: 0 }), e.streak.day === t)) return;
  const a = new Date();
  (a.setDate(a.getDate() - 1),
    (e.streak.n = e.streak.day === dayKey(a) ? e.streak.n + 1 : 1),
    (e.streak.day = t),
    (e.streak.best = Math.max(e.streak.best, e.streak.n)));
  const s = e.streak.n,
    [n, i] = STREAK_REWARDS[(s - 1) % 7],
    o = 1 + 0.5 * Math.floor((s - 1) / 7);
  let r;
  if ("coins" === n) {
    const e = Math.round(250 * i * Math.max(50, totalLevel()) * o);
    (gainCoins(e), (r = `🪙${fmt(e)}`));
  } else if ("chest" === n)
    (add("mystery_box", 2), add("clue_hard", 1), add("xp_lamp", 2), (r = "2 mystery boxes, a hard clue and 2 Chance Cards"));
  else {
    const e = Math.max(1, Math.round(i * o));
    (add(n, e), (r = `${e} × ${ITEMS[n].name}`));
  }
  s % 30 == 0 && (add("mystery_box", 5), (r += " + 30-day bonus: 5 mystery boxes!"));
  const show = (e) => {
    if (!$("#modal").hidden) return setTimeout(() => show(e), 2500);
    openModal(e);
  };
  setTimeout(
    () =>
      show(
        `<div class="item-modal"><h2>📅 Day ${s} login streak!</h2><p>Welcome back! Today's reward: <b>${r}</b>.</p>\n    <div class="streak">${STREAK_REWARDS.map((e, t) => `<span class="${t < ((s - 1) % 7) + 1 ? "on" : ""}">${t + 1}</span>`).join("")}</div>\n    <p class="muted small">Come back tomorrow to keep it going. Rewards grow every week. Best streak: ${e.streak.best}.</p><button class="btn big" data-act="close">Nice!</button></div>`,
      ),
    1500,
  );
}
const TITLES = [
    ["none", "", () => !0],
    ["novice", "the Novice", () => totalLevel() >= 100],
    ["skiller", "the Skiller", () => totalLevel() >= 750],
    ["maxed", "the Maxed", () => SKILL_ORDER.every((e) => LV[e] >= 99)],
    ["bosshunter", "the Slayer", () => LV.bosshunter >= 85],
    ["raider", "the Raider", () => (S.raids?.chambers || 0) + (S.raids?.bloodhall || 0) >= 10],
    ["dragonslayer", "Dragonslayer", () => !!S.quests?.dragon1],
    ["hero", "the Hero", () => questPoints() >= QP_TOTAL],
    ["explorer", "the Explorer", () => Object.keys(S.diary || {}).length >= 10],
    ["badlands", "the Skulled", () => ["ursa", "venomira", "vethor"].every((e) => S.kills[e])],
    ["ascended", "the Ascended", () => S.asc.count >= 1],
    ["eternal", "the Eternal", () => S.asc.count >= 10],
    ["clue", "the Detective", () => Object.values(S.clues.done).reduce((e, t) => e + t, 0) >= 50],
    ["spooky", "the Spooky", () => have("pumpkin_head") || Object.values(S.cosmetic || {}).includes("pumpkin_head")],
    ["rich", "the Wealthy", () => S.coins >= 1e9],
    ["petlover", "the Zookeeper", () => Object.keys(S.pets).length >= 10],
  ],
  curTitle = () => {
    const e = TITLES.find((e) => e[0] === S.lifetime.title);
    return e && e[2]() ? e[1] : "";
  };
function renderTitle() {
  const e =
      $("#ptitle") ||
      (() => {
        const e = document.createElement("small");
        return ((e.id = "ptitle"), $("#top .brand")?.appendChild(e), e);
      })(),
    t = curTitle();
  e && e.textContent !== t && (e.textContent = t);
}
viewCharacter = ((e) =>
  function () {
    return (
      e() +
      `<div class="panel"><h3>🏷️ Titles</h3><p class="muted small">Unlock titles by playing. Your title shows at the top of the screen.</p><div class="chips">${TITLES.map(
        ([e, t, a]) => {
          const s = a();
          return `<button class="chip ${S.lifetime.title === e || (!S.lifetime.title && "none" === e) ? "on" : ""} ${s ? "" : "locked"}" data-act="title" data-id="${e}">${s ? "" : "🔒 "}${t || "No title"}</button>`;
        },
      ).join("")}</div></div>`
    );
  })(viewCharacter);
const xmas = SEASONS.find((e) => "christmas" === e.id);
(cosmetic("ice_crown", "Crown of the Snow Queen", "head", "hat", "#bfe8ff", [0, 0, 0], { untradeable: !0, value: 1e6 }),
  cosmetic("snowman_top", "Snowman top", "body", "robe", "#f4f8ff", [0, 0, 0], { untradeable: !0 }),
  cosmetic("candy_cane_staff", "Candy cane staff", "weapon", "staff", "#e83a3a", [0, 0, 0], { untradeable: !0 }),
  (PETS.snowy = { name: "Snowy", icon: "☃️", st: "combat", chance: 0, desc: "+3% combat max hit (Christmas pet)" }),
  xmas.shop.push(["snowman_top", 150], ["candy_cane_staff", 250], ["ice_crown", 600]),
  MON({
    id: "snow_imp",
    name: "Snow imp",
    icon: "❄️",
    hue: 0,
    lvl: 24,
    hp: 30,
    atk: 20,
    def: 15,
    mh: 3,
    spd: 2.2,
    coins: [5, 60],
    area: "event",
    season: "christmas",
    drops: [
      ["present", 1, 1, 2],
      ["trick_bag", 0.04, 1, 1],
    ],
  }),
  MON({
    id: "ice_troll",
    name: "Ice troll",
    icon: "🧌",
    hue: 180,
    lvl: 92,
    hp: 150,
    atk: 80,
    def: 70,
    mh: 12,
    spd: 2.6,
    coins: [40, 400],
    area: "event",
    season: "christmas",
    weak: "magic",
    drops: [
      ["present", 1, 2, 5],
      ["snowman_top", 0.005, 1, 1],
    ],
  }),
  MON({
    id: "snow_queen",
    name: "The Snow Queen",
    icon: "👸",
    hue: 180,
    boss: !0,
    lvl: 180,
    hp: 340,
    atk: 150,
    def: 120,
    mh: 19,
    spd: 3,
    coins: [400, 4e3],
    area: "event",
    season: "christmas",
    weak: "ranged",
    drops: [
      ["present", 1, 6, 14],
      ["ice_crown", 1 / 80, 1, 1],
      ["candy_cane_staff", 1 / 60, 1, 1],
      ["clue_hard", 0.05, 1, 1],
      ["pet:snowy", 0.002, 1, 1],
    ],
  }));
for (const e of MONSTERS) MONSTER_BY_ID[e.id] = e;
function boot8() {
  (boot5(),
    (S.quests ||= {}),
    (S.diary ||= {}),
    ensureTargets(),
    applyCompact(),
    renderTitle(),
    xptSample(),
    recalc(),
    checkStreak(),
    setInterval(() => {
      (checkStreak(), renderTitle());
    }, 6e4),
    (UI.force = !0),
    render());
}
(!(function () {
  const e = activeSeason();
  (e && !AREAS.some((e) => "event" === e[0]) && MONSTERS.some((t) => t.season === e.id) && AREAS.push(["event", e.icon + " Event"]),
    CLOG.push({ id: "christmas", name: "Christmas", icon: "🎄", cat: "Events", items: [...xmas.shop.map((e) => e[0]), "pet:snowy"] }),
    CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)),
    ["ice_crown", "snowman_top", "candy_cane_staff"].forEach((e) => (SOURCES[e] ||= []).push("Christmas event")),
    Object.keys(ITEMS).forEach((e) => {
      e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
    }));
})(),
  Object.assign(VIEWS, {
    quests: viewQuests,
    diaries: viewDiaries,
    tracker: viewTracker,
    upgrades: viewUpgrades,
    settings: viewSettings,
    character: viewCharacter,
  }),
  HUB_VIEWS.push("quests", "diaries", "tracker"),
  (viewMenu = ((e) =>
    function () {
      const t = [
        ["quests", "🗺️", "Quests", `${questPoints()}/${QP_TOTAL} QP`],
        ["diaries", "📔", "Diaries", `${Object.keys(S.diary || {}).length}/${4 * DIARIES.length} tiers`],
        ["tracker", "📈", "XP tracker", "XP/h & time to level"],
      ];
      return e().replace(
        '<button class="hub-tile" data-act="hub" data-id="ascension">',
        t
          .map(
            ([e, t, a, s]) =>
              `<button class="hub-tile" data-act="hub" data-id="${e}"><span class="ht-icon">${t}</span><b>${a}</b><small>${s}</small></button>`,
          )
          .join("") + '<button class="hub-tile" data-act="hub" data-id="ascension">',
      );
    })(viewMenu)),
  (VIEWS.menu = viewMenu),
  (viewSig = ((e) =>
    function () {
      const t = UI.view;
      return "quests" === t
        ? JSON.stringify(S.quests) + SKILL_ORDER.map((e) => LV[e]).join() + Object.keys(S.bank).length
        : "diaries" === t || "tracker" === t
          ? t + JSON.stringify(S.diary) + Math.floor(Date.now() / 3e3)
          : "character" === t
            ? e() + S.lifetime.title
            : "settings" === t
              ? e() + JSON.stringify(S.settings)
              : "upgrades" === t
                ? e() + Math.floor(S.coins / Math.max(1, bulkCost(1)) > 1 ? 1 : 0)
                : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset;
      let s = !0;
      switch (a.act) {
        case "quest":
          doQuest(a.id);
          break;
        case "diary":
          diaryClaim(a.id, +a.i);
          break;
        case "savefile-dl":
          downloadSave();
          break;
        case "compact":
          ((S.settings.compact = t.checked), applyCompact());
          break;
        case "mutekind":
          (S.settings.mute ||= {})[a.id] = !t.checked;
          break;
        case "bulkhire":
          bulkHire(+a.k);
          break;
        case "evpick":
          evPick(+a.i);
          break;
        case "title":
          TITLES.find((e) => e[0] === a.id)?.[2]()
            ? ((S.lifetime.title = a.id), renderTitle())
            : toast("🔒 You haven’t earned that title yet.", "warn");
          break;
        default:
          s = !1;
      }
      s && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext8.js
