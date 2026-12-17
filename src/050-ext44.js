"use strict";
const CODEX_KILLS = [10, 100, 1e3, 1e4, 1e5],
  codexStars = (e) => CODEX_KILLS.filter((t) => lifeKills(e.id) >= t).length,
  codexMons = () => MONSTERS.filter((e) => !e.boss && !e.raid && !e.crypt && regionOf(e) && "echo" !== regionOf(e)),
  regionDone = (e) => {
    const t = regMons(e).filter((e) => !e.boss);
    return t.length > 0 && t.every((e) => codexStars(e) >= 3);
  },
  codexRegions = () =>
    [...REGIONS.filter((e) => !e.event).map((e) => e.id), "bosshunter"].filter((e) =>
      "bosshunter" === e ? MONSTERS.some((e) => "bosshunter" === regionOf(e) && !e.boss) : regMons(e).some((e) => !e.boss),
    ),
  slayerDone = () => {
    const e = MONSTERS.filter((e) => "bosshunter" === regionOf(e) && !e.boss);
    return e.length && e.every((e) => codexStars(e) >= 3);
  },
  codexSets = () => codexRegions().filter((e) => ("bosshunter" === e ? slayerDone() : regionDone(e))).length;
((weaponVs = ((e) =>
  function (t) {
    return e(t) * (t && !t.boss ? 1 + 0.02 * codexStars(t) : 1);
  })(weaponVs)),
  (killMonster = ((e) =>
    function (t) {
      const s = t && !t.boss ? codexStars(t) : 0,
        o = M.luck;
      let a;
      s && (M.luck *= 1 + 0.02 * s);
      try {
        a = e.apply(this, arguments);
      } finally {
        M.luck = o;
      }
      if (t && !t.boss && !t.raid) {
        const e = codexStars(t);
        if (e > s) {
          const s = S.lifetime.codexSets || 0,
            o = codexSets();
          S.lifetime.codexSets = o;
          const a = `📖 Codex: ${t.name} ${"★".repeat(e)} · +${2 * e}% damage & drops against it${o > s ? " · 🗺️ Region set complete! +3% combat XP" : ""}`;
          OFF ? OFFLOG.push(a) : toast(a, o > s ? "pet" : "rare", 5e3);
        }
      }
      return a;
    })(killMonster)));
const COMBAT_XP_SKILLS = new Set(["attack", "strength", "defence", "ranged", "magic", "health", "prayer", "bosshunter"]);
gainXP = ((e) =>
  function (t, s) {
    return (COMBAT_XP_SKILLS.has(t) && S?.lifetime?.codexSets && (s *= 1 + 0.03 * S.lifetime.codexSets), e(t, s));
  })(gainXP);
const TROPHY = [
    [50, "🥉", "Bronze", 0.0025],
    [250, "🥈", "Silver", 0.005],
    [1e3, "🥇", "Gold", 0.01],
  ],
  trophyBosses = () => MONSTERS.filter((e) => e.boss && !e.raid && !e.season && !e.transReq),
  trophyOf = (e) => {
    let t = -1;
    return (
      TROPHY.forEach(([s], o) => {
        lifeKills(e.id) >= s && (t = o);
      }),
      t
    );
  },
  RAID_TROPHY = [
    ["chambers", "🏛️", "Chambers of Xeric"],
    ["bloodhall", "🩸", "Theatre of Blood"],
    ["sunvault", "⚱️", "Tombs of Amascut"],
    ["caves", "🌋", "Fight Caves"],
    ["inferno", "☄️", "Inferno"],
    ["gauntlet", "🐇", "The Gauntlet"],
    ["cgauntlet", "🩸", "Corrupted Gauntlet"],
  ],
  RAID_T = [10, 50, 250],
  raidTrophyOf = (e) => {
    const t = S.raids?.[e] || 0,
      s = (S.lifetime.raidMax ||= {});
    s[e] = Math.max(s[e] || 0, t);
    let o = -1;
    return (
      RAID_T.forEach((t, a) => {
        s[e] >= t && (o = a);
      }),
      o
    );
  };
