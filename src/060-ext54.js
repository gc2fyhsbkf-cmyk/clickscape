"use strict";
(Object.keys(CLUE_TIERS).forEach((e) => {
  CLUE_TIERS[e].name;
  if (
    (ITEMS["clue_" + e] && ((ITEMS["clue_" + e].name = `Treasure map (${e})`), (ITEMS["clue_" + e].kind = "tmap")), ITEMS["casket_" + e])
  ) {
    const t = ITEMS["casket_" + e];
    ((t.name = `Treasure chest (${e})`), delete t.emoji, (t.kind = "tchest"), (t.tint = CLUE_TIERS[e].tint));
  }
}),
  (SHAPES.tmap = (e) =>
    `<path d="M4 7 L11 4 L21 7 L28 4 L28 25 L21 28 L11 25 L4 28 Z" fill="#e8d8a8" ${K}/><path d="M11 4 L11 25 M21 7 L21 28" stroke="#b8a070" stroke-width="1"/>\n  <path d="M8 20 Q12 14 16 17 Q20 20 22 12" stroke="#8a6a3a" stroke-width="1.2" stroke-dasharray="2 1.6" fill="none"/><path d="M20 9 L25 14 M25 9 L20 14" stroke="#c02020" stroke-width="2.2" stroke-linecap="round"/>\n  <path d="M4 7 L4 28" stroke="${e}" stroke-width="3"/><path d="M28 4 L28 25" stroke="${e}" stroke-width="3"/>`),
  (SHAPES.tchest = (e) =>
    `<path d="M4 14 L28 14 L28 27 L4 27 Z" fill="#8a5a2a" ${K}/><path d="M4 14 Q4 6 16 6 Q28 6 28 14 Z" fill="#a06a32" ${K}/>\n  <path d="M4 14 L28 14 M4 20 L28 20" stroke="${e}" stroke-width="2.2"/><path d="M9 7.5 L9 27 M23 7.5 L23 27" stroke="${e}" stroke-width="2.2"/>\n  <rect x="13.5" y="16" width="5" height="6" rx="1" fill="${e}" stroke="#000" stroke-width="1"/><circle cx="16" cy="18.6" r="1" fill="#000"/>`),
  Object.keys(CLUE_TIERS).forEach((e) => {
    (delete _iconCache["clue_" + e], delete _iconCache["casket_" + e]);
  }));
const TM_WORDS = [
  [/Clue scrolls/g, "Treasure maps"],
  [/Clue scroll/g, "Treasure map"],
  [/clue scrolls/g, "treasure maps"],
  [/clue scroll/g, "treasure map"],
  [/Reward caskets/g, "Treasure chests"],
  [/Reward casket/g, "Treasure chest"],
  [/reward caskets/g, "treasure chests"],
  [/reward casket/g, "treasure chest"],
  [/(?<=[\s>(])clues(?=[\s<.,)!:;])/g, "maps"],
  [/(?<=[\s>(])clue(?=[\s<.,)!:;])/g, "map"],
  [/(?<=[\s>(\d])Clues(?=[\s<.,)!:;])/g, "Maps"],
  [/(?<=[\s>(])Clue(?=[\s<.,)!:;])/g, "Map"],
  [/📜 Treasure map/g, "🗺️ Treasure map"],
  [/treasure trail/g, "treasure hunt"],
  [/Treasure trail/g, "Treasure hunt"],
];
rebrand = ((e) =>
  function (t) {
    if ("string" != typeof (t = e(t))) return t;
    for (const [e, a] of TM_WORDS) t = t.replace(e, a);
    return t;
  })(rebrand);
