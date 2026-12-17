"use strict";
function weeklyTrial() {
  const t = weekKey(),
    e = (S.lifetime.weekly ||= {});
  if (e.week !== t) {
    const a = seeded("trial" + t),
      s = SKILL_ORDER.filter((t) => "health" !== t),
      i = MONSTERS.filter((t) => t.boss && !t.raid && !t.season && !t.transReq && !t.ascReq && "bosses" === t.area),
      n = s[Math.floor(a() * s.length)],
      o = i[Math.floor(a() * i.length)];
    Object.assign(e, {
      week: t,
      start: null,
      done: null,
      goals: [
        { type: "lvl", key: n, n: 80 },
        { type: "kill", key: o.id, n: 25 },
        { type: "total", n: 1200 },
      ],
      relics: RELICS.map((t) => t[Math.floor(a() * t.length)].id),
    });
  }
  return e;
}
function trialProg(t, e) {
  return "lvl" === t.type
    ? [LV[t.key], t.n]
    : "kill" === t.type
      ? [(S.kills[t.key] || 0) - (e.base?.[t.key] || 0), t.n]
      : [totalLevel(), t.n];
}
function trialText(t) {
  return "lvl" === t.type
    ? `Reach ${SKILLS[t.key].icon} ${SKILLS[t.key].name} ${t.n}`
    : "kill" === t.type
      ? `Kill ${t.n} × ${MONSTER_BY_ID[t.key]?.name}`
      : `Reach total level ${t.n}`;
}
function trialCheck() {
  const t = weeklyTrial();
  if (
    t.start &&
    !t.done &&
    t.goals.every((e) => {
      const [a, s] = trialProg(e, t);
      return a >= s;
    })
  ) {
    t.done = now();
    const e = (t.done - t.start) / 1e3;
    ((t.bestTime = Math.min(t.bestTime || 1 / 0, e)),
      ((S.trans ||= { count: 0, shards: 0, perks: {} }).shards += 1),
      add("mystery_box", 5),
      have("trial_cape") || (add("trial_cape", 1), logItem("trial_cape", 1)),
      OFF || (toast(`🏁 Weekly trial complete in ${fmtTime(e)}! +1 divine shard and 5 mystery boxes.`, "pet", 8e3), SFX.play("pet")));
  }
}
function trialPanel() {
  const t = weeklyTrial(),
    e = !!t.start;
  return `<div class="panel"><h3>🏁 Weekly trial <small class="muted">· new every Monday</small></h3>\n    <p class="small">Start the clock, then finish all three goals. Reward: <b>1 divine shard</b>, 5 mystery boxes and the Trial cape. Featured relics this week: ${t.relics.map((t) => relicDef(t)?.icon).join(" ")}</p>\n    ${t.goals
    .map((a) => {
      const [s, i] = trialProg(a, t),
        n = e && s >= i;
      return `<div class="trib ${n ? "ok" : ""}">${n ? "✔" : "○"} ${trialText(a)} ${e ? `<small>(${stk(s, i)}/${fmt(i)})</small>` : ""}</div>`;
    })
    .join(
      "",
    )}\n    ${t.done ? `<p class="y">✔ Completed in ${fmtTime((t.done - t.start) / 1e3)}${t.bestTime ? ` · best ${fmtTime(t.bestTime)}` : ""}</p>` : e ? `<p class="small">⏱️ ${fmtTime((now() - t.start) / 1e3)} elapsed</p>` : '<button class="btn big" data-act="trial-start">Start the clock</button>'}</div>`;
}
cosmetic("trial_cape", "Trial cape", "cape", "cape", "#2ad8a8", [0, 0, 6], { untradeable: !0, trim: "#ffd84a" });
const ECHO_RAIDS = {
    echambers: ["chambers", RAID_COX, COX_UNIQUES, "Chambers of Xeric"],
    ebloodhall: ["bloodhall", RAID_TOB, TOB_UNIQUES, "Theatre of Blood"],
    esunvault: ["sunvault", RAID_TOA, TOA_UNIQUES, "Tombs of Amascut"],
  },
  ECHO_SKINS = [
    ["echo_bow_skin", "Echo bow (cosmetic)", "longbow"],
    ["echo_blade_skin", "Echo blade (cosmetic)", "sword"],
    ["echo_staff_skin", "Echo staff (cosmetic)", "staff"],
  ];
