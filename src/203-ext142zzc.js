"use strict";
const SK_GONE = ["strength", "rooftop"],
  avgLevel = () => Math.max(1, Math.round(SKILL_ORDER.reduce((t, e) => t + (LV[e] || 1), 0) / SKILL_ORDER.length));
{
  const fixReq = (t) => {
    t &&
      "object" == typeof t &&
      ("number" == typeof t.strength && (t.attack = Math.max(t.attack || 0, t.strength)), delete t.strength, delete t.rooftop);
  };
  for (const t of Object.values(ITEMS)) (fixReq(t?.req), fixReq(t?._req));
  const fixXp = (t) => {
    t && (t.strength && ((t.attack = (t.attack || 0) + t.strength), delete t.strength), delete t.rooftop);
  };
  for (const t of QUESTS) (fixReq(t.req?.skills), fixXp(t.xp));
  for (const t of DIARIES)
    for (const e of t.tiers || [])
      e.tasks = e.tasks.map(([t, e, ...r]) => {
        let a = /^Reach Agility (\d+)$/.exec(t);
        if (a) {
          const t = 21 * +a[1];
          return [`Reach total level ${fmt(t)}`, () => totalLevel() >= t, ...r];
        }
        if (((a = /^Reach Strength (\d+)$/.exec(t)), a)) {
          const t = +a[1];
          return [`Reach Swordsmanship ${t}`, () => LV.attack >= t, ...r];
        }
        return [t, e, ...r];
      });
  for (let t = ACHIEVEMENTS.length - 1; t >= 0; t--) /_(strength|rooftop)$/.test(ACHIEVEMENTS[t].id) && ACHIEVEMENTS.splice(t, 1);
  for (const t of [
    SKILL_ORDER,
    COMBAT_SKILLS,
    "undefined" != typeof ACAD_SKILLS ? ACAD_SKILLS : [],
    "undefined" != typeof DUMMY_SK ? DUMMY_SK : [],
  ])
    for (const e of SK_GONE) {
      const r = t.indexOf(e);
      r >= 0 && t.splice(r, 1);
    }
  {
    const t = STATION_ORDER.indexOf("rooftop_course");
    t >= 0 && STATION_ORDER.splice(t, 1);
  }
  for (let t = CH_TPL.length - 1; t >= 0; t--)
    ("rooftop_course" === CH_TPL[t].key || SK_GONE.includes(CH_TPL[t].sk)) && CH_TPL.splice(t, 1);
  ((SKILLS.attack.name = "Swordsmanship"), (SKILLS.rooftop.name = "Rooftop run"));
}
((gainXP = ((t) =>
  function (e, r) {
    if ("strength" === e) e = "attack";
    else if ("rooftop" === e) return;
    return t.call(this, e, r);
  })(gainXP)),
  (refreshLevels = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        ((LV.strength = LV.attack), (LV.rooftop = avgLevel()), S?.rank && (S.rank.strength = S.rank.attack || 0));
      } catch (t) {}
      return e;
    })(refreshLevels)),
  (recalc = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        (M.tap && (M.tap.rooftop_course = 1 + 0.1 * (M.grace || 0)), M.rate && (M.rate.rooftop_course = 0));
      } catch (t) {}
      return e;
    })(recalc)),
  (gearBoot = ((t) =>
    function () {
      try {
        if (S && !S.skm1) {
          ((S.xp.attack = Math.max(S.xp.attack || 0, S.xp.strength || 0)),
            (S.rank ||= {}),
            (S.rank.attack = Math.max(S.rank.attack || 0, S.rank.strength || 0)),
            S.workers?.rooftop_course && (S.workers.rooftop_course = 0));
          try {
            S.auto2?.hire?.list && (S.auto2.hire.list = S.auto2.hire.list.filter((t) => !SK_GONE.includes(t.sk)));
          } catch (t) {}
          S.skm1 = 1;
        }
        refreshLevels();
      } catch (t) {}
      return t.apply(this, arguments);
    })(gearBoot)),
  (VIEWS.skill = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      if ("rooftop" !== UI.skill) return e;
      try {
        const t = document.createElement("template");
        t.innerHTML = e;
        const r = t.content;
        (r.querySelectorAll(".worker-row,.sk-chips,.sk-drawer,.skh-spacer,.panel.ns,.sk-sticky .skill-head").forEach((t) => t.remove()),
          r.querySelectorAll(".list .act-row small, .list .act-row .ar-main small").forEach((t) => {
            t.innerHTML = t.innerHTML.replace(/ · [\d.,KMBT]+ xp/, "").replace(/Lv (\d+)/, "Average level $1");
          }));
        return (
          `<div class="mp-head"><button class="btn back" data-nav="menu">‹</button><span class="mp-ic">🏃</span><b>Rooftop run</b></div><div class="panel small muted">Tap to jump at the right moment. Courses open as your average skill level rises (now ${avgLevel()}); every lap can drop marks of grace for the outfit below.</div>` +
          t.innerHTML
        );
      } catch (t) {
        return e;
      }
    })(VIEWS.skill)));
{
  const t = MPLACES[0][1],
    e = t.findIndex((t) => "p_exp" === t.id);
  t.splice(e + 1, 0, {
    id: "p_roof",
    icon: "🏃",
    name: "Rooftop run",
    act: ["skill", "rooftop"],
    sub: () => `${fmt(have("mark_of_grace"))} marks of grace`,
    tabs: [["skill", "Rooftop run"]],
  });
}
for (const t of ACHIEVEMENTS)
  /_attack$/.test(t.id) && ((t.name = t.name.replace("Attack", "Swordsmanship")), (t.desc = t.desc.replace("Attack", "Swordsmanship")));