for (const e in SOURCES) SOURCES[e] = SOURCES[e].map(rebrand);
const RID = {
    easy: [
      ["I have keys but open no locks, and space but no room. What am I?", ["A keyboard", "A castle", "A map", "A chest"]],
      ["The more you take, the more you leave behind. What are they?", ["Footsteps", "Coins", "Breaths", "Apples"]],
      ["I am full of holes but still hold water. What am I?", ["A sponge", "A bucket", "A net", "A boot"]],
      ["What has a neck but no head?", ["A bottle", "A snake", "A shirt", "A guitar case"]],
      ["What gets wetter the more it dries?", ["A towel", "A river", "A cloud", "Bread"]],
      ["I can be cracked, made, told and played. What am I?", ["A joke", "An egg", "A whip", "A drum"]],
      ["What has one eye but cannot see?", ["A needle", "A potato", "A storm", "A cyclops statue"]],
      ["What can travel around the world while staying in a corner?", ["A stamp", "A spider", "A shadow", "A compass"]],
      ["What has hands but cannot clap?", ["A clock", "A statue", "A glove", "A tree"]],
      ["A miner finds 3 ores a minute. How many does he find in a quarter of an hour?", ["45", "30", "15", "60"]],
      [
        "What comes once in a minute, twice in a moment, but never in a thousand years?",
        ["The letter M", "A heartbeat", "A comet", "Midnight"],
      ],
      ["What has a bed but never sleeps, and a mouth but never eats?", ["A river", "A dragon", "A cave", "An inn"]],
    ],
    hard: [
      ["A forge makes 7 bars every 2 minutes. How many bars in 3 hours?", ["630", "420", "700", "540"]],
      ["A ranger has 3 times as many arrows as bows. Together they make 48. How many bows?", ["12", "16", "9", "36"]],
      [
        "I speak without a mouth and hear without ears. I have no body, but I come alive with the wind. What am I?",
        ["An echo", "A flute", "A ghost", "A sail"],
      ],
      [
        "The person who makes it sells it; the person who buys it never uses it; the person who uses it never sees it. What is it?",
        ["A coffin", "A crown", "A shadow", "A map"],
      ],
      ["What number comes next: 2, 6, 12, 20, 30, …?", ["42", "40", "36", "44"]],
      [
        "A potion doubles in strength every day. On day 10 it is at full strength. On which day was it at half strength?",
        ["Day 9", "Day 5", "Day 8", "Day 1"],
      ],
      ["Forward I am heavy, backward I am not. What am I?", ["Ton", "Stone", "Anvil", "Lead"]],
      ["A chest holds coins. Take away half, then 10 more, and 30 remain. How many were there?", ["80", "70", "60", "100"]],
      ["What can fill a room but takes up no space?", ["Light", "Air", "Smoke", "Silence"]],
      [
        "Three workers chop 3 trees in 3 minutes. How long do 9 workers take to chop 9 trees?",
        ["3 minutes", "9 minutes", "1 minute", "27 minutes"],
      ],
      ["If you have me, you want to share me. If you share me, you no longer have me. What am I?", ["A secret", "Gold", "A meal", "A map"]],
      ["What is always in front of you but cannot be seen?", ["The future", "Your nose", "The wind", "A mirror"]],
    ],
    elite: [
      ["A bat and a ball cost 110 coins together. The bat costs 100 more than the ball. How much is the ball?", ["5", "10", "15", "1"]],
      [
        "It takes 5 smiths 5 minutes to forge 5 swords. How long do 100 smiths take to forge 100 swords?",
        ["5 minutes", "100 minutes", "20 minutes", "1 minute"],
      ],
      [
        "A lily patch doubles in size each day and covers the lake on day 48. When did it cover half the lake?",
        ["Day 47", "Day 24", "Day 46", "Day 12"],
      ],
      ["Next in the pattern: 1, 1, 2, 3, 5, 8, 13, …?", ["21", "18", "20", "26"]],
      ["A merchant buys a sword for 60, sells it for 70, buys it back for 80 and sells it for 90. Profit?", ["20", "10", "30", "0"]],
      ["What five-letter word becomes shorter when you add two letters to it?", ["Short", "Small", "Brief", "Quick"]],
      ["A clock shows 3:15. What is the angle between the hands?", ["7.5°", "0°", "15°", "90°"]],
      [
        "Two fathers and two sons go fishing. Each catches one fish, and they bring home three. How?",
        ["They are grandfather, father and son", "One fish escaped", "One was eaten", "One son is a ghost"],
      ],
      ["Which is heavier: a tonne of feathers or a tonne of iron?", ["They weigh the same", "Iron", "Feathers", "It depends on the wind"]],
      ["I am an odd number. Take away one letter and I become even. What number am I?", ["Seven", "Nine", "Five", "Three"]],
      [
        "A rope ladder hangs over a ship with rungs 30cm apart. The tide rises 1m. How many rungs are now under water if 2 were before?",
        ["2", "5", "6", "3"],
      ],
      ["How many times can you subtract 10 from 100?", ["Once", "Ten times", "Nine times", "Forever"]],
    ],
  },
  ridPool = (e) => ("easy" === e || "medium" === e ? RID.easy : "hard" === e ? RID.hard : RID.elite),
  TM_RANGE = { easy: [1, 30], medium: [10, 90], hard: [40, 200], elite: [90, 450], master: [150, 99999] },
  TM_MIX = {
    easy: { riddle: 0.4, kill: 0.3, skill: 0.3 },
    medium: { riddle: 0.3, kill: 0.25, skill: 0.25, give: 0.2 },
    hard: { riddle: 0.25, kill: 0.25, skill: 0.2, give: 0.3 },
    elite: { riddle: 0.2, kill: 0.2, skill: 0.15, give: 0.25, boss: 0.2 },
    master: { riddle: 0.2, kill: 0.15, give: 0.25, boss: 0.4 },
  },
  TM_KILLN = { easy: 1, medium: 1, hard: 2, elite: 3, master: 5 },
  TM_GIVEN = { medium: 10, hard: 25, elite: 50, master: 100 };
