"use strict";
const WEV = { next: 0, cur: null },
  wevOn = () => !1 !== S.settings.wevents,
  perMin = (e) => {
    const t = ACTIONS[S.target[e]];
    return t && M.rate[e] > 0 ? ((M.rate[e] * frenzy()) / t.hp) * 60 : 0;
  },
  WEV_TYPES = [
    {
      k: "vein",
      w: 4,
      ok: (e) => !0,
      text: (e, t) => `${t.wicon} Your ${t.worker}s are on a roll! <b>Tap: ×3 ${t.name} speed for 10 min</b>`,
      claim: (e) => (
        (S.wboost = { st: e, until: now() + 6e5 }),
        recalc(),
        [`${STATIONS[e].wicon} ×3 ${STATIONS[e].name} speed`, "for the next 10 minutes"]
      ),
    },
    {
      k: "stash",
      w: 3,
      ok: (e) => {
        const t = ACTIONS[S.target[e]];
        return t && !t.inp && !t.thieve && !t.rooftop_course && !t.star && Object.keys(t.out || {}).length;
      },
      text: (e, t) => `${t.wicon} A ${t.worker} found a stash! <b>Tap to collect</b>`,
      claim: (e) => {
        const t = ACTIONS[S.target[e]],
          n = Math.max(5, Math.round(15 * perMin(e))),
          s = [];
        for (const e in t.out) {
          const a = t.out[e] * n;
          (add(e, a), s.push(`${fmt(a)} × ${ITEMS[e].name}`));
        }
        if (Math.random() < 0.25 && "function" == typeof clueTierFor) {
          const t = clueTierFor(1.4 * (LV[STATIONS[e].skill] || 1));
          (add("clue_" + t, 1), s.push(`a ${t} treasure map`));
        }
        return ["📦 Stash collected", s.join(" + ")];
      },
    },
    {
      k: "tip",
      w: 3,
      ok: (e) => !!ACTIONS[S.target[e]],
      text: (e, t) => `${t.wicon} Your ${t.worker} has a trick to show you. <b>Tap for 15 min of ${SKILLS[t.skill].name} XP</b>`,
      claim: (e) => {
        const t = ACTIONS[S.target[e]],
          n = STATIONS[e].skill,
          s = t.xp * Math.max(10, 15 * perMin(e));
        return (gainXP(n, s), [`💡 +${fmt(s)} ${SKILLS[n].name} XP`, `your ${STATIONS[e].worker}'s trick`]);
      },
    },
  ];
