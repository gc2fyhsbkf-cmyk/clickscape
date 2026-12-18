"use strict";
const BL_METAL = {
    bronze: "Soft, cheap and forgiving: the first metal every smith learns.",
    iron: "Ferrous metal: plain, dependable, and a real step up from bronze.",
    gold: "Gold is soft for a weapon but takes an edge well enough, and every jeweller wants it.",
    steel: "Steel: iron forged with coal, hard and springy. The first metal of ★1.",
    bluesteel: "Blue Steel, light and bright, folded from ore found deeper than iron.",
    ancientmetal: "Ancient metal, dark green and heavy, worked by smiths who learned it at ★3.",
    volcanic: "Volcanic metal, cast from ore pulled out of cooling lava.",
    dusksteel: "Shadow steel, quenched at dusk: it drinks the light.",
    dragon: "Demonic metal: no smith can work it, so it only comes from the things that wear it.",
    primal: "Gold Steel, the alloy of kings, the last metal of your first run.",
    void: "Voidforged: metal from the far side of a Transcendence.",
  },
  BL_TOOL = {
    pickaxe: ["Mining", "Breaks rock faster"],
    hatchet: ["Woodcutting", "Fells trees faster"],
    harpoon: ["Fishing", "Lands fish faster"],
    rod: ["Fishing", "Lands fish faster"],
    hammer: ["Smithing", "Shapes metal faster"],
    pan: ["Cooking", "Cooks faster"],
    hoe: ["Farming", "Works soil faster"],
    pestle: ["Herbalism", "Grinds herbs faster"],
    lockpick: ["Thieving", "Opens locks faster"],
    needle: ["Crafting", "Stitches faster"],
    knife: ["Fletching", "Carves faster"],
    binoculars: ["Hunter", "Spots prey sooner"],
    chisel: ["Glyphcraft", "Cuts glyphs faster"],
    saw: ["Carpentry", "Cuts planks faster"],
    crucible: ["Alchemy", "Transmutes faster"],
    mattock: ["Archaeology", "Digs faster"],
  },
  blMetalName = (e) => (ITEMS[e + "_bar"]?.name || ITEMS[e + "_platebody"]?.name || e).replace(/ (Bar|Platebody)$/, "");
