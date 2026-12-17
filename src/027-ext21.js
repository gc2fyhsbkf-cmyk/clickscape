"use strict";
const MKT_HALF = 72e5;
function mktDepthCoins() {
  return 3e9 * Math.pow(2, S.trans?.count || 0);
}
const mktDepth = (t) => Math.max(200, mktDepthCoins() / Math.max(1, ITEMS[t]?.value || 1));
function mktFlood(t) {
  const e = S.mkt?.[t];
  return e ? e[0] * Math.pow(0.5, (now() - e[1]) / 72e5) : 0;
}
const mktFactor = (t) => {
    const e = mktDepth(t);
    return e / (e + mktFlood(t));
  },
  mktQuote = (t, e, a) => {
    const o = mktDepth(t),
      s = mktFlood(t);
    return Math.floor(a * o * Math.log1p(e / (o + s)));
  };
function mktTag(t) {
  const e = mktFactor(t);
  return e > 0.97 ? "" : `<span class="cb-red">📉 market flooded: ${Math.round(100 * e)}% price</span>`;
}
((saleTake = function (t, e, a) {
  if (e <= 0) return 0;
  const o = mktQuote(t, e, a),
    s = mktFlood(t) + e;
  return (((S.mkt ||= {})[t] = [s, now()]), s < 0.001 * mktDepth(t) && delete S.mkt[t], o);
}),
  (geBuyPrice = ((t) =>
    function (e) {
      return Math.max(t(e), Math.ceil(ITEMS[e].value * Math.max(1, M.sell) * geF(e) * 1.05));
    })(geBuyPrice)));
const NOBUY = new Set([
  "rift_essence",
  "celestial_core",
  "echo_shard",
  "leviathan_scale",
  "star_coral",
  "voidborn_pearl",
  "dragon_metal_shard",
  "pirate_doubloon",
]);
(ATIERS.forEach((t) => {
  (NOBUY.add(t.id + "_ore"), NOBUY.add(t.id + "_bar"), Object.keys(t.extra || {}).forEach((t) => NOBUY.add(t)));
}),
  (geBuy = ((t) =>
    function (e, a) {
      return NOBUY.has(e) ? toast(`${ITEMS[e].name} can't be bought: gather, loot or sail for it yourself.`, "warn") : t(e, a);
    })(geBuy)),
  (geRow = ((t) =>
    function (e, a) {
      if ("sell" !== a && NOBUY.has(e))
        return `<div class="ge-row"><span class="ar-icon">${itemIcon(e)}</span><span class="ar-main"><b>${ITEMS[e].name}</b><small class="muted">Not for sale: gather, loot or sail for it</small></span></div>`;
      const o = t(e, a),
        s = "sell" === a ? mktTag(e) : "";
      return s ? o.replace("</small></span>", ` · ${s}</small></span>`) : o;
    })(geRow)));
const AUTO_MAX_VALUE = 150,
  AUTO_OK = new Set();
for (const t of STATION_ACTIONS.herb || [])
  for (const e in t.inp || {})
    ITEMS[e] &&
      "herb" !== ITEMS[e].kind &&
      "farm" !== ITEMS[e].cat &&
      !(STATION_ACTIONS.herb || []).some((t) => t.out?.[e]) &&
      AUTO_OK.add(e);
