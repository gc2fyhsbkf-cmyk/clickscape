"use strict";
const LADDER = [
    "bronze",
    "iron",
    "steel",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "dragon",
    "primal",
    "void",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ],
  gscore = (t) => (t.atk || 0) + (t.str || 0) + (t.def || 0) + (t.ratk || 0) + (t.rstr || 0) + (t.matk || 0) + 3 * (t.mdmg || 0),
  greq = (t) => (t?.req ? Math.max(0, ...Object.values(t.req)) : 0),
  slotRef = (t) =>
    LADDER.map((e) => ITEMS[`${e}_${t}`])
      .filter(Boolean)
      .map((t) => [greq(t), gscore(t)])
      .sort((t, e) => t[0] - e[0]),
  REF = {
    weapon: slotRef("scimitar"),
    body: slotRef("platebody"),
    legs: slotRef("platelegs"),
    head: slotRef("full_helm"),
    shield: slotRef("kiteshield"),
  },
  lerp = (t, e) => {
    if (e <= t[0][0]) return t[0][1];
    for (let s = 1; s < t.length; s++)
      if (e <= t[s][0]) {
        const [o, n] = [t[s - 1], t[s]];
        return o[1] + ((n[1] - o[1]) * (e - o[0])) / Math.max(1, n[0] - o[0]);
      }
    return t[t.length - 1][1];
  },
  TIER_PTS = [
    [1, 1],
    [30, 20],
    [60, 30],
    [90, 60],
    [120, 70],
    [300, 99],
    [600, 130],
    [1e3, 180],
    [1600, 230],
    [2400, 280],
    [3200, 330],
  ],
  tierReq = (t) => Math.round(lerp(TIER_PTS, t)),
  isLadder = (t) =>
    new RegExp(
      `^(${LADDER.join("|")})_(scimitar|platebody|platelegs|full_helm|kiteshield|dagger|defender|boots|chainbody|sq_shield|dfward|dbward)$`,
    ).test(t),
  PROMOTED = [];
(!(function () {
  const t = {};
  for (const e of MONSTERS) if (!e.season) for (const s of e.drops || []) ITEMS[s[0]]?.slot && (t[s[0]] ||= []).push(e.lvl);
  for (const e of "undefined" != typeof DROP_ONLY ? DROP_ONLY : []) {
    const s = ITEMS[e];
    if (!s || !t[e] || isLadder(e) || s.cosmetic || "tool" === s.cat) continue;
    if (!["weapon", "body", "legs", "head", "shield", "feet", "hands"].includes(s.slot)) continue;
    const o = greq(s);
    if (!o) continue;
    const n = tierReq(Math.min(...t[e]));
    if (n <= o + 5) continue;
    let a = lerp(REF.weapon, n) / Math.max(1, lerp(REF.weapon, o));
    const i = REF[s.slot];
    if (i) {
      const t = (1.3 * lerp(i, n)) / Math.max(1, gscore(s));
      a = Math.min(a, Math.max(1, t));
    }
    if (!(a <= 1.02)) {
      for (const t of Q_STATS) "number" == typeof s[t] && s[t] > 0 && (s[t] = Math.round(s[t] * ("mdmg" === t ? Math.sqrt(a) : a)));
      for (const t in s.req) s.req[t] = Math.max(s.req[t], n);
      ((s.value = Math.round((s.value || 1) * a)), PROMOTED.push([e, o, n, Math.round(100 * a) / 100]));
    }
  }
  "function" == typeof requalify && requalify();
})(),
  (function () {
    const metalFor = (t) => {
      const e = tierReq(t);
      let s = "bronze";
      for (const t of LADDER) {
        const o = ITEMS[`${t}_platebody`];
        o && greq(o) <= e && (!DROP_ONLY?.has?.(`${t}_platebody`) || "dragon" === t) && (s = t);
      }
      return s;
    };
    for (const t of REGIONS) {
      if (t.event) continue;
      const e = champion(t.id);
      if (!e || e.boss || !e.drops) continue;
      const s = metalFor(e.lvl),
        add = (t, s) => {
          ITEMS[t] &&
            !e.drops.some((e) => e[0] === t) &&
            (e.drops.push([t, s, 1, 1]), (SOURCES[t] ||= []).push(`${e.name}, champion (1/${Math.round(1 / s)})`));
        };
      (add(`${s}_platebody`, 1 / 60), add(`${s}_scimitar`, 0.02), add(`${s}_platelegs`, 1 / 60));
      let o = null;
      for (const s of regMons(t.id))
        if (!s.boss && s !== e)
          for (const t of s.drops || []) {
            const e = ITEMS[t[0]];
            e?.slot && "tool" !== e.cat && !e.cosmetic && t[1] < 1 && (!o || (e.value || 0) > (ITEMS[o[0]].value || 0)) && (o = t);
          }
      (o && add(o[0], Math.min(0.05, 2 * o[1])), (e.champBoost = !0));
    }
  })(),
  (killMonster = ((t) =>
    function (e) {
      if (!e?.champBoost || OFF) return t.apply(this, arguments);
      const s = S.coins,
        o = t.apply(this, arguments),
        n = S.coins - s;
      return (n > 0 && gainCoins(Math.round(0.5 * n)), o);
    })(killMonster)));