function tmPick(e) {
  const t = TM_MIX[e] || TM_MIX.medium;
  let a = Math.random(),
    s = "riddle";
  for (const [e, o] of Object.entries(t)) if (((s = e), (a -= o) <= 0)) return e;
  return s;
}
makeClueStep = function (e, t) {
  const a = CLUE_TIERS[e] || CLUE_TIERS.medium;
  let s = 0 === t ? "riddle" : tmPick(e);
  for (let t = 0; t < 6; t++) {
    if ("riddle" === s) {
      const t = ridPool(e),
        [a, s] = t[randInt(0, t.length - 1)],
        o = s.map((e, t) => [e, t]).sort(() => Math.random() - 0.5);
      return { type: "riddle", q: a, opts: o.map((e) => e[0]), ans: o.findIndex((e) => 0 === e[1]) };
    }
    if ("kill" === s || "boss" === s) {
      const [t, a] = TM_RANGE[e] || TM_RANGE.medium,
        o = "boss" === s,
        n = MONSTERS.filter(
          (e) =>
            !!e.boss === o &&
            !e.raid &&
            !e.crypt &&
            !e.season &&
            !e.transReq &&
            e.lvl >= (o ? 0 : t) &&
            e.lvl <= a &&
            regionOf(e) &&
            "echo" !== regionOf(e) &&
            !canFight(e),
        );
      if (n.length) {
        return { type: "kill", mon: n[randInt(0, n.length - 1)].id, n: o ? 1 : TM_KILLN[e] || 1, prog: 0 };
      }
      s = "skill";
    }
    if ("give" === s) {
      const t = [];
      for (const [e, a] of Object.entries(STATION_ACTIONS)) {
        const s = STATIONS[e]?.skill;
        if (s && !["dig", "restore", "thieve", "rooftop_course", "altar", "harbour"].includes(e))
          for (const e of a) {
            if ((LV[s] || 1) < e.lvl || !e.out) continue;
            const a = Object.keys(e.out)[0];
            ITEMS[a] && !ITEMS[a].untradeable && e.lvl >= 0.35 * (LV[s] || 1) && t.push(a);
          }
      }
      if (t.length) {
        return { type: "give", id: t[randInt(0, t.length - 1)], n: TM_GIVEN[e] || 10 };
      }
      s = "skill";
    }
    if ("skill" === s) {
      const t = Object.values(ACTIONS).filter(
        (t) =>
          !t.star &&
          !t.inp &&
          STATIONS[t.st] &&
          LV[STATIONS[t.st].skill] >= t.lvl &&
          ["mine", "forest", "fish", "thieve"].includes(t.st) &&
          !t.retired &&
          !t._thOld &&
          !t._lock &&
          !((t._s || 0) > 0) &&
          ("thieve" !== t.st || /^th_/.test(t.id)) &&
          t.lvl >= LV[STATIONS[t.st].skill] * ("easy" === e ? 0 : 0.4),
      );
      if (t.length) {
        const e = t[randInt(0, t.length - 1)];
        return { type: "skill", act: e.id, n: "rooftop_course" === e.st ? Math.max(1, Math.round(a.n / 5)) : a.n, prog: 0 };
      }
      s = "riddle";
    }
  }
  return { type: "riddle", q: RID.easy[0][0], opts: RID.easy[0][1], ans: 0 };
};
const monWhere = (e) => {
  const t = regionOf(e),
    a = REG_BY_ID[t];
  return a ? `${a.icon} ${a.name}` : "bosshunter" === t ? "💀 Bounty monsters" : "";
};
((clueStepText = ((e) =>
  function (t) {
    if ("give" === t.type) return `Bring the cartographer <b>${fmt(t.n)} × ${ITEMS[t.id].name}</b>. You have ${fmt(have(t.id))}.`;
    if ("kill" === t.type) {
      const e = MONSTER_BY_ID[t.mon];
      return `Defeat ${t.n > 1 ? t.n + " × " : e.boss ? "" : "a "}<b>${e.icon} ${e.name}</b>${e.boss ? " (boss)" : ""}. (${t.prog}/${t.n})<br><small class="muted">Found in ${monWhere(e)} · level ${fmt(e.lvl)}${canFight(e) ? ` · 🔒 ${String(canFight(e)).replace(/^🗺️ /, "")}` : ""}</small>`;
    }
    return e(t);
  })(clueStepText)),
  (viewClue = ((e) =>
    function () {
      const t = S.clues?.active,
        a = t?.steps?.[t.idx];
      if (!a || "give" !== a.type) return e();
      let s;
      t.steps[t.idx] = { type: "riddle", q: "@@GIVE@@", opts: [] };
      try {
        s = e();
      } finally {
        t.steps[t.idx] = a;
      }
      const o = have(a.id) >= a.n && !S.locked[a.id];
      return s
        .replace("“@@GIVE@@”", clueStepText(a))
        .replace(
          '<div class="riddle"></div>',
          `<button class="btn big ${o ? "" : "poor"}" data-act="clue-give">Hand over ${fmt(a.n)} × ${ITEMS[a.id].name}</button><p class="muted small">Make or gather them, then come back.${S.locked[a.id] ? " (Unlock them first.)" : ""}</p>`,
        );
    })(viewClue)),
  (VIEWS.clue = ((e) =>
    function () {
      return rebrand(e());
    })(viewClue)),
  (viewSig = ((e) =>
    function () {
      if ("clue" !== UI.view) return e();
      const t = S.clues?.active?.steps?.[S.clues.active.idx];
      return e() + ("give" === t?.type ? "|g" + have(t.id) : "");
    })(viewSig)),
  (OUTFITS.treasure = ["treasure", "#b8862a", "Treasure hunter"]),
  OUTFIT_PIECES.forEach(([e, t, a]) => {
    (gear(`treasure_${e}`, `Treasure hunter ${e}`, t, [0, 0, 0], null, {
      kind: a,
      tint: "#b8862a",
      trim: "#e8d070",
      outfit: "treasure",
      untradeable: !0,
      value: 25e4,
      rare: !0,
    }),
      (ITEM_ORDER[`treasure_${e}`] = 1e6 + Object.keys(ITEM_ORDER).length),
      (SOURCES[`treasure_${e}`] ||= []).push("Treasure chests (any tier, rarer on easy ones)"));
  }));