(ECHO_SKINS.forEach(([t, e, a]) => cosmetic(t, e, "weapon", a, "#c8a8ff", [0, 0, 0], { untradeable: !0, trim: "#ffffff", value: 1 })),
  Object.entries(ECHO_RAIDS).forEach(([t, [, e]]) => {
    ECHO_RAIDS[t][4] = e.map((e, a) => {
      const s = MONSTER_BY_ID[e],
        i = "e" + e;
      return (
        MON({
          ...s,
          id: i,
          name: "Echo " + s.name,
          area: "echo",
          raid: t,
          order: a,
          hue: (s.hue || 0) + 180,
          lvl: 2 * s.lvl,
          hp: Math.round(2.5 * s.hp),
          atk: Math.round(1.5 * s.atk),
          def: Math.round(1.4 * s.def),
          mh: Math.round(1.35 * s.mh),
          transReq: 1,
          minCombat: 120,
          drops: [],
        }),
        i
      );
    });
  }),
  (raidKill = ((t) =>
    function (e) {
      const a = ECHO_RAIDS[e.raid];
      if (!a) return t(e);
      const s = a[4];
      if (e.order < s.length - 1) return ((S.combat.mon = s[e.order + 1]), void (UI.force = !0));
      const i = (S.raids ||= {});
      i[e.raid] = (i[e.raid] || 0) + 1;
      const n = [],
        o = randInt(25, 60);
      if ((add("echo_shard", o), n.push(`${o} echo shards`), rnd() < (1 / 3) * M.luck)) {
        const t = pickWeighted(a[2]);
        (rareGet(t, 1, "drop"), logItem(t, 1), n.push("💜 " + ITEMS[t].name));
      }
      if (rnd() < (1 / 40) * M.luck) {
        const t = ECHO_SKINS[randInt(0, 2)][0];
        (add(t, 1), logItem(t, 1), n.push("✨ " + ITEMS[t].name));
      }
      const l = `✴️ Echo ${a[3]} complete (${i[e.raid]}): ${n.join(", ")}`;
      (OFF ? OFFLOG.push(l) : (toast(l, n.length > 1 ? "pet" : "rare", 7e3), SFX.play("clue")), (S.combat.mon = s[0]), (UI.force = !0));
    })(raidKill)),
  (viewCombat = ((t) =>
    function () {
      const e = t();
      if ("echo" !== (UI.area || curMon().area) || "monsters" !== UI.ctab || !S.trans?.count) return e;
      const s = S.raids || {},
        i = curMon(),
        n = `<div class="panel"><h3>✴️ Echo raids</h3><p class="small">Echo versions of every raid: 1/3 purple chance, 25–60 echo shards per clear, and rare Echo weapon skins. Combat 120+.</p>\n    ${Object.entries(
          ECHO_RAIDS,
        )
          .map(
            ([t, e]) =>
              `<div class="upg"><div class="upg-icon">${MONSTER_BY_ID[e[4][e[4].length - 1]].icon}</div><div class="upg-main"><b>Echo ${e[3]}</b><small>${fmt(s[t] || 0)} clears${i.raid === t ? ` · room ${i.order + 1}/${e[4].length}` : ""}</small></div><button class="btn" data-act="eraid" data-id="${t}">${S.combat.fighting && i.raid === t ? "…" : "Enter"}</button></div>`,
          )
          .join("")}</div>`,
        o = e.indexOf('<div class="list">');
      return o > 0 ? e.slice(0, o) + n + e.slice(o) : e + n;
    })(viewCombat)));