function wevSpawn() {
  const e = STATION_ORDER.filter((e) => (S.workers[e] || 0) > 0 && M.rate[e] > 0 && ACTIONS[S.target[e]]);
  if (!e.length) return;
  const t = e[randInt(0, e.length - 1)],
    n = WEV_TYPES.filter((e) => e.ok(t));
  let s = Math.random() * n.reduce((e, t) => e + t.w, 0),
    a = n[0];
  for (const e of n)
    if ((s -= e.w) <= 0) {
      a = e;
      break;
    }
  ((WEV.cur = { st: t, k: a.k, until: Date.now() + 12e4 }), wevDraw());
  try {
    SFX2("contract");
  } catch (e) {}
}
function wevDraw() {
  let e = document.getElementById("wevent");
  if (!WEV.cur) return void (e && e.remove());
  const t = WEV_TYPES.find((e) => e.k === WEV.cur.k),
    n = STATIONS[WEV.cur.st];
  e || ((e = document.createElement("div")), (e.id = "wevent"), document.body.appendChild(e));
  const s = `<button class="wev-main" data-act="wev-claim">${t.text(WEV.cur.st, n)}</button><button class="wev-x" data-act="wev-x" aria-label="Dismiss">✕</button><i style="animation-duration:${Math.max(0, WEV.cur.until - Date.now())}ms"></i>`;
  e._k !== WEV.cur.until && ((e._k = WEV.cur.until), (e.innerHTML = s));
}
(setInterval(() => {
  if (!S || OFF || document.hidden) return;
  const e = Date.now();
  (S.wboost && now() > S.wboost.until && ((S.wboost = null), recalc()),
    WEV.cur && e > WEV.cur.until && ((WEV.cur = null), wevDraw()),
    wevOn()
      ? (WEV.next || (WEV.next = e + 6e4 * (3 + 4 * Math.random())),
        !WEV.cur && e > WEV.next && ((WEV.next = e + 6e4 * (8 + 6 * Math.random())), wevSpawn()))
      : WEV.cur && ((WEV.cur = null), wevDraw()));
}, 1e3),
  (recalc4 = ((e) =>
    function () {
      e();
      const t = S?.wboost;
      t && now() < t.until && void 0 !== M.rate[t.st] && ((M.rate[t.st] *= 3), (M.tap[t.st] *= 3));
    })(recalc4)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="wev-claim"],[data-act="wev-x"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const n = WEV.cur;
      if (((WEV.cur = null), wevDraw(), !n || "wev-x" === t.dataset.act)) return;
      const s = WEV_TYPES.find((e) => e.k === n.k),
        [a, o] = s.claim(n.st) || [];
      ("function" == typeof fanBanner ? fanBanner(`<span class="emo">${STATIONS[n.st].wicon}</span>`, a, o) : toast(`${a} · ${o}`, "rare"),
        (S.lifetime.wevClaimed = (S.lifetime.wevClaimed || 0) + 1),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (liveExtra = ((e) =>
    function (t) {
      const n = e.apply(this, arguments),
        s = S.wboost,
        a = s && now() < s.until;
      return (
        document.querySelectorAll(".stage").forEach((e) => {
          const t = "skill" === UI.view ? UI.curStation || UI.station?.[UI.skill] : null,
            n = a && t === s.st;
          let o = e.querySelector(".wb-tag");
          n
            ? (o || ((o = document.createElement("div")), (o.className = "wb-tag"), e.appendChild(o)),
              setT(o, `×3 · ${fmtTime((s.until - now()) / 1e3)}`))
            : o && o.remove();
        }),
        n
      );
    })(liveExtra)),
  (viewSettings = ((e) =>
    function () {
      return e().replace(
        /(<label class="toggle"><input type="checkbox" data-act="set-autolock"[^]*?<\/label>)/,
        `$1<label class="toggle"><input type="checkbox" data-act="set-wevents" ${wevOn() ? "checked" : ""}> Worker events (a tap-to-claim bubble every ~10 minutes)</label>`,
      );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)),
  document.addEventListener(
    "change",
    (e) => {
      const t = e.target.closest?.('[data-act="set-wevents"]');
      t && ((S.settings.wevents = t.checked), t.checked || ((WEV.cur = null), wevDraw()));
    },
    !0,
  ));
const SKIN_NAMES = [
    ["bronze", "Bronze"],
    ["iron", "Iron"],
    ["silver", "Silver"],
    ["gold", "Gold"],
    ["crystal", "Crystal"],
    ["void", "Void"],
    ["celestial", "Celestial"],
    ["primordial", "Primordial"],
    ["primordial", "Primordial II"],
    ["primordial", "Primordial III"],
    ["primordial", "Primordial IV"],
    ["primordial", "Primordial V"],
  ],
  skinsGot = () => SKIN_NAMES.slice(0, Math.min(8, msReached())),
  skinNow = () => {
    const e = skinsGot()
      .map((e) => e[0])
      .concat(S.lifetime.skinsBought || []);
    if (!e.length) return null;
    const t = S.lifetime.skin;
    return "none" === t ? null : e.includes(t) ? t : e[e.length - 1];
  };
function applySkin() {
  const e = skinNow();
  document.body.className = document.body.className.replace(/\bskin-\w+\b/g, "").trim() + (e ? " skin-" + e : "");
}
function msPanel() {
  const e = msReached(),
    t = ASC_MS[e],
    n = skinNow();
  return `<div class="panel ascms"><h3>🏆 Ascension milestones <small class="muted">· ${fmt(skAscCount())} skill ascensions</small></h3>\n    <small class="muted">Each milestone: <b class="y">×1.1 production & XP</b> forever (now ×${fmtD(Math.pow(1.1, e))}) and a new station skin. ${t ? `Next at <b>${fmt(t)}</b> skill ascensions.` : "All reached!"}</small>\n    <div class="ms-track">${ASC_MS.slice(
    0,
    8,
  )
    .map((t, s) => {
      const [a, o] = SKIN_NAMES[s];
      return `<button class="ms-node ${s < e ? "got" : ""} ${n === a && s < e ? "on" : ""} skinchip-${a}" ${s < e ? `data-act="skin-pick" data-id="${a}"` : "disabled"}><b>${fmt(t)}</b><small>${o}</small></button>`;
    })
    .join("")}</div>\n    ${
    ASC_MS.length > 8
      ? `<small class="muted">Beyond: ${ASC_MS.slice(8)
          .map((t, n) => `<span class="chip ${n + 8 < e ? "on" : "locked"}">${fmt(t)}</span>`)
          .join(" ")}</small><br>`
      : ""
  }\n    ${e ? `<small class="muted">Tap a reached milestone to use its station skin, or <button class="chip" data-act="skin-pick" data-id="none">${n ? "plain stations" : "✓ plain stations"}</button></small>` : '<small class="muted">Your first skin (Bronze) comes at 5 skill ascensions.</small>'}</div>`;
}
((viewAscension = ((e) =>
  function () {
    const t = e().replace(/<div class="panel small"><b>🏆 Ascension milestones<\/b>[\s\S]*?<\/div><\/div>/, "");
    return t.includes('<div class="ctabs asc-tabs">')
      ? t.replace('<div class="ctabs asc-tabs">', msPanel() + '<div class="ctabs asc-tabs">')
      : msPanel() + t;
  })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)),
  (viewSig = ((e) =>
    function () {
      return "ascension" === UI.view ? e() + "|ms" + msReached() + (S.lifetime.skin || "") : e();
    })(viewSig)));
let msT = 0;
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (msT += t), msT < 3)) return;
    msT = 0;
    const n = msReached();
    if ((null == S.lifetime.msSeen && (S.lifetime.msSeen = n), n > S.lifetime.msSeen)) {
      ((S.lifetime.msSeen = n), applySkin());
      const e = ASC_MS[n - 1],
        t = SKIN_NAMES[n - 1]?.[1] || "",
        s = `🏆 Ascension milestone: ${fmt(e)} ascensions! ×1.1 production & XP forever${n <= 8 ? ` and the ${t} station skin` : ""}.`;
      OFF
        ? OFFLOG.push(s)
        : "function" == typeof fanLegend
          ? fanLegend({
              kind: "🏆 ASCENSION MILESTONE 🏆",
              icon: '<span class="emo">🌀</span>',
              name: `${fmt(e)} ascensions`,
              sub: `×${fmtD(Math.pow(1.1, n))} production & XP forever${n <= 8 ? ` · new ${t} station skin` : ""}`,
            })
          : toast(s, "pet", 6e3);
    }
  })(tickCore)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="skin-pick"]');
      t && (e.stopImmediatePropagation(), (S.lifetime.skin = t.dataset.id), applySkin(), (UI.force = !0), render());
    },
    !0,
  ));