const bandRegion = (t) => REGIONS.find((e) => e.band && t >= e.band[0] && t <= e.band[1])?.id || "deep";
canFight = ((t) =>
  function (e) {
    if (e && (e.crypt || "bosshunter" === regionOf(e))) {
      const t = e.crypt ? "waste" : bandRegion(e.lvl);
      if (REG_BY_ID[t] && !regOpen(t) && ("function" != typeof onTask || !onTask(e) || e.crypt))
        return `🗺️ ${REG_BY_ID[t].name} is locked: ${gateText(t)}`;
    }
    return t.apply(this, arguments);
  })(canFight);
const STREAK_LVL = 580,
  streakOk = (t) => !!t && t.boss && !t.raid && !t.season && t.lvl >= 580,
  SK = () => (S.streak ||= { on: !1, mon: null, n: 0, items: {}, coins: 0 }),
  skActive = () => {
    const t = SK();
    return t.on && t.mon === S.combat?.mon && streakOk(curMon());
  };
function streakCash(t) {
  const e = SK();
  if (!e.n && !e.coins && !Object.keys(e.items).length) return void (e.n = 0);
  e.coins && gainCoins(e.coins);
  for (const t in e.items) ITEMS[t] && add(t, e.items[t]);
  const s = Object.values(e.items).reduce((t, e) => t + e, 0);
  (t || toast(`🔥 Cashed out a ${e.n}-kill streak: 🪙${fmt(e.coins)} and ${fmt(s)} items to the bank.`, "rare", 5e3),
    (e.n = 0),
    (e.items = {}),
    (e.coins = 0));
}
function streakPanel() {
  const t = curMon();
  if (!streakOk(t)) return "";
  const e = SK(),
    s = e.on && e.mon === t.id,
    o = s ? e.n : 0,
    n = Object.values(e.items).reduce((t, e) => t + e, 0),
    a = Object.entries(e.items)
      .sort((t, e) => (ITEMS[e[0]]?.value || 0) * e[1] - (ITEMS[t[0]]?.value || 0) * t[1])
      .slice(0, 5);
  return `<div class="panel kstreak ${s ? "on" : ""}"><div class="row-between"><div><b>🔥 Kill streak</b> <small class="muted">${s ? `· ${o} in a row` : "· off"}</small><br>\n    <small class="muted">${s ? `Boss hits <b class="r">+${Math.round(100 * Math.min(2, 0.1 * o))}%</b> · your drop luck <b class="y">+${Math.round(100 * Math.min(1, 0.05 * o))}%</b> · loot goes in the streak chest. Die and it's lost.` : "Risk it: each kill in a row makes the boss hit harder and your drops luckier. Loot is held until you cash out."}</small></div>\n    <button class="btn small ${s ? "danger" : ""}" data-act="streak-toggle">${s ? "Stop" : "Start"}</button></div>\n    ${s && (o || n) ? `<div class="streak-chest">${a.map(([t, e]) => `<span title="${esc(ITEMS[t].name)}">${itemIcon(t)}${e > 1 ? `<small>${fmt(e)}</small>` : ""}</span>`).join("")}<span class="muted small">🪙${fmt(e.coins)}${n > 5 ? ` · ${fmt(n)} items` : ""}</span><button class="btn small" data-act="streak-cash">💰 Cash out</button></div>` : ""}</div>`;
}
function boot71() {
  (boot70(), "function" == typeof requalify && requalify(), recalc(), (UI.force = !0), render());
}
((killMonster = ((t) =>
  function (e) {
    const s = SK();
    if (OFF || !s.on || !streakOk(e)) return t.apply(this, arguments);
    s.mon !== e.id && (streakCash(), (s.mon = e.id));
    const o = M.luck,
      n = { ...S.bank },
      a = S.coins;
    let i;
    M.luck = o * Math.min(2, 1 + 0.05 * s.n);
    try {
      i = t.apply(this, arguments);
    } finally {
      M.luck = o;
    }
    for (const t of new Set([...Object.keys(n), ...Object.keys(S.bank)])) {
      const e = have(t) - (n[t] || 0);
      e > 0 && ITEMS[t] && !ITEMS[t].outfit && !ITEMS[t].costumeSet && (remove(t, e), (s.items[t] = (s.items[t] || 0) + e));
    }
    const r = S.coins - a;
    if ((r > 0 && ((S.coins -= r), (s.coins += r)), s.n++, "undefined" != typeof lastLoot)) {
      lastLoot = `<span class="y">🔥 Streak ${s.n}: loot added to the streak chest</span>`;
      const t = document.querySelector('[data-live="killloot"]');
      t && (t.innerHTML = `<small class="muted">Last kill:</small> ${lastLoot}`);
    }
    return i;
  })(killMonster)),
  (monsterAttack = ((t) =>
    function () {
      const e = curMon();
      if (!skActive() || !SK().n || !e) return t.apply(this, arguments);
      const s = e.mh;
      e.mh = Math.round(s * Math.min(3, 1 + 0.1 * SK().n));
      try {
        return t.apply(this, arguments);
      } finally {
        e.mh = s;
      }
    })(monsterAttack)),
  (die = ((t) =>
    function () {
      const e = SK(),
        s = e.n > 0 && skActive(),
        o = t.apply(this, arguments);
      if (s) {
        const t = Object.values(e.items).reduce((t, e) => t + e, 0),
          s = `💀 Your ${e.n}-kill streak is over: the streak chest (🪙${fmt(e.coins)} + ${fmt(t)} items) is lost.`;
        (OFF ? OFFLOG.push(s) : toast(s, "warn", 7e3), (e.n = 0), (e.items = {}), (e.coins = 0));
      }
      return o;
    })(die)),
  (simulateOffline = ((t) =>
    function () {
      return (SK().n && streakCash(!0), t.apply(this, arguments));
    })(simulateOffline)),
  setInterval(() => {
    const t = SK();
    !t.n || (S.combat?.mon === t.mon && t.on) || streakCash();
  }, 1500),
  (viewCombat = ((t) =>
    function () {
      const e = t(),
        s = streakPanel();
      return s ? (e.includes('<div class="ctabs') ? e.replace('<div class="ctabs', s + '<div class="ctabs') : e + s) : e;
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (viewSig = ((t) =>
    function () {
      if ("combat" !== UI.view) return t();
      const e = SK();
      return t() + `|sk${e.on}${e.mon}${e.n}`;
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="streak-toggle"],[data-act="streak-cash"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const s = SK();
      ("streak-cash" === e.dataset.act
        ? streakCash()
        : s.on && s.mon === S.combat.mon
          ? (streakCash(), (s.on = !1), toast("🔥 Kill streak stopped.", "", 2500))
          : (streakCash(!0),
            (s.on = !0),
            (s.mon = S.combat.mon),
            (s.n = 0),
            toast("🔥 Kill streak on: loot goes into the streak chest. Cash out before you die!", "rare", 5e3)),
        (UI.force = !0),
        render());
    },
    !0,
  ));
//# sourceURL=ext71.js
