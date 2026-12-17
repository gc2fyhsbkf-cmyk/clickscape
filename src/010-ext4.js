"use strict";
CLUE_KILL_RANGE.master = [150, 3e3];
const perk = (e) => S.asc?.perks?.[e] || 0,
  room = (e) => S.house?.[e] || 0,
  wellOn = (e) => !1;
function capBonus() {
  return Math.min(30, 3 * (S.asc?.count || 0));
}
function applyCaps() {
  for (const e of SKILL_ORDER) MAX_LVL[e] = (CAP99.includes(e) ? 99 : 120) + capBonus();
}
function skillXpMult(e) {
  return "prayer" === e ? 1 + 0.25 * room("altar") : 1;
}
function offlineHours() {
  return (has("long_rest") ? 24 : 8) + 6 * perk("tireless") + 8 * room("portal");
}
function weaponVs(e) {
  const s = ITEMS[S.equip.weapon];
  if (!s || !e) return 1;
  let a = 1;
  return (s.dragonbane && e.dragon && (a *= s.dragonbane), s.tbow && (a *= 0.6 + Math.min(e.lvl, 1100) / 1e3), a);
}
function recalc4() {
  if (!S.asc) return;
  ((M.xp *= (1 + 0.1 * perk("lucid")) * (1 + 0.01 * room("library")) * (wellOn() ? 1.5 : 1)),
    (M.luck *= (1 + 0.08 * perk("fortune")) * (wellOn() ? 1.25 : 1)),
    (M.sell *= 1 + 0.01 * room("vault")),
    (M.dmg *= (1 + 0.05 * perk("warlord")) * (1 + 0.01 * room("trophy")) * (wellOn() ? 1.25 : 1)),
    (M.grow *= Math.max(0.4, 1 - 0.03 * room("garden"))),
    (M.yield *= 1 + 0.03 * room("garden")),
    (M.regen *= 1 + room("pool")),
    (M.specRegen = 1 + 0.5 * room("pool")),
    (M.eventFreq = 1 / (1 + 0.15 * room("observatory"))));
  const e = 0.01 * room("menagerie");
  let s = 0;
  for (const e in S.pets) "combat" === PETS[e]?.st && s++;
  M.dmg *= Math.pow(1 + e, s);
  const a = 1 + 0.02 * (S.guild || 0),
    n = (1 + 0.15 * perk("industry")) * (1 + 0.01 * room("quarters")) * (wellOn() ? 2 : 1);
  for (const s of STATION_ORDER) {
    let t = a;
    (["furnace", "anvil", "craft", "fletch"].includes(s) && (t *= 1 + 0.02 * room("workshop")),
      "range" === s && (t *= 1 + 0.03 * room("kitchen")));
    for (const a in S.pets) PETS[a]?.st === s && (t *= 1 + e);
    ((M.tap[s] *= t), (M.rate[s] *= t * n));
  }
}
function ascReqCalc() {
  const e = SKILL_ORDER.length,
    s = S?.asc?.count || 0,
    a = SKILL_ORDER.reduce((e, s) => e + (MAX_LVL[s] || 99), 0) / e;
  return Math.round(e * Math.min(30 + 14 * s, 0.9 * a) * ("function" == typeof ascReqMult ? ascReqMult() : 1));
}
const ascReqTotal = () => ascReqCalc();
function ascRewards(e) {
  const s = [
    ["ascension_cape_" + Math.min(e, 10), 1],
    ["xp_lamp", e + 1],
    ["mystery_box", e + 1],
  ];
  return (
    e >= 2 && s.push(["clue_elite", 1]),
    e >= 4 && s.push(["clue_master", Math.floor(e / 4)]),
    3 === e && s.push(["ring_of_ascension", 1]),
    5 === e && s.push(["ascendant_cape", 1]),
    10 === e && s.push(["crown_of_ascension", 1]),
    s
  );
}
function buyPerk(e) {
  const s = ASC_PERKS.find((s) => s.id === e),
    a = perk(e);
  if (a >= s.max) return;
  const n = s.cost(a);
  if ((S.asc.essence || 0) < n) return toast(`You need ${n} essence.`, "warn");
  ((S.asc.essence -= n), (S.asc.perks[e] = a + 1), recalc(), toast(`${s.icon} ${s.name} → level ${a + 1}`, "rare"), SFX.play("ach"));
}
function viewAscension() {
  const e = ascendGain(),
    s = ascReqTotal(),
    a = totalLevel() >= s && e >= 1,
    n = S.asc.count;
  return (
    subHead("🌀 Ascension") +
    `<div class="panel asc"><div class="stats">\n      <div>Ascensions</div><b>${n}</b><div>Ancient Runes (+5% production each)</div><b>${fmt(S.asc.points)}</b>\n      <div>Essence to spend</div><b>${fmt(S.asc.essence || 0)}</b><div>Level caps</div><b>${99 + capBonus()} / ${120 + capBonus()}</b></div>\n      <p class="small">Ascending resets levels, items, coins, workers and upgrades. You keep pets, museum, logs, achievements, house, GE history and everything below. Each ascension needs a higher total level and raises level caps by 6 (Transcendence adds +60 more each time), and new Rift monsters unlock.</p>\n      <p>Next: total level <b class="y">${totalLevel()}/${s}</b> · gain <b class="y">+${e}</b> runes & essence</p>\n      <h3>Rewards for ascension ${n + 1}</h3><div class="mini-grid">${ascRewards(
      n + 1,
    )
      .map(([e, s]) => `<div class="mini" data-act="info" data-id="${e}">${itemIcon(e)}<span>${s > 1 ? s : ""}</span></div>`)
      .join(
        "",
      )}</div>\n      <button class="btn big ${a ? "" : "disabled"}" data-act="ascend">${a ? "Ascend…" : `Total level ${totalLevel()}/${s}`}</button></div>\n    <div class="panel"><h3>✨ Essence perks <small class="muted">· permanent</small></h3>\n      ${ASC_PERKS.map(
      (e) => {
        const s = perk(e.id),
          a = s >= e.max;
        return `<div class="upg"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} ${s}/${e.max}</b><small>${e.desc(s)}${a ? "" : ` → ${e.desc(s + 1)}`}</small></div>\n        ${a ? '<span class="y">MAX</span>' : `<button class="btn ${(S.asc.essence || 0) < e.cost(s) ? "poor" : ""}" data-act="perk" data-id="${e.id}">${e.cost(s)} ✨</button>`}</div>`;
      },
    ).join("")}</div>`
  );
}
function viewHouse() {
  const e = 2e3 * Math.max(100, totalLevel()) * (1 + (S.asc.count || 0));
  return (
    subHead("🏠 Your house") +
    `<div class="panel small">Build and upgrade rooms with coins. Rooms are permanent and stay through Ascension.</div>\n    <div class="list">${HOUSE.map(
      (e) => {
        const s = room(e.id),
          a = s >= e.max,
          n = houseCost(e, s);
        return `<div class="upg ${s ? "got" : ""}"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} ${s}/${e.max}</b><small>${s ? e.desc(s) : "Not built"}${a ? "" : ` → ${e.desc(s + 1)}`}</small></div>\n      ${a ? '<span class="y">MAX</span>' : `<button class="btn" data-act="house" data-id="${e.id}" data-afford="${n}">🪙${fmt(n)}</button>`}</div>`;
      },
    ).join(
      "",
    )}</div>\n    <div class="panel"><h3>⛲ Wishing well <small class="muted">· 30-minute blessings</small></h3><p class="muted small">Throw in 🪙${fmt(e)} for a blessing. Price grows with your total level.</p>\n      ${WELL.map((s) => `<div class="upg"><div class="upg-icon">${s.icon}</div><div class="upg-main"><b>${s.name}</b><small>${s.desc}${wellOn(s.id) ? ` · <span class="y">active ${fmtTime((S.well[s.id] - now()) / 1e3)}</span>` : ""}</small></div>\n        <button class="btn" data-act="well" data-id="${s.id}" data-afford="${Math.round(e * s.mult)}">🪙${fmt(Math.round(e * s.mult))}</button></div>`).join("")}</div>\n    <div class="panel"><h3>📊 Guild investment</h3><p class="small">Each share gives <b>+2%</b> tap power and worker speed at every station, forever. You own <b class="y">${S.guild || 0}</b> shares (+${2 * (S.guild || 0)}%).</p>\n      <button class="btn big" data-act="guild" data-afford="${guildCost(S.guild || 0)}">Buy a share · 🪙${fmt(guildCost(S.guild || 0))}</button></div>`
  );
}
function buyRoom(e) {
  const s = HOUSE.find((s) => s.id === e),
    a = room(e);
  if (a >= s.max) return;
  const n = houseCost(s, a);
  if (S.coins < n) return toast("You don't have enough coins.", "warn");
  ((S.coins -= n),
    (S.house[e] = a + 1),
    recalc(),
    toast(`${s.icon} ${s.name} upgraded to level ${a + 1}: ${s.desc(a + 1)}`, "rare"),
    SFX.play("smith"));
}
function throwWell(e) {
  const s = WELL.find((s) => s.id === e),
    a = Math.round(2e3 * Math.max(100, totalLevel()) * (1 + (S.asc.count || 0)) * s.mult);
  if (S.coins < a) return toast("You don't have enough coins.", "warn");
  ((S.coins -= a),
    (S.well[e] = Math.max(now(), S.well[e] || 0) + 18e5),
    recalc(),
    toast(`${s.icon} The well glows: ${s.desc}!`, "pet"),
    SFX.play("rare"));
}
function raidKill(e) {
  const s = (S.raids ||= {});
  if ("chambers_elderbasilisk" !== e.id) return ((S.combat.mon = RAID_COX[e.order + 1]), void (UI.force = !0));
  ((s.chambers = (s.chambers || 0) + 1), track("raid", "chambers", 1));
  const a = [];
  if (rnd() < (1 / 9) * M.luck) {
    const e = pickWeighted(COX_UNIQUES);
    (rareGet(e, 1, "drop"),
      logItem(e, 1),
      a.push("💜 " + ITEMS[e].name),
      (s.purples = (s.purples || 0) + 1),
      rnd() < 1 / 53 && givePet("olmlet"));
  } else
    for (let e = 0; e < 2; e++) {
      const [e, s, n] = COX_COMMON[randInt(0, COX_COMMON.length - 1)];
      if ("coins" === e) {
        const e = randInt(s, n);
        (gainCoins(e), a.push("🪙" + fmt(e)));
      } else {
        const t = randInt(s, n);
        (add(e, t), a.push(`${t} × ${ITEMS[e].name}`));
      }
    }
  rnd() < 1 / 12 && (add("clue_elite", 1), a.push("Clue scroll (elite)"));
  const n = `🏛️ Chambers of Xeric complete (${s.chambers}): ${a.join(", ")}`;
  (OFF ? OFFLOG.push(n) : (toast(n, a[0]?.startsWith("💜") ? "pet" : "rare", 7e3), SFX.play(a[0]?.startsWith("💜") ? "pet" : "clue")),
    (S.combat.mon = RAID_COX[0]),
    (UI.force = !0));
}
function raidPanel() {
  const e = S.raids || {},
    s = curMon(),
    a = s.raid ? s.order : -1;
  return `<div class="panel"><h3>🏛️ Chambers of Xeric <small class="muted">· ${fmt(e.chambers || 0)} completions · ${fmt(e.purples || 0)} purples</small></h3>\n    <div class="chips">${RAID_COX.map((e, s) => `<span class="chip ${s < a ? "on" : ""} ${s === a && S.combat.fighting ? "locked" : ""}">${MONSTER_BY_ID[e].icon} ${MONSTER_BY_ID[e].name}${s < a ? " ✔" : ""}</span>`).join("")}</div>\n    <p class="muted small">Clear four rooms, then the Great Olm. Each completion has a 1/9 chance of a purple: prayer scrolls (unlock Rigour & Augury), Dragon hunter crossbow, Twisted buckler, Dinh's bulwark, Ancestral robes, Dragon claws, Elder maul, Kodai wand or the Twisted bow. Requires combat 100. Raids loop while you fight.</p>\n    <button class="btn big" data-act="raid-start">${S.combat.fighting && s.raid ? "Raid in progress…" : "Start raid"}</button></div>`;
}
function riftPanel() {
  const e = S.asc.count;
  return `<div class="panel glow"><h3>🌌 The Rift</h3><p class="small">A realm that only opens to the ascended. Each tier of monster needs more ascensions. They drop <b>rift essence</b> (for Void bars, Starwood bows, Divine overloads and Celestial amulets), celestial bones, master clues and <b>celestial cores</b> for the strongest weapons in the game.</p>\n    <p class="muted small">You have ascended ${e} time${1 === e ? "" : "s"}. Level caps are ${99 + capBonus()} / ${120 + capBonus()}.</p></div>`;
}
function boot4() {
  (boot3(),
    (S.house ||= {}),
    (S.unlocks ||= {}),
    (S.raids ||= {}),
    (S.well ||= {}),
    (S.guild ||= 0),
    (S.asc.essence ??= S.asc.points || 0),
    (S.asc.perks ||= {}),
    applyCaps(),
    refreshLevels(),
    recalc(),
    setInterval(() => recalc(), 5e3),
    (UI.force = !0),
    render());
}
((ascendGain = function () {
  return Math.floor(Math.sqrt(S.stats.xpRun / 4e4) * (1 + 0.1 * (S.asc.count || 0)));
}),
  (ascend = function () {
    const e = ascendGain();
    if (totalLevel() < ascReqTotal() || e < 1) return;
    const s = S,
      a = s.asc.count + 1,
      n = {
        museum: s.museum,
        pets: s.pets,
        asc: { points: s.asc.points + e, count: a, essence: (s.asc.essence || 0) + e, perks: s.asc.perks || {} },
        lifetime: s.lifetime,
        settings: s.settings,
        clog: s.clog,
        ach: s.ach,
        ge: s.ge,
        loadouts: s.loadouts,
        cosmetic: s.cosmetic,
        locked: s.locked,
      };
    ((S = newState(n)),
      Object.assign(S, {
        house: s.house || {},
        guild: s.guild || 0,
        unlocks: s.unlocks || {},
        kills: s.kills || {},
        raids: s.raids || {},
        well: {},
        clues: { active: null, done: s.clues?.done || {} },
        crypt: { killed: [], chests: s.crypt?.chests || 0 },
      }),
      (S.coins = [25, 1e4, 25e4, 5e6, 1e8, 1e9][perk("headstart")]));
    const t = [1, 10, 20, 30, 40, 50, 60][perk("veteran")];
    t > 1 && SKILL_ORDER.forEach((e) => (S.xp[e] = Math.max(S.xp[e], xpT(e)["health" === e ? Math.max(10, t) : t])));
    const o = 0.1 * perk("loyal");
    if (o) for (const e in s.workers) S.workers[e] = Math.floor(s.workers[e] * o);
    if (
      (perk("toolkit") && ["pickaxe", "hatchet", "rod", "mattock"].forEach((e) => (S.equip[e] = s.equip[e])),
      perk("armoury") && GEAR_SLOTS.forEach((e) => (S.equip[e] = s.equip[e])),
      perk("insight"))
    )
      for (const e in s.upgrades) /_tap\d|_crew\d/.test(e) && (S.upgrades[e] = !0);
    perk("slayerkeep") && ((S.bosshunter.points = s.bosshunter.points), (S.bosshunter.unlocks = s.bosshunter.unlocks));
    const c = ascRewards(a);
    (c.forEach(([e, s]) => {
      (add(e, s), logItem(e, s));
    }),
      2 === a && givePet("ascendling"),
      applyCaps(),
      refreshLevels(),
      recalc(),
      save(),
      closeModal(),
      go("ascension"),
      SFX.play("pet"),
      burst(),
      openModal(
        `<div class="item-modal"><h2>🌀 Ascension ${a} complete!</h2><p>You now hold <b class="y">${S.asc.points}</b> Ancient Runes and <b class="y">${S.asc.essence}</b> essence to spend.</p>\n    <p class="small">Level caps are now <b>${99 + capBonus()}</b> (combat) and <b>${120 + capBonus()}</b> (skilling).</p>\n    <h3>Ascension rewards</h3><div class="mini-grid casket">${c.map(([e, s]) => `<div class="mini uniq">${itemIcon(e)}<span>${s > 1 ? s : ""}</span></div>`).join("")}</div>\n    <button class="btn big" data-act="close">Begin anew</button></div>`,
      ));
  }),
  (viewUpgrades = ((e) =>
    function () {
      return e().replace(
        /<div class="panel asc">[\s\S]*?<\/button><\/div>/,
        `<div class="panel asc"><h3>🌀 Ascension</h3><p>Ascension ${S.asc.count + 1} needs total level <b class="y">${ascReqTotal()}</b> and grants <b class="y">+${ascendGain()}</b> runes and essence, special loot and higher level caps.</p><button class="btn big" data-act="hub" data-id="ascension">Open ascension</button></div>`,
      );
    })(viewUpgrades)),
  (openItem = ((e) =>
    function (s, a = 1) {
      const n = ITEMS[s];
      if (n.prayerScroll) {
        if (S.unlocks?.[n.prayerScroll]) return toast(`You already know ${cap1(n.prayerScroll)}.`, "warn");
        if (!remove(s, 1)) return;
        return (
          ((S.unlocks ||= {})[n.prayerScroll] = !0),
          recalc(),
          toast(`🙏 You read the scroll and learn <b>${cap1(n.prayerScroll)}</b>! (Prayer 77)`, "pet", 6e3),
          void SFX.play("pet")
        );
      }
      if ("casket" !== s) return e(s, a);
      {
        a = Math.min(a, have(s));
        const n = {};
        for (let e = 0; e < a; e++) {
          if (rnd() < 0.2) {
            const e = pickWeighted([
              ["cut_sapphire", 40],
              ["cut_emerald", 30],
              ["cut_ruby", 20],
              ["cut_diamond", 10],
            ]);
            n[e] = (n[e] || 0) + 1;
          }
          (rnd() < 0.04 && (n.clue_easy = (n.clue_easy || 0) + 1),
            rnd() < 1 / 60 && (n.clue_medium = (n.clue_medium || 0) + 1),
            rnd() < 1 / 400 && (n.bloodstone = (n.bloodstone || 0) + 1));
        }
        e(s, a);
        const t = Object.entries(n).map(([e, s]) => (add(e, s), `${s} × ${ITEMS[e].name}`));
        t.length && toast(`🧰 Also inside: ${t.join(", ")}`, "rare");
      }
    })(openItem)),
  (finishClue = ((e) =>
    function (s) {
      (e(s),
        "elite" === s &&
          rnd() < 0.2 &&
          (add("clue_master", 1), toast("📜 Tucked inside the casket is a <b>master clue scroll</b>!", "pet", 5e3)),
        "master" === s && rnd() < 0.001 * M.luck && givePet("wolfbeast"),
        "hard" === s && rnd() < 1 / 15 && (add("clue_elite", 1), toast("📜 You find an <b>elite clue scroll</b> in the casket!", "rare")));
    })(finishClue)),
  (function () {
    for (let e = CLOG.length - 1; e >= 0; e--) CLOG[e].items.length || CLOG.splice(e, 1);
    (CLOG.push({
      id: "chambers",
      name: "Chambers of Xeric",
      icon: "🏛️",
      cat: "Raids",
      items: [...COX_UNIQUES.map((e) => e[0]), "pet:olmlet"],
    }),
      CLOG.push({
        id: "ascension",
        name: "Ascension",
        icon: "🌀",
        cat: "Rift",
        items: [
          "ring_of_ascension",
          "ascendant_cape",
          "crown_of_ascension",
          ...ASC_CAPE_TINTS.map((e, s) => "ascension_cape_" + (s + 1)),
          "pet:ascendling",
        ],
      }));
    const e = CLOG.find((e) => "clue_master" === e.id);
    (e && e.items.push("pet:bloodhound"),
      CLOG.forEach((e) => {
        e.id.startsWith("m_") && "rift" === MONSTER_BY_ID[e.id.slice(2)]?.area && (e.cat = "Rift");
      }),
      CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)));
    const addS = (e, s) => {
      (SOURCES[e] ||= []).push(s);
    };
    (COX_UNIQUES.forEach(([e]) => addS(e, "Chambers of Xeric (raid purple)")),
      ascRewards(10)
        .concat(ascRewards(3), ascRewards(5))
        .forEach(([e]) => addS(e, "Ascension reward")),
      ASC_CAPE_TINTS.forEach((e, s) => addS("ascension_cape_" + (s + 1), `Reward for ascension ${s + 1}`)),
      addS("clue_master", "Elite clue caskets (1/5), Rift monsters, rift merchant"),
      ["dexterous_prayer_scroll", "arcane_prayer_scroll"].forEach((e) =>
        addS(e, "Read it to unlock " + (e.startsWith("dex") ? "Rigour" : "Augury") + " at Prayer 77"),
      ),
      RECIPES.slice(-6).forEach((e) =>
        addS(
          e.out,
          `Combine: ${Object.keys(e.inp)
            .map((e) => ITEMS[e].name)
            .join(" + ")}`,
        ),
      ));
    for (const e of Object.keys(ITEMS))
      !ITEMS[e].hidden && !ITEMS[e].untradeable && !GE_SET.has(e) && ITEMS[e].value >= 1 && (GE_ITEMS.push(e), GE_SET.add(e));
  })(),
  Object.assign(VIEWS, { ascension: viewAscension, house: viewHouse, upgrades: viewUpgrades }),
  HUB_VIEWS.push("ascension", "house"),
  (viewSig = ((e) =>
    function () {
      return "ascension" === UI.view
        ? JSON.stringify(S.asc) + totalLevel() + ascendGain()
        : "house" === UI.view
          ? JSON.stringify(S.house) + S.guild + JSON.stringify(S.well) + totalLevel()
          : "combat" === UI.view && ["raids", "rift"].includes(UI.area)
            ? e() + S.combat.mon + JSON.stringify(S.raids || {})
            : e();
    })(viewSig)),
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-nav]")) return;
    const s = e.target.closest("[data-act]");
    if (!s) return;
    const a = s.dataset,
      n = a.id;
    let t = !0;
    switch (a.act) {
      case "perk":
        buyPerk(n);
        break;
      case "house":
        buyRoom(n);
        break;
      case "well":
        throwWell(n);
        break;
      case "guild": {
        const e = guildCost(S.guild || 0);
        if (S.coins < e) {
          toast("You don't have enough coins.", "warn");
          break;
        }
        ((S.coins -= e),
          (S.guild = (S.guild || 0) + 1),
          recalc(),
          toast(`📊 You buy a guild share. Production now +${2 * S.guild}%.`, "rare"),
          SFX.play("coin"));
        break;
      }
      case "raid-start": {
        const e = curMon();
        if (S.combat.fighting && e.raid) break;
        (S.combat.fighting && retreat(), (S.combat.mon = RAID_COX[0]), startFight());
        break;
      }
      default:
        t = !1;
    }
    t && ((UI.force = !0), render(), liveUpdate());
  }));
//# sourceURL=ext4.js
