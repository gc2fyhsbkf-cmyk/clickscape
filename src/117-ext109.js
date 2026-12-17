"use strict";
for (const e of UPGRADES) ((e.cost = Math.round(e.cost * ("golden_gloves" === e.id ? 20 : 10))), null != e.base && (e.base = e.cost));
for (const [e, s] of [
  ["trainer1", "Battle Drills I"],
  ["trainer2", "Battle Drills II"],
  ["trainer3", "Battle Drills III"],
]) {
  const t = UPGRADE_BY_ID?.[e] || UPGRADES.find((s) => s.id === e);
  t && ((t.name = s), (t.icon = "⏱️"));
}
const OH_XP = 5e6,
  OH_COST = 5e6,
  ohOn = (e) => !!S.oldhand?.[e];
function ohPanel(e) {
  if (!skActs(e).length || COMBAT_SKILLS.includes(e)) return "";
  if (ohOn(e)) return 0 === rankOf(e) ? `<div class="panel small">📜 <b>Old hand</b> · ★0 ${SKILLS[e].name} things give ×3 XP</div>` : "";
  if (rankOf(e) > 0 || (S.xp[e] || 0) < 1e6) return "";
  const s = (S.xp[e] || 0) >= OH_XP;
  return `<div class="panel small row-between"><div>📜 <b>Old hand</b> <small class="muted">· ★0 ${SKILLS[e].name} things give ×3 XP (until you ascend it)${s ? "" : ` · needs ${fmt(OH_XP)} ${SKILLS[e].name} XP (${fmt(S.xp[e] || 0)})`}</small></div><button class="btn small ${s && S.coins >= 5e6 ? "" : "disabled"}" data-act="oh-buy" data-id="${e}">🪙${fmt(5e6)}</button></div>`;
}
((doYield = ((e) =>
  function (s, t, a, n = 1) {
    const i = STATIONS[s]?.skill;
    return e.call(this, s, t, a, i && ohOn(i) && 0 === t?._s && 0 === rankOf(i) ? 3 * n : n);
  })(doYield)),
  (skCost = ((e) =>
    function (s) {
      const t = e(s),
        a = tcount(),
        n = 1 - 0.03 * (S.sperks?.thrift || 0);
      if (a >= 2 && 1 === t.items.length) {
        const [e, a] = t.items[0],
          n = skActs(s)
            .filter(([, t]) => t.lvl <= LV[s] && t.out && !t.out[e])
            .sort((e, s) => s[1].lvl - e[1].lvl),
          i = n[0]?.[1],
          o = i && Object.keys(i.out).find((e) => ITEMS[e]);
        o && t.items.push([o, Math.max(10, Math.round((0.5 * a * (ITEMS[e].value || 1)) / Math.max(1, ITEMS[o].value || 1)))]);
      }
      return (n < 1 && ((t.items = t.items.map(([e, s]) => [e, Math.max(1, Math.ceil(s * n))])), (t.coins = Math.round(t.coins * n))), t);
    })(skCost)));
const SP_EVERY = 3,
  SPERKS = [
    { id: "hands", icon: "👆", name: "Steady hands", max: 20, desc: (e) => `+${3 * e}% tap power` },
    { id: "crews", icon: "👷", name: "Diligent crews", max: 20, desc: (e) => `+${3 * e}% worker speed` },
    { id: "study", icon: "📘", name: "Quick study", max: 20, desc: (e) => `+${2 * e}% XP in every skill` },
    { id: "muscle", icon: "💪", name: "Muscle memory", max: 15, desc: (e) => `Ascending a skill keeps ${2 * e}% of its levels` },
    { id: "thrift", icon: "🧾", name: "Frugal tributes", max: 10, desc: (e) => `Ascension tributes −${3 * e}%` },
    { id: "luck", icon: "🍀", name: "Keen eye", max: 15, desc: (e) => `Rare finds ×${(1 + 0.03 * e).toFixed(2)}` },
    { id: "might", icon: "⚔️", name: "Battle-hardened", max: 15, desc: (e) => `+${3 * e}% combat damage` },
    { id: "rest", icon: "🛏️", name: "Well rested", max: 8, desc: (e) => `+${e}h offline time` },
    { id: "trade", icon: "⚖️", name: "Haggler", max: 15, desc: (e) => `+${3 * e}% coins from selling` },
  ],
  SPB = (e) => SPERKS.find((s) => s.id === e),
  spL = (e) => S.sperks?.[e] || 0,
  spEarned = () => Math.floor((S.skAsc || 0) / 3),
  spPending = () => Math.max(0, spEarned() - (S.spUsed || 0)),
  spNextIn = () => 3 - ((S.skAsc || 0) % 3);