const FUND_STEP = 6e5;
function fundTick() {
  const t = S.fund;
  if (!t || !t.amt) return;
  t.t ||= now();
  let e = 0;
  for (; now() - t.t >= 6e5 && e < 300;) {
    ((t.t += 6e5), e++);
    const a = 0.05 * (rnd() + rnd() + rnd() - 1.5) + 0.004;
    if (((t.amt = Math.max(0, Math.round(t.amt * Math.exp(a)))), rnd() < 0.005)) {
      const e = rnd() < 0.5;
      ((t.amt = Math.round(t.amt * (e ? 0.75 : 1.3))),
        (t.news ||= []).unshift(`${e ? "📉 Market crash" : "📈 Boom"}: fund ${e ? "−25%" : "+30%"}`),
        (t.news.length = Math.min(t.news.length, 5)));
    }
  }
}
function fundPanel() {
  const t = S.fund || { amt: 0, put: 0 },
    e = t.amt - (t.put || 0);
  return `<div class="panel"><h3>🏦 Investment fund</h3><p class="muted small">Invest coins: the fund drifts up about 0.4% every 10 minutes (even offline), but it swings, and a rare crash (−25%) or boom (+30%) can hit it. Withdrawing costs 1%.</p>\n    <div class="stats"><div>Fund value</div><b class="y">🪙${fmt(t.amt || 0)}</b><div>Invested</div><b>🪙${fmt(t.put || 0)}</b><div>Profit</div><b class="${e >= 0 ? "cb-green" : "cb-red"}">${e >= 0 ? "+" : ""}${fmt(e)}</b></div>\n    <div class="chips">${[0.1, 0.25, 0.5, 1].map((t) => `<button class="chip" data-act="fund-in" data-id="${t}">Invest ${100 * t}% of coins</button>`).join("")}<button class="chip" data-act="fund-out">Withdraw all</button></div>\n    ${(t.news || []).length ? `<p class="muted tiny">${t.news.join(" · ")}</p>` : ""}</div>`;
}
((tickCore = ((t) =>
  function (e) {
    (t(e), fundTick(), trialCheck());
  })(tickCore)),
  (viewGE = ((t) =>
    function () {
      return t() + fundPanel();
    })(viewGE)));
const COMM_POOL = TRIBUTE_POOL.map((t) => t[0])
  .concat([
    "steel_bar",
    "bluesteel_bar",
    "oak_plank",
    "feather",
    "leather",
    "cut_sapphire",
    "cut_emerald",
    "lobster",
    "swordfish",
    "willow_logs",
    "maple_logs",
    "iron_bar",
    "gold_bar",
  ])
  .filter((t) => ITEMS[t]);
