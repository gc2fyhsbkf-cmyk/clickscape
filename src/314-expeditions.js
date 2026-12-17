const EXP = {
    rate: 0.7,
    lens: [
      [0.5, "30 min"],
      [2, "2 h"],
      [6, "6 h"],
      [12, "12 h"],
    ],
    simSecs: 600,
    regions: ["farm", "wood", "hills", "waste"],
  },
  expS = () => {
    const e = (S.exp ||= {});
    return ((e.prog ||= {}), (e.slots ||= 1), e);
  },
  expAway = () => {
    const o = expS().on;
    return o && !o.done ? o : null;
  };
function expMons(reg) {
  try {
    return regMons(reg).filter((m) => m && !m.boss && !m.retired && !canFight(m));
  } catch (e) {
    return [];
  }
}
function expSim(mon, secs = EXP.simSecs) {
  const snap = JSON.stringify(S),
    wasOff = OFF,
    toastWas = window.toast,
    out = { xp: {}, items: {}, coins: 0, kills: 0, deaths: 0 };
  try {
    ((OFF = !0), (window.toast = () => {}));
    const x0 = { ...S.xp },
      b0 = { ...S.bank },
      c0 = S.coins;
    ((S.combat.mon = mon), (S.combat.hp = maxHp()), startFight(mon));
    for (let t = 0; t < secs; t += 0.2) {
      const was = S.combat.mhp;
      if (
        (combatTick(0.2),
        was > 0 && S.combat.mhp <= 0 && out.kills++,
        !S.combat.fighting && (out.deaths++, (S.combat.hp = maxHp()), (S.combat.mon = mon), !startFight(mon)))
      )
        break;
    }
    const k = 3600 / secs;
    for (const s in S.xp) {
      const d = (S.xp[s] || 0) - (x0[s] || 0);
      d > 0 && (out.xp[s] = d * k);
    }
    for (const id of new Set([...Object.keys(S.bank), ...Object.keys(b0)])) {
      const d = (S.bank[id] || 0) - (b0[id] || 0);
      d && (out.items[id] = d * k);
    }
    ((out.coins = (S.coins - c0) * k), (out.kills *= k), (out.deaths *= k));
  } catch (e) {
    console.warn("expSim", e);
  } finally {
    ((S = JSON.parse(snap)), (OFF = wasOff), (window.toast = toastWas));
    try {
      (refreshLevels(), recalc());
    } catch (e) {}
  }
  return out;
}
let EXP_PLAN = { reg: "", mon: "", len: 2, sim: null };
function expPlanSim() {
  const P = EXP_PLAN;
  P.mon ? (P.sim = expSim(P.mon)) : (P.sim = null);
}
const expFood = (r) =>
    Object.entries(r.items)
      .filter(([id, d]) => d < 0 && ITEMS[id]?.heal > 0)
      .reduce((s, [, d]) => s - d, 0),
  expAmmo = (r) =>
    Object.entries(r.items)
      .filter(([id, d]) => d < 0 && !(ITEMS[id]?.heal > 0))
      .reduce((s, [, d]) => s - d, 0);