function spRoll() {
  const e = shuffle(SPERKS.filter((e) => spL(e.id) < e.max));
  ((S.spOffer = e.slice(0, edictOn("mastery") ? 4 : 3).map((e) => e.id)), S.spOffer.length || (S.spOffer = null));
}
function spPick(e) {
  if (!spPending() || !S.spOffer?.includes(e)) return;
  const s = SPB(e);
  (((S.sperks ||= {})[e] = spL(e) + 1),
    (S.spUsed = (S.spUsed || 0) + 1),
    (S.spOffer = null),
    spPending() && spRoll(),
    recalc(),
    OFF || (toast(`${s.icon} <b>${s.name}</b> ${spL(e)}: ${s.desc(spL(e))}`, "pet", 4e3), SFX.play("ach")));
}
function spSync() {
  if (S?.asc && (spPending() && !S.spOffer && spRoll(), spPending() && S.trans?.perks?.autoasc && !1 !== S.auto?.asc)) {
    let e = 0;
    for (; spPending() && S.spOffer && e++ < 20;) spPick(S.spOffer[0]);
  }
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.asc)) return;
    const s = 1 + 0.03 * spL("hands"),
      t = 1 + 0.03 * spL("crews");
    for (const e of STATION_ORDER) (null != M.tap?.[e] && (M.tap[e] *= s), null != M.rate?.[e] && (M.rate[e] *= t));
    ((M.xp *= 1 + 0.02 * spL("study")),
      (M.luck *= 1 + 0.03 * spL("luck")),
      (M.dmg *= 1 + 0.03 * spL("might")),
      (M.sell *= 1 + 0.03 * spL("trade")));
    for (const e in S.paused || {}) S.paused[e] && null != M.rate?.[e] && (M.rate[e] = 0);
  })(recalc4)),
  (offlineHours = ((e) =>
    function () {
      return e() + spL("rest");
    })(offlineHours)),
  (rollAscOffer = function () {
    ((S.ascOffer = null), (S.ascPicks = 0));
  }),
  (skAscend = ((e) =>
    function (s, t) {
      const a = e(s, t);
      return (a && spSync(), a);
    })(skAscend)),
  (transcend2 = ((e) =>
    function () {
      const s = tcount(),
        t = { ...(S.sperks || {}) };
      if ((e.apply(this, arguments), tcount() > s)) {
        const e = [0, 0.25, 0.5, 1][tperk("memory") || 0],
          s = {};
        for (const [a, n] of Object.entries(t)) {
          const t = Math.floor(n * e);
          t && (s[a] = t);
        }
        ((S.sperks = s), (S.spUsed = 0), (S.skAsc = 0), (S.spOffer = null), (S.oldhand = {}), recalc());
      }
    })(transcend2)),
  (UNLOCKS.academy = 0),
  (academyTick = function () {}));
{
  const e = S?.academy;
  if (e?.t && Object.values(e.t).some((e) => e > 0)) {
    let s = 0;
    for (const t of Object.values(e.t)) s += (300 * (Math.pow(1.17, t) - 1)) / 0.17;
    ((S.coins += Math.round(s / 2)), (e.t = {}));
  }
}
const DUMMY_SK = [],
  dummyLeft = () => 0;
VIEWS.academy = function () {
  return "";
};
const dummySummary = () => ("function" == typeof tcSummary ? tcSummary() : ""),
  dummyTile = () => ("function" == typeof tcTile ? tcTile() : "");