function rollCommission() {
  const t = COMM_POOL[randInt(0, COMM_POOL.length - 1)],
    e = Math.max(1, ITEMS[t].value),
    a = Math.max(10, 10 * Math.round(((2e4 + 400 * totalLevel()) * (1 + S.asc.count)) / e / 10));
  return { id: t, q: a, pay: Math.round(e * a * 3.5), until: now() + 36e5 * randInt(1, 4) };
}
function commissions() {
  const t = (S.comm ||= []);
  for (let e = 0; e < 3; e++) (!t[e] || t[e].until < now()) && (t[e] = rollCommission());
  return t;
}
function viewCommissions() {
  const t = commissions();
  return (
    subHead("📋 Commission board") +
    `<div class="panel small">NPC orders for your stockpiles. Deliver the goods before time runs out for <b>3.5× their value</b>, plus a mystery box. Done (${fmt(S.lifetime.comms || 0)} total).</div>\n    <div class="list">${t.map((t, e) => `<div class="upg"><div class="upg-icon">${itemIcon(t.id)}</div><div class="upg-main"><b>${fmt(t.q)} × ${ITEMS[t.id].name}</b><small>Pays 🪙${fmt(t.pay)} · ${fmtTime((t.until - now()) / 1e3)} left · have ${fmt(have(t.id))}</small></div>\n      <div class="shop-btns"><button class="btn ${have(t.id) >= t.q ? "" : "poor"}" data-act="comm-do" data-i="${e}">Deliver</button><button class="btn small" data-act="comm-skip" data-i="${e}">↻</button></div></div>`).join("")}</div>\n    <p class="muted small">↻ rerolls an order for 🪙${fmt(1e4 * (1 + S.asc.count))}.</p>`
  );
}
const isCostume = (t) => ITEMS[t]?.cosmetic || ITEMS[t]?.outfit || (/_cape$/.test(t) && ITEMS[t]?.perk);
function viewCostume() {
  const t = (S.costume ||= {}),
    e = Object.keys(t)
      .filter((e) => t[e] > 0)
      .sort((t, e) => ITEM_ORDER[t] - ITEM_ORDER[e]),
    a = Object.keys(S.bank).filter(isCostume).length;
  return (
    subHead("👗 Costume room") +
    `<div class="panel small">Store cosmetics, outfits and skillcapes here to keep your bank tidy. Stored outfits still count for their XP bonus, and you can wear anything as a look straight from here.\n      <div class="row-btns"><button class="btn ${a ? "" : "poor"}" data-act="costume-store">Store all from bank (${a})</button></div></div>\n    <div class="list">${e.map((e) => `<div class="upg"><div class="upg-icon">${itemIcon(e)}</div><div class="upg-main"><b>${ITEMS[e].name}</b><small>${ITEMS[e].slot || ""} · ×${t[e]}</small></div>\n      <div class="shop-btns">${ITEMS[e].slot ? `<button class="btn small" data-act="costume-look" data-id="${e}">👁️ Look</button>` : ""}<button class="btn small" data-act="costume-take" data-id="${e}">Take</button></div></div>`).join("") || '<div class="panel muted">Nothing stored yet.</div>'}</div>`
  );
}
function readyCount() {
  let t = S.plots.filter((t) => plotReady(t)).length;
  return (
    S.bird && now() >= S.bird.t + BH_TIME && t++,
    (t += [...(S.ch.daily || []), ...(S.ch.weekly || [])].filter((t) => t.done && !t.claimed).length),
    t
  );
}
function collectAll() {
  let t = 0;
  (S.plots.forEach((e, a) => {
    plotReady(e) && (t += harvest(a));
  }),
    has("gardener") &&
      S.plots.forEach((t, e) => {
        !t && UI.lastSeed && have(UI.lastSeed + "_seed") && plant(e, UI.lastSeed, !0);
      }));
  let e = !1;
  if (S.bird && now() >= S.bird.t + BH_TIME) {
    const t = S.bird;
    (add("feather", randInt(80, 240)),
      add("bird_nest", randInt(1, 6)),
      gainXP("hunter", (4 * t.xp) / (M.xp * SKILL_XP_RATE)),
      (S.lifetime.birdruns = (S.lifetime.birdruns || 0) + 1),
      (S.bird = null),
      (e = !0));
  }
  let a = 0;
  (["daily", "weekly"].forEach((t) =>
    (S.ch[t] || []).forEach((e, s) => {
      e.done && !e.claimed && (claimChallenge(t, s), a++);
    }),
  ),
    toast(`🧺 Collected: ${t} crops${e ? ", bird houses" : ""}${a ? `, ${a} challenge reward${a > 1 ? "s" : ""}` : ""}.`, "rare"));
}
function runSnapshot() {
  return {
    t0: S.stats.started || S.runStart || now(),
    xp: S.stats.xpRun || 0,
    coins: S.stats.earned || 0,
    kills: S.stats.kills || 0,
    total: totalLevel(),
    rares: S.stats.rares || 0,
  };
}
function bars(t, e) {
  const a = Math.max(1, ...t);
  return `<div class="sbars">${t.map((t) => `<div class="sbar"><i style="height:${Math.max(3, (t / a) * 100)}%"></i><small>${e(t)}</small></div>`).join("")}</div>`;
}
function viewStats2() {
  const t = (S.lifetime.runs || []).slice(-12),
    e = S.lifetime;
  return (
    subHead("📊 Statistics") +
    `<div class="panel"><div class="stats">\n      <div>Ascensions (this cycle / transcends)</div><b>${S.asc.count} / ${S.trans?.count || 0}</b><div>Lifetime XP</div><b>${fmt(e.xp || 0)}</b><div>Lifetime coins earned</div><b>🪙${fmt(e.earned || 0)}</b>\n      <div>Lifetime kills</div><b>${fmt(e.kills || 0)}</b><div>Tributes paid</div><b>🪙${fmt(e.tributes || 0)}</b><div>Deepest Rift floor</div><b>${fmt(e.depthBest || 0)}</b>\n      <div>Commissions</div><b>${fmt(e.comms || 0)}</b><div>Prestige stars</div><b>${Object.values(e.prest || {}).reduce((t, e) => t + e, 0)}</b><div>Pets</div><b>${Object.keys(S.pets).length}</b></div></div>\n    ${
      t.length
        ? `<div class="panel"><h3>⏱️ Ascension times (last ${t.length})</h3>${bars(
            t.map((t) => t.dur / 3600),
            (t) => t.toFixed(1) + "h",
          )}</div>\n      <div class="panel"><h3>🌀 Runes & essence per ascension</h3>${bars(
            t.map((t) => t.gain || 0),
            (t) => fmt(t),
          )}</div>\n      <div class="panel"><h3>🪙 Coins earned per run</h3>${bars(
            t.map((t) => t.coins),
            (t) => fmt(t),
          )}</div>`
        : '<div class="panel muted">Ascend to start recording run history.</div>'
    }`
  );
}
((outfitCount = ((t) =>
  function (e) {
    return Math.min(4, t(e) + OUTFIT_PIECES.filter(([t]) => (S.costume?.[`${e}_${t}`] || 0) > 0 && !have(`${e}_${t}`)).length);
  })(outfitCount)),
  (bankTiles = ((t) =>
    function () {
      const e = Object.keys(S.fav || {}).filter((t) => S.fav[t] && have(t));
      if (!e.length || (UI.bankQ || "").trim() || "all" !== UI.bankFilter) return t();
      return (
        `<div class="bank-h">⭐ Favourites <small>${e.length}</small></div>${e.map((t) => `<button class="tile ${ITEMS[t].rare ? "rare" : ""}" data-act="item" data-id="${t}">${itemIcon(t)}<span class="qty" data-count="${t}" data-qty>${qtyText(have(t))}</span></button>`).join("")}${S.settings.bankGroup ? "" : '<div class="bank-h">All items</div>'}` +
        t()
      );
    })(bankTiles)),
  (openItemModal = ((t) =>
    function (e, a) {
      if ((t(e, a), a)) return;
      const s = $("#modal .item-modal") || $("#modal");
      s?.insertAdjacentHTML(
        "beforeend",
        `<div class="row-btns"><button class="btn" data-act="fav" data-id="${e}">${S.fav?.[e] ? "★ Unfavourite" : "☆ Favourite"}</button>${isCostume(e) && have(e) ? `<button class="btn" data-act="costume-one" data-id="${e}">👗 Store</button>` : ""}</div>`,
      );
    })(openItemModal)),
  (viewSkills = ((t) =>
    function () {
      const e = readyCount(),
        a = omen();
      return (
        (a ? `<div class="panel omen">${a.icon} <b>${a.name}</b> <small>· this run's omen: ${a.desc}</small></div>` : "") +
        (e
          ? `<div class="panel row-between"><div>🧺 <b>${e} thing${e > 1 ? "s" : ""} ready</b><br><small class="muted">Crops, bird houses & challenge rewards</small></div><button class="btn" data-act="collect-all">Collect all</button></div>`
          : "") +
        t()
      );
    })(viewSkills)),
  (ascend = ((t) =>
    function () {
      const e = S,
        a = S.asc.count,
        s = runSnapshot(),
        i = Object.values(S.relic?.picks || {}),
        n = omen(),
        o = S.chal?.id && !S.chal.failed ? S.chal.id : null,
        l = "function" == typeof bountiesDone ? bountiesDone() : 0,
        r = ascendGain();
      if ((t(), S === e || S.asc.count === a)) return;
      const c = (now() - s.t0) / 1e3,
        d = (S.lifetime.runs ||= []);
      (d.push({ n: S.asc.count, dur: c, xp: s.xp, coins: s.coins, kills: s.kills, total: s.total, gain: r, at: now() }),
        d.length > 60 && d.shift(),
        (S.runStart = now()),
        setTimeout(() => {
          const t = $("#modal .item-modal");
          t &&
            t
              .querySelector(".btn.big")
              ?.insertAdjacentHTML(
                "beforebegin",
                `<div class="panel run-sum"><h3>📜 Run summary</h3><div class="stats">\n      <div>Time</div><b>${fmtTime(c)}</b><div>Total level</div><b>${fmt(s.total)}</b><div>XP gained</div><b>${fmt(s.xp)}</b><div>Coins earned</div><b>🪙${fmt(s.coins)}</b>\n      <div>Kills</div><b>${fmt(s.kills)}</b><div>Rare finds</div><b>${fmt(s.rares)}</b><div>Bounties</div><b>${l}/3</b><div>Runes & essence</div><b class="y">+${fmt(r)}</b></div>\n      <p class="small">${n ? `${n.icon} ${n.name} · ` : ""}${i.map((t) => relicDef(t)?.icon + " " + relicDef(t)?.name).join(" · ") || "No relics"}${o ? ` · 🏁 ${chalDef(o).name} ✔` : ""}</p></div>`,
              );
        }, 50));
    })(ascend)));