function trophyBonus() {
  let e = 0;
  for (const t of trophyBosses()) {
    const s = trophyOf(t);
    s >= 0 && (e += TROPHY[s][3]);
  }
  for (const [t] of RAID_TROPHY) {
    const s = raidTrophyOf(t);
    s >= 0 && (e += 2 * TROPHY[s][3]);
  }
  return e;
}
recalc4 = ((e) =>
  function () {
    if ((e(), !S?.lifetime)) return;
    const t = trophyBonus();
    (t && (M.dmg *= 1 + t), (M.trophy = t));
  })(recalc4);
const EVO = [
    { n: "", k: 1 },
    { n: "Grown", k: 2 },
    { n: "Elder", k: 3.5 },
  ],
  evoOf = (e) => S.lifetime.evo?.[e] || 0,
  evoCost = (e) => 25e4 * Math.pow(20, evoOf(e)) * (1 + 0.5 * lifeAsc()),
  evoName = (e) => `${EVO[evoOf(e)].n ? EVO[evoOf(e)].n + " " : ""}${PETS[e].name}`;
function evolve(e) {
  const t = evoOf(e);
  if (t >= 2 || petLvl(e) < 10 || !S.pets[e]) return;
  const s = evoCost(e);
  if (S.coins < s) return toast(`🐾 Evolving costs 🪙${fmt(s)}.`, "warn");
  ((S.coins -= s),
    ((S.lifetime.evo ||= {})[e] = t + 1),
    (S.petxp[e] = 36e4),
    recalc(),
    "function" == typeof fanLegend &&
      fanLegend({
        kind: "🐾 EVOLUTION 🐾",
        icon: `<span class="emo evo${t + 1}">${PETS[e].icon}</span>`,
        name: evoName(e),
        sub: `Level bonus ×${EVO[t + 1].k}: up to +${fmt(15 * EVO[t + 1].k)}% at level 10`,
        cls: "pet",
      }),
    (UI.force = !0),
    render());
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S?.pets && S.lifetime?.evo))
      for (const e in S.pets) {
        const t = evoOf(e);
        if (!t) continue;
        const s = petLvl(e),
          o = PETS[e]?.st;
        if (!s) continue;
        const a = (1 + 0.015 * s * EVO[t].k) / (1 + 0.015 * s);
        o && void 0 !== M.rate[o]
          ? ((M.rate[o] *= a), (M.tap[o] *= a))
          : "combat" === o && (M.dmg *= (1 + 0.003 * s * EVO[t].k) / (1 + 0.003 * s));
      }
  })(recalc4)),
  (viewPets = ((e) =>
    function () {
      return e()
        .replace(/<div class="pet got"><span>([^<]*)<\/span><small>([^<]*)<\/small>/g, (e, t, s) => {
          const o = Object.keys(S.pets).find((e) => PETS[e]?.name === s);
          if (!o) return e;
          const a = evoOf(o);
          return `<div class="pet got evo${a}"><span>${t}</span><small>${a ? `<b class="y">${EVO[a].n}</b> ` : ""}${s}</small>${petLvl(o) >= 10 && a < 2 ? `<button class="btn small glow" data-act="pet-evo" data-id="${o}">Evolve · 🪙${fmt(evoCost(o))}</button>` : ""}`;
        })
        .replace(
          "Each level adds +1.5% to their station, up to +25% total at level 10.",
          "Each level adds +1.5% to their station (+15% at level 10). At level 10 a pet can <b>evolve</b>: Grown doubles the bonus, Elder makes it ×3.5.",
        );
    })(viewPets)),
  (VIEWS.pets = ((e) =>
    function () {
      return rebrand(e());
    })(viewPets)),
  cosmetic("collector_cape", "Collector's cape", "cape", "cape", "#c8a040", [0, 0, 8], { value: 8e7, trim: "#ffffff", untradeable: !0 }),
  (ITEM_ORDER.collector_cape = 1e6 + Object.keys(ITEM_ORDER).length),
  WARD_IDS.includes("collector_cape") || WARD_IDS.push("collector_cape"));