function itemBlurb(e) {
  if (!e) return "";
  const t = e.id;
  if (e.blurb) return e.blurb;
  try {
    if (e.gildOf) {
      const t = ITEMS[e.gildOf];
      return `${t?.name || "A piece"} gilded with Gold bars: halfway to the next metal. There's no new metal on its star, so smiths make these from the set below (dropped by monsters, or smithed) and Gold. Only smithed, never dropped.`;
    }
    if (e.bossUnique) {
      const t = MONSTER_BY_ID[e.bossUnique];
      return `Only ${t ? t.name : "one boss"} carries this. Half a step better than the gear it drops, and a trophy as much as a tool: Perfect kills and Hard mode give extra chances at it.`;
    }
    if (e.gtSkill && BL_TOOL[e.slot])
      return `A ${e.slot} for ${BL_TOOL[e.slot][0]}. ${BL_TOOL[e.slot][1]}; better grades come from the Workshop's suppliers and from monsters.`;
    if (/^(copper|tin)_ore$/.test(t)) return `${e.name}: mix copper and tin at the Furnace for Bronze, the first metal every smith learns.`;
    if ("coal" === t) return "Coal: fuel for the furnace. Steel needs it, and so does nearly every metal after.";
    if (/_ore$/.test(t)) return `${e.name}, still in the rock. Smelt it at the Furnace.`;
    if (e.mtOf)
      return `A monster-made copy of a ${ITEMS[e.mtOf]?.name || "tool"}: rough, but it works. Monsters drop the tier below the gear you'd fight them in.`;
    const s = "function" == typeof metalOfId ? metalOfId(t) : null,
      o = e.slot ? itemStar(e) : null;
    if (s && BL_METAL[s]) {
      const r = blMetalName(s);
      if (/_ore$/.test(t)) return `${r} ore, still in the rock. ${BL_METAL[s]} Smelt it at the Furnace.`;
      if (/_bar$/.test(t)) return `A bar of ${r}. ${BL_METAL[s]} Smiths shape it into weapons, armour and tools on the Anvil.`;
      if ("tool" === e.cat && BL_TOOL[e.slot])
        return `${r} ${e.slot}. ${BL_TOOL[e.slot][1]} in ${BL_TOOL[e.slot][0]}. ${BL_METAL[s]} A ★${o} tool: smith it, or find it on monsters a tier up.`;
      if (e.slot)
        return `${e.name}: ★${o} gear. ${BL_METAL[s]} Wear it at the level you can first smith it, on its star; monsters that need ${r} to beat drop it too.`;
    }
    if ("tool" === e.cat && BL_TOOL[e.slot])
      return `A ${e.slot} for ${BL_TOOL[e.slot][0]}. ${BL_TOOL[e.slot][1]}; better grades come from the Workshop's suppliers and from monsters.`;
    if (e.heal) return `Food: heals ${hpD(e.heal)}. Put it in your food bag for fights; your crews eat it too.`;
    if ("potion" === e.kind || ("herb" === e.cat && /potion|brew|tonic|elixir/.test(t)))
      return "A potion brewed in Herbalism. Put it on your potion belt and it's drunk when it's needed.";
    if (/^raw_/.test(t)) return "Fresh from the water. Cook it on the Range to make it edible.";
    if ("farm" === e.cat && /seed/.test(t)) return "Plant it in a Farming patch. It grows while you do other things.";
    if ("farm" === e.cat) return "Grown in Farming. Cooks and herbalists use it.";
    if (/bones/.test(t)) return "Offer them at the altar for Prayer XP. Bigger bones from bigger monsters are worth more.";
    if (/hide|leather/.test(t)) return "Tanned hide for Crafting: leather armour and ranged gear.";
    if (/_logs$|^logs$/.test(t)) return "Cut in Woodcutting. Fletching turns logs into bows and shafts; carpenters saw them into planks.";
    if ("gem" === e.cat || "gem" === e.kind)
      return "An uncut gem. Cut it in Crafting for jewellery, or feed it to the Transmutation circle.";
    if (/_glyphstone$/.test(t)) return "A rune for spells. Mages carry them; glyphcrafters make them.";
    if (/plank/.test(t)) return "A sawn plank for Carpentry furniture.";
    if (/^clue_|map/.test(t)) return "A treasure map. Follow it for loot that keeps up with your Transcendence.";
    if ("ring" === e.slot || "neck" === e.slot) return "Jewellery: a small bonus that never weighs you down.";
    if ("cape" === e.slot) return "A cape. Most are earned, not made.";
    if (e.slot) return `${e.name}: gear for the ${e.slot} slot.`;
  } catch (e) {}
  return "";
}
((openItemModal = ((e) =>
  function (t) {
    const s = e.apply(this, arguments);
    try {
      const e = itemBlurb(ITEMS[t]),
        s = document.querySelector("#modal .item-modal h2");
      e && s && !document.querySelector("#modal .im-blurb") && s.insertAdjacentHTML("afterend", `<p class="im-blurb">${e}</p>`);
    } catch (e) {}
    return s;
  })(openItemModal)),
  Object.assign(ITEMS.alchemical_stone || {}, {
    blurb: "A purple stone that hums when you hold it. Mined at ★1; worth extra Essence in the Transmutation circle.",
  }),
  Object.assign(ITEMS.bone_staff || {}, {
    blurb: "The Bone Lord's own staff, a femur capped with a skull that still mutters. A ★1 staff you can win at ★0.",
  }));