for (const t of Object.values(ITEMS)) {
  if (t.kind || t.emoji) continue;
  const e = t.id;
  ((t.kind = /_bar$/.test(e)
    ? "bar"
    : /_ore$/.test(e)
      ? "ore"
      : /logs$/.test(e)
        ? "log"
        : /_seed$/.test(e)
          ? "seed"
          : /bones$/.test(e)
            ? "bone"
            : /hide$/.test(e)
              ? "hide"
              : /_glyphstone$/.test(e)
                ? "volcanic"
                : /plank/.test(e)
                  ? "plank"
                  : /potion|brew|restore|overload/.test(e)
                    ? "potion"
                    : /shard/.test(e)
                      ? "shard"
                      : /gem|sapphire|emerald|ruby|diamond|onyx|zenyte|dragonstone/.test(e)
                        ? "gem"
                        : /arrow$/.test(e)
                          ? "arrow"
                          : /bolts?$/.test(e)
                            ? "bolt"
                            : void 0),
    t.kind && !t.tint && (t.tint = "#a8a090"));
}
for (const t in _iconCache) delete _iconCache[t];
(CLOG.push({ id: "echoraid", name: "Echo raids", icon: "✴️", cat: "Raids", items: [...ECHO_SKINS.map((t) => t[0]), "trial_cape"] }),
  CLOG.flatMap((t) => t.items).forEach((t) => CLOG_ITEMS.add(t)),
  ECHO_SKINS.forEach(([t]) => (SOURCES[t] ||= []).push("Echo raids (1/40)")),
  (SOURCES.trial_cape ||= []).push("Weekly trial"),
  ach("trial_1", "Speedrunner", "Complete a weekly trial", "🏁", (t) => !!t.S.lifetime.weekly?.done, 25),
  ach("comm_25", "Contractor", "Complete 25 commissions", "📋", (t) => (t.S.lifetime.comms || 0) >= 25, 15),
  ach(
    "eraid_1",
    "Echoes of Glory",
    "Clear an Echo raid",
    "✴️",
    (t) => ["echambers", "ebloodhall", "esunvault"].some((e) => t.S.raids?.[e]),
    40,
  ));