for (const t of QUESTS) t.txt && (t.txt = t.txt.replace(/Attack\/Strength/g, "Swordsmanship"));
((VIEWS.combat = ((t) =>
  function () {
    return String(t.apply(this, arguments))
      .replace(
        /<div class="cs-row"><span class="cs-ic">[^<]*(<[^>]+>[^<]*<\/[^>]+>)?[^<]*<\/span><span class="cs-name">Strength<\/span>[\s\S]*?(?=<div class="cs-row">)/,
        "",
      )
      .replace("💪 Strength", "💪 Melee strength")
      .replace("⚔️ Attack +", "⚔️ Melee accuracy +")
      .replace(/(Loadout<\/b><small>)Attack /, "$1Accurate ")
      .replace(/(Loadout<\/b><small>)Strength /, "$1Aggressive ");
  })(VIEWS.combat)),
  (VIEWS.help = ((t) =>
    function () {
      return String(t.apply(this, arguments))
        .replace(/Agility and swiftfoot make all of the/g, "Swiftfoot pieces (from the Rooftop run) make all of the")
        .replace(/🏃 (<b>)?Agility(<\/b>)?/g, "🏃 $1Rooftop run$2");
    })(VIEWS.help)),
  (VIEWS.diaries = ((t) =>
    function () {
      return String(t.apply(this, arguments)).replace(/ &amp; Agility speed/g, " speed");
    })(VIEWS.diaries)),
  SKILL_ORDER.splice(
    0,
    SKILL_ORDER.length,
    ...[
      "attack",
      "ranged",
      "magic",
      "health",
      "defence",
      "prayer",
      "mining",
      "smithing",
      "darkmagic",
      "fishing",
      "farming",
      "cooking",
      "woodcutting",
      "fletching",
      "crafting",
      "construction",
      "spellcraft",
      "thieving",
      "brewing",
      "hunter",
      "bosshunter",
    ].filter((t) => SKILLS[t]),
    ...SKILL_ORDER.filter(
      (t) =>
        ![
          "attack",
          "ranged",
          "magic",
          "health",
          "defence",
          "prayer",
          "mining",
          "smithing",
          "darkmagic",
          "fishing",
          "farming",
          "cooking",
          "woodcutting",
          "fletching",
          "crafting",
          "construction",
          "spellcraft",
          "thieving",
          "brewing",
          "hunter",
          "bosshunter",
        ].includes(t),
    ),
  ),
  STYLES.melee.splice(0, STYLES.melee.length, ["attack", "Offensive", "⚔️"], ["defence", "Defensive", "🛡️"]),
  STYLES.ranged.splice(0, STYLES.ranged.length, ["r_acc", "Offensive", "🎯"], ["r_long", "Defensive", "🛡️"]),
  STYLES.magic.splice(0, STYLES.magic.length, ["m_std", "Offensive", "🔮"], ["m_def", "Defensive", "🛡️"]),
  (STYLE_XP.r_long = [["defence", 4]]),
  (STYLE_XP.m_def = [["defence", 4]]),
  (STYLE_XP.strength = [["attack", 4]]),
  (STYLE_XP.r_rapid = [["ranged", 4]]));