((autoSupplyTick = function () {
  if (S.autoSupply && "ironman" !== activeChal())
    for (const t in S.autoSupply) {
      if (!S.autoSupply[t]) continue;
      const e = ACTIONS[S.target[t]];
      if (!e?.inp) continue;
      const a = (M.rate[t] || 0) / Math.max(1, e.hp),
        o = Math.max(10, Math.ceil(60 * a));
      for (const [t, a] of Object.entries(e.inp)) {
        const e = a * o - have(t);
        if (e <= 0 || !GE_SET.has(t) || NOBUY.has(t) || (ITEMS[t].value > 150 && !AUTO_OK.has(t))) continue;
        const s = geBuyPrice(t),
          n = Math.min(e, Math.floor((0.25 * S.coins) / s));
        n > 0 &&
          ((S.coins -= n * s),
          add(t, n),
          ((S.bought ||= {})[t] = (S.bought[t] || 0) + n),
          (S.lifetime.autoSpent = (S.lifetime.autoSpent || 0) + n * s));
      }
    }
}),
  (viewSkill = ((t) =>
    function () {
      return "sailing" === UI.skill
        ? voyageView()
        : t()
            .replace(/<div class="panel buybar">[\s\S]*?<\/div>/, "")
            .replace(
              /Buying missing ingredients from the Trading Post[^<]*/,
              "Topping up cheap basic ingredients (worth ≤ 🪙150) from the Trading Post",
            )
            .replace(
              "Automatically buy this recipe’s missing ingredients",
              "Automatically buy cheap basic ingredients (vials, feathers, essence…)",
            );
    })(viewSkill)),
  (openItemModal = ((t) =>
    function (e, a) {
      t(e, a);
      const o = $("#modal");
      if (!o || a) return;
      (NOBUY.has(e) && o.querySelectorAll('[data-act="ge-x"][data-mode="buy"]').forEach((t) => t.remove()),
        o.querySelectorAll('[data-act="sell"],[data-act="ge-sell"]').forEach((t) => {
          const a = +t.dataset.q,
            o = t.querySelector("small");
          if (!a || !o) return;
          const s = "sell" === t.dataset.act ? sellPrice(e) : geSellPrice(e);
          o.textContent = "🪙" + fmt(mktQuote(e, a, s));
        }));
      const s = mktTag(e),
        n = o.querySelector(".item-modal p, p");
      s &&
        n &&
        n.insertAdjacentHTML(
          "afterend",
          `<p class="small">${s} <span class="muted">· selling lots of one item drops its price; it recovers over a few hours</span></p>`,
        );
    })(openItemModal)),
  (function () {
    for (const t of Object.values(ACTIONS)) {
      if (!t.inp || !t.out) continue;
      const e = Object.entries(t.inp).reduce((t, [e, a]) => t + (ITEMS[e]?.value || 0) * a, 0);
      if (e <= 0) continue;
      const a = Object.entries(t.out).filter(([t]) => ITEMS[t]);
      if (1 !== a.length) continue;
      const [o, s] = a[0],
        n = Math.ceil((4 * e) / s);
      ITEMS[o].value > n && ITEMS[o].value > 2e3 && (ITEMS[o].value = n);
    }
  })());
const SELL_SOFT = 10,
  PROD_SOFT = 1 / 0,
  soft = (t, e) => (t <= e ? t : e * Math.sqrt(t / e));
((recalc4 = ((t) =>
  function () {
    if ((t(), S?.asc)) {
      ((M.sellRaw = M.sell), (M.sell = soft(M.sell, 10)), (M.prodRaw = 0), (M.prodEff = 0));
      for (const t of STATION_ORDER) {
        const e = (1 + 0.01 * LV[STATIONS[t].skill]) * toolMult(t) || 1,
          a = 0.5 * (S.workers[t] || 0),
          o = M.tap[t] / e;
        if (((M.tap[t] = e * soft(o, 1 / 0)), a > 0)) {
          const o = M.rate[t] / (a * e);
          ((M.rate[t] = a * e * soft(o, 1 / 0)), o > M.prodRaw && ((M.prodRaw = o), (M.prodEff = soft(o, 1 / 0))));
        }
      }
      ((M.rate.harbour = 0), (M.tap.harbour = 0));
    }
  })(recalc4)),
  (viewStats2 = ((t) =>
    function () {
      return (
        t() +
        `<div class="panel small"><h3>📉 Sell soft cap</h3><p>Your sell bonus grows more slowly past ×10 (square root of the extra).</p>\n    <p>Sell bonus: ×${fmtD(M.sellRaw || M.sell)} → <b>×${fmtD(M.sell)}</b> <span class="muted">(full value up to ×10)</span></p></div>`
      );
    })(viewStats2)),
  (VIEWS.stats = ((t) =>
    function () {
      return rebrand(t());
    })(viewStats2)));
const VOY = {
  sl_trade: [5, {}, 12],
  sl_trawler: [10, { plank: 5 }, 20],
  sl_pirates: [20, { oak_plank: 10, scroll_ember: 10 }, 6],
  sl_salvage: [30, { birch_plank: 10, lobster: 10 }, 4],
  sl_dragon: [45, { redmaple_plank: 10, swordfish: 15 }, 3],
  sl_trench: [60, { magic_plank: 10, shark: 20 }, 2],
  sl_star: [90, { elder_plank: 12, shark: 30 }, 3],
  sl_leviathan: [120, { elder_plank: 20, scroll_infernowave: 20, shark: 40 }, 1],
};
for (const t in VOY)
  if (ACTIONS[t]) for (const e in VOY[t][1]) ITEMS[e] || delete VOY[t][1][e];
  else delete VOY[t];