((VIEWS.menu = ((e) =>
  function () {
    return e()
      .replace(
        /(data-id="ascension">[\s\S]*?<small>)[^<]*(<\/small>)/,
        (e, s, t) => `${s}★ ${totalRanks()} stars · ☀️ ${fmt(S.asc.points || 0)} sigils${t}`,
      )
      .replace(/Unlocks after your first ascension/g, "Unlocks at star milestone 1 (15★)")
      .replace(
        /<button class="hub-tile[^"]*" (?:disabled )?(?:data-act="hub" data-id="academy")?[^>]*>(?:(?!<\/button>)[\s\S])*?(?:Combat academy|Training dummies)[\s\S]*?<\/button>/,
        dummyTile(),
      );
  })(VIEWS.menu)),
  (VIEWS.combat = ((e) =>
    function () {
      return e().replace(
        /<div class="panel row-between(?: locked-feature)?"><div><b>🎓 (?:Combat academy|Training dummies)<\/b>[\s\S]*?<\/button><\/div>/,
        `<div class="panel row-between"><div><b>⛺ Training camp</b><br><small class="muted">${dummySummary()}</small></div><button class="btn" data-act="tc-open">Open</button></div>`,
      );
    })(VIEWS.combat)),
  (rebrand = ((e) =>
    function (s) {
      return "string" == typeof (s = e(s))
        ? s.replace(/Combat academy/g, "Training camp").replace(/the Combat academy/g, "the Training camp")
        : s;
    })(rebrand)));