const GONE_ITEMS = new Set(["strength_potion", "super_strength", "cbmark_strength", "trial_rooftop"]);
for (const t in ITEMS) (/^gt_stopwatch_\d+$/.test(t) || "windrunner" === ITEMS[t]?.outfit) && GONE_ITEMS.add(t);
{
  const gone = (t) => GONE_ITEMS.has(t);
  for (const t of Object.keys(ACTIONS)) {
    const e = ACTIONS[t];
    if (e)
      if (Object.keys(e.out || {}).some(gone)) delete ACTIONS[t];
      else {
        for (const t of ["inp"]) if (e[t]) for (const r of Object.keys(e[t])) gone(r) && delete e[t][r];
        if (e.base?.inp) for (const t of Object.keys(e.base.inp)) gone(t) && delete e.base.inp[t];
      }
  }
  for (const t in STATION_ACTIONS) STATION_ACTIONS[t] = STATION_ACTIONS[t].filter((t) => ACTIONS[t.id] === t);
  for (const t of MONSTERS) t.drops && (t.drops = t.drops.filter((t) => !gone(t[0])));
  try {
    for (const t in SHOP) Array.isArray(SHOP[t]) && (SHOP[t] = SHOP[t].filter((t) => !gone(t.id)));
  } catch (t) {}
  for (const t of GONE_ITEMS) delete SOURCES[t];
  for (const t of CLOG) Array.isArray(t.items) && (t.items = t.items.filter((t) => !gone(t)));
  try {
    const t = TOOLS2.findIndex((t) => "stopwatch" === t[0]);
    t >= 0 && TOOLS2.splice(t, 1);
    for (let t = GT_ITEMS.length - 1; t >= 0; t--) gone(GT_ITEMS[t].id) && GT_ITEMS.splice(t, 1);
    STATIONS.rooftop_course && delete STATIONS.rooftop_course.tool;
  } catch (t) {}
  try {
    delete OUTFITS.windrunner;
  } catch (t) {}
  for (let t = UPGRADES.length - 1; t >= 0; t--) /^course_/.test(UPGRADES[t].id) && UPGRADES.splice(t, 1);
  for (const t of GONE_ITEMS) delete ITEMS[t];
}
gearBoot = ((t) =>
  function () {
    try {
      for (const t of GONE_ITEMS) delete S.bank[t];
      for (const t in S.equip) GONE_ITEMS.has(S.equip[t]) && (S.equip[t] = null);
      (Array.isArray(S.combat?.pots) && (S.combat.pots = S.combat.pots.map((t) => (GONE_ITEMS.has(t) ? null : t))),
        ["strength", "r_rapid"].includes(S.combat?.style) && (S.combat.style = "strength" === S.combat.style ? "attack" : "r_acc"));
    } catch (t) {}
    return t.apply(this, arguments);
  })(gearBoot);
{
  const t = {
    attack_potion: "Accuracy Potion",
    super_attack: "Super Accuracy",
    amulet_of_strength: "Amulet of Might",
    cbmark_attack: "Swordsmanship trial kills",
    __ag: "Rooftop lap",
  };
  for (const [e, r] of Object.entries(t))
    if (ITEMS[e]) {
      const t = ITEMS[e].name;
      ITEMS[e].name = r;
      for (const e of Object.values(ACTIONS)) e?.name?.startsWith(t) && (e.name = e.name.replace(t, r));
    }
  for (const t of ACHIEVEMENTS)
    ((t.name = t.name.replace(/Attack/g, "Swordsmanship")),
      (t.desc = t.desc.replace(/rooftop laps/g, "Rooftop laps").replace(/rooftop jumps/g, "Rooftop jumps")));
  PETS.giant_squirrel && (PETS.giant_squirrel.desc = "Found on the Rooftop run");
}
//# sourceURL=ext142zzc.js