const shipSlots = () => Math.min(5, 1 + Math.floor(Math.sqrt((S.workers.harbour || 0) / 5))),
  nextShipAt = () => {
    const t = shipSlots();
    return t >= 5 ? null : 5 * t * t;
  },
  voyDur = (t) => (6e4 * VOY[t][0] * Math.pow(0.94, shipLvl("hull"))) / (S.pets.seagull ? 1.1 : 1),
  voyCargoMult = (t) =>
    (1 + Math.max(0, LV.sailing - ACTIONS[t].lvl) / 50) *
    (1 + 0.15 * shipLvl("sails")) *
    (1 + 0.01 * (S.workers.harbour || 0)) *
    (M.depthPow || 1),
  voySupOk = (t) => Object.entries(VOY[t][1]).every(([t, e]) => have(t) >= e),
  voyOk = (t) => VOY[t] && LV.sailing >= ACTIONS[t].lvl && voySupOk(t);
function voyLaunch(t, e, a = now()) {
  if (!voyOk(e)) return !1;
  for (const [t, a] of Object.entries(VOY[e][1])) remove(t, a);
  return (((S.voy ||= [])[t] = { k: e, start: a, end: a + voyDur(e) }), !0);
}
function voyReturn(t) {
  const e = t.k,
    a = ACTIONS[e],
    o = voyCargoMult(e),
    s = {};
  for (const [t, n] of Object.entries(a.out)) {
    const a = VOY[e][2] * n * o,
      l = Math.floor(a) + (rnd() < a % 1 ? 1 : 0);
    l && (add(t, l), logItem(t, l), (s[t] = l));
  }
  if (rnd() < Math.min(0.8, 0.08 * (1 + 0.25 * shipLvl("cannon")) * M.luck)) {
    const t = pickWeighted([
      ["clue_elite", 4],
      ["voidborn_pearl", 2],
      ["leviathan_scale", LV.sailing >= 120 ? 1 : 0],
      ["mystery_box", 6],
    ]);
    (add(t, 1), logItem(t, 1), (s[t] = (s[t] || 0) + 1));
  }
  return (
    gainXP("sailing", a.xp * VOY[e][0] * 8 * ("function" == typeof farmMult ? farmMult() : 1)),
    rnd() < (1 / 150) * M.luck && givePet("seagull"),
    (S.lifetime.voyages = (S.lifetime.voyages || 0) + 1),
    s
  );
}
function voyTick() {
  if (!S.voy) return;
  const t = now(),
    e = 36e5 * offlineHours(),
    a = {};
  let o = 0;
  for (let s = 0; s < S.voy.length; s++) {
    let n = S.voy[s],
      l = 0;
    for (; n && n.end <= t && l++ < 300;) {
      const l = voyReturn(n);
      o++;
      for (const t in l) a[t] = (a[t] || 0) + l[t];
      ((S.voy[s] = null), (n = S.voyAuto && s < shipSlots() && n.end > t - e && voyLaunch(s, n.k, n.end) ? S.voy[s] : null));
    }
  }
  if (!o) return;
  const n = `⛵ ${o > 1 ? o + " voyages" : "Your ship"} returned: ${
    Object.entries(a)
      .map(([t, e]) => `${fmt(e)} ${ITEMS[t].name}`)
      .join(", ") || "nothing this time"
  }`;
  OFF ? OFFLOG.push(n) : (toast(n, "rare", 5e3), SFX.play("coin"), (UI.force = !0));
}
let voyT = 0;
function voyageView() {
  const t = shipSlots(),
    e = S.voy || [],
    a = nextShipAt(),
    o = Array.from({ length: t }, (t, a) => {
      const o = e[a];
      if (!o)
        return `<div class="voy-ship idle">⚓ <b>Ship ${a + 1}</b> <small class="muted">in harbour: pick a voyage below</small></div>`;
      return `<div class="voy-ship">⛵ <b>Ship ${a + 1}: ${ACTIONS[o.k].name}</b> <small>back in <b data-voy="${a}">${fmtTime(Math.max(0, o.end - now()) / 1e3)}</b></small><div class="voy-bar"><div class="voy-fill" style="width:${Math.min(100, (100 * (now() - o.start)) / (o.end - o.start))}%"></div></div></div>`;
    }).join(""),
    s = e.slice(0, t).filter(Boolean).length < t,
    n = Object.entries(VOY)
      .map(([t, [e, a, o]]) => {
        const n = ACTIONS[t],
          l = LV.sailing < n.lvl,
          i = Object.keys(n.out)[0],
          r = o * voyCargoMult(t),
          c =
            Object.entries(a)
              .map(([t, e]) => `<span class="${have(t) >= e ? "" : "cb-red"}">${e} ${ITEMS[t].name.toLowerCase()}</span>`)
              .join(" · ") || "no supplies needed";
        return `<div class="upg ${l ? "locked" : ""}"><div class="upg-icon">${itemIcon(i)}</div><div class="upg-main"><b>${n.name}</b> <small class="muted">Lv ${n.lvl} · ${fmtTime(voyDur(t) / 1e3)}</small>\n      <small>Cargo ≈ ${fmtD(r)} × ${ITEMS[i].name} · ${fmt(n.xp * e * 8 * ("function" == typeof farmMult ? farmMult() : 1) * M.xp * SKILL_XP_RATE)} xp</small><small>Supplies: ${c}</small></div>\n      ${l ? `<span class="muted">Lv ${n.lvl}</span>` : `<button class="btn ${s && voySupOk(t) ? "" : "poor"}" data-act="voy-send" data-id="${t}">Send</button>`}</div>`;
      })
      .join("");
  return (
    skillHead("sailing") +
    `<div class="panel voy"><h3>⛵ Your fleet <small class="muted">${t}/5 ships</small></h3>${o}\n    <div class="row-between voy-auto"><small>🔁 Auto-resend: ships set off again on the same voyage if you have the supplies (while offline too, up to your offline limit)</small><button class="btn ${S.voyAuto ? "danger" : ""}" data-act="voy-auto">${S.voyAuto ? "On" : "Off"}</button></div>\n    <div class="row-between voy-auto"><small>🧑‍✈️ Deckhands: <b>${fmt(S.workers.harbour || 0)}</b> · +1% cargo each${a ? ` · next ship at ${a}` : " · fleet complete"}</small><span><button class="btn" data-act="hire" data-st="harbour" data-k="1">Hire<small data-hire="harbour:1"></small></button><button class="btn" data-act="hire" data-st="harbour" data-k="10">×10<small data-hire="harbour:10"></small></button></span></div></div>\n    <div class="panel"><h3>🗺️ Voyages <small class="muted">ships sail for real time and bring back a big haul</small></h3><div class="list">${n}</div></div>${shipPanel().replace(/Sailing speed \+20% per level \(now \+\d+%\)/, `Voyages 6% shorter per level (now −${Math.round(100 * (1 - Math.pow(0.94, shipLvl("hull"))))}%)`)}`
  );
}
((tickCore = ((t) =>
  function (e) {
    (t(e), (voyT += e), voyT >= 1 && ((voyT = 0), voyTick()));
  })(tickCore)),
  (liveUpdate = ((t) =>
    function () {
      (t(),
        document.querySelectorAll("[data-voy]").forEach((t) => {
          const e = S.voy?.[+t.dataset.voy];
          if (!e) return;
          const a = Math.max(0, e.end - now());
          t.textContent = fmtTime(a / 1e3);
          const o = t.closest(".voy-ship")?.querySelector(".voy-fill");
          o && (o.style.width = Math.min(100, (100 * (now() - e.start)) / (e.end - e.start)) + "%");
        }));
    })(liveUpdate)),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view && "sailing" === UI.skill ? t() + JSON.stringify(S.voy || []) + shipSlots() + (S.voyAuto ? 1 : 0) : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      if (["voy-send", "voy-auto"].includes(a)) {
        if ((t.stopImmediatePropagation(), "voy-auto" === a)) S.voyAuto = !S.voyAuto;
        else {
          const t = e.dataset.id,
            a = shipSlots();
          S.voy ||= [];
          const o = Array.from({ length: a }, (t, e) => e).find((t) => !S.voy[t]);
          void 0 === o
            ? toast("All your ships are at sea. Hire deckhands for more ships.", "warn")
            : voyOk(t)
              ? (voyLaunch(o, t), SFX.play("click"), toast(`⛵ Ship ${o + 1} sets sail: ${ACTIONS[t].name}`))
              : toast(
                  `You need supplies: ${Object.entries(VOY[t][1])
                    .map(([t, e]) => `${e} ${ITEMS[t].name}`)
                    .join(", ")}`,
                  "warn",
                );
        }
        ((UI.force = !0), render(), liveUpdate());
      }
    },
    !0,
  ));
for (const t of ["star_coral", "voidborn_pearl", "dragon_metal_shard", "pirate_doubloon", "trade_goods"])
  SOURCES[t] && (SOURCES[t] = SOURCES[t].map((t) => t.replace(/^Sailing/, "Sailing voyage")));
function boot21() {
  (boot20(), recalc(), voyTick(), (UI.force = !0), render());
}
(ach("fleet", "Admiral", "Command a fleet of 5 ships", "⚓", () => shipSlots() >= 5, 20),
  ach("voyager", "Voyager", "Complete 100 voyages", "🗺️", (t) => (t.S.lifetime.voyages || 0) >= 100, 15),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
//# sourceURL=ext21.js