const stOut = (e) => new Set(Object.keys(ACTIONS[S.target?.[e]]?.out || {}));
function consumersOf(e) {
  const s = stOut(e);
  return STATION_ORDER.filter(
    (t) =>
      t !== e &&
      STATIONS[t]?.skill !== STATIONS[e]?.skill &&
      (S.workers?.[t] || 0) > 0 &&
      Object.keys(ACTIONS[S.target?.[t]]?.inp || {}).some((e) => s.has(e)),
  );
}
function pauseRow(e) {
  const s = consumersOf(e).concat(
      Object.keys(S.paused || {}).filter(
        (s) =>
          S.paused[s] &&
          s !== e &&
          !consumersOf(e).includes(s) &&
          Object.keys(ACTIONS[S.target?.[s]]?.inp || {}).some((s) => stOut(e).has(s)),
      ),
    ),
    t = S.paused?.[e];
  return s.length || t
    ? `<div class="pause-row">${t ? `<button class="chip on" data-act="pause-st" data-id="${e}">⏸ These workers are paused · resume</button>` : ""}${
        s.length
          ? `<small class="muted">Stations using your ${[
              ...new Set(s.flatMap((s) => Object.keys(ACTIONS[S.target?.[s]]?.inp || {}).filter((s) => stOut(e).has(s)))),
            ]
              .slice(0, 3)
              .map((e) => ITEMS[e]?.name.toLowerCase())
              .join(
                ", ",
              )}:</small>${s.map((e) => `<button class="chip ${S.paused?.[e] ? "on" : ""}" data-act="pause-st" data-id="${e}">${SKILLS[STATIONS[e].skill].icon} ${STATIONS[e].name} ${S.paused?.[e] ? "▶ resume" : "⏸ pause"}</button>`).join("")}`
          : ""
      }</div>`
    : "";
}
const AGR = { y: 0, vy: 0, hs: [], t: 0, score: 0, spawn: 1.2, last: 0, run: !1, flash: 0, frame: 0 };
function agiJump() {
  AGR.y <= 0.01 && ((AGR.vy = 430), SFX.play("click"));
}
function agiLoop(e) {
  const s = document.getElementById("agi-run");
  if (!s) return void (AGR.run = !1);
  const t = Math.min(0.05, AGR.last ? (e - AGR.last) / 1e3 : 0.016);
  AGR.last = e;
  const a = s.clientWidth || 300,
    n = s.clientHeight || 110;
  s.width !== 2 * a && ((s.width = 2 * a), (s.height = 2 * n));
  const i = s.getContext("2d");
  i.setTransform(2, 0, 0, 2, 0, 0);
  const o = ACTIONS[S.target.rooftop_course],
    r = 150 + 1.6 * (o?.lvl || 1) + Math.min(120, 2 * AGR.score);
  ((AGR.vy -= 1300 * t),
    (AGR.y = Math.max(0, AGR.y + AGR.vy * t)),
    0 === AGR.y && AGR.vy < 0 && (AGR.vy = 0),
    (AGR.t += t),
    (AGR.spawn -= t),
    (AGR.frame += (t * r) / 30),
    AGR.spawn <= 0 &&
      (AGR.hs.push({ x: a + 10, h: 18 + 12 * Math.random(), done: !1 }), (AGR.spawn = 0.9 + 1.1 * Math.random() * (180 / r))));
  const d = n - 18;
  for (const e of AGR.hs)
    if (
      ((e.x -= r * t),
      !e.done &&
        e.x < 54 &&
        e.x + 8 > 40 &&
        AGR.y < e.h - 2 &&
        ((e.done = !0), (e.hit = !0), (AGR.score = 0), (AGR.flash = 0.35), SFX.play("slip"), floaterOn("#agi-run", "Oof!", "bad")),
      !e.done && e.x + 8 < 40)
    ) {
      ((e.done = !0), AGR.score++, AGR.score > (S.agiHi || 0) && (S.agiHi = AGR.score));
      const s = produce("rooftop_course", 2 * (M.tap.rooftop_course || 1));
      floaterOn("#agi-run", s > 0 ? `+${fmtD(o.xp * s)} xp` : "+1", "good");
    }
  AGR.hs = AGR.hs.filter((e) => e.x > -20);
  const u = i.createLinearGradient(0, 0, 0, n);
  (u.addColorStop(0, AGR.flash > 0 ? "#5a2a2a" : "#2a3a5a"),
    u.addColorStop(1, "#4a5a6a"),
    (i.fillStyle = u),
    i.fillRect(0, 0, a, n),
    (AGR.flash = Math.max(0, AGR.flash - t)),
    (i.fillStyle = "#3a4a3a"));
  for (let e = 0; e < 6; e++) {
    const s = ((((110 * e - AGR.t * r * 0.25) % (a + 220)) + a + 220) % (a + 220)) - 110;
    (i.beginPath(), i.arc(s, d + 10, 55, Math.PI, 0), i.fill());
  }
  ((i.fillStyle = "#5a4a32"), i.fillRect(0, d, a, n - d), (i.fillStyle = "#7a6a4a"));
  for (let e = (-AGR.t * r) % 24; e < a; e += 24) i.fillRect(e, d + 6, 12, 2);
  for (const e of AGR.hs)
    ((i.fillStyle = e.hit ? "#a04040" : "#8a5a2a"),
      i.fillRect(e.x, d - e.h, 3, e.h),
      i.fillRect(e.x + 6, d - e.h, 3, e.h),
      (i.fillStyle = e.hit ? "#e07070" : "#f0e8d0"),
      i.fillRect(e.x - 2, d - e.h, 13, 4));
  const m = d - AGR.y,
    p = AGR.y > 0 ? 0 : 5 * Math.sin(AGR.frame);
  ((i.strokeStyle = "#f0d8b0"),
    (i.lineWidth = 3),
    (i.lineCap = "round"),
    i.beginPath(),
    i.moveTo(47, m - 12),
    i.lineTo(47 + p, m),
    i.moveTo(47, m - 12),
    i.lineTo(47 - p, m),
    i.stroke(),
    (i.fillStyle = "#3a8ad8"),
    i.fillRect(43, m - 26, 9, 15),
    i.beginPath(),
    i.moveTo(47, m - 22),
    i.lineTo(54, m - 16 - p / 2),
    i.moveTo(47, m - 22),
    i.lineTo(40, m - 16 + p / 2),
    i.stroke(),
    (i.fillStyle = "#f0d8b0"),
    i.beginPath(),
    i.arc(48, m - 31, 5, 0, 2 * Math.PI),
    i.fill());
  const f = document.getElementById("agi-sc");
  f && (f.textContent = AGR.score);
  const h = document.getElementById("agi-hi");
  (h && (h.textContent = S.agiHi || 0), requestAnimationFrame(agiLoop));
}
function viewAsc2() {
  const e = totalRanks(),
    s = ranksToTD(),
    t = S.asc.count || 0,
    a = ranksPerLvl(),
    n = Math.max(0, Math.ceil((t + 1) * a - e)),
    i = SKILL_ORDER.filter(skReady),
    o = "function" == typeof shardGain && shardGain() > 0,
    r = SKILL_ORDER.map((e) => {
      const s = rankOf(e),
        t = skReady(e);
      return `<button class="skr-row ${t ? "ready" : ""}" data-act="${t ? "sk-asc" : "skill"}" data-id="${e}"><span class="skr-ic">${SKILLS[e].icon}</span><span class="skr-main"><b>${SKILLS[e].name}</b><span class="skr-bar"><i style="width:${((100 * (LV[e] - 1 + lvFrac(e))) / Math.max(1, MAX_LVL[e] - 1)).toFixed(1)}%"></i></span></span><span class="skr-lv">${s ? `★${s} · ` : ""}${LV[e]}</span><span class="skr-st">${t ? "🌀 Ascend" : ""}</span></button>`;
    }).join(""),
    l =
      spPending() && S.spOffer
        ? `<div class="sp-offer">${S.spOffer
            .map((e) => {
              const s = SPB(e),
                t = spL(e);
              return `<button class="relic" data-act="sp-pick" data-id="${e}"><b>${s.icon} ${s.name} ${t + 1}</b><small>${s.desc(t + 1)}</small></button>`;
            })
            .join("")}</div>`
        : "",
    c = SPERKS.filter((e) => spL(e.id))
      .map((e) => `<span class="chip">${e.icon} ${e.name} ${spL(e.id)} <small class="muted">${e.desc(spL(e.id))}</small></span>`)
      .join(""),
    d = ASC_PERKS.filter((e) => apLvl(e.id) && !isAutoKeep(e.id))
      .map((e) => `${e.icon} ${e.name} ${apLvl(e.id)}`)
      .join(" · "),
    u = "function" == typeof tdOfferPanel ? tdOfferPanel() : "",
    m =
      tcount() >= RUN_TD
        ? ("function" == typeof relicPanel ? relicPanel() : "") + ("function" == typeof chalPanel ? chalPanel() : "")
        : `<div class="panel small muted">🔮 Relics, challenges & omens open at Transcendence ${RUN_TD}.</div>`;
  return (
    subHead("🌀 Ascension") +
    u +
    `\n    <div class="panel skr"><h3>✴️ ${e}/${s} ★ to Transcendence</h3>\n      <div class="voy-bar"><div class="voy-fill" style="width:${Math.min(100, (100 * e) / s)}%"></div></div>\n      <p class="small muted">Ascend a skill at level ${MAX_LVL.mining} to give it a star: it goes back to level 1, climbs ×${RANK_MULT} faster per star and opens its next tier. At <b>${s}★</b> you can Transcend: the level cap rises past 99, new tiers open and stars start again.</p>\n      <p class="small">⭐ <b>Star milestone ${t}</b> · next in ${n}★ <small class="muted">(milestones raise worker caps and open features${t ? "" : ": the first opens the Trading Post"})</small></p>\n      ${o ? '<button class="btn big" data-nav="transcend">✴️ Transcend</button>' : '<button class="btn" data-nav="transcend">✴️ About Transcendence</button>'}\n    </div>\n    <div class="panel"><h3>✨ Star perks <small class="muted">· every 3 skill ascensions, pick one · ${spPending() ? `<b class="y">${spPending()} to pick!</b>` : `next in ${spNextIn()} ascension${spNextIn() > 1 ? "s" : ""}`}</small></h3>\n      ${l}${c ? `<div class="chips">${c}</div>` : '<p class="small muted">Small bonuses that stack until you Transcend.</p>'}\n      ${d ? `<p class="small muted">Kept from the old ascension perks: ${d}</p>` : ""}</div>\n    <div class="panel small"><div class="row-between"><b>☀️ ${fmt(S.asc.points || 0)} sigils</b><small>production ×${fmtD(sigilPow("prod"))} · XP ×${fmtD(sigilPow("xp"))}</small></div><small class="muted">Every skill ascension pays sigils (more at higher stars). They add a little production & XP to everything until you Transcend.</small></div>\n    ${i.length ? `<div class="panel glow">🌀 <b>${i.length} skill${i.length > 1 ? "s" : ""} ready to ascend</b></div>` : ""}\n    <div class="panel skr"><h3>📜 Your skills</h3><div class="skr-list">${r}</div></div>\n    ${m}`
  );
}
((tapStation = ((e) =>
  function (s, t, a) {
    if ("rooftop_course" !== s) return e.apply(this, arguments);
    agiJump();
  })(tapStation)),
  (VIEWS.skill = ((e) =>
    function () {
      let s = e();
      const t = UI.skill,
        a = UI.curStation;
      if (!SKILLS[t]) return s;
      {
        const e = rankOf(t),
          a = kOf(t, e);
        e && a < 0.999 && (s = s.replace(/(Next: )/, `<span class="tease">★${e}: levels need ×${fmtD(1 / a)} XP</span> · $1`));
      }
      "rooftop_course" === a &&
        (s = s.replace(
          /<div class="agi">[\s\S]*?<\/div><div class="stage-sub">[^<]*<\/div>/,
          `<canvas id="agi-run" class="agi-run"></canvas><div class="stage-sub">Tap to jump the hurdles · every hurdle cleared counts towards a lap · score <b id="agi-sc">${AGR.score}</b> · best <b id="agi-hi">${S.agiHi || 0}</b></div>`,
        ));
      const n = document.createElement("template");
      n.innerHTML = s;
      const i = n.content.querySelector(".worker-row");
      if (i && a) {
        const e = pauseRow(a);
        e && i.insertAdjacentHTML("beforeend", e);
      }
      const o = ohPanel(t);
      if (o) {
        const e = n.content.querySelector(".worker-row");
        e && e.insertAdjacentHTML("afterend", o);
      }
      return (
        (s = n.innerHTML),
        "rooftop_course" !== a || AGR.run || ((AGR.run = !0), (AGR.last = 0), setTimeout(() => requestAnimationFrame(agiLoop), 0)),
        s
      );
    })(VIEWS.skill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view
        ? e() + "|p" + JSON.stringify(S.paused || {}) + ohOn(UI.skill) + ((S.xp?.[UI.skill] || 0) >= OH_XP)
        : "academy" === UI.view
          ? "tc" + ("function" == typeof tcSig ? tcSig() : "")
          : "ascension" === UI.view
            ? e() + "|sp" + spPending() + JSON.stringify(S.sperks || {}) + (S.spOffer || []).join()
            : e();
    })(viewSig)),
  (VIEWS.ascension = function () {
    return rebrand(viewAsc2());
  }),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest('[data-act="pause-st"],[data-act="sp-pick"],[data-act="oh-buy"]');
      if (!s) return;
      e.stopImmediatePropagation();
      const t = s.dataset.id;
      ("pause-st" === s.dataset.act
        ? (((S.paused ||= {})[t] = !S.paused[t]),
          S.paused[t] || delete S.paused[t],
          recalc(),
          toast(`${STATIONS[t].name}: ${S.paused?.[t] ? "⏸ workers paused" : "▶ workers back to work"}.`, "rare", 2e3))
        : "sp-pick" === s.dataset.act
          ? spPick(t)
          : "oh-buy" === s.dataset.act &&
            ((S.xp[t] || 0) < OH_XP
              ? toast(`📜 Old hand needs ${fmt(OH_XP)} ${SKILLS[t].name} XP.`, "warn")
              : S.coins < 5e6
                ? toast("You don't have enough coins.", "warn")
                : ((S.coins -= 5e6),
                  ((S.oldhand ||= {})[t] = 1),
                  toast(`📜 Old hand: ★0 ${SKILLS[t].name} things now give ×3 XP.`, "pet", 4e3))),
        (UI.force = !0),
        render());
    },
    !0,
  ));