const GL_DAY = [
  ["casket", "Casket"],
  ["clue_easy", "Easy map"],
  ["clue_medium", "Medium map"],
  ["mystery_box", "Mystery box"],
  ["xp_lamp", "Chance Card"],
];
function glReward(e, t, s) {
  const o = "weekly" === e,
    r = Math.round((o ? 100 : 12) * Math.max(50, totalLevel())),
    a = GL_DAY[Math.floor(svHash((t.text || "") + s + e) * GL_DAY.length)][0];
  return {
    coins: r,
    items: o
      ? [
          ["xp_lamp", 1],
          ["mystery_box", 2],
          ["clue_hard", 1],
        ]
      : [[a, 1]],
  };
}
((claimChallenge = function (e, t) {
  const s = S.ch[e],
    o = s?.[t];
  if (!o || !o.done || o.claimed) return;
  o.claimed = !0;
  const r = o.rw || glReward(e, o, t);
  gainCoins(r.coins);
  const a = ["🪙" + fmt(r.coins)];
  for (const [e, t] of r.items) ITEMS[e] && (add(e, t), a.push(`${t} × ${ITEMS[e].name}`));
  if (((S.lifetime.dailies = (S.lifetime.dailies || 0) + 1), s.length && s.every((e) => e.claimed) && !s.bonus)) {
    s.bonus = 1;
    const t = "weekly" === e,
      o = Math.round(r.coins * (t ? 1 : 1.5));
    (gainCoins(o),
      add(t ? "clue_elite" : "mystery_box", 1),
      a.push(`🎁 set bonus: 🪙${fmt(o)} + ${t ? "Elite map" : "Mystery box"}`),
      (S.lifetime.goalSets = (S.lifetime.goalSets || 0) + 1));
  }
  OFF || (toast(`📅 Goal done: ${a.join(", ")}`, "rare", 5e3), SFX.play("coin"));
}),
  (goalRow = ((e) =>
    function (t) {
      let s = e.apply(this, arguments);
      try {
        const e = (S.ch?.weekly || []).includes(t) ? "weekly" : "daily",
          r = S.ch[e].indexOf(t);
        t.rw ||= glReward(e, t, r);
        const a = `🪙${fmt(t.rw.coins)} + ${t.rw.items.map(([e, t]) => `${t > 1 ? t + "× " : ""}${ITEMS[e]?.name || e}`).join(", ")}`;
        s = s.replace(/(<span class="gl-main"><b>[\s\S]*?<\/b>)/, `$1<small class="gl-rw">${t.claimed ? "✅ " : "🎁 "}${a}</small>`);
      } catch (e) {}
      return s;
    })(goalRow)),
  (goalPanel = ((e) =>
    function () {
      let t = e.apply(this, arguments);
      try {
        const set = (e) => {
          const t = S.ch?.[e] || [];
          return t.length
            ? t.bonus
              ? "🎁 set bonus collected"
              : `🎁 finish all ${t.length} for a ${"weekly" === e ? "big " : ""}bonus`
            : "";
        };
        t = t
          .replace('<small class="muted">new goals in', `<small class="muted">${set("daily")} · new goals in`)
          .replace('<small class="muted">bigger rewards</small>', `<small class="muted">${set("weekly")}</small>`);
      } catch (e) {}
      return t;
    })(goalPanel)));
{
  const short = (e) => (e.name0 || e.name).replace(/^The /, "").split(",")[0];
  for (const e of MONSTERS)
    isArenaBoss(e) &&
      !e.id.startsWith("echo_") &&
      TITLES.push([
        "clt_" + e.id,
        `${/^The /.test(e.name0 || e.name) ? "the " : ""}${short(e)}'s Bane`,
        () => !!S.lifetime?.clogRw?.["m_" + e.id],
      ]);
  for (const e of REGIONS) e.event || TITLES.push(["clr_" + e.id, `of ${e.name}`, () => !!S.lifetime?.clogRw?.["rg_" + e.id]]);
  TITLES.push(
    ["cl_bosses", "the Boss Collector", () => CLOG.filter((e) => "Bosses" === e.cat).every((e) => S.lifetime?.clogRw?.[e.id])],
    ["cl_regions", "the Cartographer", () => CLOG.filter((e) => "Regions" === e.cat).every((e) => S.lifetime?.clogRw?.[e.id])],
    ["cl_all", "the Completionist", () => CLOG.every((e) => S.lifetime?.clogRw?.[e.id])],
  );
}
{
  const hasPet = (e) => [...(e.drops || []), ...(e.d0 || [])].some((e) => String(e[0]).startsWith("pet:"));
  for (const e of MONSTERS) {
    if (!isArenaBoss(e) || e.id.startsWith("echo_")) continue;
    const t = `bp_${e.id}`;
    if (hasPet(e))
      for (const t of e.drops || []) String(t[0]).startsWith("pet:") && PETS[t[0].slice(4)] && (PETS[t[0].slice(4)].bossArt ||= e.id);
    else {
      PETS[t] = {
        name: `Little ${(e.name0 || e.name).replace(/^The /, "").split(/[ ,]/)[0]}`,
        icon: e.icon,
        st: "combat",
        chance: 0,
        desc: "+3% combat max hit",
        bossArt: e.id,
      };
      const s = 1 / Math.round(1500 + 4 * (e.lvl || 100));
      for (const o of [e.drops, e.d0]) o && o.push(["pet:" + t, s, 1, 1]);
    }
  }
}
const bpArt = (e) => {
  try {
    const t = MONSTER_BY_ID[e.bossArt];
    return t ? maSVG(t) : "";
  } catch (e) {
    return "";
  }
};
((petHTML = ((e) =>
  function () {
    const t = "function" == typeof follower ? follower() : null,
      s = t && PETS[t.id];
    return s?.bossArt ? `<div class="b-pet fighter bp-art" title="${s.name}">${bpArt(s)}</div>` : e.apply(this, arguments);
  })(petHTML)),
  (arenaView = ((e) =>
    function () {
      let t = e.apply(this, arguments);
      try {
        const e = follower(),
          s = e && PETS[e.id];
        s &&
          (t = t.replace(
            '<div class="ba-hero" id="ba-hero">',
            `<div class="ba-pet">${s.bossArt ? bpArt(s) : `<span>${s.icon}</span>`}</div><div class="ba-hero" id="ba-hero">`,
          ));
      } catch (e) {}
      return t;
    })(arenaView)));
{
  const R = () => S.bossRec || {},
    sum = (e) => Object.values(R()).reduce((t, s) => t + (s[e] || 0), 0),
    bossIds = () => MONSTERS.filter((e) => isArenaBoss(e) && !e.id.startsWith("echo_")).map((e) => e.id),
    e = [
      ["rh_first", "In the rhythm", "Get a Perfect kill on any boss", "✨", () => sum("perfect") >= 1, 2],
      ["rh_10", "Conductor", "10 Perfect boss kills", "🎼", () => sum("perfect") >= 10, 3],
      ["rh_100", "Virtuoso", "100 Perfect boss kills", "🎻", () => sum("perfect") >= 100, 6],
      ["rh_1000", "Metronome", "1,000 Perfect boss kills", "⏱️", () => sum("perfect") >= 1e3, 15],
      ["rh_hard1", "Asking for it", "Kill a boss on Hard mode", "💀", () => sum("hard") >= 1, 3],
      ["rh_hard100", "Hard as nails", "100 Hard mode kills", "🔩", () => sum("hard") >= 100, 8],
      ["bk_bone", "Boneless", "Kill the Bone Lord", "💀", () => (R().bone_lord?.kc || 0) >= 1, 1],
      [
        "bk_early",
        "Starter set",
        "Kill all four early bosses (Bone Lord, Warchief, Hag, Colossus)",
        "🏁",
        () => ["bone_lord", "goblin_warchief", "swamp_hag", "rust_colossus"].every((e) => R()[e]?.kc),
        3,
      ],
      ["bk_50", "Regular", "50 kills of one boss", "📈", () => Object.values(R()).some((e) => e.kc >= 50), 3],
      ["bk_500", "Season ticket", "500 kills of one boss", "🎟️", () => Object.values(R()).some((e) => e.kc >= 500), 8],
      ["bk_all", "Boss hunter", "Kill every boss in the arena at least once", "🗺️", () => bossIds().every((e) => R()[e]?.kc), 10],
      ["bk_allp", "Flawless", "A Perfect kill on every boss in the arena", "💎", () => bossIds().every((e) => R()[e]?.perfect), 25],
      ["bk_speed", "Speedrunner", "Kill the Bone Lord in under 20 seconds", "⚡", () => (R().bone_lord?.pb || 999) < 20, 3],
      [
        "bk_speed2",
        "Blink and you miss it",
        "Kill any boss of level 300+ in under 30 seconds",
        "💨",
        () => MONSTERS.some((e) => isArenaBoss(e) && e.lvl >= 300 && R()[e.id]?.pb && R()[e.id].pb < 30),
        8,
      ],
      ["bk_streak", "In the zone", "Reach a 30-beat streak in a boss fight", "🔥", () => (S.lifetime?.rhBest || 0) >= 30, 4],
      ["bk_streak2", "Untouchable", "Reach a 100-beat streak in a boss fight", "🌟", () => (S.lifetime?.rhBest || 0) >= 100, 10],
      ["bk_bronze", "Bronze age", "Kill the Goblin Warchief while wearing only Bronze gear", "🥉", () => !!S.lifetime?.bronzeChief, 5],
      ["bk_naked", "Fists of fury", "Kill a boss with no weapon and no armour", "👊", () => !!S.lifetime?.nakedBoss, 8],
      ["bp_first", "Followed home", "Get a boss pet", "🐾", () => Object.keys(S.pets || {}).some((e) => PETS[e]?.bossArt), 5],
      ["bp_5", "Menagerie", "Get 5 boss pets", "🦁", () => Object.keys(S.pets || {}).filter((e) => PETS[e]?.bossArt).length >= 5, 10],
      [
        "bp_all",
        "The whole zoo",
        "Get every boss pet",
        "🏛️",
        () =>
          Object.keys(PETS)
            .filter((e) => PETS[e].bossArt)
            .every((e) => S.pets?.[e]),
        50,
      ],
      [
        "gd_first",
        "Gilded",
        "Make a piece of Golden gear",
        "✨",
        () => Object.keys(S.bank || {}).some((e) => ITEMS[e]?.gildOf) || Object.values(S.equip || {}).some((e) => ITEMS[e]?.gildOf),
        2,
      ],
      [
        "gd_set",
        "Head to toe in gold",
        "Wear a full Golden set (helm, body, legs, shield, weapon)",
        "👑",
        () => ["head", "body", "legs", "shield", "weapon"].every((e) => ITEMS[S.equip?.[e]]?.gildOf),
        6,
      ],
      [
        "uq_first",
        "One of a kind",
        "Get a boss unique",
        "🎁",
        () => Object.keys(S.bank || {}).some((e) => ITEMS[e]?.bossUnique) || Object.values(S.equip || {}).some((e) => ITEMS[e]?.bossUnique),
        3,
      ],
      [
        "uq_trio",
        "Triple threat",
        "Own the melee, ranged and magic weapon of one top boss",
        "🔱",
        () =>
          MONSTERS.some((e) =>
            ["melee", "ranged", "magic"].every((t) => have(`bu_${e.id}_${t}`) || Object.values(S.equip || {}).includes(`bu_${e.id}_${t}`)),
          ),
        15,
      ],
      ["gl_sets", "Dependable", "Finish every goal of a day 7 times", "📅", () => (S.lifetime?.goalSets || 0) >= 7, 3],
      ["gl_sets2", "Clockwork", "Finish every goal of a day 100 times", "🕰️", () => (S.lifetime?.goalSets || 0) >= 100, 10],
      [
        "cl_title",
        "Named and feared",
        "Earn a boss title from the collection log",
        "🏷️",
        () => Object.keys(S.lifetime?.clogRw || {}).some((e) => e.startsWith("m_")),
        3,
      ],
      ["st_ten", "Seeing stars", "Reach ★10 in any skill", "🌠", () => SKILL_ORDER.some((e) => rankOf(e) >= 10), 10],
      ["st_all10", "The long way round", "Reach ★10 in every skill", "🌌", () => SKILL_ORDER.every((e) => rankOf(e) >= 10), 60],
    ];
  for (const [t, s, o, r, a, n] of e) ACHIEVEMENTS.some((e) => e.id === t) || ach(t, s, o, r, a, n);
}
killMonster = ((e) =>
  function (t) {
    const s = arenaOn() && t?.id === ARENA.id && isArenaBoss(t),
      o = S.equip || {},
      r = "undefined" != typeof RH ? RH.streak : 0,
      a = e.apply(this, arguments);
    try {
      if (s) {
        S.lifetime.rhBest = Math.max(S.lifetime.rhBest || 0, r);
        const e = ["weapon", "head", "body", "legs", "shield", "hands", "feet"].map((e) => o[e]).filter(Boolean);
        ("goblin_warchief" === t.id && e.length && e.every((e) => /^bronze_/.test(e)) && (S.lifetime.bronzeChief = 1),
          e.length || (S.lifetime.nakedBoss = 1));
      }
    } catch (e) {}
    return a;
  })(killMonster);
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.im-blurb{font-style:italic;color:var(--muted,#c8b8a0);margin:2px 0 8px;line-height:1.35}\n.gl-rw{display:block;font-size:.72rem;color:#e8c860;margin-top:1px}\n.ba-pet{position:absolute;left:30%;bottom:8px;width:13%;max-width:56px;aspect-ratio:1;z-index:2}.ba-pet svg{width:100%;height:100%;overflow:visible}.ba-pet span{font-size:28px}\n.b-pet.bp-art{width:48px;height:48px;font-size:initial}.b-pet.bp-art svg{width:100%;height:100%;overflow:visible}\n"),
    document.head.appendChild(e));
}
//# sourceURL=ext142zzt.js