const LOG_MS = [
  [5, () => (add("mystery_box", 3), "3 mystery boxes")],
  [10, () => (add("xp_lamp", 3), add("clue_hard", 2), "3 Chance Cards and 2 hard clues")],
  [20, () => (add("collector_cape", 1), "the Collector's cape (👑 wardrobe piece)")],
  [40, () => (add("clue_elite", 3), add("mystery_box", 10), "3 elite clues and 10 mystery boxes")],
  [80, () => (add("clue_master", 3), "3 master clues")],
];
function logMilestones() {
  const e = M.clogPages || 0,
    t = (S.lifetime.logMs ||= {});
  for (const [s, o] of LOG_MS)
    if (e >= s && !t[s]) {
      t[s] = 1;
      const e = o();
      OFF || toast(`📕 ${s} collection log pages! Reward: ${e}.`, "pet", 7e3);
    }
}
function viewCollections() {
  const e = UI.colTab || "codex",
    t = `<div class="seg4">${[
      ["codex", "📖", "Codex"],
      ["trophy", "🏆", "Trophies"],
      ["pets", "🐾", "Pets"],
      ["log", "📕", "Log"],
    ]
      .map(([t, s, o]) => `<button class="${e === t ? "on" : ""}" data-act="col-tab" data-id="${t}"><span>${s}</span>${o}</button>`)
      .join("")}</div>`;
  let s = "";
  if ("codex" === e) {
    const e = codexSets();
    s =
      `<div class="panel small">Every monster has a codex entry that earns stars from your <b>lifetime</b> kills (${CODEX_KILLS.map(fmt).join(" / ")}). Each star gives <b>+2% damage and +2% drops</b> against it. Get every regular monster in a region to ★★★ to complete its set: <b>+3% combat XP</b> each. Sets done: <b class="y">${e}/${codexRegions().length}</b>.</div>` +
      codexRegions()
        .map((e) => {
          const t = REG_BY_ID[e],
            s =
              "bosshunter" === e
                ? MONSTERS.filter((e) => "bosshunter" === regionOf(e) && !e.boss).sort((e, t) => e.lvl - t.lvl)
                : regMons(e).filter((e) => !e.boss),
            o = "bosshunter" === e ? slayerDone() : regionDone(e),
            a = "bosshunter" === e || regOpen(e);
          return `<div class="panel codex ${o ? "done" : ""}"><h3>${t ? t.icon + " " + t.name : "💀 Slayer"} ${o ? '<span class="pill champ">SET ✔</span>' : `<small class="muted">${s.filter((e) => codexStars(e) >= 3).length}/${s.length} at ★3</small>`}</h3>\n          <div class="codex-grid">${s
            .map((e) => {
              const t = codexStars(e);
              return `<button class="cx ${a ? "" : "locked"} ${t ? "" : "none"}" data-act="moninfo" data-id="${e.id}"><span style="${monFilter(e)}">${t || a ? e.icon : "❔"}</span><small>${t || a ? e.name : "???"}</small><i>${"★".repeat(t)}${"☆".repeat(5 - t)}</i></button>`;
            })
            .join("")}</div></div>`;
        })
        .join("");
  } else if ("trophy" === e) {
    const e = trophyBosses().sort((e, t) => e.lvl - t.lvl);
    s = `<div class="panel small">Trophies come from your <b>lifetime</b> boss kills (🥉 50 · 🥈 250 · 🥇 1,000) and raid clears (🥉 10 · 🥈 50 · 🥇 250). Each one mounted adds permanent damage everywhere: bronze +0.25%, silver +0.5%, gold +1% (raids count double). Total: <b class="y">+${fmtD(100 * (M.trophy || 0))}% damage</b>.</div>\n      <h3 class="sec-h">🏛️ Raids & runs</h3><div class="boss-grid">${RAID_TROPHY.map(
      ([e, t, s]) => {
        const o = raidTrophyOf(e);
        return `<div class="boss-tile trophy t${o}"><span class="bt-icon">${t}</span><b>${s}</b><small>${o >= 0 ? TROPHY[o][1] + " " + TROPHY[o][2] : `${fmt(S.lifetime.raidMax?.[e] || 0)}/${RAID_T[0]}`}</small></div>`;
      },
    ).join("")}</div>\n      <h3 class="sec-h">👑 Bosses</h3><div class="boss-grid">${e
      .map((e) => {
        const t = trophyOf(e),
          s = lifeKills(e.id),
          o = TROPHY[t + 1];
        return `<button class="boss-tile trophy t${t}" data-act="moninfo" data-id="${e.id}"><span class="bt-icon" style="${monFilter(e)}">${e.icon}</span><b>${e.name}</b><small>${t >= 0 ? TROPHY[t][1] + " " : ""}${fmt(s)}${o ? `/${fmt(o[0])}` : " KC"}</small></button>`;
      })
      .join("")}</div>`;
  } else if ("pets" === e) {
    const e = Object.keys(S.pets || {}).filter((e) => PETS[e]);
    s =
      '<div class="panel small">Pets level up while they\'re with you. At level 10 they can <b>evolve</b>: Grown doubles their level bonus, Elder makes it ×3.5. Evolutions are kept forever.</div>' +
      (e.length
        ? `<div class="list">${e
            .map((e) => {
              const t = petLvl(e),
                s = evoOf(e),
                o = t >= 10 && s < 2;
              return `<div class="upg"><div class="upg-icon"><span class="emo evo${s}">${PETS[e].icon}</span></div><div class="upg-main"><b>${evoName(e)}</b><small>Lv ${t}/10 · ${PETS[e].desc}${s ? ` · level bonus ×${EVO[s].k}` : ""}</small></div>${o ? `<button class="btn small ${S.coins >= evoCost(e) ? "glow" : "poor"}" data-act="pet-evo" data-id="${e}">Evolve<br><small>🪙${fmt(evoCost(e))}</small></button>` : s >= 2 ? '<span class="y small">Elder ✔</span>' : '<span class="muted small">Lv 10 to evolve</span>'}</div>`;
            })
            .join("")}</div>`
        : '<div class="panel muted">No pets yet. They come from skilling and bosses.</div>');
  } else {
    const e = M.clogPages || 0,
      t = S.lifetime.logMs || {};
    s = `<div class="panel small">Every finished collection log page gives +1% XP and +1% damage forever. Milestones add one-off rewards. Pages done: <b class="y">${e}</b>.</div>\n      <div class="list">${LOG_MS.map(([e], s) => `<div class="trib ${t[e] ? "ok" : ""}">${t[e] ? "✅" : "⬜"} <b>${e} pages</b> <small class="muted">${["3 mystery boxes", "3 Chance Cards + 2 hard clues", "Collector's cape (👑 wardrobe)", "3 elite clues + 10 mystery boxes", "3 master clues"][s]}</small></div>`).join("")}</div>\n      <button class="btn big" data-act="hub" data-id="clog">📕 Open the collection log</button>`;
  }
  return subHead("📚 Collections") + t + s;
}
function boot44() {
  (boot43(), (S.lifetime.codexSets = codexSets()), recalc(), (UI.force = !0), render());
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S?.lifetime && M.clogPages && !logMilestones._busy)) {
      logMilestones._busy = !0;
      try {
        logMilestones();
      } finally {
        logMilestones._busy = !1;
      }
    }
  })(recalc4)),
  (VIEWS.collections = () => rebrand(viewCollections())),
  HUB_VIEWS.push("collections"),
  (viewMenu = ((e) =>
    function () {
      return e().replace(
        '<button class="hub-tile" data-act="hub" data-id="contracts">',
        `<button class="hub-tile" data-act="hub" data-id="collections"><span class="ht-icon">📚</span><b>Collections</b><small>Codex ${codexSets()} sets · +${fmtD(100 * (M.trophy || 0))}% trophies</small></button><button class="hub-tile" data-act="hub" data-id="contracts">`,
      );
    })(viewMenu)),
  (VIEWS.menu = ((e) =>
    function () {
      return rebrand(e());
    })(viewMenu)),
  (viewSig = ((e) =>
    function () {
      return "collections" === UI.view
        ? "col" +
            (UI.colTab || "") +
            JSON.stringify(S.lifetime.mk || {}).length +
            JSON.stringify(S.lifetime.evo || {}) +
            (M.clogPages || 0) +
            Object.values(S.petxp || {})
              .map((e) => Math.floor(Math.sqrt(e / 3600)))
              .join()
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const s = t.dataset.act;
      ("col-tab" === s && (e.stopImmediatePropagation(), (UI.colTab = t.dataset.id), (UI.force = !0), render()),
        "pet-evo" === s && (e.stopImmediatePropagation(), evolve(t.dataset.id)));
    },
    !0,
  ));
//# sourceURL=ext44.js