const thPieces = () => outfitCount("treasure");
readClue = ((e) =>
  function (t) {
    const a = CLUE_TIERS[t],
      s = a?.steps;
    thPieces() >= 4 && a && (a.steps = Math.max(1, s - 1));
    try {
      return e(t);
    } finally {
      a && (a.steps = s);
    }
  })(readClue);
const TM_UNIQ = { easy: 1 / 22, medium: 1 / 26, hard: 1 / 32, elite: 1 / 40, master: 0.02 },
  TH_DROP = { easy: 1 / 45, medium: 1 / 38, hard: 1 / 30, elite: 1 / 24, master: 1 / 18 };
rollCasket = function (e) {
  const t = CLUE_TIERS[e];
  let a = 0;
  const s = {},
    o = randInt(t.rolls[0], t.rolls[1]);
  for (let t = 0; t < o; t++) {
    const [t, o, n] = CLUE_COMMON[e][randInt(0, CLUE_COMMON[e].length - 1)];
    "coins" === t ? (a += randInt(o, n)) : (s[t] = (s[t] || 0) + randInt(o, n));
  }
  const n = Math.min(2, Math.sqrt(M.luck || 1)) * (1 + 0.08 * thPieces());
  let r = !1;
  if (Math.random() < (TM_UNIQ[e] || 1 / 30) * n) {
    const t = (CLUE_UNIQUES[e] || []).filter((e) => ITEMS[e]),
      a = t.map((e) => 1 / Math.pow(Math.max(1e4, ITEMS[e].value || 1e4), 0.3));
    let o = Math.random() * a.reduce((e, t) => e + t, 0),
      n = 0;
    for (; n < t.length - 1 && (o -= a[n]) > 0;) n++;
    t[n] && ((s[t[n]] = (s[t[n]] || 0) + 1), (r = !0));
  }
  if (Math.random() < (TH_DROP[e] || 1 / 35) * n) {
    const e = OUTFIT_PIECES.map(([e]) => `treasure_${e}`).filter((e) => !(have(e) || S.costume?.[e] > 0));
    ((s[(e.length ? e : OUTFIT_PIECES.map(([e]) => `treasure_${e}`))[randInt(0, (e.length || 4) - 1)]] = 1), (r = !0));
  }
  a && gainCoins(a);
  for (const e in s)
    if (ITEMS[e]) {
      (((ITEMS[e].value || 0) >= 1e6 || "treasure" === ITEMS[e].outfit) && "function" == typeof rareGet
        ? rareGet(e, s[e], "drop")
        : add(e, s[e]),
        logItem(e, s[e]));
    }
  return (track("clue", e, 1), r);
};
const LOOK_SLOTS = [
    ["head", "⛑️ Head"],
    ["body", "👕 Body"],
    ["legs", "👖 Legs"],
    ["feet", "👢 Feet"],
  ],
  skillsWithOutfit = () =>
    [
      ...new Set(
        Object.values(STATIONS)
          .map((e) => e.skill)
          .filter(Boolean),
      ),
    ].filter((e) => SKILLS[e]),
  ownsLook = (e) => have(e) > 0 || (S.costume?.[e] || 0) > 0 || Object.values(S.equip).includes(e),
  lookOptions = (e) =>
    Object.keys(ITEMS).filter((t) => {
      const a = ITEMS[t];
      return a.slot === e && (a.outfit || a.cosmetic) && ownsLook(t);
    });