let AS_BASE = null;
((killMonster = ((e) =>
  function () {
    const t = S.autosell || {},
      n = {};
    for (const e in t) t[e] && (n[e] = have(e));
    const s = AS_BASE;
    AS_BASE = n;
    try {
      return e.apply(this, arguments);
    } finally {
      AS_BASE = s;
    }
  })(killMonster)),
  (autoSellNow = function () {
    const e = S.autosell;
    if (!e || !AS_BASE) return;
    let t = 0;
    for (const n in e) {
      if (!e[n] || S.locked?.[n]) continue;
      const s = Math.max(0, have(n) - (AS_BASE[n] || 0));
      s > 0 && ((t += saleTake(n, s, sellPrice(n))), remove(n, s), (AS_BASE[n] = have(n)));
    }
    t && gainCoins(t);
  }),
  (bankTiles = ((e) =>
    function () {
      const t = S.autosell || {};
      return e().replace(/(<button class="tile[^"]*"[^>]*data-id="([a-z0-9_]+)"[^>]*>)/g, (e, n, s) =>
        t[s] ? n + '<span class="as-mark" title="Auto-sell is on">🗑️</span>' : e,
      );
    })(bankTiles)));
const LEDGER = {};
let LCTX = null;
const ledgerCtx = (e, t) => {
  return (
    (n = e),
    function () {
      const e = LCTX;
      LCTX = "function" == typeof t ? t.apply(this, arguments) : t;
      try {
        return n.apply(this, arguments);
      } finally {
        LCTX = e;
      }
    }
  );
  var n;
};
((doYield = ledgerCtx(doYield, (e) => `used at the ${STATIONS[e]?.name || e}`)),
  (autoSellNow = ledgerCtx(autoSellNow, "auto-sold after kills")),
  (sell = ledgerCtx(sell, "sold")),
  (geSell = ledgerCtx(geSell, "sold on the GE")),
  (buyUpgrade = ledgerCtx(buyUpgrade, "spent on upgrades")),
  (remove = ((e) =>
    function (t, n) {
      if (n > 0 && S?.bank && !OUTFIT_MOVE) {
        const e = Date.now(),
          s = (LEDGER[t] ||= []);
        for (s.push([e, n, LCTX || "used or spent elsewhere"]); s.length && e - s[0][0] > 36e5;) s.shift();
        s.length > 400 && s.splice(0, s.length - 400);
      }
      return e.apply(this, arguments);
    })(remove)),
  (openItemModal = ((e) =>
    function (t, n) {
      if ((e.apply(this, arguments), n)) return;
      const s = (LEDGER[t] || []).filter((e) => Date.now() - e[0] < 36e5);
      if (!s.length) return;
      const a = {};
      for (const [, e, t] of s) a[t] = (a[t] || 0) + e;
      const o = $("#modal .item-modal") || $("#modal");
      o?.insertAdjacentHTML(
        "beforeend",
        `<p class="small muted ledger">📉 Last hour: ${Object.entries(a)
          .sort((e, t) => t[1] - e[1])
          .map(([e, t]) => `<b>${fmt(t)}</b> ${e}`)
          .join(" · ")}</p>`,
      );
    })(openItemModal)));
const SCROLL_MEM = {},
  pageKey = () =>
    UI.view +
    ("skill" === UI.view ? ":" + UI.skill + ":" + (UI.station?.[UI.skill] || "") : "") +
    ("bank" === UI.view ? ":" + UI.bankFilter : "");
function boot60() {
  (boot59(), applySkin(), null == S.lifetime.msSeen && (S.lifetime.msSeen = msReached()), recalc(), (UI.force = !0), render());
}
go = ((e) =>
  function (t, ...n) {
    const s = pageKey();
    SCROLL_MEM[s] = window.scrollY;
    const a = e.call(this, t, ...n),
      o = SCROLL_MEM[pageKey()];
    return (o && pageKey() !== s && requestAnimationFrame(() => window.scrollTo(0, Math.min(o, document.body.scrollHeight))), a);
  })(go);
//# sourceURL=ext60.js
