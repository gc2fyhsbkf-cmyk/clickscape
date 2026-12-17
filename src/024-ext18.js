"use strict";
const RELIC_BASE = [0, 400, 900, 1500];
function relicNeed(e) {
  const t = S?.asc?.count || 0,
    a = (1 + 0.08 * Math.min(t, 12)) * (1 - 0.1 * (S?.asc?.perks?.swift || 0));
  return 10 * Math.round((RELIC_BASE[e] * a) / 10);
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S?.asc)) for (let e = 0; e < RELIC_TIERS.length; e++) RELIC_TIERS[e] = relicNeed(e);
  })(recalc4)),
  ASC_PERKS.push(
    {
      id: "scrolls",
      name: "Scholar's notes",
      icon: "📜",
      max: 5,
      cost: (e) => 5 * (e + 1) ** 2,
      desc: (e) => `Tribute materials −${10 * e}%`,
    },
    {
      id: "merchant",
      name: "Merchant prince",
      icon: "💰",
      max: 5,
      cost: (e) => 4 * (e + 1) ** 2,
      desc: (e) => `+${10 * e}% coins from everything`,
    },
    {
      id: "swift",
      name: "Swift relics",
      icon: "🔮",
      max: 3,
      cost: (e) => 8 * (e + 1) ** 2,
      desc: (e) => `Relic tiers unlock ${10 * e}% sooner`,
    },
  ),
  (gainCoins = ((e) =>
    function (t) {
      return e(t * (1 + 0.1 * (S?.asc?.perks?.merchant || 0)));
    })(gainCoins)),
  (rollTribute = ((e) =>
    function () {
      e();
      const t = 1 - 0.1 * (S.asc.perks?.scrolls || 0);
      t < 1 && (S.tribute.items = S.tribute.items.map(([e, a]) => [e, Math.max(1, Math.round(a * t))]));
    })(rollTribute)));
const BEST_MS = [25, 100, 500, 2500],
  bestTier = (e) => BEST_MS.filter((t) => (S.kills[e.id] || 0) >= t).length,
  bestEligible = () => MONSTERS.filter((e) => !e.raid && !e.season && !e.depth && "echo" !== e.area);
function bestStats() {
  const e = bestEligible();
  let t = 0;
  for (const a of e) t += bestTier(a);
  return { pts: t, max: e.length * BEST_MS.length, seen: e.filter((e) => S.kills[e.id]).length, total: e.length };
}
function viewBestiary() {
  const e = bestStats(),
    t = AREAS.filter(([e]) => bestEligible().some((t) => t.area === e)),
    a = UI.bestArea || t[0][0],
    s = bestEligible()
      .filter((e) => e.area === a)
      .sort((e, t) => e.lvl - t.lvl);
  return (
    subHead("📖 Bestiary") +
    `<div class="panel small">Every monster has kill milestones (${BEST_MS.join(" / ")}). Each tier gives <b>+4% damage and +5% drops</b> against that monster, and every tier you earn anywhere adds <b>+0.2% XP and damage</b> globally.\n      <div class="stats"><div>Bestiary tiers</div><b class="y">${e.pts} / ${e.max}</b><div>Global bonus</div><b>+${fmtD(0.2 * e.pts)}% XP & damage</b><div>Monsters discovered</div><b>${e.seen} / ${e.total}</b></div></div>\n    <div class="tabs scroll">${t.map(([e, t]) => `<button class="tab ${a === e ? "on" : ""}" data-act="best-area" data-id="${e}">${t}</button>`).join("")}</div>\n    <div class="list">${s
      .map((e) => {
        const t = S.kills[e.id] || 0,
          a = bestTier(e),
          s = BEST_MS[a];
        return `<div class="upg ${4 === a ? "got" : ""}"><div class="upg-icon"><span class="emo" style="${monFilter(e)}">${t ? e.icon : "❔"}</span></div><div class="upg-main"><b>${t ? e.name : "???"} <small class="muted">· lvl ${e.lvl}</small></b><small>${"★".repeat(a)}${"☆".repeat(4 - a)} · ${fmt(t)} kills${s ? ` · next at ${fmt(s)}` : " · complete!"}</small></div>${t ? `<button class="btn small" data-act="moninfo" data-id="${e.id}">📋</button>` : ""}</div>`;
      })
      .join("")}</div>`
  );
}
((weaponVs = ((e) =>
  function (t) {
    return e(t) * (t && !t.boss ? 1 + 0.04 * bestTier(t) : 1);
  })(weaponVs)),
  (killMonster = ((e) =>
    function (t) {
      const a = t.boss ? 0 : bestTier(t),
        s = M.luck;
      a && (M.luck *= 1 + 0.05 * a);
      try {
        e(t);
      } finally {
        M.luck = s;
      }
      !t.boss &&
        !t.raid &&
        bestTier(t) > a &&
        !OFF &&
        toast(
          `📖 Bestiary: ${t.name} tier ${bestTier(t)}! +${4 * bestTier(t)}% damage & +${5 * bestTier(t)}% drops against it.`,
          "rare",
          5e3,
        );
    })(killMonster)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S?.asc)) return;
      const t = bestStats().pts;
      ((M.xp *= 1 + 0.002 * t), (M.dmg *= 1 + 0.002 * t));
    })(recalc4)));
