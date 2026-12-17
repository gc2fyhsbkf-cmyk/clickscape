"use strict";
for (const e of TRANS_PERKS)
  if (e.max > 1 && !e.endless && !e.scaled) {
    const t = e.cost;
    ((e.cost = (e) => Math.round(t(e) * Math.pow(2, e))), (e.scaled = !0));
  }
([
  {
    id: "dmight",
    icon: "🌟",
    name: "Divine might",
    max: 9999,
    endless: !0,
    cost: (e) => Math.round(4 * Math.pow(1.6, e)),
    desc: (e) => `All production ×${fmtD(Math.pow(1.5, e))}`,
  },
  {
    id: "dinsight",
    icon: "📖",
    name: "Divine insight",
    max: 9999,
    endless: !0,
    cost: (e) => Math.round(5 * Math.pow(1.6, e)),
    desc: (e) => `All XP ×${fmtD(Math.pow(1.3, e))}`,
  },
].forEach((e) => {
  TRANS_PERKS.some((t) => t.id === e.id) || TRANS_PERKS.push(e);
}),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S?.asc)) return;
      const t = S.trans?.perks || {};
      if (t.dmight) {
        const e = Math.pow(1.5, t.dmight);
        for (const t of STATION_ORDER) ((M.rate[t] *= e), (M.tap[t] *= e));
      }
      t.dinsight && (M.xp *= Math.pow(1.3, t.dinsight));
    })(recalc4)));
const BONE_NAMES = {
  ascended: "Dawn",
  exalted: "Sky",
  divine: "Halo",
  eternal: "Ever",
  godforged: "Ember",
  starmetal: "Star",
  voidsteel: "Void",
  primordial: "First",
};
(ATIERS.forEach((e, t) => {
  const n = e.id + "_bones",
    s = (BONE_NAMES[e.id] || e.name) + " bones";
  ITEMS[n] || item(n, s, Math.round(e.bv / 10), { cat: "drop", kind: "bone", tint: e.tint });
  const o = Math.round(24e3 * Math.pow(1.6, t));
  (ACTIONS["p_" + n] ||
    A7({
      id: "p_" + n,
      st: "altar",
      name: "Offer " + s.toLowerCase(),
      lvl: Math.max(1, e.lvl - 50),
      xp: o,
      hp: 2,
      inp: { [n]: 1 },
      out: {},
      icon: n,
    }),
    "object" == typeof BONE_XP && (BONE_XP[n] = o));
}),
  (function () {
    const e = {};
    [...("undefined" != typeof BEYOND ? BEYOND : []), ...("undefined" != typeof BEYOND_BOSSES ? BEYOND_BOSSES : [])].forEach((t) => {
      e[t[0]] = t[3];
    });
    for (const t of MONSTERS) {
      const n = e[t.id];
      if (null == n || !t.drops) continue;
      const s = ATIERS[n],
        o = ATIERS[Math.min(ATIERS.length - 1, n + 3)];
      (s && !t.drops.some((e) => e[0] === s.id + "_bones") && t.drops.push([s.id + "_bones", 1, 1, t.boss ? 5 : 2]),
        o && o !== s && t.drops.push([o.id + "_bones", t.boss ? 0.2 : 0.05, 1, 1]),
        [s, o].forEach((e) => e && (SOURCES[e.id + "_bones"] ||= []).push(`Drop: ${t.name}`)));
    }
  })());
const EXPEDITIONS = [
    { id: "scout", icon: "🧭", name: "Scouting trip", h: 1, cost: 1, loot: 1 },
    { id: "delve", icon: "⛏️", name: "Deep delve", h: 4, cost: 4, loot: 5 },
    { id: "voyage", icon: "🏔️", name: "Grand expedition", h: 12, cost: 12, loot: 18 },
  ],
  expSlots = () => 1 + (lifeAsc() >= 1 ? 1 : 0) + (tcount() >= 1 ? 1 : 0) + (apoCount() >= 1 ? 1 : 0),
  runHours = () => Math.max(0.25, (now() - (S.stats.started || now())) / 36e5),
  expCost = (e) => Math.round(e.cost * Math.max(500, (0.02 * (S.stats.earned || 0)) / runHours())),
  topTier = () => {
    let e = null;
    for (const t of ATIERS) (LV.mining >= t.lvl || LV.woodcutting >= t.lvl) && (e = t);
    return e;
  };