try {
  spSync();
} catch (e) {}
const css106 = document.createElement("style");
((css106.textContent =
  ".stage .agi-run{display:block;width:100%;height:110px;border-radius:10px;margin:6px 0;grid-column:1/-1 !important;grid-row:auto;position:relative;z-index:1;touch-action:manipulation}.stage .agi-run+.stage-sub{grid-column:1/-1 !important}\n.worker-row:has(.pause-row){flex-wrap:wrap}.pause-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08);flex:0 0 100%;width:100%;order:9}.pause-row .chip{font-size:12px}.pause-row small{width:100%}\n.sp-offer{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:8px 0}"),
  document.head.appendChild(css106));
{
  const T = (e) => TRANS_PERKS.find((s) => s.id === e);
  (T("memory") &&
    ((T("memory").name = "Star memory"), (T("memory").desc = (e) => `Keep ${[0, 25, 50, 100][e]}% of your star perks when you transcend`)),
    T("charter") && ((T("charter").name = "Camp charter"), (T("charter").desc = (e) => `Training camps give ${1 + e}× XP`)),
    T("rift") && (T("rift").desc = (e) => `Rift monsters open ${2 * e} star milestones sooner`),
    EDICT_BY.echo && (EDICT_BY.echo.desc = "Skill ascensions give +50% sigils"),
    EDICT_BY.mastery && (EDICT_BY.mastery.desc = "Star perk offers show 4 cards instead of 3"));
}
((VIEWS.transcend = ((e) =>
  function () {
    let s = e();
    const t = totalRanks(),
      a = ranksToTD(),
      n = transCost(),
      i = shardGain() > 0,
      o = S.coins >= n;
    s = s
      .replace(
        /<div>Ascensions this Transcendence<\/div><b>[^<]*<\/b>/,
        `<div>Stars this Transcendence</div><b>${t} / ${a}</b><div>Offering</div><b class="${o ? "cb-green" : "cb-red"}">🪙${fmt(n)}</b>`,
      )
      .replace(/(<div class="voy-bar"><div class="voy-fill" style="width:)[\d.]+%/, `$1${Math.min(100, (100 * t) / a).toFixed(1)}%`)
      .replace(
        /<button class="btn big[^"]*" data-act="trans2">[^<]*<\/button>/,
        i && o
          ? `<button class="btn big danger" data-act="trans2">Transcend for ${fmt(shardGain())} shards…</button>`
          : `<button class="btn big disabled" data-act="trans2">${i ? `Needs an offering of 🪙${fmt(n)}` : `Needs ${a}★ (you have ${t})`}</button>`,
      )
      .replace(
        "Each ascension past the requirement adds +20% shards.",
        `Every ${fmtD(ranksPerLvl())}★ past ${a}★ adds +20% shards. The offering is half the coins you've earned this Transcendence (at least 🪙5M).`,
      )
      .replace(/levels, items, coins, ascensions, sigils, (essence|ascension perks)/, "levels, stars, items, coins, sigils, star perks")
      .replace(/ascension perks pick themselves/g, "star perks pick themselves")
      .replace(/, guild shares &amp; training grounds|, guild shares & training grounds/g, " & guild shares");
    const r = document.createElement("template");
    r.innerHTML = s;
    const l = r.content.querySelector('[data-act="trans2"]'),
      c = l?.closest(".panel"),
      d = r.content.querySelector(".skill-head");
    return (c && d && d.after(c), r.innerHTML);
  })(VIEWS.transcend)),
  (toast = ((e) =>
    function (s, t, a) {
      return (
        "string" == typeof s &&
          (s = s.replace(
            /You need (\d+) ascensions this Transcendence to transcend \(you have (\d+)\)\./,
            () => `You need ${ranksToTD()}★ this Transcendence to transcend (you have ${totalRanks()}★).`,
          )),
        e.call(this, s, t, a)
      );
    })(toast)));
const TD_OFFER = { base: 25e9, growth: 4 };
((transCostCalc = function () {
  return Math.round(TD_OFFER.base * Math.pow(TD_OFFER.growth, tcount()));
}),
  (VIEWS.transcend = ((e) =>
    function () {
      return e().replace(
        /(<button class="btn big[^"]*" data-act="trans2">[^<]*<\/button>)/,
        `$1<p class="small muted">The offering is a fixed 🪙${fmt(transCost())} for this Transcendence (×${TD_OFFER.growth} each time after).</p>`,
      );
    })(VIEWS.transcend)));
//# sourceURL=ext109.js
