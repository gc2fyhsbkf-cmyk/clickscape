"use strict";
const HUB_VIEWS = ["challenges", "achievements", "clog", "clue", "character", "season", "pets", "stats", "settings", "help"],
  subHead = (a, e = "menu") =>
    `<div class="skill-head panel"><button class="btn back" data-nav="${e}">‹</button><div class="sh-main"><div class="sh-title">${a}</div></div></div>`;
function guideEntries(a) {
  const e = [],
    push = (a, s, n, l, i, o) => e.push({ lvl: a, icon: s, name: n, note: l, kind: i, id: o });
  return (
    (SKILL_STATIONS[a] || []).forEach((a) =>
      STATION_ACTIONS[a].forEach((e) => {
        if (e.star) return;
        const s = Object.keys(e.out)[0];
        let n = `${STATIONS[a].name} · ${fmtD(e.xp)} xp`;
        (e.thieve && (n += " · " + (e.thieve.coins ? "🪙 coins" : "loot")),
          e.rooftop_course && (n += ` per lap · marks 1/${Math.round(1 / e.rooftop_course.mark)}`),
          push(e.lvl, itemIcon(e.icon), e.name, n, "act", s));
      }),
    ),
    "mining" === a &&
      push(10, '<span class="emo">🌠</span>', "Shooting stars", "Tier 1–9 stars crash every few hours (10 levels per tier)", "other"),
    "prayer" === a &&
      [
        [4, "Burst of Strength", "+5% melee"],
        [13, "Superhuman Strength", "+10% all styles"],
        [31, "Ultimate Strength", "+15% melee, +10% ranged/magic"],
        [43, "Protect from Melee", "−25% damage taken (−40% at 99)"],
        [44, "Eagle Eye & Mystic Might", "+15% ranged/magic"],
        [60, "Chivalry", "+15/18/20% melee"],
        [70, "Piety", "+20/23/25% melee"],
        [77, "Rigour & Augury", "+20% ranged, +25% magic"],
      ].forEach(([a, e, s]) => push(a, '<span class="emo">🙏</span>', e, "Prayer · " + s, "other")),
    "magic" === a &&
      SPELLS.forEach(([a, e, s]) => push(a, '<span class="emo">🔥</span>', e, `Spell · max hit ${s} (cast by any staff)`, "other")),
    "bosshunter" === a &&
      (MONSTERS.filter((a) => a.sl).forEach((a) =>
        push(
          a.sl,
          `<span class="emo" style="${monFilter(a)}">${a.icon}</span>`,
          a.name,
          `Can be assigned & damaged${a.needs ? " · needs " + ITEMS[a.needs].name : ""}${a.leaf ? " · leaf-bladed weapon" : ""}`,
          "other",
        ),
      ),
      SLAYER_MASTERS.forEach((a) =>
        push(
          Math.max(1, a.sl),
          `<span class="emo">${a.icon}</span>`,
          a.name,
          `Slayer master · combat ${a.cb}+ · ${a.pts} pts/task`,
          "other",
        ),
      )),
    "rooftop" === a && push(1, '<span class="emo">🏃</span>', "Light feet", "Every Agility level makes all workers 0.3% faster", "other"),
    "health" === a && push(10, '<span class="emo">❤️</span>', "Max health", "Each level is +10 max HP", "other"),
    Object.values(ITEMS).forEach((e) => {
      if (e.hidden || !e.req || !(a in e.req) || ("totality_cape" === e.id && "attack" !== a)) return;
      const s = itemSources(e.id).find((a) => !a.startsWith("Shop (capes)")) || itemSources(e.id)[0] || "";
      push(
        e.req[a],
        itemIcon(e.id),
        e.name,
        ("tool" === e.cat ? "Use tool" : e.slot ? "Wear" : "Use") + (s ? " · " + s : ""),
        "item",
        e.id,
      );
    }),
    UPGRADES.filter((e) => e.req.skill === a).forEach((a) =>
      push(a.req.lvl, `<span class="emo">${a.icon}</span>`, a.name, "Upgrade · " + a.desc, "other"),
    ),
    e.sort((a, e) => a.lvl - e.lvl || ("act" === a.kind ? -1 : 1))
  );
}
function nextUnlock(a) {
  return guideEntries(a).find((e) => e.lvl > LV[a]);
}
function openGuide(a, e = "all") {
  const s = guideEntries(a),
    n = s.filter((a) => "all" === e || ("act" === e ? "act" === a.kind : "item" === e ? "item" === a.kind : "other" === a.kind)),
    l = LV[a],
    i = s.find((a) => a.lvl > l);
  ((UI.guide = { sk: a, filter: e }),
    openModal(
      `<h2>${SKILLS[a].icon} ${SKILLS[a].name} guide</h2>\n    <p class="muted small">Level ${l}${i ? ` · next unlock at <b class="y">${i.lvl}</b>: ${i.name} (${fmt(xpT(a)[i.lvl] - S.xp[a])} xp to go)` : " · everything unlocked!"}</p>\n    <div class="chips">${[
        ["all", "All"],
        ["act", "Training"],
        ["item", "Equipment"],
        ["other", "Other"],
      ]
        .map(([s, n]) => `<button class="chip ${e === s ? "on" : ""}" data-act="guide" data-id="${a}" data-f="${s}">${n}</button>`)
        .join(
          "",
        )}</div>\n    <div class="guide">${n.map((a) => `<div class="g-row ${a.lvl <= l ? "got" : ""} ${i && a === i ? "next" : ""}" ${a.id && ITEMS[a.id] ? `data-act="info" data-id="${a.id}"` : ""}>\n      <span class="g-lvl">${a.lvl}</span><span class="g-icon">${a.icon}</span><span class="g-main"><b>${a.name}</b><small>${a.note}</small></span>${a.lvl <= l ? '<span class="g-tick">✔</span>' : ""}</div>`).join("") || '<p class="muted">Nothing here.</p>'}</div>`,
    ));
}
function skillHead(a, e = "skills") {
  const s = nextUnlock(a);
  return `<div class="skill-head panel">\n    <button class="btn back" data-nav="${e}">‹</button>\n    <div class="sh-icon">${SKILLS[a].icon}</div>\n    <div class="sh-main"><div class="sh-title">${SKILLS[a].name} <span class="lvlnum" data-lvl="${a}">${LV[a]}</span></div>${xpBar(a)}\n      ${s ? `<div class="next-unlock">Next: ${s.name} at <b>${s.lvl}</b></div>` : '<div class="next-unlock">All unlocks reached 🏆</div>'}</div>\n    <button class="btn guide-btn" data-act="guide" data-id="${a}">📖<small>Guide</small></button>\n  </div>`;
}
function viewSkills() {
  const a = SKILL_ORDER.map(
      (a) =>
        `<button class="skill-cell" data-act="skill" data-id="${a}">\n      <span class="sc-icon">${SKILLS[a].icon}</span>\n      <span class="sc-lvl"><span>${LV[a]}</span><span class="slash">/</span><span>${LV[a]}</span></span>\n      <span class="sc-bar"><i data-xp="${a}"></i></span>\n      <span class="sc-name">${SKILLS[a].name}</span></button>`,
    ).join(""),
    e = STATION_ORDER.filter((a) => S.workers[a])
      .map((a) => {
        const e = ACTIONS[S.target[a]];
        return `<div class="work-line">${STATIONS[a].wicon} <b>${S.workers[a]}</b> × ${STATIONS[a].worker} → ${itemIcon(e.icon)} ${e.name} <span class="status" data-status="${a}"></span></div>`;
      })
      .join(""),
    s = starActive()
      ? `<div class="panel glow" data-act="skill" data-id="mining">🌠 A tier <b>${S.star.tier}</b> shooting star has landed! <span data-live2="star"></span></div>`
      : "",
    n = S.clues.active
      ? `<div class="panel glow" data-act="hub" data-id="clue">📜 Clue scroll in progress (step ${S.clues.active.idx + 1}/${S.clues.active.steps.length}). Tap to continue.</div>`
      : "",
    l = [...(S.ch.daily || []), ...(S.ch.weekly || [])].filter((a) => a.done && !a.claimed).length;
  return `<div class="panel title-panel"><div class="tp-row"><span>Total level: <b class="y">${totalLevel()}</b></span><span>Combat: <b class="y">${combatLevel()}</b></span>${S.asc.points ? `<span>🌀 <b class="y">${S.asc.points}</b></span>` : ""}</div></div>\n    ${s}${n}${l ? `<div class="panel glow" data-act="hub" data-id="challenges">📅 ${l} challenge reward${l > 1 ? "s" : ""} ready to claim!</div>` : ""}\n    <div class="skill-grid">${a}<div class="skill-cell total"><span class="sc-name">Total level</span><span class="sc-lvl">${totalLevel()}</span></div></div>\n    <div class="panel"><h3>Your workforce</h3>${e || '<p class="muted">No workers yet. Open a skill and hire some help — they keep working even while you\'re away.</p>'}</div>\n    ${FARM_SUMMARY()}`;
}
function viewSkill() {
  const a = UI.skill;
  if (COMBAT_SKILLS.includes(a)) {
    const e =
      {
        bosshunter:
          "Get a task from a Slayer master in Combat → 💀 Slayer. Only kills on your task give Slayer XP, and many monsters need a Slayer level before you can damage them.",
        health: "You gain Hitpoints XP from every hit you land. Each level is +10 max HP.",
        ranged:
          "Wield a bow or crossbow and pick ammo in the Combat tab. Arrows come from Fletching (shafts + feathers + arrowtips from the Anvil). Accurate, Rapid (faster) or Longrange (shares XP with Defence).",
        magic: `Wield any staff to cast the best spell your level allows (currently <b>${spellFor()[1]}</b>, max hit ${spellFor()[2]}). Mage gear and magic damage bonuses raise your hits. The Trident of the seas scales with your Magic level instead.`,
      }[a] ||
      `Pick the <b>${{ attack: "Accurate", strength: "Aggressive", defence: "Defensive" }[a]}</b> combat style with a melee weapon to train ${SKILLS[a].name}.`;
    return (
      skillHead(a) +
      `<div class="panel"><p>${SKILLS[a].name} is trained by fighting monsters in the <b>Combat</b> tab.</p><p class="muted">${e}</p>\n      <button class="btn big" data-act="gocombat" data-id="${"bosshunter" === a ? "bosshunter" : ""}">Go fight ⚔️</button></div>`
    );
  }
  const e = SKILL_STATIONS[a],
    s = e.includes(UI.station[a]) ? UI.station[a] : e[0];
  UI.curStation = s;
  const n = STATIONS[s],
    l = ACTIONS[S.target[s]],
    i = S.workers[s] || 0;
  let o = STATION_ACTIONS[s].filter((a) => !a.star),
    c = "";
  if ("anvil" === s) {
    const a = METALS.filter((a) => LV.smithing >= a.lvl),
      e = UI.anvilMetal || l.metal || a[a.length - 1].id;
    ((c = `<div class="chips">${METALS.map((a) => `<button class="chip ${a.id === e ? "on" : ""} ${LV.smithing < a.lvl ? "locked" : ""}" data-act="metal" data-id="${a.id}"><i class="dot" style="background:${a.tint}"></i>${a.name}</button>`).join("")}</div>`),
      (o = o.filter((a) => a.metal === e)));
  }
  const d = n.tool ? ITEMS[S.equip[n.tool]] : null,
    r = n.tool
      ? `<div class="panel tool-row">${d ? itemIcon(d.id) : '<span class="emo">🚫</span>'}<div><b>${d ? d.name : "No " + n.tool + " equipped!"}</b><div class="muted">Tool power ×${d ? d.mult : 0.25} · ${"pickaxe" === n.tool || "hatchet" === n.tool ? "Forge better ones at the Anvil or buy in the Shop" : "Buy better ones in the Shop"}</div></div></div>`
      : "",
    p = o
      .map((e) => {
        const n = LV[a] < e.lvl,
          l = S.target[s] === e.id,
          i = e.inp
            ? Object.entries(e.inp)
                .map(
                  ([a, e]) => `<span class="need">${itemIcon(a)}${e}<small>(<span data-count="${a}">${fmt(have(a))}</span>)</small></span>`,
                )
                .join("")
            : "",
          o = Object.keys(e.out)[0] || Object.keys(e.inp || {})[0];
        let c = e.burn ? " · stops burning at " + (e.burn - (has("gauntlets") ? 10 : 0)) : "";
        (e.thieve && (c += ` · ${Math.round(100 * thieveChance(e))}% success`),
          e.rooftop_course && (c += ` · marks 1/${Math.round(1 / e.rooftop_course.mark)}`));
        const d = Object.values(e.out)[0] > 1 ? ` ×${Object.values(e.out)[0]}` : "";
        return `<button class="act-row ${l ? "on" : ""} ${n ? "locked" : ""}" data-act="target" data-st="${s}" data-id="${e.id}">\n      <span class="ar-icon">${itemIcon(e.icon)}</span>\n      <span class="ar-main"><b>${e.name}${d && !e.name.includes("×") ? d : ""}</b><small>${n ? "🔒 " : ""}Lv ${e.lvl} · ${fmtD(e.xp)} xp${c}</small>${i ? `<span class="needs">${i}</span>` : ""}</span>\n      ${o ? `<span class="ar-have">${itemIcon(o)}<span data-count="${o}">${fmt(have(o))}</span></span>` : ""}\n    </button>`;
      })
      .join(""),
    m = l.inp
      ? `<div class="stage-in">${n.verb}s: ${Object.entries(l.inp)
          .map(([a, e]) => `${e}× ${ITEMS[a].name}`)
          .join(" + ")}</div>`
      : "",
    u =
      "rooftop_course" === s
        ? '<div class="agi"><i id="agi-zone"></i><i id="agi-perfect"></i><i id="agi-cursor"></i></div><div class="stage-sub">Tap when the marker is in the green zone · gold = PERFECT ×3</div>'
        : "";
  return (
    skillHead(a) +
    stationTabs(a, s) +
    `\n    <div class="stage" data-tap="${s}">\n      <div class="stage-bg ${s}"></div>\n      <div class="stage-icon">${itemIcon(l.icon)}</div>\n      <div class="stage-name">${l.name}</div>${m}${u}\n      <div class="bar big"><i data-prog="${s}"></i></div>\n      <div class="stage-sub">TAP to ${n.verb.toLowerCase()} · power <b data-tappower="${s}"></b> / ${l.hp} <span class="status" data-status="${s}"></span></div>\n    </div>\n    <div class="panel worker-row">\n      <div class="w-icon">${n.wicon}</div>\n      <div class="w-main"><b>${i} ${plural(n.worker, i)}</b><div class="muted"><span data-rate="${s}"></span> power/s · ~<span data-ipm="${s}"></span> per min</div><div class="muted tiny">Permanent: they never leave and keep working offline (${has("long_rest") ? 24 : 8}h cap). Earn ${Math.round(100 * WORKER_XP)}% XP.</div></div>\n      <div class="w-btns">\n        <button class="btn" data-act="hire" data-st="${s}" data-k="1">Hire<small data-hire="${s}:1"></small></button>\n        <button class="btn" data-act="hire" data-st="${s}" data-k="10">×10<small data-hire="${s}:10"></small></button>\n        <button class="btn" data-act="hire" data-st="${s}" data-k="max">Max</button>\n      </div>\n    </div>\n    ${"mine" === s ? starPanel() : ""}${r}${c}${"restore" === s ? museumPanel() : ""}\n    \n    <div class="list">${p}</div>\n    ${"dig" === s ? museumPanel() : ""}${"rooftop_course" === s ? gracefulPanel() : ""}${"thieve" === s ? roguePanel() : ""}`
  );
}
function starPanel() {
  if (!starActive())
    return `<div class="panel muted small">🌠 No shooting star right now. Stars crash every few hours (you'll get a message).${have("oldstardust") ? ` · You have ${fmt(have("oldstardust"))} stardust. <button class="btn small" data-act="starshop">Star shop</button>` : ""}</div>`;
  const a = LV.mining >= 10 * S.star.tier;
  return `<div class="panel glow star-panel">🌠 <b>Tier ${S.star.tier} shooting star</b> · <span data-live2="oldstardust">${S.star.dust}</span> dust left in this layer · <span data-live2="star"></span>\n    <div class="chips">${"m_star" === S.target.mine ? '<span class="pill">Mining the star</span>' : `<button class="btn small ${a ? "" : "disabled"}" data-act="starmine">${a ? "Mine the star" : "Needs Mining " + 10 * S.star.tier}</button>`}\n    <button class="btn small" data-act="starshop">Star shop (${fmt(have("oldstardust"))} ✨)</button></div></div>`;
}
function gracefulPanel() {
  return `<div class="panel"><h3>✨ Grace's graceful shop <small class="muted">· ${fmt(have("mark_of_grace"))} marks</small></h3>\n    <p class="muted small">Each graceful piece you wear makes every worker 2% faster (a full set gives +20%). Every Agility level adds another 0.3%.</p>\n    ${GRACEFUL.map(
    ([a, , , , e]) => {
      const s = have(a) || Object.values(S.equip).includes(a);
      return `<div class="upg"><div class="upg-icon">${itemIcon(a)}</div><div class="upg-main"><b>${ITEMS[a].name}</b><small>${e} marks of grace</small></div>\n      ${s ? '<span class="y">✔ Owned</span>' : `<button class="btn ${have("mark_of_grace") < e ? "poor" : ""}" data-act="grace" data-id="${a}">Buy</button>`}</div>`;
    },
  ).join("")}</div>`;
}
function roguePanel() {
  return `<div class="panel muted small">🦹 Rare finds while stealing: the <b>Rogues' outfit</b>. Each piece worn gives +15% loot; the full set doubles it. Clue scrolls come from pickpocketing too. Failing stuns you for a moment when tapping.\n    <div class="chips">${ROGUE.map(([a]) => `<span class="chip ${S.clog[a] ? "on" : "locked"}">${itemIcon(a)}</span>`).join("")}</div></div>`;
}
function viewFarming() {
  const a = S.plots
      .map((a, e) => {
        if (!a)
          return `<button class="plot empty" data-act="plot" data-i="${e}"><span class="pl-icon">🟫</span><span>Empty patch</span><small>Tap to plant</small></button>`;
        const s = CROP_BY_ID[a.c];
        return `<button class="plot ${plotReady(a) ? "ready" : "growing"}" data-act="plot" data-i="${e}">\n      <span class="pl-icon">${itemIcon(s.cropItem || s.id)}</span><span>${s.name}${a.b ? " 🌫️" : ""}</span><div class="bar"><i data-plot="${e}"></i></div><small data-plottime="${e}"></small></button>`;
      })
      .join(""),
    e = S.plots.length < 8 ? PLOT_COSTS[S.plots.length] : null,
    s = CROPS.map(
      (a) =>
        `<div class="act-row static ${LV.farming < a.lvl ? "locked" : ""}"><span class="ar-icon">${itemIcon(a.id + "_seed")}</span>\n      <span class="ar-main"><b>${a.name}</b><small>Lv ${a.lvl} · ${fmtTime(growTime(a))} · ${a.y[0]}-${a.y[1]} crops · ${fmtD(a.hxp)} xp each</small></span>\n      <span class="ar-have">${itemIcon(a.id + "_seed")}<span data-count="${a.id}_seed">${fmt(have(a.id + "_seed"))}</span></span></div>`,
    ).join("");
  return (
    skillHead("farming") +
    `\n    <div class="panel"><div class="farm-actions"><button class="btn" data-act="harvestall">Harvest all</button><button class="btn" data-act="replant">Replant empty</button>\n      <label class="toggle"><input type="checkbox" data-act="ashes" ${S.useAshes ? "checked" : ""}> Use 3 ashes per plant (+50% yield) · have <span data-count="ashes">${fmt(have("ashes"))}</span></label></div>\n      ${has("gardener") ? '<p class="muted">👩‍🌾 Your gardener auto-harvests and replants.</p>' : ""}</div>\n    <div class="plots">${a}${null !== e ? `<button class="plot buy" data-act="buyplot"><span class="pl-icon">➕</span><span>New patch</span><small data-afford="${e}">🪙${fmt(e)}</small></button>` : ""}</div>\n    <div class="panel"><h3>Seeds</h3><p class="muted">Buy seeds in the Shop, find them in bird's nests, steal them from master farmers or loot them from monsters. Herbs feed Herblore; flax becomes bowstrings.</p></div>\n    <div class="list">${s}</div>`
  );
}
function boostsText() {
  const a = S.combat.boost || {},
    e = [];
  for (const [s, n] of [
    ["atk", "Atk"],
    ["str", "Str"],
    ["def", "Def"],
    ["rng", "Rng"],
    ["mag", "Mag"],
  ])
    a[s]?.t > 0 &&
      e.push(
        `${n} +${a[s].f + Math.floor(LV[{ atk: "attack", str: "strength", def: "defence", rng: "ranged", mag: "magic" }[s]] * a[s].p)} <small>${fmtTime(a[s].t)}</small>`,
      );
  return (a.dragonward > 0 && e.push(`🔥 Antifire <small>${fmtTime(a.dragonward)}</small>`), e.length ? "🧪 " + e.join(" · ") : "");
}
function viewCombat() {
  const a = S.combat,
    e = curMon(),
    s = UI.area || e.area,
    n = wclass(),
    l = FOODS.filter((a) => have(a)),
    i = prayerBoost(),
    o = reduction(),
    c = MONSTERS.filter((a) => a.area === s)
      .map((e) => {
        const s = e.lvl - combatLevel(),
          n = s > 10 ? "red" : s > 0 ? "orange" : s > -10 ? "yellow" : "green",
          l = canFight(e),
          i = monReqs(e),
          o = onTask(e),
          c = e.crypt && S.crypt.killed.includes(e.crypt);
        return `<button class="act-row ${e.id === a.mon ? "on" : ""} ${l ? "locked" : ""}" data-act="mon" data-id="${e.id}">\n      <span class="ar-icon emo-big" style="${monFilter(e)}">${e.icon}</span>\n      <span class="ar-main"><b>${e.name}${e.boss ? " 👑" : ""}${o ? ' <span class="pill">TASK</span>' : ""}${c ? " ✔" : ""}</b><small><span class="cb-${n}">level-${e.lvl}</span> · ${hpD(e.hp)} HP · max hit ${hpD(enemyMaxHit(e))}${S.kills[e.id] ? ` · ${fmt(S.kills[e.id])} kills` : ""}</small>\n        ${i.length ? `<small class="reqs ${l ? "bad" : ""}">${l ? "🔒 " : ""}${i.join(" · ")}</small>` : ""}</span>\n      <span class="ar-have small">${e.drops
          .filter((a) => a[1] <= 0.02 && !a[0].startsWith("pet"))
          .slice(-3)
          .map((a) => itemIcon(a[0]))
          .join("")}<span class="info-btn" data-act="moninfo" data-id="${e.id}">📋</span></span></button>`;
      })
      .join("");
  let d = "";
  if ("bosshunter" === s) {
    const a = S.bosshunter;
    d = `<div class="panel"><h3>Slayer masters <small class="muted">· ${fmt(a.points)} points · streak ${a.streak}</small></h3>\n      <div class="masters">${SLAYER_MASTERS.map(
      (e) => {
        const s = combatLevel() < e.cb || LV.bosshunter < e.sl;
        return `<button class="master ${s ? "locked" : ""} ${a.master === e.id ? "on" : ""}" data-act="master" data-id="${e.id}"><span>${e.icon}</span><b>${e.name}</b><small>${s ? `🔒 Combat ${e.cb}${e.sl > 1 ? " · Slayer " + e.sl : ""}` : `${e.pts} pts / task`}</small></button>`;
      },
    ).join(
      "",
    )}</div>\n      <p class="muted small">Tap a master for a task. Only task kills give Slayer XP (XP = the monster's HP). Every 10th task gives 5× points.</p>\n      <button class="btn big" data-act="slshop">💀 Slayer shop</button></div>`;
  } else if ("gwd" === s)
    d = `<div class="panel"><h3>God Wars kill count</h3><div class="kc-grid">${Object.entries(GODS)
      .map(
        ([a, e]) =>
          `<div class="kc"><span class="dot" style="background:${GOD_TINT[a]}"></span>${e}<b data-live="kc-${a}">${fmt(S.kc[a] || 0)}</b><small>/ ${GWD_KC}</small></div>`,
      )
      .join(
        "",
      )}</div>\n      <p class="muted small">Kill a god's followers to build kill count. Entering a general's chamber costs ${GWD_KC} KC; you stay inside until you retreat or die. Kree'arra flies, so bring Ranged or Magic. Nex needs a Frozen key, made from the four key pieces the generals drop.</p></div>`;
  else if ("raids" === s) d = raidPanel();
  else if ("rift" === s) d = riftPanel();
  else if ("minigames" === s) {
    const s = S.crypt;
    d = `<div class="panel"><h3>⚱️ Barrows <small class="muted">· ${fmt(s.chests || 0)} chests opened</small></h3>\n      <div class="chips">${BARROWS.map((a) => `<span class="chip ${s.killed.includes(a.id) ? "on" : ""}"><span style="${monFilter(MONSTER_BY_ID["crypt_" + a.id])}">${a.icon}</span> ${a.name.split(" ")[0]}${s.killed.includes(a.id) ? " ✔" : ""}</span>`).join("")}</div>\n      <p class="muted small">Defeat all six brothers to open the chest: coins, bolts, a 1/12 chance of a Barrows piece and sometimes a hard clue. You move to the next brother automatically. Full sets grant their famous effects.</p>\n      <button class="btn big" data-act="crypt-run">${a.fighting && e.crypt ? "Run in progress…" : "Start Barrows run"}</button></div>`;
  }
  const r = M.spec,
    p = (a.fighting && a.sup ? "Superior " : "") + e.name,
    m = ITEMS[S.equip.weapon]?.ammo
      ? Object.keys(S.bank)
          .filter((a) => ITEMS[a].ammo === ITEMS[S.equip.weapon].ammo)
          .sort((a, e) => ITEMS[e].rstr - ITEMS[a].rstr)
      : [],
    u = Object.keys(S.bank).filter((a) => ITEMS[a].potion),
    b = STYLES[n]
      .map(([e, s, n]) => `<button class="chip ${a.style === e ? "on" : ""}" data-act="style" data-id="${e}">${n} ${s}</button>`)
      .join("");
  return (
    taskBar() +
    `<div class="arena panel ${a.fighting && a.sup ? "superior" : ""}">\n      <div class="fighter" id="php"><div class="f-name">You <small>(level-${combatLevel()}) · ${{ melee: "⚔️ Melee", ranged: "🎯 Ranged", magic: "🔮 Magic" }[n]}</small></div>\n        <div class="hpbar"><i data-live="php"></i><span data-live="phptext"></span></div><div class="splats" id="psplat"></div>\n        <div class="f-stats">Max hit <b>${hpD(maxHit(!1, e))}</b> · Accuracy <b>${Math.round(100 * hitChance(e))}%</b> · Dodge <b>${Math.round(100 * (1 - enemyHitChance(e)))}%</b>${o ? ` · 🙏 −${Math.round(100 * o)}% dmg` : ""}${M.set ? ` · <span class="y">${cap1(M.set)}'s set</span>` : ""}</div>\n        <div class="f-stats boosts" data-live="boosts"></div>\n        ${r ? `<div class="spec-row"><div class="specbar"><i data-live="spec"></i><span data-live="spectext"></span></div><button class="btn small" data-act="spec" data-live="specbtn">${r.name} (${r.cost}%)</button></div>` : ""}</div>\n      <div class="mstage ${a.fighting && a.mhp <= 0 ? "dead" : ""}" id="mstage" data-tap="combat">\n        <div class="mon" style="${monFilter(e)}">${e.icon}</div><div class="splats" id="msplat"></div>\n        <div class="f-name">${p} <small>(level-${e.lvl})</small></div>\n        <div class="hpbar enemy"><i data-live="mhp"></i><span data-live="mhptext"></span></div>\n        <div class="muted small">${a.fighting ? `Tap to strike! Auto-attack every ${fmtD(attackInterval())}s` : "Tap to attack"}${e.dragon && dragonfireMult() > 1 ? ` · <span class="cb-red">dragonfire ×${dragonfireMult()}: bring an anti-dragon shield or antifire</span>` : ""}${e.weak ? ` · weak to ${e.weak}` : ""}</div>\n      </div>\n      <div class="fight-btns"><button class="btn big ${a.fighting ? "danger" : ""}" data-act="fight">${a.fighting ? "Retreat" : "Fight!"}</button><button class="btn" data-act="moninfo" data-id="${e.id}">📋 Drops</button></div>\n    </div>\n    <div class="tabs scroll">${AREAS.map(([a, e]) => `<button class="tab ${s === a ? "on" : ""}" data-act="area" data-id="${a}">${e}</button>`).join("")}</div>\n    ${d}\n    <div class="list">${c}</div>\n    <div class="panel"><h3>Combat style</h3><div class="chips">${b}</div>\n      ${"magic" === n ? `<p class="small">🔮 Casting <b>${"trident" === ITEMS[S.equip.weapon].cast ? "Trident of the seas" : spellFor()[1]}</b></p>` : ""}\n      ${"ranged" === n ? `<h3>Ammo <small class="muted">(80% of ammo is picked back up)</small></h3><div class="chips">${m.length ? m.map((e) => `<button class="chip ${a.ammo === e ? "on" : ""} ${ITEMS[e].tier > (ITEMS[S.equip.weapon].ammoCap || 9) ? "locked" : ""}" data-act="ammo" data-id="${e}">${itemIcon(e)} ${ITEMS[e].name} <small>+${ITEMS[e].rstr} · <span data-count="${e}">${fmt(have(e))}</span></small></button>`).join("") : '<span class="muted">No ammo! Fletch arrows or buy some.</span>'}</div>` : ""}\n      <p class="small">🙏 Prayer: <b>${i.n}</b>${LV.prayer >= 43 ? " · Protect from Melee" : ' · <span class="muted">Protect from Melee at 43</span>'}</p>\n      <h3>Potions <small class="muted">(pick up to 3 to auto-drink; each lasts ${POT_SECONDS / 60} min of fighting)</small></h3>\n      <div class="chips">${u.length ? u.map((e) => `<button class="chip ${(a.pots || []).includes(e) ? "on" : ""}" data-act="potset" data-id="${e}">${itemIcon(e)} ${ITEMS[e].name} <small><span data-count="${e}">${fmt(have(e))}</span></small></button>`).join("") : '<span class="muted">No potions. Make them with Herblore.</span>'}</div>\n      <h3>Auto-eat food <small class="muted">(eats below 50% HP)</small></h3>\n      <div class="chips">${l.length ? l.map((e) => `<button class="chip ${a.food === e ? "on" : ""}" data-act="food" data-id="${e}">${itemIcon(e)} ${ITEMS[e].name} <small>+${hpD(ITEMS[e].heal)} · <span data-count="${e}">${fmt(have(e))}</span></small></button>`).join("") : '<span class="muted">No food! Cook fish or buy some in the Shop.</span>'}</div>\n      <div class="gear-sum">${gearLine()} <button class="btn small" data-act="hub" data-id="character">Gear & loadouts</button></div></div>\n    <div class="panel"><h3>Loot</h3><div id="lootlog" class="lootlog"></div></div>`
  );
}
function gearLine() {
  const a = M.gear,
    e = wclass();
  return "ranged" === e
    ? `🎯 +${a.ratk} acc · 🏹 +${a.rstr + (ITEMS[S.combat.ammo]?.rstr || 0)} str · 🛡️ +${a.def}`
    : "magic" === e
      ? `🔮 +${a.matk} acc · ✨ +${a.mdmg}% dmg · 🛡️ +${a.def}`
      : `⚔️ +${a.atk} · 💪 +${a.str} · 🛡️ +${a.def}`;
}
function openMonsterInfo(a) {
  const e = MONSTER_BY_ID[a],
    s = [...e.drops]
      .sort((a, e) => e[1] - a[1])
      .map(([a, e, s, n]) => {
        const l = a.startsWith("pet:"),
          i = l ? null : ITEMS[a],
          o = e >= 1 ? "Always" : `1/${Math.round(1 / (e * M.luck))}`,
          c = S.clog[a] || (l && S.pets[a.slice(4)]),
          d = e >= 1 ? "always" : e > 0.05 ? "common" : e > 0.01 ? "uncommon" : "rare";
        return `<div class="drop ${d}" ${l ? "" : `data-act="info" data-id="${a}"`}><span class="ar-icon">${l ? `<span class="emo">${PETS[a.slice(4)].icon}</span>` : itemIcon(a)}</span>\n      <span class="ar-main"><b>${l ? PETS[a.slice(4)].name + " (pet)" : i.name}</b><small>${s === n ? s : s + "–" + n} · ${o}${CLOG_ITEMS.has(a) ? (c ? " · 📒 ✔" : " · 📒") : ""}</small></span><span class="rate ${d}">${o}</span></div>`;
      })
      .join(""),
    n = e.boss ? "elite 1/85" : `${clueTierFor(e.lvl)} 1/180`;
  openModal(
    `<div class="mon-info"><div class="mi-head"><span class="mi-icon" style="${monFilter(e)}">${e.icon}</span><div><h2>${e.name}${e.boss ? " 👑" : ""}</h2><p class="muted small">Level ${e.lvl} · ${hpD(e.hp)} HP · max hit ${hpD(enemyMaxHit(e))} · attacks every ${e.spd}s${S.kills[e.id] ? ` · ${fmt(S.kills[e.id])} kills` : ""}</p></div></div>\n    ${monReqs(e).length ? `<p class="small reqs">${monReqs(e).join(" · ")}</p>` : ""}\n    <p class="small">${e.coins ? `🪙 ${fmt(e.coins[0])}–${fmt(e.coins[1])} coins · ` : ""}📜 Clue: ${n}${activeSeason() ? ` · ${activeSeason().icon} ${ITEMS[activeSeason().token].name.toLowerCase()} 1/30` : ""}</p>\n    <h3>Drop table</h3><div class="drops">${s || '<p class="muted">Nothing but glory.</p>'}</div>\n    <p class="muted tiny">Rates include your current luck bonuses (×${Math.round(100 * M.luck) / 100}). Superior monsters roll 4 times.</p>\n    <button class="btn big" data-act="mon-go" data-id="${e.id}">Fight ${e.name}</button></div>`,
  );
}
function museumPanel() {
  return `<div class="panel museum"><h3>🏛️ Museum</h3><p class="muted small">Salvaging turns up damaged artefacts now and then: restore them at the Workshop, then donate one of each artefact from a set here. Each finished collection gives a permanent bonus that survives Ascension.</p>\n  ${DIGSITES.map(
    (a) => {
      const e = S.museum[a.id],
        s = !e && a.arts.every(([a]) => have(a) > 0);
      return `<div class="coll ${e ? "done" : ""}"><div class="coll-head"><b>${a.name}</b><span class="muted">Lv ${a.lvl} · ${a.buff.desc}</span></div>\n      <div class="coll-arts">${a.arts.map(([a, s]) => `<span class="art ${have(a) || e ? "got" : ""}" data-act="info" data-id="${a}" title="${esc(s)}">${itemIcon(a)}<small>${e ? "✔" : have(a) + (have("damaged_" + a) ? ` <i>(+${have("damaged_" + a)} dmg)</i>` : "")}</small></span>`).join("")}\n      ${e ? '<span class="y">✔ Complete</span>' : `<button class="btn ${s ? "" : "disabled"}" data-act="donate" data-id="${a.id}">Donate</button>`}</div></div>`;
    },
  ).join("")}</div>`;
}
function bankTiles() {
  const a = (UI.bankQ || "").trim().toLowerCase();
  return (
    Object.keys(S.bank)
      .filter((e) => ("all" === UI.bankFilter || bankCat(ITEMS[e]) === UI.bankFilter) && (!a || ITEMS[e].name.toLowerCase().includes(a)))
      .sort((a, e) => ITEM_ORDER[a] - ITEM_ORDER[e])
      .map(
        (a) =>
          `<button class="tile ${ITEMS[a].rare ? "rare" : ""}" data-act="item" data-id="${a}">${itemIcon(a)}<span class="qty" data-count="${a}" data-qty>${qtyText(have(a))}</span>${S.locked[a] ? '<span class="lock">🔒</span>' : ""}</button>`,
      )
      .join("") || `<p class="muted pad">${a ? "No items match “" + esc(a) + "”." : "Nothing here yet. Go gather something!"}</p>`
  );
}
function bankCat(a) {
  return ["ore", "bar"].includes(a.cat)
    ? "ore"
    : ["gear", "tool", "ammo"].includes(a.cat)
      ? "gear"
      : ["food", "fish"].includes(a.cat)
        ? "food"
        : ["farm", "herb"].includes(a.cat)
          ? "farm"
          : "other";
}
function viewBank() {
  const e = [
      ["head", "⛑️"],
      ["cape", "🧣"],
      ["neck", "📿"],
      ["ring", "💍"],
      ["hands", "🧤"],
      ["weapon", "🗡️"],
      ["body", "🦺"],
      ["shield", "🛡️"],
      ["legs", "👖"],
      ["feet", "👢"],
      ["pickaxe", "⛏️"],
      ["hatchet", "🪓"],
      ["rod", "🎣"],
      ["mattock", "⛏"],
    ]
      .map(([a, e]) => {
        const s = S.equip[a];
        return `<button class="eq-slot ${s ? "" : "empty"}" data-act="${s ? "item-eq" : ""}" data-slot="${a}">${s ? itemIcon(s) : `<span class="emo ph">${e}</span>`}<small>${a}</small></button>`;
      })
      .join(""),
    s = Object.entries(S.bank).reduce((a, [e, s]) => a + sellPrice(e) * s, 0);
  return `<div class="panel"><div class="row-between"><h3>Worn equipment</h3><button class="btn small" data-act="hub" data-id="character">🧍 Character & loadouts</button></div><div class="eq-grid">${e}</div>\n      <div class="gear-sum">${gearLine()}</div></div>\n    <div class="search-row"><input id="bankq" type="search" placeholder="🔍 Search your bank…" value="${esc(UI.bankQ || "")}" autocomplete="off"><button class="btn small" data-act="nav-ge">📈 GE</button></div>\n    <div class="chips">${[
    ["all", "All"],
    ["ore", "Ores & bars"],
    ["gear", "Gear & ammo"],
    ["food", "Food"],
    ["farm", "Farming & herbs"],
    ["other", "Other"],
  ]
    .map(([a, e]) => `<button class="chip ${UI.bankFilter === a ? "on" : ""}" data-act="bankfilter" data-id="${a}">${e}</button>`)
    .join(
      "",
    )}</div>\n    <div class="bank-grid" id="bankgrid">${bankTiles()}</div>\n    ${combinePanel()}\n    <div class="panel muted small">Bank value: 🪙${fmt(s)} · ${Object.keys(S.bank).length} item types · 🔒 locked items can't be sold</div>`;
}
function itemDesc(a) {
  const e = [],
    s = [];
  if (
    ((a.atk || a.str) && s.push(`⚔️ +${a.atk || 0}`, `💪 +${a.str || 0}`),
    (a.ratk || a.rstr) && s.push(`🎯 +${a.ratk || 0}`, `🏹 +${a.rstr || 0}`),
    (a.matk || a.mdmg) && s.push(`🔮 +${a.matk || 0}`, `✨ +${a.mdmg || 0}%`),
    a.def && s.push(`🛡️ +${a.def}`),
    a.slot && s.length && e.push(s.join(" · ")),
    "weapon" === a.slot &&
      e.push(
        `${{ ranged: "🎯 Ranged", magic: "🔮 Magic" }[a.wclass] || "⚔️ Melee"} · speed ×${a.spd || 1}${a.twoHanded ? " · two-handed" : ""}${a.ammo ? ` · fires ${a.ammo}s up to ${["", "bronze", "iron", "steel", "bluesteel", "ancientmetal", "volcanic", "dragon"][a.ammoCap] || "any"}` : ""}${a.doubleShot ? " · fires two arrows" : ""}`,
      ),
    a.ammo && e.push(`Ammo · +${a.rstr} ranged strength`),
    a.spec)
  ) {
    const s = SPECS[a.spec];
    e.push(`⚡ Special: <b>${s.name}</b> (${s.cost}% energy)`);
  }
  return (
    a.potion &&
      e.push(
        "🧪 " +
          Object.entries(a.potion)
            .map(([a, e]) =>
              "dragonward" === a
                ? "Protects against dragonfire"
                : `+${e[0]} +${Math.round(100 * e[1])}% ${{ atk: "Attack", str: "Strength", def: "Defence", rng: "Ranged", mag: "Magic" }[a]}`,
            )
            .join(", ") +
          ` for ${POT_SECONDS / 60} min of fighting`,
      ),
    a.set && BARROWS.find((e) => e.id === a.set) && e.push(`⚱️ Set effect (all 4 pieces): ${BARROWS.find((e) => e.id === a.set).eff}`),
    "graceful" === a.set && e.push("🪶 +2% worker speed per piece worn (+20% for the full set)"),
    "rogue" === a.set && e.push("🦹 +15% thieving loot per piece; full set doubles loot"),
    a.cosmetic && e.push("✨ Rare cosmetic"),
    a.starRing && e.push("🌠 +10% Mining speed"),
    a.leaf && e.push("🍃 Can damage Turoth and Kurask"),
    a.spear && e.push("Full damage against the Corporeal Beast"),
    a.dragonward && e.push("🔥 Protects against dragonfire"),
    a.mirror && e.push("🪞 Lets you fight Cockatrice and Basilisks"),
    a.reduce && e.push(`Reduces damage taken by ${Math.round(100 * a.reduce)}%`),
    a.luck && e.push(`Rare drops ×${a.luck}`),
    a.gemx && e.push(`Gems found while mining ×${a.gemx}`),
    a.slayerHelm && e.push("+16.7% accuracy & damage on Slayer task · works as earmuffs, nose peg & facemask"),
    a.perk &&
      e.push(
        "max" === a.perk
          ? "Grants every skillcape perk"
          : `Perk: ${SKILLS[a.perk].name} ${["attack", "strength", "defence"].includes(a.perk) ? "+5%" : "health" === a.perk ? "regen ×2" : "prayer" === a.perk ? "−10% damage taken" : "bosshunter" === a.perk ? "+10% Slayer points" : "farming" === a.perk ? "+25% crop yield" : "+25% speed"}`,
      ),
    a.bonus && e.push(a.bonus.desc),
    a.mult && e.push(`Tool power ×${a.mult}`),
    a.req && e.push(`Requires ${reqText(a.req)}`),
    a.heal && e.push(`Heals ${hpD(a.heal)}`),
    "arch" === a.cat &&
      "artifact" === a.kind &&
      e.push(
        a.id.startsWith("damaged_")
          ? "Restore it at Salvaging → Workshop, using salvaged components."
          : "Donate one of each artifact from a site at Salvaging → Museum (on the Salvage yard and Workshop tabs) for a permanent bonus, or sell it.",
      ),
    a.clue && e.push("Read it to start a treasure trail."),
    a.lamp && e.push("Draw one of three Chance cards for a fixed reward."),
    a.open && e.push("Can be opened."),
    a.untradeable && e.push('<span class="muted">Untradeable on the Grand Exchange</span>'),
    e.join("<br>")
  );
}
function openItemModal(a, e) {
  const s = ITEMS[a],
    n = have(a),
    l = sellPrice(a),
    i = !!S.locked[a],
    o = [];
  (e
    ? o.push(`<button class="btn big" data-act="unequip" data-slot="${e}">Remove</button>`)
    : n > 0 &&
      (s.slot && o.push(`<button class="btn big" data-act="equip" data-id="${a}">${"tool" === s.cat ? "Wield tool" : "Wear"}</button>`),
      s.potion && o.push(`<button class="btn big" data-act="drink" data-id="${a}">Drink</button>`),
      s.heal && o.push(`<button class="btn" data-act="eat" data-id="${a}">Eat</button>`),
      s.clue
        ? o.push(`<button class="btn big" data-act="open" data-id="${a}" data-q="1">Read clue</button>`)
        : s.lamp
          ? o.push(`<button class="btn big" data-act="open" data-id="${a}" data-q="1">Draw a card</button>`)
          : s.open &&
            o.push(
              `<button class="btn big" data-act="open" data-id="${a}" data-q="1">Open</button><button class="btn" data-act="open" data-id="${a}" data-q="${n}">Open all</button>`,
            ),
      i ||
        (o.push(`<button class="btn" data-act="sell" data-id="${a}" data-q="1">Sell 1<small>🪙${fmt(l)}</small></button>`),
        n >= 10 && o.push(`<button class="btn" data-act="sell" data-id="${a}" data-q="10">Sell 10<small>🪙${fmt(10 * l)}</small></button>`),
        n > 1 && o.push(`<button class="btn" data-act="sell" data-id="${a}" data-q="${n - 1}">All but 1</button>`),
        o.push(`<button class="btn danger" data-act="sell" data-id="${a}" data-q="${n}">Sell all<small>🪙${fmt(l * n)}</small></button>`),
        GE_SET.has(a) &&
          o.push(
            `<button class="btn" data-act="ge-sell" data-id="${a}" data-q="${n}">GE sell all<small>🪙${fmt(geSellPrice(a) * n)}</small></button>`,
          )),
      o.push(`<button class="btn" data-act="lock" data-id="${a}">${i ? "🔓 Unlock" : "🔒 Lock"}</button>`)),
    s.slot &&
      !["pickaxe", "hatchet", "rod", "mattock"].includes(s.slot) &&
      (n > 0 || e) &&
      o.push(`<button class="btn" data-act="look-set" data-id="${a}">👁️ Use as look</button>`));
  const c = RECIPES.map((a, e) => [a, e]).filter(([e]) => e.inp[a] || e.out === a),
    d = itemSources(a).slice(0, 5);
  openModal(
    `<div class="item-modal"><div class="im-icon">${itemIcon(a)}</div><h2>${s.name}${i ? " 🔒" : ""}</h2>\n    <p class="muted">${e ? "Equipped" : n ? `You have ${fmt(n)}` : "You don't have this yet"} · worth 🪙${fmt(l)} each${GE_SET.has(a) ? ` · GE 🪙${fmt(geSellPrice(a))}` : ""}</p><p class="small">${itemDesc(s)}</p>\n    <div class="im-btns">${o.join("")}</div>\n    ${d.length ? `<h3>Where to get it</h3><div class="sources">${d.map((a) => `<div>• ${a}</div>`).join("")}</div>` : ""}\n    ${c.length ? `<h3>Combinations</h3>${c.map(([a, e]) => recipeRow(a, e)).join("")}` : ""}</div>`,
  );
}
const SHOP_CATS3 = [
  ["tools", "⛏️ Tools"],
  ["gear", "🛡️ Gear"],
  ["supplies", "🧪 Supplies"],
  ["food", "🍖 Food"],
  ["seeds", "🌱 Seeds"],
  ["capes", "🧣 Capes"],
];
function viewShop() {
  const e = (SHOP[UI.shopCat] || SHOP.tools)
    .map(({ id: a, price: e }) => {
      const s = ITEMS[a],
        n = ["food", "seeds", "supplies"].includes(UI.shopCat) && !s.slot;
      if ("capes" === UI.shopCat) {
        const n = reqOk(s.req);
        return `<div class="act-row static ${n ? "" : "locked"}"><span class="ar-icon">${itemIcon(a)}</span><span class="ar-main"><b>${s.name}</b><small>${n ? "" : "🔒 "}${"max" === s.perk ? "Every skill at 99" : SKILLS[s.perk].name + " 99"} · ${itemDesc(
          s,
        )
          .split("<br>")
          .filter((a) => a.startsWith("Perk") || a.startsWith("Grants"))
          .join(
            "",
          )}</small></span>\n        <span class="shop-btns"><button class="btn ${n ? "" : "disabled"}" data-act="buy" data-id="${a}" data-q="1" data-afford="${e}">🪙${fmt(e)}</button></span></div>`;
      }
      const l = CROPS.find((e) => e.id + "_seed" === a),
        i = s.req ? `Req ${reqText(s.req)}` : l ? `Farming ${l.lvl}` : s.heal ? `Heals ${hpD(s.heal)}` : "",
        o = s.slot ? (s.mult ? ` · ×${s.mult}` : " · " + itemDesc(s).split("<br>")[0]) : "";
      return `<div class="act-row static" data-act="info" data-id="${a}"><span class="ar-icon">${itemIcon(a)}</span>\n      <span class="ar-main"><b>${s.name}</b><small>${i}${o} · own <span data-count="${a}">${fmt(have(a))}</span></small></span>\n      <span class="shop-btns"><button class="btn" data-act="buy" data-id="${a}" data-q="1" data-afford="${e}">🪙${fmt(e)}</button>\n      ${n ? `<button class="btn" data-act="buy" data-id="${a}" data-q="10" data-afford="${10 * e}">×10</button>` : ""}</span></div>`;
    })
    .join("");
  return `<div class="panel shop-head row-between"><div><h2>🏪 General Store</h2><p class="muted">“Buy something, or sell from your bank.”</p></div><button class="btn" data-act="nav-ge">📈 Trading<br>Post</button></div>\n    <div class="tabs scroll">${SHOP_CATS3.map(([a, e]) => `<button class="tab ${UI.shopCat === a ? "on" : ""}" data-act="shopcat" data-id="${a}">${e}</button>`).join("")}</div>\n    <div class="list">${e}</div>\n    <div class="panel"><h3>Quick sell</h3><p class="muted">Sell all of a category in one tap (skips locked items, gear you wear, seeds, artifacts &amp; food).</p>\n      <div class="chips"><button class="chip" data-act="quicksell" data-id="ore">Ores & bars</button><button class="chip" data-act="quicksell" data-id="log">Logs</button>\n      <button class="chip" data-act="quicksell" data-id="drop">Bones & hides</button><button class="chip" data-act="quicksell" data-id="gem">Gems</button><button class="chip" data-act="quicksell" data-id="smith">Smithed gear</button><button class="chip" data-act="quicksell" data-id="junk">Burnt food & ashes</button></div></div>`;
}
function spark(a) {
  const e = S.ge.hist[a] || [];
  if (e.length < 2) return '<svg class="spark" viewBox="0 0 60 18"></svg>';
  const s = Math.min(...e),
    l = Math.max(...e) - s || 1;
  return `<svg class="spark" viewBox="0 0 60 18"><polyline points="${e.map((a, n) => `${((n / (e.length - 1)) * 58 + 1).toFixed(1)},${(16 - ((a - s) / l) * 14 + 1).toFixed(1)}`).join(" ")}" fill="none" stroke="${e[e.length - 1] >= e[0] ? "#5ad65a" : "#ff6a4a"}" stroke-width="1.6"/></svg>`;
}
function geRow(a, e) {
  const s = geF(a),
    n = Math.round(100 * (s - 1)),
    l = `<small class="${n >= 0 ? "up" : "down"}">${n >= 0 ? "▲" : "▼"} ${Math.abs(n)}%</small>`;
  return "sell" === e
    ? `<div class="ge-row"><span class="ar-icon">${itemIcon(a)}</span><span class="ar-main"><b>${ITEMS[a].name}</b><small>🪙${fmt(geSellPrice(a))} each ${l} · store 🪙${fmt(sellPrice(a))} · own ${fmt(have(a))}</small></span>${spark(a)}\n    <span class="shop-btns">${S.locked[a] ? '<span class="muted">🔒</span>' : `<button class="btn small" data-act="ge-sell" data-id="${a}" data-q="1">1</button><button class="btn small" data-act="ge-sell" data-id="${a}" data-q="${have(a)}">All</button>`}</span></div>`
    : `<div class="ge-row"><span class="ar-icon">${itemIcon(a)}</span><span class="ar-main"><b>${ITEMS[a].name}</b><small>🪙${fmt(geBuyPrice(a))} each ${l} · own ${fmt(have(a))}</small></span>${spark(a)}\n    <span class="shop-btns"><button class="btn small" data-act="ge-buy" data-id="${a}" data-q="1" data-afford="${geBuyPrice(a)}">1</button><button class="btn small" data-act="ge-buy" data-id="${a}" data-q="10" data-afford="${10 * geBuyPrice(a)}">10</button><button class="btn small" data-act="ge-watch" data-id="${a}">${(S.ge.watch || []).includes(a) ? "★" : "☆"}</button></span></div>`;
}
function geList() {
  const a = (UI.geQ || "").trim().toLowerCase();
  if ("buy" === UI.geTab) {
    const e = (S.ge.watch || []).filter((a) => GE_SET.has(a)),
      s = a.length >= 2 ? GE_ITEMS.filter((e) => ITEMS[e].name.toLowerCase().includes(a)).slice(0, 40) : e;
    return s.length
      ? s.map((a) => geRow(a, "buy")).join("")
      : `<p class="muted pad">${a.length >= 2 ? "No tradeable items match." : "Search for any tradeable item to buy. Tap ☆ to watch an item and track its price."}</p>`;
  }
  return (
    Object.keys(S.bank)
      .filter((e) => GE_SET.has(e) && (!a || ITEMS[e].name.toLowerCase().includes(a)))
      .sort((a, e) => (geSellPrice(e) - sellPrice(e)) * have(e) - (geSellPrice(a) - sellPrice(a)) * have(a))
      .map((a) => geRow(a, "sell"))
      .join("") || '<p class="muted pad">Nothing tradeable in your bank.</p>'
  );
}
function viewGE() {
  UI.geTab ||= "sell";
  const a = Math.max(0, GE_STEP - (now() - (S.ge.t || now())));
  return (
    subHead("📈 Grand Exchange", "shop") +
    `<div class="panel small"><p>Prices drift every 10 minutes (next update in <b data-live2="ge">${fmtTime(a / 1e3)}</b>). Sell when an item trades above the store price; there is a 2% tax on sales and buys.</p>\n      ${
      S.ge.news?.length
        ? `<div class="ge-news">${S.ge.news
            .slice(0, 4)
            .map((a) => `<div>${a}</div>`)
            .join("")}</div>`
        : ""
    }\n      <p class="muted">Lifetime flipping profit: 🪙${fmt(S.lifetime.geProfit || 0)}</p></div>\n    <div class="tabs">${[
      ["sell", "Sell"],
      ["buy", "Buy"],
    ]
      .map(([a, e]) => `<button class="tab ${UI.geTab === a ? "on" : ""}" data-act="ge-tab" data-id="${a}">${e}</button>`)
      .join(
        "",
      )}</div>\n    <div class="search-row"><input id="geq" type="search" placeholder="🔍 ${"buy" === UI.geTab ? "Search all items…" : "Filter your items…"}" value="${esc(UI.geQ || "")}" autocomplete="off"></div>\n    <div class="list" id="gelist">${geList()}</div>`
  );
}
function viewMenu() {
  const a = [...(S.ch.daily || []), ...(S.ch.weekly || [])].filter((a) => a.done && !a.claimed).length,
    e = clogStats(),
    s = ACHIEVEMENTS.filter((a) => S.ach[a.id]).length,
    n = activeSeason();
  return `<div class="panel"><h2>☰ More</h2></div><div class="hub">${[["challenges", "📅", "Challenges", a ? `<b class="badge">${a}</b> to claim` : "Daily & weekly"], ["achievements", "🏆", "Achievements", `${s}/${ACHIEVEMENTS.length} · ${achPoints()} pts`], ["clog", "📒", "Collection log", `${e.got}/${e.tot} · ${e.pages} pages`], ["clue", "📜", "Clue scroll", S.clues.active ? '<b class="badge">!</b> In progress' : `${Object.values(S.clues.done).reduce((a, e) => a + e, 0)} completed`], ["ascension", "🌀", "Ascension", `${S.asc.count} ascensions · ${fmt(S.asc.essence || 0)} essence`], ["house", "🏠", "Your house", `${Object.values(S.house || {}).reduce((a, e) => a + e, 0)} room levels · well & guild`], ["character", "🧍", "Character", "Gear, looks & loadouts"], ["ge", "📈", "Grand Exchange", "Buy, sell & flip"], ...(n ? [["season", n.icon, n.name + " event", `${fmt(have(n.token))} ${ITEMS[n.token].name.toLowerCase()}s`]] : []), ["msglog", "💬", "Game messages", `${MSGS.length} recent`], ["pets", "🐾", "Pets", `${Object.keys(S.pets).length}/${Object.keys(PETS).length}`], ["stats", "📊", "Stats", "Your numbers"], ["settings", "⚙️", "Settings & save", "Sound, backup, install"], ["help", "❓", "How to play", "Tips & systems"]].map(([a, e, s, n]) => `<button class="hub-tile" data-act="hub" data-id="${a}"><span class="ht-icon">${e}</span><b>${s}</b><small>${n}</small></button>`).join("")}</div>`;
}
function viewChallenges() {
  ensureChallenges();
  const block = (a, e) => {
    const s = S.ch[a] || [],
      n =
        "daily" === a
          ? (() => {
              const a = new Date();
              return (a.setHours(24, 0, 0, 0), a - Date.now());
            })()
          : (() => {
              const a = new Date();
              return (a.setHours(0, 0, 0, 0), a.setDate(a.getDate() + ((8 - a.getDay()) % 7 || 7)), a - Date.now());
            })();
    return `<div class="panel"><h3>${e} <small class="muted">· resets in ${fmtTime(n / 1e3)}</small></h3>${s.map((e, s) => `<div class="ch ${e.done ? "done" : ""}"><div class="ch-main"><b>${e.text}</b>\n      <div class="bar"><i style="width:${(e.prog / e.n) * 100}%"></i></div><small>${fmt(e.prog)} / ${fmt(e.n)}</small></div>\n      ${e.claimed ? '<span class="y">✔</span>' : e.done ? `<button class="btn" data-act="chclaim" data-k="${a}" data-i="${s}">Claim</button>` : ""}</div>`).join("")}</div>`;
  };
  return (
    subHead("📅 Challenges") +
    block("daily", "Daily challenges") +
    block("weekly", "Weekly challenges") +
    '<div class="panel muted small">Daily rewards: coins plus a casket, clue, Chance Card or mystery box. Weekly rewards: lots of coins, a Chance Card, two mystery boxes and a hard clue.</div>'
  );
}
function viewAchievements() {
  const a = achPoints(),
    e = ACHIEVEMENTS.filter((a) => S.ach[a.id]).length,
    s = [...ACHIEVEMENTS].sort((a, e) => !!S.ach[e.id] - !!S.ach[a.id]);
  return (
    subHead("🏆 Achievements") +
    `<div class="panel"><p><b class="y">${e}</b> / ${ACHIEVEMENTS.length} complete · <b class="y">${a}</b> points</p>\n    <p class="muted small">Every 10 points permanently gives +1% sell prices (currently +${Math.floor(a / 10)}%).</p></div>\n    <div class="list">${s.map((a) => `<div class="upg ${S.ach[a.id] ? "got" : "locked"}"><div class="upg-icon">${S.ach[a.id] ? a.icon : "🔒"}</div><div class="upg-main"><b>${a.name}</b><small>${a.desc}</small></div><small class="y">${a.ap} pt</small></div>`).join("")}</div>`
  );
}
function viewClog() {
  const a = clogStats(),
    e = [...new Set(CLOG.map((a) => a.cat))];
  UI.clogCat ||= e[0];
  const s = CLOG.filter((a) => a.cat === UI.clogCat);
  return (
    subHead("📒 Collection log") +
    `<div class="panel"><p><b class="y">${a.got}</b> / ${a.tot} items (${a.pct}%) · <b class="y">${a.pages}</b> pages complete</p>\n    <p class="muted small">Each completed page permanently gives +1% damage.</p></div>\n    <div class="tabs scroll">${e.map((a) => `<button class="tab ${UI.clogCat === a ? "on" : ""}" data-act="clogcat" data-id="${a}">${a}</button>`).join("")}</div>\n    <div class="list">${s
      .map((a) => {
        const e = a.items.filter((a) => S.clog[a]).length,
          s = UI.clogOpen === a.id;
        return `<div class="clog-page ${e === a.items.length ? "done" : ""}"><button class="act-row" data-act="clogpage" data-id="${a.id}"><span class="ar-icon emo-big">${a.icon}</span><span class="ar-main"><b>${a.name}</b><small>${e} / ${a.items.length}${a.id.startsWith("m_") && S.kills[a.id.slice(2)] ? ` · ${fmt(S.kills[a.id.slice(2)])} kills` : ""}</small></span><span>${s ? "▲" : "▼"}</span></button>\n        ${
          s
            ? `<div class="clog-grid">${a.items
                .map((a) => {
                  const e = a.startsWith("pet:"),
                    s = S.clog[a] || 0,
                    n = e ? `<span class="emo">${PETS[a.slice(4)].icon}</span>` : itemIcon(a);
                  return `<div class="clog-item ${s ? "got" : ""}" ${e ? "" : `data-act="info" data-id="${a}"`} title="${esc(e ? PETS[a.slice(4)].name : ITEMS[a].name)}">${n}${s ? `<small>${fmt(s)}</small>` : ""}</div>`;
                })
                .join("")}</div>`
            : ""
        }</div>`;
      })
      .join("")}</div>`
  );
}
function viewClue() {
  const a = S.clues.active;
  let e;
  if (a) {
    const s = a.steps[a.idx],
      n = CLUE_TIERS[a.tier];
    let l = "";
    ((l =
      "riddle" === s.type
        ? `<div class="riddle">${s.opts.map((a, e) => `<button class="btn" data-act="clueans" data-i="${e}">${a}</button>`).join("")}</div>`
        : "kill" === s.type
          ? `<button class="btn big" data-act="cluefight">Fight ${MONSTER_BY_ID[s.mon].name}</button>`
          : `<button class="btn big" data-act="cluego">Go to ${SKILLS[STATIONS[ACTIONS[s.act].st].skill].name}</button><p class="muted small">Workers count too, once you set this as their target.</p>`),
      (e = `<div class="panel clue-card" style="--ct:${n.tint}"><div class="clue-tier">${itemIcon("clue_" + a.tier)} ${n.name} clue · step ${a.idx + 1} of ${a.steps.length}</div>\n      <p class="clue-text">${clueStepText(s)}</p>${l}</div>`));
  } else
    e =
      '<div class="panel"><p>No clue scroll in progress.</p><p class="muted small">Clues drop from monsters (higher level = harder clues), pickpocketing, skilling, Barrows chests and challenge rewards.</p></div>';
  const s = Object.keys(CLUE_TIERS).filter((a) => have("clue_" + a));
  return (
    subHead("📜 Clue scroll") +
    e +
    `${s.length ? `<div class="panel"><h3>Clues in your bank</h3>${s.map((e) => `<div class="upg"><div class="upg-icon">${itemIcon("clue_" + e)}</div><div class="upg-main"><b>${CLUE_TIERS[e].name} clue</b><small>You have ${have("clue_" + e)}</small></div><button class="btn ${a ? "disabled" : ""}" data-act="clueread" data-id="${e}">Read</button></div>`).join("")}</div>` : ""}\n    <div class="panel"><h3>Completed</h3><div class="stats">${Object.keys(
      CLUE_TIERS,
    )
      .map((a) => `<div>${CLUE_TIERS[a].name}</div><b>${fmt(S.clues.done[a] || 0)}</b>`)
      .join("")}</div></div>`
  );
}
function dollSVG() {
  const t = (a) => ITEMS[lookOf(a)]?.tint,
    emb = (a, e, s, n, l = 0) => {
      const i = lookOf(a);
      if (!i) return "";
      const o = ITEMS[i];
      if (o.emoji) return `<text x="${e + n / 2}" y="${s + 0.8 * n}" font-size="${0.8 * n}" text-anchor="middle">${o.emoji}</text>`;
      return `<g transform="translate(${e} ${s}) rotate(${l} ${n / 2} ${n / 2}) scale(${n / 32})">${itemIcon(i)
        .replace(/<svg[^>]*>/, "")
        .replace("</svg>", "")}</g>`;
    },
    a = "#e3b48a",
    e = t("body") || "#7a5a3a",
    s = t("legs") || "#4a3a2a",
    n = t("feet") || "#3a2a1a",
    l = t("hands") || a,
    i = t("cape"),
    o = lookOf("head"),
    c = ((a) => ITEMS[lookOf(a)]?.kind)("head");
  return `<svg class="doll" viewBox="0 0 200 250">\n    <ellipse cx="100" cy="238" rx="56" ry="8" fill="#000" opacity=".35"/>\n    ${i ? `<path d="M72 64 L128 64 L142 196 L58 196 Z" fill="${i}" stroke="#000" stroke-width="1.5"/>` : ""}\n    <rect x="80" y="150" width="17" height="70" rx="4" fill="${s}" stroke="#000" stroke-width="1.5"/><rect x="103" y="150" width="17" height="70" rx="4" fill="${s}" stroke="#000" stroke-width="1.5"/>\n    <rect x="76" y="216" width="22" height="12" rx="4" fill="${n}" stroke="#000" stroke-width="1.5"/><rect x="102" y="216" width="22" height="12" rx="4" fill="${n}" stroke="#000" stroke-width="1.5"/>\n    <rect x="58" y="70" width="16" height="66" rx="6" fill="${e}" stroke="#000" stroke-width="1.5"/><rect x="126" y="70" width="16" height="66" rx="6" fill="${e}" stroke="#000" stroke-width="1.5"/>\n    <circle cx="66" cy="140" r="8" fill="${l}" stroke="#000" stroke-width="1.5"/><circle cx="134" cy="140" r="8" fill="${l}" stroke="#000" stroke-width="1.5"/>\n    <path d="M74 64 L126 64 L124 158 L76 158 Z" fill="${e}" stroke="#000" stroke-width="1.5"/>\n    <rect x="92" y="52" width="16" height="14" fill="${a}"/>\n    <circle cx="100" cy="38" r="17" fill="${a}" stroke="#000" stroke-width="1.5"/><circle cx="94" cy="38" r="2" fill="#000"/><circle cx="106" cy="38" r="2" fill="#000"/>\n    ${o ? (["hat", "coif"].includes(c) ? `<path d="M84 36 C 86 18, 114 18, 116 36 L116 42 L84 42 Z" fill="${t("head")}" stroke="#000" stroke-width="1.5"/>${"hat" === c ? `<path d="M92 26 L100 4 L108 26 Z" fill="${t("head")}" stroke="#000" stroke-width="1.5"/>` : ""}` : `<path d="M84 50 C 82 22, 118 22, 116 50 Z" fill="${t("head")}" stroke="#000" stroke-width="1.5"/><path d="M90 38 L110 38 L109 42 L91 42 Z" fill="#111"/>`) : '<path d="M88 30 C 88 18, 112 18, 112 30 L112 34 L88 34 Z" fill="#5a3a1a"/>'}\n    ${lookOf("neck") ? `<circle cx="100" cy="74" r="5" fill="${t("neck")}" stroke="#e0b030" stroke-width="2"/>` : ""}\n    ${emb("weapon", 128, 92, 52, 10)}${emb("shield", 30, 104, 42)}\n  </svg>`;
}
function viewCharacter() {
  const a = M.gear,
    e = Object.entries(S.cosmetic).filter(([, a]) => a);
  return (
    subHead("🧍 Character") +
    `<div class="panel char"><div class="doll-wrap">${dollSVG()}</div>\n      <div class="char-stats"><h3>Bonuses</h3><div class="stats">\n        <div>⚔️ Melee accuracy</div><b>+${a.atk}</b><div>💪 Melee strength</div><b>+${a.str}</b>\n        <div>🎯 Ranged accuracy</div><b>+${a.ratk}</b><div>🏹 Ranged strength</div><b>+${a.rstr}</b>\n        <div>🔮 Magic accuracy</div><b>+${a.matk}</b><div>✨ Magic damage</div><b>+${a.mdmg}%</b>\n        <div>🛡️ Defence</div><b>+${a.def}</b><div>🙏 Damage reduction</div><b>${Math.round(100 * reduction())}%</b>\n        <div>Combat level</div><b>${combatLevel()}</b><div>Set effect</div><b>${M.set ? cap1(M.set) : 6 === M.grace ? "Graceful" : 5 === M.rogue ? "Rogue" : "—"}</b></div></div></div>\n    ${e.length ? `<div class="panel"><h3>👁️ Looks</h3><p class="muted small">Cosmetic overrides only change how you look.</p><div class="chips">${e.map(([a, e]) => `<span class="chip">${itemIcon(e)} ${a}: ${ITEMS[e].name}</span>`).join("")}</div><button class="btn small" data-act="look-clear">Clear looks</button></div>` : '<div class="panel muted small">👁️ Tip: open any gear item and tap “Use as look” to wear it cosmetically over your real gear.</div>'}\n    <div class="panel"><h3>🎒 Loadouts</h3><p class="muted small">Save your gear, combat style, food, potions and ammo, then swap in one tap.</p>\n      ${S.loadouts.map((a, e) => `<div class="upg"><div class="upg-icon">${a ? (a.equip.weapon ? itemIcon(a.equip.weapon) : "🎒") : "➕"}</div><div class="upg-main"><b>${a ? esc(a.name) : "Empty slot " + (e + 1)}</b><small>${a ? GEAR_SLOTS.filter((e) => a.equip[e]).length + " items · " + (STYLES.melee.concat(STYLES.ranged, STYLES.magic).find((e) => e[0] === a.style)?.[1] || "") : "Save what you are wearing now"}</small></div>\n        ${a ? `<button class="btn small" data-act="lo-equip" data-i="${e}">Equip</button>` : ""}<button class="btn small" data-act="lo-save" data-i="${e}">Save</button></div>`).join("")}</div>\n    <div class="panel"><button class="btn big" data-nav="bank">Open bank & equipment</button></div>`
  );
}
function viewSeason() {
  const a = activeSeason();
  return a
    ? subHead(`${a.icon} ${a.name} event`) +
        `<div class="panel glow"><p>During ${a.name}, chance cards may arrive as ${a.icon} spirits and monsters sometimes drop <b>${ITEMS[a.token].name.toLowerCase()}s</b>. Trade them here for limited cosmetics.</p>\n    <p>You have <b class="y">${fmt(have(a.token))}</b> ${ITEMS[a.token].name.toLowerCase()}s.</p></div>\n    <div class="list">${a.shop.map(([e, s]) => `<div class="upg"><div class="upg-icon">${itemIcon(e)}</div><div class="upg-main"><b>${ITEMS[e].name}</b><small>${s} ${ITEMS[a.token].name.toLowerCase()}s · own ${fmt(have(e))}</small></div>\n      <button class="btn ${have(a.token) < s ? "poor" : ""}" data-act="season-buy" data-id="${e}">Buy</button></div>`).join("")}</div>`
    : subHead("Events") +
        '<div class="panel">No seasonal event is running right now. Halloween runs 15 Oct – 7 Nov and Christmas runs through December.</div>';
}
function viewPets() {
  return (
    subHead("🐾 Pets") +
    `<div class="panel"><div class="pet-grid">${Object.entries(PETS)
      .map(
        ([a, e]) =>
          `<div class="pet ${S.pets[a] ? "got" : ""}"><span>${S.pets[a] ? e.icon : "❔"}</span><small>${S.pets[a] ? e.name : "???"}</small><small class="muted">${e.desc}</small></div>`,
      )
      .join("")}</div></div>`
  );
}
function viewStats() {
  const a = S.stats,
    e = S.lifetime;
  return (
    subHead("📊 Stats") +
    `<div class="panel"><div class="stats">\n      <div>Taps (run / all)</div><b>${fmt(a.taps)} / ${fmt(e.taps)}</b>\n      <div>Kills (run / all)</div><b>${fmt(a.kills)} / ${fmt(e.kills)}</b>\n      <div>Coins earned (run)</div><b>🪙${fmt(a.earned)}</b>\n      <div>Total XP (run / all)</div><b>${fmt(a.xpRun)} / ${fmt(e.xp)}</b>\n      <div>Rare finds</div><b>${fmt(a.rares)}</b>\n      <div>Random events</div><b>${fmt(a.events)}</b>\n      <div>Slayer tasks</div><b>${fmt(S.bosshunter.done)}</b>\n      <div>Barrows chests</div><b>${fmt(S.crypt.chests || 0)}</b>\n      <div>Agility laps</div><b>${fmt(e.laps || 0)}</b>\n      <div>Potions drunk</div><b>${fmt(e.pots || 0)}</b>\n      <div>Stardust mined</div><b>${fmt(e.oldstardust || 0)}</b>\n      <div>Ascensions</div><b>${S.asc.count}</b>\n      <div>Workers</div><b>${Object.values(S.workers).reduce((a, e) => a + e, 0)}</b></div></div>\n    <div class="panel"><h3>Boss kills</h3><div class="stats">${MONSTERS.filter(
      (a) => a.boss,
    )
      .map((a) => `<div>${a.icon} ${a.name}</div><b>${fmt(S.kills[a.id] || 0)}</b>`)
      .join("")}</div></div>`
  );
}
function viewSettings() {
  const a = /iphone|ipad|ipod/i.test(navigator.userAgent),
    e = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return (
    subHead("⚙️ Settings & save") +
    `<div class="panel"><h3>🔊 Sound</h3>\n      <label class="toggle"><input type="checkbox" data-act="set-sound" ${S.settings.sound ? "checked" : ""}> Sound effects</label>\n      <label class="toggle">Volume <input id="volume" type="range" min="0" max="1" step="0.05" value="${S.settings.volume ?? 0.6}"></label>\n      <label class="toggle"><input type="checkbox" data-act="vibrate" ${S.settings.vibrate ? "checked" : ""}> Vibrate on rare drops</label>\n      <label class="toggle"><input type="checkbox" data-act="set-autolock" ${S.settings.autoLock ? "checked" : ""}> Auto-lock rare items when you first get them</label></div>\n    ${e ? "" : `<div class="panel glow"><h3>📲 Install as an app</h3>${deferredInstall ? '<button class="btn big" data-act="install">Install Clickscape</button>' : a ? "<p>In Safari tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</p>" : "<p>Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>"}</div>`}\n    <div class="panel"><h3>💾 Save</h3><p class="muted small">Your game autosaves on this device. Export a backup code to move it to another phone.</p>\n      <div class="chips"><button class="chip" data-act="export">Export save</button><button class="chip" data-act="import">Import save</button><button class="chip" data-act="savenow">Save now</button></div>\n      <button class="btn danger" data-act="wipe">Delete save &amp; restart</button></div>`
  );
}
function viewHelp() {
  return (
    subHead("❓ How to play") +
    `<div class="panel small help">\n    <p>⛏️ <b>Tap</b> a skill's stage to gather or craft. Every skill has a 📖 <b>Guide</b> showing what unlocks at each level and where items come from.</p>\n    <p>👷 <b>Hire workers</b>. They keep producing while the app is closed (8h cap, upgradable). Agility and graceful make all of them faster.</p>\n    <p>⭐ Buy <b>Upgrades</b>, catch wandering 🧞 random events, complete 📅 <b>challenges</b> and 🏆 <b>achievements</b> for permanent bonuses.</p>\n    <p>⚔️ Fight with <b>melee, ranged or magic</b>: your weapon decides. Bows need arrows (Fletching), staves cast spells. Set up food and up to 3 potions to auto-use.</p>\n    <p>🧪 <b>Herblore</b>: herb + secondary + vial of water. Grow herbs, buy vials and eyes of newt, and loot the rest.</p>\n    <p>🧵 <b>Crafting</b>: tan cowhide, cut gems, make jewellery, dragonhide and mystic robes (silk from the silk stall).</p>\n    <p>🦹 <b>Thieving</b> and 🏃 <b>Agility</b>: steal for coins, seeds and clues; run rooftops (tap in the green zone) for marks of grace.</p>\n    <p>💀 <b>Slayer</b> tasks, ⚔️ <b>God Wars</b> kill count, ⚱️ <b>Barrows</b> runs and 👑 bosses all feed your 📒 <b>collection log</b>.</p>\n    <p>📜 <b>Clue scrolls</b> drop everywhere: solve riddles, kill a monster or gather something, then open the casket.</p>\n    <p>📈 The <b>Grand Exchange</b> drifts every 10 minutes: buy low, sell high.</p>\n    <p>🌀 <b>Ascend</b> (needs total level ${ascReqTotal()}, rising each time) for Ancient Runes, essence perks, ascension loot and higher level caps. The 🌌 Rift opens after your first ascension.</p><p>🏠 Spend coins on your <b>house</b>, the wishing well and guild investments.</p><p> Pets, logs, achievements and museum bonuses are kept.</p>\n    <p class="muted">A fan-made idle game inspired by classic MMO skilling. Not affiliated with any game company.</p></div>`
  );
}
function openLampPicker() {
  openModal(
    `<h2>🪔 Rub the lamp</h2><p class="muted small">Choose a skill to gain experience in.</p><div class="lamp-grid">${SKILL_ORDER.map((a) => `<button class="btn" data-act="lamp" data-id="${a}">${SKILLS[a].icon}<small>${SKILLS[a].name} ${LV[a]}</small></button>`).join("")}</div>`,
  );
}
function openStarShop() {
  openModal(
    `<h2>🌠 Star shop</h2><p>You have <b class="y">${fmt(have("oldstardust"))}</b> stardust.</p><div class="list">${STAR_SHOP.map(([a, e]) => `<div class="upg"><div class="upg-icon">${itemIcon(a)}</div><div class="upg-main"><b>${ITEMS[a].name}</b><small>${e} stardust${ITEMS[a].starRing ? " · +10% Mining speed when worn" : ""}</small></div>\n    <button class="btn ${have("oldstardust") < e ? "poor" : ""}" data-act="star-buy" data-id="${a}">Buy</button></div>`).join("")}</div>`,
  );
}
Object.assign(VIEWS, {
  skills: viewSkills,
  skill: viewSkill,
  combat: viewCombat,
  bank: viewBank,
  shop: viewShop,
  menu: viewMenu,
  ge: viewGE,
  challenges: viewChallenges,
  achievements: viewAchievements,
  clog: viewClog,
  clue: viewClue,
  character: viewCharacter,
  season: viewSeason,
  pets: viewPets,
  stats: viewStats,
  settings: viewSettings,
  help: viewHelp,
});
const baseSig = viewSig;
function postRender() {
  if (
    ($$("#nav button").forEach((a) =>
      a.classList.toggle(
        "on",
        a.dataset.nav === UI.view ||
          ("skill" === UI.view && "skills" === a.dataset.nav) ||
          (HUB_VIEWS.includes(UI.view) && "menu" === a.dataset.nav) ||
          ("ge" === UI.view && "shop" === a.dataset.nav),
      ),
    ),
    $("#agi-cursor"))
  ) {
    const a = $("#agi-zone"),
      e = $("#agi-perfect");
    ((a.style.left = 100 * (AGI.zone - AGI.w) + "%"),
      (a.style.width = 200 * AGI.w + "%"),
      (e.style.left = 100 * (AGI.zone - AGI.pw) + "%"),
      (e.style.width = 200 * AGI.pw + "%"),
      requestAnimationFrame(agiAnim));
  }
}
function liveExtra() {
  $$("[data-live2]").forEach((a) => {
    const e = a.dataset.live2;
    ("star" === e && S.star && (a.textContent = "⏳ " + fmtTime((S.star.until - now()) / 1e3) + " left"),
      "oldstardust" === e && S.star && (a.textContent = S.star.dust),
      "ge" === e && (a.textContent = fmtTime(Math.max(0, GE_STEP - (now() - (S.ge.t || now()))) / 1e3)));
  });
}
function liveCombatExtra(a) {
  a.live.forEach((a) => {
    if ("boosts" === a.dataset.live) {
      const e = boostsText();
      a._t !== e && ((a.innerHTML = e), (a._t = e));
    }
  });
}
function boot3() {
  (boot(),
    S.star && syncStarAction(),
    ensureChallenges(),
    setTimeout(checkAchievements, 1500),
    setInterval(() => {
      (ensureChallenges(), checkAchievements());
    }, 5e3),
    renderFeed());
}
((viewSig = function () {
  const a = UI.view;
  return "bank" === a
    ? Object.keys(S.bank).join() + JSON.stringify(S.equip) + UI.bankFilter + JSON.stringify(S.locked) + JSON.stringify(S.cosmetic)
    : "skill" === a
      ? baseSig() +
        (S.star ? S.star.tier + "|" + S.target.mine : "") +
        have("mark_of_grace") +
        ("thieving" === UI.skill ? ROGUE.map((a) => (S.clog[a[0]] ? 1 : 0)).join("") : "")
      : "combat" === a
        ? baseSig() +
          JSON.stringify(S.combat.pots) +
          S.combat.ammo +
          Object.keys(S.bank)
            .filter((a) => ITEMS[a].potion || ITEMS[a].ammo)
            .join() +
          S.crypt.killed.join() +
          M.set
        : "skills" === a
          ? baseSig() +
            !!S.star +
            (S.clues.active ? S.clues.active.idx : "-") +
            [...(S.ch.daily || []), ...(S.ch.weekly || [])].map((a) => +a.done + +a.claimed).join("")
          : "ge" === a
            ? UI.geTab + (S.ge.t || 0) + Object.keys(S.bank).length + JSON.stringify(S.ge.watch) + JSON.stringify(S.locked)
            : "menu" === a
              ? [...(S.ch.daily || []), ...(S.ch.weekly || [])].map((a) => +a.done + +a.claimed).join("") +
                Object.keys(S.ach).length +
                Object.keys(S.clog).length +
                !!S.clues.active +
                Object.keys(S.pets).length
              : "challenges" === a
                ? JSON.stringify(S.ch)
                : "achievements" === a
                  ? Object.keys(S.ach).length
                  : "clog" === a
                    ? Object.keys(S.clog).length + UI.clogCat + UI.clogOpen
                    : "clue" === a
                      ? JSON.stringify(S.clues) +
                        Object.keys(CLUE_TIERS)
                          .map((a) => have("clue_" + a))
                          .join()
                      : "character" === a
                        ? JSON.stringify(S.equip) + JSON.stringify(S.cosmetic) + JSON.stringify(S.loadouts)
                        : "season" === a
                          ? Object.keys(S.bank).length + have(activeSeason()?.token)
                          : "pets" === a
                            ? Object.keys(S.pets).length
                            : HUB_VIEWS.includes(a)
                              ? a
                              : baseSig();
}),
  document.addEventListener("input", (a) => {
    const e = a.target;
    if ("bankq" === e.id) {
      UI.bankQ = e.value;
      const a = $("#bankgrid");
      a && ((a.innerHTML = bankTiles()), (LIVE.count = $$("[data-count]", $("#view"))));
    }
    if ("geq" === e.id) {
      UI.geQ = e.value;
      const a = $("#gelist");
      a && ((a.innerHTML = geList()), (LIVE.afford = $$("[data-afford]", $("#view"))));
    }
    "volume" === e.id && ((S.settings.volume = +e.value), SFX.play("coin"));
  }),
  document.addEventListener("click", (a) => {
    if (a.target.closest("[data-nav]")) return;
    const e = a.target.closest("[data-act]");
    if (!e) return;
    const s = e.dataset,
      n = s.id;
    let l = !0;
    switch (s.act) {
      case "guide":
        openGuide(n, s.f || "all");
        break;
      case "moninfo":
        (a.stopPropagation(), openMonsterInfo(n));
        break;
      case "mon-go":
        (closeModal(),
          S.combat.mon !== n && (S.combat.fighting && retreat(), (S.combat.mon = n)),
          go("combat", { area: MONSTER_BY_ID[n].area }),
          startFight());
        break;
      case "info":
        a.target.closest('button[data-act="buy"]') || openItemModal(n);
        break;
      case "hub":
        (closeModal(), "msglog" === n ? openMsgLog() : "ge" === n ? go("ge") : go(n));
        break;
      case "nav-ge":
        go("ge");
        break;
      case "openlog":
        openMsgLog();
        break;
      case "msglog":
        openMsgLog(n);
        break;
      case "chclaim":
        claimChallenge(s.k, +s.i);
        break;
      case "clueans":
        answerRiddle(+s.i);
        break;
      case "clueread":
        readClue(n);
        break;
      case "cluefight": {
        const a = S.clues.active?.steps[S.clues.active.idx];
        if (!a) break;
        (S.combat.fighting && retreat(), (S.combat.mon = a.mon), go("combat", { area: MONSTER_BY_ID[a.mon].area }), startFight());
        break;
      }
      case "cluego": {
        const a = S.clues.active?.steps[S.clues.active.idx];
        if (!a) break;
        const e = ACTIONS[a.act];
        ((S.target[e.st] = e.id), go("skill", { skill: STATIONS[e.st].skill }), (UI.station[STATIONS[e.st].skill] = e.st));
        break;
      }
      case "clogcat":
        ((UI.clogCat = n), (UI.clogOpen = null));
        break;
      case "clogpage":
        UI.clogOpen = UI.clogOpen === n ? null : n;
        break;
      case "lo-save":
        saveLoadout(+s.i);
        break;
      case "lo-equip":
        equipLoadout(+s.i);
        break;
      case "look-set": {
        const a = ITEMS[n];
        ((S.cosmetic[a.slot] = n), closeModal(), toast(`👁️ You now look like you're wearing ${a.name}.`));
        break;
      }
      case "look-clear":
        S.cosmetic = {};
        break;
      case "ge-tab":
        ((UI.geTab = n), (UI.geQ = ""));
        break;
      case "ge-sell":
        (geSell(n, +s.q), UI.modal && closeModal());
        break;
      case "ge-buy":
        geBuy(n, +s.q);
        break;
      case "ge-watch": {
        const a = (S.ge.watch ||= []),
          e = a.indexOf(n);
        e >= 0 ? a.splice(e, 1) : a.push(n);
        const s = $("#gelist");
        s && (s.innerHTML = geList());
        break;
      }
      case "lock":
        (S.locked[n] ? (S.locked[n] = 0) : (S.locked[n] = 1), openItemModal(n));
        break;
      case "drink":
        (drinkPotion(n), have(n) ? openItemModal(n) : closeModal());
        break;
      case "potset": {
        const a = (S.combat.pots ||= [null, null, null]),
          e = a.indexOf(n);
        if (e >= 0) a[e] = null;
        else {
          const e = a.indexOf(null);
          e < 0 ? toast("You can set up 3 potions at most. Tap one to remove it.", "warn") : (a[e] = n);
        }
        UI.force = !0;
        break;
      }
      case "ammo":
        ((S.combat.ammo = n), recalc(), (UI.force = !0));
        break;
      case "crypt-run": {
        const a = BARROWS.find((a) => !S.crypt.killed.includes(a.id)) || BARROWS[0];
        (S.combat.fighting && retreat(), (S.combat.mon = "crypt_" + a.id), startFight(), (UI.force = !0));
        break;
      }
      case "grace": {
        const a = GRACEFUL.find((a) => a[0] === n);
        if (have("mark_of_grace") < a[4]) {
          toast("Not enough marks of grace.", "warn");
          break;
        }
        (remove("mark_of_grace", a[4]), add(n, 1), toast(`✨ You buy the ${ITEMS[n].name}.`, "rare"), SFX.play("coin"));
        break;
      }
      case "starmine":
        starActive() &&
          LV.mining >= 10 * S.star.tier &&
          ("m_star" !== S.target.mine && (S.prevMine = S.target.mine), (S.target.mine = "m_star"), (S.prog.mine = 0));
        break;
      case "starshop":
        openStarShop();
        break;
      case "star-buy": {
        const a = STAR_SHOP.find((a) => a[0] === n)[1];
        if (have("oldstardust") < a) {
          toast("Not enough stardust.", "warn");
          break;
        }
        (remove("oldstardust", a), add(n, 1), toast(`🌠 You buy a ${ITEMS[n].name}.`, "rare"), openStarShop());
        break;
      }
      case "season-buy": {
        const a = activeSeason(),
          e = a?.shop.find((a) => a[0] === n)?.[1];
        if (!e || have(a.token) < e) {
          toast(`Not enough ${ITEMS[a?.token]?.name.toLowerCase() || "tokens"}s.`, "warn");
          break;
        }
        (remove(a.token, e), add(n, 1), logItem(n, 1), toast(`${a.icon} You get a ${ITEMS[n].name}!`, "rare"), SFX.play("rare"));
        break;
      }
      case "lamp":
        (useLamp(n), closeModal());
        break;
      case "set-sound":
        ((S.settings.sound = e.checked), e.checked && (SFX.unlock(), SFX.play("level")));
        break;
      case "set-autolock":
        S.settings.autoLock = e.checked;
        break;
      default:
        l = !1;
    }
    l && (render(), liveUpdate());
  }));
//# sourceURL=ui3.js
