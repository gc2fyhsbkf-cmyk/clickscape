"use strict";
const baseCap = (e) => (CAP99.includes(e) ? 99 : 120);
function tdFor(e, t) {
  const n = tcount(),
    s = MAX_LVL[t] || baseCap(t);
  if (e <= s) return n;
  for (let t = n + 1; t < n + 400; t++) if (s + capTrans(t) - capTrans(n) >= e) return t;
  return n + 400;
}
function maxCombat() {
  const e = {};
  for (const t of CAP99) ((e[t] = LV[t]), (LV[t] = MAX_LVL[t] || 99));
  try {
    return combatLevel();
  } finally {
    Object.assign(LV, e);
  }
}
const tdTag = (e) => `✴️ Transcendence ${e}`;
function visibleActs(e, t) {
  const n = STATIONS[e]?.skill,
    s = MAX_LVL[n] || 120;
  if (!n) return t;
  const o = t.filter((e) => (e.lvl || 1) <= s),
    i = t.filter((e) => (e.lvl || 1) > s).sort((e, t) => e.lvl - t.lvl)[0];
  return i ? [...o, i] : o;
}
let TEASE = {};
((viewSkill = ((e) =>
  function () {
    const t = UI.skill,
      n = SKILL_STATIONS?.[t] || [],
      s = {},
      o = METALS.slice();
    TEASE = {};
    try {
      for (const e of n) {
        const n = STATION_ACTIONS[e];
        if (!n) continue;
        s[e] = n;
        const o = visibleActs(e, n);
        STATION_ACTIONS[e] = o;
        for (const e of o) e.lvl > (MAX_LVL[t] || 120) && (TEASE[e.id] = tdFor(e.lvl, t));
      }
      if (n.includes("anvil")) {
        const e = MAX_LVL.smithing,
          t = o.filter((t) => t.lvl > e).sort((e, t) => e.lvl - t.lvl)[0];
        ((METALS.length = 0), METALS.push(...o.filter((n) => n.lvl <= e || n === t)));
      }
      let i = e();
      for (const e in TEASE)
        i = i.replace(
          new RegExp(`(data-id="${e}">[\\s\\S]*?)(🔒 )?Lv (\\d+)`),
          (t, n, s, o) => `${n}🔒 Lv ${o} · <b class="tease">${tdTag(TEASE[e])}</b>`,
        );
      return i;
    } finally {
      for (const e in s) STATION_ACTIONS[e] = s[e];
      ((METALS.length = 0), METALS.push(...o));
    }
  })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewCombat = ((e) =>
    function () {
      const t = MONSTERS.slice(),
        n = maxCombat(),
        s = t.filter((e) => (e.minCombat || 0) > n).sort((e, t) => e.minCombat - t.minCombat),
        o = s.length ? s.filter((e) => e.minCombat === s[0].minCombat) : [];
      try {
        ((MONSTERS.length = 0), MONSTERS.push(...t.filter((e) => !((e.minCombat || 0) > n) || o.includes(e))));
        let s = e();
        for (const e of o) {
          let t = tcount();
          for (; t < tcount() + 50;) {
            t++;
            const n = {};
            for (const e of CAP99) ((n[e] = LV[e]), (LV[e] = (MAX_LVL[e] || 99) + capTrans(t) - capTrans(tcount())));
            const s = combatLevel();
            if ((Object.assign(LV, n), s >= e.minCombat)) break;
          }
          s = s.replace(
            new RegExp(`(data-act="mon" data-id="${e.id}">[\\s\\S]*?<small class="reqs[^"]*">)`),
            `$1<b class="tease">${tdTag(t)}</b> · `,
          );
        }
        return s;
      } finally {
        ((MONSTERS.length = 0), MONSTERS.push(...t));
      }
    })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)));
const reqOver = (e) => e?.req && Object.entries(e.req).some(([e, t]) => "number" == typeof t && MAX_LVL[e] && t > MAX_LVL[e]);
((viewShop = ((e) =>
  function () {
    const t = UI.shopCat,
      n = SHOP[t];
    if (!Array.isArray(n)) return e();
    const s = n.slice();
    try {
      return ((n.length = 0), n.push(...s.filter((e) => !reqOver(ITEMS[e.id]))), e());
    } finally {
      ((n.length = 0), n.push(...s));
    }
  })(viewShop)),
  (VIEWS.shop = ((e) =>
    function () {
      return rebrand(e());
    })(viewShop)));
{
  const e = TRANS_PERKS.find((e) => "pantheon" === e.id);
  e && (e.desc = (e) => `Ascension requirement −${5 * e}%`);
  const t = TRANS_PERKS.find((e) => "caps" === e.id);
  t && (t.desc = (e) => "Level caps +" + 5 * e);
}
function loopIntro() {
  (S.lifetime.loop957 = 1) ||
    S.lifetime.loop957 ||
    ((S.lifetime.loop957 = 1),
    S.lifetime.ascs ||
      tcount() ||
      setTimeout(
        () =>
          openModal(
            '<div class="item-modal"><h2>🌀 A fresh start</h2><p>Clickscape has a new progression loop, so this is a brand-new game.</p>\n    <ul class="small"><li><b>Level caps</b> are 99 (combat) and 120 (skills). Only a <b>Transcendence</b> raises them.</li>\n    <li><b>Ascending</b> needs a share of your max total level that creeps up each time, but every ascension makes you stronger, so they get quicker.</li>\n    <li><b>Transcending</b> needs 10 ascensions (then 15, 20…), resets everything, and lifts your caps for new tiers.</li>\n    <li>Things beyond your caps stay hidden until you can reach them.</li></ul><button class="btn big" data-act="close">Let\'s go</button></div>',
          ),
        1200,
      ));
}
const css79 = document.createElement("style");
function boot79() {
  (boot78(), applyCaps(), refreshLevels(), recalc(), loopIntro(), (UI.force = !0), render());
}
((css79.textContent = ".tease{color:#c8a0ff;font-weight:600}"), document.head.appendChild(css79));
//# sourceURL=ext79.js