for (const t of MONSTERS) MONSTER_BY_ID[t.id] = t;
function boot15() {
  (boot8(),
    S.omen || rollOmen(),
    setDepthStats(),
    applyCaps(),
    refreshLevels(),
    recalc(),
    (S.runStart ||= S.stats.started || now()),
    (UI.force = !0),
    render());
}
(Object.keys(ITEMS).forEach((t) => {
  t in ITEM_ORDER || (ITEM_ORDER[t] = Object.keys(ITEM_ORDER).length);
}),
  Object.assign(VIEWS, {
    commissions: viewCommissions,
    costume: viewCostume,
    stats: viewStats2,
    ge: viewGE,
    skills: viewSkills,
    combat: viewCombat,
  }),
  HUB_VIEWS.push("commissions", "costume"),
  (viewAscension = ((t) =>
    function () {
      return t().replace('<div class="panel relics">', trialPanel() + '<div class="panel relics">');
    })(viewAscension)),
  (VIEWS.ascension = viewAscension),
  (viewMenu = ((t) =>
    function () {
      const e = [
        ["commissions", "📋", "Commissions", `${commissions().filter((t) => have(t.id) >= t.q).length} ready to deliver`],
        ["costume", "👗", "Costume room", `${Object.keys(S.costume || {}).length} stored`],
      ];
      return t().replace(
        '<button class="hub-tile" data-act="hub" data-id="character">',
        e
          .map(
            ([t, e, a, s]) =>
              `<button class="hub-tile" data-act="hub" data-id="${t}"><span class="ht-icon">${e}</span><b>${a}</b><small>${s}</small></button>`,
          )
          .join("") + '<button class="hub-tile" data-act="hub" data-id="character">',
      );
    })(viewMenu)),
  (VIEWS.menu = viewMenu),
  (viewSig = ((t) =>
    function () {
      const e = UI.view;
      return "commissions" === e
        ? JSON.stringify(S.comm) + Math.floor(now() / 3e4) + Object.keys(S.bank).length
        : "costume" === e
          ? JSON.stringify(S.costume || {}) + Object.keys(S.bank).length
          : "stats" === e
            ? "stats" + (S.lifetime.runs || []).length
            : "ge" === e
              ? t() + JSON.stringify(S.fund || {})
              : "skills" === e
                ? t() + readyCount() + S.omen
                : "ascension" === e
                  ? t() + JSON.stringify(S.lifetime.weekly || {}) + Math.floor(now() / 1e4)
                  : "bank" === e
                    ? t() + JSON.stringify(S.fav || {})
                    : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      if (t.target.closest("[data-nav]")) return;
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset;
      let s = !0,
        i = !0;
      switch (a.act) {
        case "trial-start": {
          const t = weeklyTrial();
          ((t.start = now()),
            (t.base = {}),
            t.goals.forEach((e) => {
              "kill" === e.type && (t.base[e.key] = S.kills[e.key] || 0);
            }),
            toast("🏁 The weekly trial clock is running!", "rare"));
          break;
        }
        case "eraid": {
          const t = ECHO_RAIDS[a.id],
            e = curMon();
          if (S.combat.fighting && e.raid === a.id) break;
          (S.combat.fighting && retreat(), (S.combat.mon = t[4][0]), startFight());
          break;
        }
        case "fund-in": {
          const t = Math.floor(S.coins * +a.id);
          if (t <= 0) break;
          S.coins -= t;
          const e = (S.fund ||= { amt: 0, put: 0 });
          ((e.amt += t), (e.put = (e.put || 0) + t), (e.t ||= now()), toast(`🏦 Invested 🪙${fmt(t)}.`, "rare"));
          break;
        }
        case "fund-out": {
          const t = S.fund;
          if (!t?.amt) break;
          const e = Math.floor(0.99 * t.amt);
          ((S.coins += e),
            toast(`🏦 Withdrew 🪙${fmt(e)} (${e >= (t.put || 0) ? "profit" : "loss"} ${fmt(e - (t.put || 0))}).`, "rare"),
            (S.fund = { amt: 0, put: 0 }));
          break;
        }
        case "comm-do": {
          const t = commissions()[+a.i];
          if (have(t.id) < t.q) {
            toast(`You need ${fmt(t.q)} × ${ITEMS[t.id].name}.`, "warn");
            break;
          }
          (remove(t.id, t.q),
            gainCoins(t.pay),
            add("mystery_box", 1),
            (S.lifetime.comms = (S.lifetime.comms || 0) + 1),
            (S.comm[+a.i] = rollCommission()),
            toast(`📋 Commission delivered: 🪙${fmt(t.pay)} and a mystery box.`, "rare"),
            SFX.play("coin"));
          break;
        }
        case "comm-skip": {
          const t = 1e4 * (1 + S.asc.count);
          if (S.coins < t) {
            toast(`You need 🪙${fmt(t)}.`, "warn");
            break;
          }
          ((S.coins -= t), (S.comm[+a.i] = rollCommission()));
          break;
        }
        case "costume-store": {
          const t = (S.costume ||= {});
          for (const e of Object.keys(S.bank).filter(isCostume)) ((t[e] = (t[e] || 0) + have(e)), remove(e, have(e)));
          toast("👗 Cosmetics stored.");
          break;
        }
        case "costume-one": {
          const t = (S.costume ||= {});
          ((t[a.id] = (t[a.id] || 0) + have(a.id)), remove(a.id, have(a.id)), closeModal(), toast("👗 Stored in the costume room."));
          break;
        }
        case "costume-take": {
          const t = S.costume;
          if (!t?.[a.id]) break;
          (add(a.id, t[a.id]), delete t[a.id]);
          break;
        }
        case "costume-look": {
          const t = ITEMS[a.id];
          ((S.cosmetic[t.slot] = a.id), toast(`👁️ You now look like you're wearing ${t.name}.`));
          break;
        }
        case "fav":
          (((S.fav ||= {})[a.id] = !S.fav[a.id]), S.fav[a.id] || delete S.fav[a.id], closeModal(), openItemModal(a.id), (i = !1));
          break;
        case "collect-all":
          collectAll();
          break;
        default:
          s = !1;
      }
      s && (t.stopImmediatePropagation(), i && ((UI.force = !0), render(), liveUpdate()));
    },
    !0,
  ));
//# sourceURL=ext15.js