function expLoot(e) {
  const t = {},
    g = (e, n) => {
      ITEMS[e] && n > 0 && (t[e] = (t[e] || 0) + Math.round(n));
    },
    n = e.loot,
    s = topTier(),
    o = Math.round(expCost(e) * (1.6 + rnd())),
    i = s
      ? [s.id + "_ore", s.id + "_logs", "raw_" + s.id + "_fish", s.id + "_bones"]
      : ["coal", "mapleleaf_logs", "raw_lobster", "big_bones"];
  for (let e = 0; e < 2 + n; e++) g(i[randInt(0, i.length - 1)], randInt(5, 20) * (1 + LV.bosshunter / 100));
  const a = clueTierFor(combatLevel ? combatLevel() : 50);
  return (
    rnd() < 0.15 * n && g("clue_" + a, 1),
    rnd() < 0.1 * n && g("casket_" + a, 1),
    rnd() < 0.08 * n && g("mystery_box", 1),
    rnd() < 0.05 * n && g("xp_lamp", 1),
    { coins: o, got: t, pet: rnd() < 0.002 * n * M.luck }
  );
}
function expTick() {
  const e = S.exped;
  if (!e?.length) return;
  const t = now();
  e.forEach((n, s) => {
    if (!n || n.end > t || n.done) return;
    const o = EXPEDITIONS.find((e) => e.id === n.id),
      i = expLoot(o);
    ((n.done = !0), gainCoins(i.coins));
    for (const e in i.got) (add(e, i.got[e]), logItem(e, i.got[e]));
    (i.pet && "function" == typeof givePet && PETS.explorer && givePet("explorer"), (S.lifetime.exped = (S.lifetime.exped || 0) + 1));
    const a = `${o.icon} ${o.name} returned: 🪙${fmt(i.coins)}${
      Object.keys(i.got).length
        ? " + " +
          Object.entries(i.got)
            .map(([e, t]) => `${fmt(t)} ${ITEMS[e].name}`)
            .join(", ")
        : ""
    }`;
    (OFF ? OFFLOG.push(a) : toast(a, "rare", 6e3), (e[s] = null));
  });
}
let expT = 0;
function viewExpeditions() {
  const e = (S.exped ||= []),
    t = expSlots(),
    n = now(),
    s = Array.from({ length: t }, (t, s) => {
      const o = e[s];
      if (!o) return `<div class="voy-ship idle">🏕️ <b>Party ${s + 1}</b> <small class="muted">ready to set out</small></div>`;
      const i = EXPEDITIONS.find((e) => e.id === o.id);
      return `<div class="voy-ship">${i.icon} <b>Party ${s + 1}: ${i.name}</b> <small>back in <b data-exp="${s}">${fmtTime(Math.max(0, o.end - n) / 1e3)}</b></small><div class="voy-bar"><div class="voy-fill" style="width:${Math.min(100, (100 * (n - o.start)) / (o.end - o.start))}%"></div></div></div>`;
    }).join(""),
    o = e.slice(0, t).filter(Boolean).length < t,
    i = EXPEDITIONS.map(
      (e) =>
        `<div class="upg"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name}</b> <small class="muted">${e.h}h</small><small>Brings back coins, ${topTier() ? topTier().name.toLowerCase() + "-tier " : ""}materials and bones, with a chance of clues, caskets, boxes and lamps</small><small>Supplies: 🪙${fmt(expCost(e))}</small></div><button class="btn ${o && S.coins >= expCost(e) ? "" : "poor"}" data-act="exp-go" data-id="${e.id}">Send</button></div>`,
    ).join("");
  return (
    subHead("🧭 Supply Runs", "menu") +
    `<div class="panel"><p class="small">Send adventuring parties out for real time. They return on their own (offline too) with loot that scales with your level. Parties: ${t} (more unlock with ascension, Transcendence and Apotheosis).</p>${s}</div><div class="panel"><h3>🗺️ Destinations</h3><div class="list">${i}</div></div>`
  );
}
function histSample() {
  const e = (S.lifetime.hist ||= []),
    t = e[e.length - 1];
  (t && now() - t.t < 6e5) ||
    (e.push({
      t: now(),
      tl: totalLevel(),
      s: Math.log10(1 + sigils()),
      c: Math.log10(1 + Math.max(0, S.lifetime.earned || 0)),
      a: lifeAsc(),
      d: tcount(),
    }),
    e.length > 400 && e.splice(0, e.length - 400));
}
((tickCore = ((e) =>
  function (t) {
    (e(t), (expT += t), expT >= 2 && ((expT = 0), expTick()));
  })(tickCore)),
  (PETS.explorer ||= { name: "Compass sprite", icon: "🧚", st: "combat", chance: 0, desc: "Found on expeditions · +10% rare drops" }),
  (VIEWS.expeditions = () => rebrand(viewExpeditions())),
  "undefined" != typeof HUB_VIEWS && HUB_VIEWS.push("expeditions"),
  (viewMenu = ((e) =>
    function () {
      return e().replace(
        '<div class="panel row-between"><div><b>📜 Messages',
        `<div class="panel row-between"><div><b>🧭 Supply Runs</b><br><small class="muted">${(S.exped || []).filter(Boolean).length}/${expSlots()} parties out</small></div><button class="btn" data-nav="expeditions">Open</button></div><div class="panel row-between"><div><b>📜 Messages`,
      );
    })(viewMenu)),
  (VIEWS.menu = ((e) =>
    function () {
      return rebrand(e());
    })(viewMenu)),
  (liveUpdate = ((e) =>
    function () {
      (e(),
        document.querySelectorAll("[data-exp]").forEach((e) => {
          const t = S.exped?.[+e.dataset.exp];
          t && (e.textContent = fmtTime(Math.max(0, t.end - now()) / 1e3));
        }));
    })(liveUpdate)),
  (ascend = ((e) =>
    function () {
      const t = S,
        n = t.exped;
      (e(), S !== t && (S.exped = n));
    })(ascend)),
  (simulateOffline = ((e) =>
    function () {
      const t = lifeAsc(),
        n = tcount(),
        s = sigils(),
        o = totalLevel(),
        i = S.lifetime.exped || 0;
      e();
      const a = $("#modal");
      if (!a || a.hidden || !/Welcome back/.test(a.innerHTML)) return;
      const l = [
        ["🌀", "Ascensions", lifeAsc() - t],
        ["✴️", "Transcendences", tcount() - n],
        ["🔆", "Sigils", tcount() > n || lifeAsc() > t ? sigils() : sigils() - s],
        ["📈", "Levels", Math.max(0, totalLevel() - o)],
        ["🧭", "Supply Runs", (S.lifetime.exped || 0) - i],
      ].filter((e) => e[2] > 0);
      if (!l.length) return;
      const c = a.querySelector("h2");
      c &&
        c.insertAdjacentHTML(
          "afterend",
          `<div class="away-tiles">${l.map(([e, t, n]) => `<div class="away-tile"><span>${e}</span><b>+${fmt(n)}</b><small>${t}</small></div>`).join("")}</div>`,
        );
    })(simulateOffline)));