const FOLLOW_XP = (e) => Math.round(500 * Math.pow(1.6, e));
function follower() {
  return S.follow?.id && S.pets[S.follow.id] ? S.follow : null;
}
function petXpTick(e) {
  const t = follower();
  if (t)
    for (t.xp = (t.xp || 0) + e; (t.lvl || 0) < 20 && t.xp >= FOLLOW_XP(t.lvl || 0);)
      ((t.xp -= FOLLOW_XP(t.lvl || 0)),
        (t.lvl = (t.lvl || 0) + 1),
        recalc(),
        OFF || toast(`${PETS[t.id].icon} ${PETS[t.id].name} reached follower level ${t.lvl}!`, "pet"));
}
((tickCore = ((e) =>
  function (t) {
    (e(t), petXpTick(t));
  })(tickCore)),
  (recalc4 = ((e) =>
    function () {
      e();
      const t = follower();
      if (!S?.asc || !t) return;
      const a = PETS[t.id],
        s = 1.1 + 0.02 * (t.lvl || 0);
      "combat" === a.st
        ? (M.dmg *= s)
        : a.st && void 0 !== M.rate[a.st]
          ? ((M.rate[a.st] *= s), (M.tap[a.st] *= s))
          : (M.xp *= 1 + 0.01 * (t.lvl || 0) + 0.05);
    })(recalc4)),
  (viewPets = ((e) =>
    function () {
      const t = follower(),
        a = `<div class="panel"><h3>🐾 Follower</h3>${t ? `<p class="small">${PETS[t.id].icon} <b>${PETS[t.id].name}</b> is following you · level ${t.lvl || 0}/20 · +${10 + 2 * (t.lvl || 0)}% to its bonus</p><div class="hpbar pp"><i style="width:${(t.lvl || 0) >= 20 ? 100 : Math.min(100, ((t.xp || 0) / FOLLOW_XP(t.lvl || 0)) * 100)}%"></i><span>${(t.lvl || 0) >= 20 ? "MAX" : fmtTime(Math.max(0, FOLLOW_XP(t.lvl || 0) - (t.xp || 0))) + " to next level"}</span></div>` : '<p class="small">Choose a pet to follow you. Its bonus gets +10%, and it gains a level for time spent playing (up to 20, +2% each). Followers are kept forever.</p>'}\n    <div class="chips">${
          Object.keys(S.pets)
            .map(
              (e) =>
                `<button class="chip ${t?.id === e ? "on" : ""}" data-act="follow" data-id="${e}">${PETS[e]?.icon} ${PETS[e]?.name}${S.followLv?.[e] ? ` · ${S.followLv[e]}` : ""}</button>`,
            )
            .join("") || '<span class="muted">No pets yet.</span>'
        }</div></div>`;
      return e().replace('<div class="panel"><div class="pet-grid">', a + '<div class="panel"><div class="pet-grid">');
    })(viewPets)),
  (ascend = ((e) =>
    function () {
      const t = S,
        a = S.asc.count;
      (e(), S !== t && S.asc.count !== a && ((S.follow = t.follow), (S.followLv = t.followLv), recalc(), save()));
    })(ascend)),
  (transcend = ((e) =>
    function () {
      const t = S,
        a = S.trans?.count || 0;
      (e(), (S.trans?.count || 0) > a && ((S.follow = t.follow), (S.followLv = t.followLv), recalc(), save()));
    })(transcend)));