function expLasts(r) {
  let h = 1 / 0;
  for (const [id, d] of Object.entries(r.items)) d < 0 && (h = Math.min(h, have(id) / (-d * EXP.rate)));
  return h;
}
function expDepart() {
  const P = EXP_PLAN,
    e = expS();
  if (!P.sim || expAway()) return;
  const now = Date.now(),
    dur = 36e5 * P.len;
  e.on = { reg: P.reg, mon: P.mon, start: now, end: now + dur, len: P.len, rates: P.sim, done: !1 };
  try {
    S.combat.fighting && retreat();
  } catch (x) {}
  try {
    toast(`🗺️ Your fighter set off for ${REG_BY_ID[P.reg]?.name} (${EXP.lens.find((x) => x[0] === P.len)?.[1]}).`, "good", 4e3);
  } catch (x) {}
  (closeModal(), (UI.force = !0), render());
}
function expReturn() {
  const e = expS(),
    o = e.on;
  if (!o) return;
  const now = Date.now(),
    h0 = Math.max(0, (Math.min(now, o.end) - o.start) / 36e5),
    r = o.rates,
    h = Math.min(h0, expLasts(r)),
    k = h * EXP.rate,
    lines = [],
    got = {},
    evN = Math.floor(2 * h);
  let xpK = 1,
    foodK = 1,
    bonusCoins = 0,
    cards = 0;
  const ev = { ambush: 0, camp: 0, cache: 0, elite: 0 };
  for (let i = 0; i < evN; i++) {
    const x = rnd();
    x < 0.3
      ? (ev.ambush++, (xpK += 0.02))
      : x < 0.6
        ? (ev.camp++, (foodK -= 0.02))
        : x < 0.9
          ? (ev.cache++, (bonusCoins += Math.round(0.25 * Math.max(50, r.coins))))
          : (ev.elite++, rnd() < 0.35 && cards++);
  }
  foodK = Math.max(0.6, foodK);
  for (const [s, d] of Object.entries(r.xp)) S.xp[s] = (S.xp[s] || 0) + d * k * xpK;
  for (const [id, d] of Object.entries(r.items)) {
    if (!ITEMS[id]) continue;
    let q = d * k * (d < 0 && ITEMS[id].heal > 0 ? foodK : 1);
    ((q = q > 0 ? Math.floor(q) + (rnd() < q % 1 ? 1 : 0) : -Math.min(have(id), Math.ceil(-q))),
      q > 0 ? (add(id, q), (got[id] = q)) : q < 0 && remove(id, -q));
  }
  const coins = Math.round(r.coins * k) + bonusCoins;
  (coins > 0 && gainCoins(coins), cards && add("xp_lamp", cards));
  const kills = Math.round(r.kills * k);
  try {
    const mk = ((S.lifetime ||= {}).mk ||= {});
    mk[o.mon] = (mk[o.mon] || 0) + kills;
  } catch (x) {}
  ((e.prog[o.reg] = Math.min(100, (e.prog[o.reg] || 0) + 4 * h)),
    e.prog[o.reg] >= 100 &&
      !e[`full_${o.reg}`] &&
      ((e[`full_${o.reg}`] = 1),
      (e.slots = Math.min(3, e.slots + 1)),
      lines.push(`🗺️ ${REG_BY_ID[o.reg]?.name} fully explored: +1 expedition slot`)));
  const xpTot = Math.round(Object.values(r.xp).reduce((s, d) => s + d, 0) * k * xpK);
  ((e.last = {
    got: got,
    reg: o.reg,
    mon: o.mon,
    h: +h.toFixed(2),
    cut: h < h0 - 0.01,
    kills: kills,
    xp: xpTot,
    coins: coins,
    ev: ev,
    cards: cards,
    lines: lines,
  }),
    (e.on = null));
  try {
    (refreshLevels(), recalc());
  } catch (x) {}
  try {
    const g = garS();
    g.raid || (g.next = g.t + GAR.warn);
  } catch (x) {}
  ((UI.force = !0), expResultModal());
}
function expResultModal() {
  const L = expS().last;
  if (!L) return;
  const m = MONSTER_BY_ID[L.mon];
  openModal(
    `<div class="item-modal exp-m"><h2>🗺️ Back from ${REG_BY_ID[L.reg]?.name || L.reg}</h2>\n    <p><b>${L.h} h</b> of fighting ${m?.name || L.mon}${L.cut ? ' <span class="warn">(supplies ran out, came home early)</span>' : ""}</p>\n    <p>⚔️ ${fmt(L.kills)} kills · ✨ ${fmt(L.xp)} combat XP · 🪙${fmt(L.coins)}${L.cards ? ` · 🃏 ${L.cards} Chance Card${L.cards > 1 ? "s" : ""}` : ""}</p>\n    ${
      Object.keys(L.got || {}).length
        ? `<p class="small">${Object.entries(L.got)
            .sort((a, b) => (ITEMS[b[0]].value || 0) * b[1] - (ITEMS[a[0]].value || 0) * a[1])
            .slice(0, 8)
            .map(([id, q]) => `${itemIcon(id)} ${fmt(q)} ${ITEMS[id].name}`)
            .join(" · ")}</p>`
        : ""
    }\n    <p class="small muted">Events: ${L.ev.ambush} ambushes (+2% XP each) · ${L.ev.camp} camps (−2% food each) · ${L.ev.cache} caches (coins) · ${L.ev.elite} elites${L.cards ? " (one dropped a Chance Card)" : ""}</p>\n    ${L.lines.map((x) => `<p><b>${x}</b></p>`).join("")}<p class="small">Loot is in your bank. 🏰 A raid is on its way: the garrison will be tested soon.</p>\n    <button class="btn" data-act="xpd-close">Collect</button></div>`,
  );
}
function expModal() {
  const e = expS(),
    o = expAway();
  if (o) {
    const left = Math.max(0, o.end - Date.now()),
      m = MONSTER_BY_ID[o.mon];
    return openModal(
      `<div class="item-modal exp-m"><h2>🗺️ Expedition: ${REG_BY_ID[o.reg]?.name}</h2><p>Fighting <b>${m?.name}</b> · ${left ? `back in <b>${fmtTime(Math.ceil(left / 1e3))}</b>` : "<b>home now</b>"}</p>\n      <div class="exp-bar"><i style="width:${Math.min(100, ((Date.now() - o.start) / (o.end - o.start)) * 100)}%"></i></div>\n      <p class="small muted">Expected per hour: ${fmt(Math.round(o.rates.kills * EXP.rate))} kills · ${fmt(Math.round(Object.values(o.rates.xp).reduce((s, d) => s + d, 0) * EXP.rate))} XP. Recall early and you keep what was earned so far.</p>\n      <button class="btn" data-act="xpd-back">${left ? "Recall now" : "Welcome them home"}</button></div>`,
    );
  }
  const P = EXP_PLAN,
    regs = EXP.regions.filter((r) => REG_BY_ID[r] && expMons(r).length);
  regs.includes(P.reg) || ((P.reg = regs.at(-1) || ""), (P.mon = ""));
  const mons = P.reg ? expMons(P.reg) : [];
  (mons.some((m) => m.id === P.mon) || ((P.mon = mons.at(-1)?.id || ""), (P.sim = null)), P.mon && !P.sim && expPlanSim());
  const r = P.sim,
    last = r ? expLasts(r) : 0,
    per = r
      ? `<div class="exp-est"><b>Per hour (70% of fighting it yourself)</b>\n      <span>⚔️ ${fmt(Math.round(r.kills * EXP.rate))} kills · ✨ ${fmt(Math.round(Object.values(r.xp).reduce((s, d) => s + d, 0) * EXP.rate))} XP · 🪙${fmt(Math.round(r.coins * EXP.rate))}</span>\n      <span>🍖 ${fmt(Math.round(expFood(r) * EXP.rate))} food · 🏹 ${fmt(Math.round(expAmmo(r) * EXP.rate))} ammo/scrolls${r.deaths ? ` · <span class="warn">💀 ${fmt(Math.round(r.deaths))} deaths/h: too strong for you</span>` : ""}</span>\n      <span>Supplies last: <b>${last === 1 / 0 ? "the whole trip" : fmtTime(Math.floor(3600 * last))}</b></span></div>`
      : '<p class="muted">Pick a monster to see the estimate.</p>';
  openModal(
    `<div class="item-modal exp-m"><h2>🗺️ Plan an expedition</h2>\n    <p class="muted small">Uses the set you're wearing (${kitActive?.() || "melee"}), your food and your arrows or glyphstones. Every 30 minutes something happens on the road: an ambush, a camp, a cache or an elite. Region progress: ${regs.map((x) => `${REG_BY_ID[x].icon} ${Math.floor(e.prog[x] || 0)}%`).join(" · ")}</p>\n    <div class="exp-pick"><label>Region<select data-xpd="reg">${regs.map((x) => `<option value="${x}" ${x === P.reg ? "selected" : ""}>${REG_BY_ID[x].icon} ${REG_BY_ID[x].name}</option>`).join("")}</select></label>\n    <label>Monster<select data-xpd="mon">${mons.map((m) => `<option value="${m.id}" ${m.id === P.mon ? "selected" : ""}>${m.name} (lvl ${m.lvl})</option>`).join("")}</select></label></div>\n    <div class="exp-lens">${EXP.lens.map(([h, n]) => `<button class="btn small ${P.len === h ? "" : "ghost"}" data-act="xpd-len" data-n="${h}">${n}</button>`).join("")}</div>\n    ${per}\n    <button class="btn" data-act="xpd-go" ${r && !r.deaths && r.kills > 0 ? "" : "disabled"}>Set off</button></div>`,
  );
}
(document.addEventListener(
  "change",
  (ev) => {
    const s = ev.target.closest?.("[data-xpd]");
    s && ((EXP_PLAN[s.dataset.xpd] = s.value), "reg" === s.dataset.xpd && (EXP_PLAN.mon = ""), (EXP_PLAN.sim = null), expModal());
  },
  !0,
),
  document.addEventListener(
    "click",
    (ev) => {
      const b = ev.target.closest?.('[data-act^="xpd-"]');
      if (!b) return;
      ev.stopImmediatePropagation();
      const a = b.dataset.act;
      return "xpd-open" === a
        ? expModal()
        : "xpd-len" === a
          ? ((EXP_PLAN.len = +b.dataset.n), expModal())
          : "xpd-go" === a
            ? expDepart()
            : "xpd-back" === a
              ? expReturn()
              : void ("xpd-close" === a && (closeModal(), render()));
    },
    !0,
  ),
  (startFight = ((o) =>
    function () {
      if (expAway() && !OFF) {
        try {
          toast("🗺️ Your fighter is away on an expedition. Recall them from the Combat tab.", "warn");
        } catch (e) {}
        return !1;
      }
      return o.apply(this, arguments);
    })(startFight)),
  (VIEWS.combat = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const x = expAway();
        return (
          (x
            ? `<button class="exp-card on" data-act="xpd-open">🗺️ <b>On expedition: ${REG_BY_ID[x.reg]?.name}</b><small>${Date.now() >= x.end ? "Home now: tap to collect" : `back in ${fmtTime(Math.ceil((x.end - Date.now()) / 1e3))}`}</small></button>`
            : '<button class="exp-card" data-act="xpd-open">🗺️ <b>Expeditions</b><small>Send your fighter away for 30 min to 12 h</small></button>') +
          h
        );
      } catch (e) {
        return h;
      }
    })(VIEWS.combat)),
  setInterval(() => {
    try {
      const x = expAway();
      x &&
        Date.now() >= x.end &&
        !x.told &&
        ((x.told = 1), toast("🗺️ Your fighter is home from the expedition. Open Combat to collect.", "rare", 6e3), (UI.force = !0));
    } catch (e) {}
  }, 5e3));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".exp-card{display:flex;flex-direction:column;align-items:flex-start;width:100%;margin-bottom:8px;padding:10px 12px;border-radius:10px;border:1px solid #6bb3d6;background:linear-gradient(90deg,rgba(107,179,214,.22),rgba(107,179,214,.05));color:#e2f4ff;font:inherit;text-align:left;cursor:pointer}.exp-card small{color:#a9d4ea}.exp-card.on{animation:chFlash 2.4s ease infinite}\n.exp-m .exp-pick{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.exp-m label{display:flex;flex-direction:column;gap:2px;font-size:.78rem}.exp-m select{font:inherit;padding:6px;border-radius:8px;background:#141a26;color:inherit;border:1px solid #39445c;min-width:0}\n.exp-lens{display:flex;gap:6px;justify-content:center;margin:6px 0}.exp-est{display:flex;flex-direction:column;gap:3px;margin:8px 0;padding:8px;border-radius:10px;background:rgba(255,255,255,.05);text-align:left;font-size:.85rem}.exp-m .warn{color:#ffb35a}\n.exp-bar{height:10px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;margin:8px 0}.exp-bar i{display:block;height:100%;background:#6bb3d6}"),
    document.head.appendChild(s));
}
//# sourceURL=expeditions.js