function skillLookFor(e, t) {
  const a = S.lifetime.skLook?.[e]?.[t];
  if ("none" === a) return null;
  if (a && ITEMS[a] && ownsLook(a)) return a;
  const s = Object.keys(OUTFITS).find((t) => OUTFITS[t][0] === e),
    o = OUTFIT_PIECES.find(([, e]) => e === t),
    n = s && o && `${s}_${o[0]}`;
  return n && ITEMS[n] && ownsLook(n) ? n : null;
}
function looksPanel() {
  return `<div class="panel looks"><h3>🎽 Skilling looks</h3><small class="muted">Pick what your character wears at each skill: any outfit or cosmetic pieces you own, mixed freely. Outfit XP bonuses always work just by owning the pieces.</small>\n    <div class="look-list">${skillsWithOutfit()
    .map(
      (e) =>
        `<button class="look-row" data-act="look-edit" data-id="${e}"><span class="lr-sk">${SKILLS[e].icon} ${SKILLS[e].name}</span><span class="lr-pcs">${LOOK_SLOTS.map(
          ([t]) => {
            const a = skillLookFor(e, t);
            return a ? itemIcon(a) : '<i class="lr-empty"></i>';
          },
        ).join("")}</span><i>›</i></button>`,
    )
    .join(
      "",
    )}</div>\n    <div class="panel small th-note">🗺️ <b>Treasure hunter outfit</b> · ${thPieces()}/4 pieces · from treasure chests. Each piece: +8% chance of a rare chest reward. Full set: every treasure map has one step fewer.</div></div>`;
}
function lookModal(e) {
  const t = S.lifetime.skLook?.[e] || {};
  openModal(
    `<div class="item-modal look-modal"><h2>${SKILLS[e].icon} ${SKILLS[e].name} look</h2><p class="small muted">"Auto" wears this skill's own outfit pieces as you get them.</p>\n    ${LOOK_SLOTS.map(
      ([a, s]) => {
        const o = lookOptions(a),
          n = t[a] || "";
        return `<div class="look-slot"><b>${s}</b><div class="chips">${[
          ["", "✨ Auto"],
          ["none", "— None"],
        ]
          .map(
            ([t, s]) =>
              `<button class="chip ${n === t ? "on" : ""}" data-act="look-set2" data-sk="${e}" data-sl="${a}" data-id="${t}">${s}</button>`,
          )
          .join(
            "",
          )}${o.map((t) => `<button class="chip ${n === t ? "on" : ""}" data-act="look-set2" data-sk="${e}" data-sl="${a}" data-id="${t}">${itemIcon(t)} ${ITEMS[t].name}</button>`).join("")}</div></div>`;
      },
    ).join(
      "",
    )}\n    <div class="row-btns"><button class="btn" data-act="look-copy" data-sk="${e}">Use for every skill</button><button class="btn big" data-act="close">Done</button></div></div>`,
  );
}
function boot54() {
  (boot53(), (UI.force = !0), render());
}
((viewCostume = ((e) =>
  function () {
    return e().replace(/(<div class="panel ward">)/, looksPanel() + "$1");
  })(viewCostume)),
  (VIEWS.costume = ((e) =>
    function () {
      return rebrand(e());
    })(viewCostume)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset.act;
      if ("clue-give" === a) {
        e.stopImmediatePropagation();
        const t = S.clues?.active,
          a = t?.steps?.[t.idx];
        if (!a || "give" !== a.type) return;
        return S.locked[a.id]
          ? toast("Those are locked: unlock them first.", "warn")
          : have(a.id) < a.n
            ? toast(`You need ${fmt(a.n - have(a.id))} more ${ITEMS[a.id].name}.`, "warn")
            : (remove(a.id, a.n), clueAdvance(), (UI.force = !0), void render());
      }
      if ("look-edit" === a) return (e.stopImmediatePropagation(), void lookModal(t.dataset.id));
      if ("look-set2" === a) {
        e.stopImmediatePropagation();
        const a = ((S.lifetime.skLook ||= {})[t.dataset.sk] ||= {});
        return (t.dataset.id ? (a[t.dataset.sl] = t.dataset.id) : delete a[t.dataset.sl], lookModal(t.dataset.sk), void (UI.force = !0));
      }
      if ("look-copy" === a) {
        e.stopImmediatePropagation();
        const a = { ...(S.lifetime.skLook?.[t.dataset.sk] || {}) };
        return (
          skillsWithOutfit().forEach((e) => {
            (S.lifetime.skLook ||= {})[e] = { ...a };
          }),
          toast("🎽 Look copied to every skill."),
          closeModal(),
          (UI.force = !0),
          void render()
        );
      }
    },
    !0,
  ));
//# sourceURL=ext54.js