let histT = 0;
function sparkChart(e, t, n, s) {
  if (t.length < 2)
    return `<div class="chart-card"><b>${e}</b><p class="muted small">Not enough history yet: check back after a while.</p></div>`;
  const a = t.map((e) => e.t),
    l = t.map((e) => e[n]),
    c = Math.min(...a),
    d = Math.max(...a),
    r = Math.min(...l),
    p = Math.max(...l) || 1,
    X = (e) => 4 + (312 * (e - c)) / Math.max(1, d - c),
    Y = (e) => 86 - (78 * (e - r)) / Math.max(1e-9, p - r),
    h = t.map((e) => `${X(e.t).toFixed(1)},${Y(e[n]).toFixed(1)}`).join(" "),
    m = t
      .filter((e, n) => n && e.d > t[n - 1].d)
      .map((e) => `<line x1="${X(e.t)}" x2="${X(e.t)}" y1="0" y2="90" class="ch-td"/>`)
      .join("");
  return `<div class="chart-card"><div class="row-between"><b>${e}</b><small class="muted">${s(l[l.length - 1])}</small></div><svg viewBox="0 0 320 90" class="chart">${m}<polyline points="${h}" class="ch-line"/><circle cx="${X(a[a.length - 1])}" cy="${Y(l[l.length - 1])}" r="3" class="ch-dot"/></svg></div>`;
}
function boot30() {
  (boot29(), expTick(), histSample(), (UI.force = !0), render());
}
((tickCore = ((e) =>
  function (t) {
    (e(t), (histT += t), histT >= 60 && ((histT = 0), histSample()));
  })(tickCore)),
  (viewStats2 = ((e) =>
    function () {
      histSample();
      const t = S.lifetime.hist || [],
        n = t.length > 1 ? fmtTime((t[t.length - 1].t - t[0].t) / 1e3) : "";
      return (
        e() +
        `<div class="panel"><h3>📊 Progress over time <small class="muted">${n ? "· last " + n : ""} · dashed lines = Transcendence</small></h3>\n    ${sparkChart("Total level", t, "tl", (e) => fmt(e))}${sparkChart("Sigils (log scale)", t, "s", (e) => fmt(Math.pow(10, e)))}${sparkChart("Lifetime coins (log scale)", t, "c", (e) => fmt(Math.pow(10, e)))}${sparkChart("Lifetime ascensions", t, "a", (e) => fmt(e))}</div>`
      );
    })(viewStats2)),
  (VIEWS.stats = ((e) =>
    function () {
      return rebrand(e());
    })(viewStats2)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="exp-go"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const n = (S.exped ||= []),
        s = expSlots(),
        o = EXPEDITIONS.find((e) => e.id === t.dataset.id),
        i = expCost(o),
        a = Array.from({ length: s }, (e, t) => t).find((e) => !n[e]);
      (void 0 === a
        ? toast("All your parties are out.", "warn")
        : S.coins < i
          ? toast("You can't afford the supplies.", "warn")
          : ((S.coins -= i),
            (n[a] = { id: o.id, start: now(), end: now() + 36e5 * o.h }),
            toast(`${o.icon} Party ${a + 1} sets out: ${o.name}`)),
        (UI.force = !0),
        render(),
        liveUpdate());
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return "expeditions" === UI.view
        ? e() + JSON.stringify(S.exped || []) + Math.floor(S.coins / Math.max(1, expCost(EXPEDITIONS[0])))
        : e();
    })(viewSig)),
  (function () {
    for (const e of Object.values(ITEMS)) e.name = rebrand(e.name);
    Object.keys(ITEMS).forEach((e) => {
      e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
    });
    for (const e of Object.keys(ITEMS)) {
      const t = ITEMS[e];
      !t.hidden && !t.untradeable && t.value >= 1 && !GE_SET.has(e) && (GE_ITEMS.push(e), GE_SET.add(e));
    }
    ach("exp_10", "Trailblazer", "Complete 10 expeditions", "🧭", (e) => (e.S.lifetime.exped || 0) >= 10, 15);
  })());
//# sourceURL=ext30.js