for (const e of Object.values(ITEMS)) /^dragon_/.test(e.id) && /^Dragon\b/.test(e.name) && (e.name = e.name.replace(/^Dragon\b/, "Wyrm"));
const RB2 = [
  ["Zamorakian spear", "Zarvokian spear"],
  ["Zamorakian", "Zarvokian"],
  ["Ancient godsword", "Nyxar warblade"],
  ["Ancient warblade", "Nyxar warblade"],
  ["Ancient hilt", "Nyxar hilt"],
  ["Amulet of glory", "Amulet of renown"],
  ["Amulet of fury", "Amulet of wrath"],
  ["Amulet of torture", "Amulet of torment"],
  ["Necklace of anguish", "Necklace of sorrow"],
  ["Tormented bracelet", "Agonised bracelet"],
  ["Ring of suffering", "Ring of endurance"],
  ["Occult necklace", "Arcane pendant"],
  ["Berserker ring", "Rage ring"],
  ["Seers ring", "Oracle ring"],
  ["Archers ring", "Marksman ring"],
  ["Ring of wealth", "Ring of fortune"],
  ["Draconic visage", "Wyrm visage"],
  ["Dragonfire shield", "Wyrmfire shield"],
  ["Anti-dragon shield", "Wyrmguard shield"],
  ["Serpentine visage", "Serpent visage"],
  ["Aberrant Spectre", "Rotting Spectre"],
  ["Bloodveld", "Bloodtongue"],
  ["Cave Crawler", "Cave creeper"],
  ["Pyrefiend", "Flame imp"],
  ["Rockslug", "Stone slug"],
  ["Spiritual Mage", "Zealot mage"],
  ["Ripper Demon", "Rending demon"],
  ["Jelly", "Ooze"],
  ["Ikkle Hydra", "Tiny Hydra"],
  ["Hellpuppy", "Hellhound pup"],
  ["Chompy Beaver", "Chompy"],
  ["Ava", "Ava"],
  ["Elder Wyrm", "Elder Wyrm"],
];
RB2.forEach(([e, t]) => {
  e !== t && RB_MAP.set(e, t);
});
const RB_RE2 = new RegExp(
  "(?<![\\w'-])(" +
    RB2.filter((e) => e[0] !== e[1])
      .map((e) => e[0])
      .sort((e, t) => t.length - e.length)
      .map(esc_)
      .join("|") +
    ")(?![\\w])",
  "g",
);
((rebrand = ((e) =>
  function (t) {
    return "string" == typeof t ? e(t).replace(RB_RE2, (e) => RB_MAP.get(e) || e) : t;
  })(rebrand)),
  (function () {
    const fix = (e) => {
      if (e) for (const t of ["name", "desc", "txt"]) "string" == typeof e[t] && (e[t] = rebrand(e[t]));
    };
    (Object.values(ITEMS).forEach(fix),
      MONSTERS.forEach(fix),
      Object.values(ACTIONS).forEach(fix),
      Object.values(PETS).forEach(fix),
      CLOG.forEach(fix),
      QUESTS.forEach(fix),
      ACHIEVEMENTS.forEach(fix));
    for (const e in SOURCES) SOURCES[e] = SOURCES[e].map(rebrand);
    (ach("best_100", "Monster Scholar", "Earn 100 bestiary tiers", "📖", () => bestStats().pts >= 100, 25),
      ach("follow_20", "Best Friends", "Raise a follower to level 20", "🐾", (e) => (e.S.follow?.lvl || 0) >= 20, 25));
  })(),
  (VIEWS.bestiary = viewBestiary),
  (VIEWS.pets = viewPets),
  HUB_VIEWS.push("bestiary"));
for (const e of ["bestiary", "pets"])
  VIEWS[e] = ((e) =>
    function () {
      return rebrand(e());
    })(VIEWS[e]);
function boot18() {
  boot17();
  for (let e = 0; e < RELIC_TIERS.length; e++) RELIC_TIERS[e] = relicNeed(e);
  ((UI.force = !0), render());
}
((viewMenu = ((e) =>
  function () {
    const t = bestStats();
    return e().replace(
      '<button class="hub-tile" data-act="hub" data-id="pets">',
      `<button class="hub-tile" data-act="hub" data-id="bestiary"><span class="ht-icon">📖</span><b>Bestiary</b><small>${t.pts}/${t.max} tiers</small></button><button class="hub-tile" data-act="hub" data-id="pets">`,
    );
  })(viewMenu)),
  (VIEWS.menu = ((e) =>
    function () {
      return rebrand(e());
    })(viewMenu)),
  (viewSig = ((e) =>
    function () {
      return "bestiary" === UI.view
        ? "b" + (UI.bestArea || "") + bestStats().pts + bestStats().seen
        : "pets" === UI.view
          ? e() + JSON.stringify(S.follow || {}).replace(/"xp":[\d.]+/, "") + Math.floor(Date.now() / 5e3)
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
        case "best-area":
          UI.bestArea = a.id;
          break;
        case "follow": {
          const e = (S.followLv ||= {}),
            t = follower();
          (t && (e[t.id] = t.lvl || 0),
            (S.follow = { id: a.id, lvl: e[a.id] || 0, xp: 0 }),
            recalc(),
            toast(`${PETS[a.id].icon} ${PETS[a.id].name} is now following you.`, "pet"));
          break;
        }
        default:
          s = !1;
      }
      s && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext18.js
