"use strict";
const TRIB_RNG = new Set([
    "cut_ruby",
    "cut_diamond",
    "black_dragonhide",
    "green_dragonhide",
    "dragon_bones",
    "red_fuzzling",
    "black_fuzzling",
  ]),
  isCrop = (t) => "herb" === ITEMS[t]?.kind || CROPS.some((e) => (e.cropItem || e.id) === t);
function tierTributes() {
  const t = [],
    e = MAX_LVL.mining || 99;
  return (
    ATIERS.forEach((o, a) => {
      e >= o.lvl + 15 &&
        [
          [o.id + "_bar", 20],
          [o.id + "_logs", 40],
          [o.id + "_fish", 40],
          [o.id + "_pelt", 15],
        ].forEach(([e, o]) => ITEMS[e] && t.push([e, o, 0]));
    }),
    t
  );
}
function tributeFix() {
  (S.lifetime.tribFix99 || !S.tribute || lifeAsc() || tcount() || rollTribute(), (S.lifetime.tribFix99 = 1));
}
rollTribute = function () {
  const t = S.asc.count || 0,
    e = tcount(),
    o = t < 3 && !e && !apoCount(),
    a = e || apoCount() ? 3 : t < 1 ? 1 : t < 3 ? 2 : 3;
  let n = [...TRIBUTE_POOL.filter((e) => e[2] <= t), ...tierTributes()];
  o && (n = n.filter(([t]) => !TRIB_RNG.has(t) && !isCrop(t)));
  const r = tierTributes().map((t) => t[0]);
  (n.sort(() => rnd() - 0.5), n.sort((t, e) => r.indexOf(e[0]) - r.indexOf(t[0])));
  const s = [];
  for (const t of n) {
    if (s.length >= a) break;
    s.some((e) => e[0] === t[0]) || s.push(t);
  }
  const i = (0.35 + 0.15 * Math.min(t, 40)) * (1 + 0.6 * e) * (1 + apoCount());
  S.tribute = { items: s.map(([t, e]) => [t, Math.max(5, Math.round(e * i))]), offer: 1 };
};
const FL_SPEED = 3;
let flMade = {},
  flToastT = 0;
((farmlandTick = function (t) {
  if (
    ((S.farmlands || []).forEach((e, o) => {
      const a = CROP_BY_ID[e.crop];
      if (!a || !e.hands) return;
      const n = (flAcc[o] || 0) + flCps(e, a) * t;
      let r = Math.floor(n);
      if (((flAcc[o] = n - r), !r)) return;
      const s = a.id + "_seed";
      if (have(s) < r) {
        const t = SHOP.seeds.find((t) => t.id === s),
          e = r - have(s);
        t && S.coins >= t.price * e * 2 && ((S.coins -= t.price * e), add(s, e));
      }
      if (((r = Math.min(r, have(s))), !r)) return void (e.idle = !0);
      ((e.idle = !1), remove(s, r));
      const i = a.cropItem || a.id,
        l = Math.max(1, Math.round(r * flYield(a)));
      (add(i, l),
        logItem(i, l),
        (e.made = (e.made || 0) + l),
        (flMade[i] = (flMade[i] || 0) + l),
        gainXP("farming", (a.pxp + (a.hxp * l) / r) * r * 1.5));
    }),
    (flToastT += t),
    flToastT >= 60 && Object.keys(flMade).length)
  ) {
    const t =
      "🌾 Farmlands harvested " +
      Object.entries(flMade)
        .map(([t, e]) => `${fmt(e)} ${ITEMS[t].name}`)
        .join(", ");
    (OFF ? OFFLOG.push(t) : toast(t, "rare", 4e3), (flMade = {}), (flToastT = 0));
  }
}),
  (viewFarming = ((t) =>
    function () {
      const o = (S.farmlands || [])
          .map((t) => {
            const e = CROP_BY_ID[t.crop];
            return e && t.hands ? [e, 3600 * flYield(e) * flCps(t, e)] : null;
          })
          .filter(Boolean),
        a = {};
      o.forEach(([t, e]) => {
        const o = t.cropItem || t.id;
        a[o] = (a[o] || 0) + e;
      });
      return (
        `<div class="panel farm-guide"><h3>🌱 How your farm works</h3>\n    <div class="trib">🟫 <b>Patches</b> <small>· plant & harvest by tapping. Farmhands (${fhN()}) tend them for you and add +${20 * fhN()}% crops.</small></div>\n    <div class="trib">🌾 <b>Farmlands</b> <small>· big fields that grow non-stop with hired hands and buy their own seeds. Best for herbs.</small></div>\n    <div class="trib ${o.length ? "ok" : ""}">📦 <b>Producing now</b> <small>· ${
          o.length
            ? Object.entries(a)
                .map(([t, e]) => `${itemIcon(t)} ${fmt(e)} ${ITEMS[t].name}/hour`)
                .join(" · ")
            : "nothing yet: buy a farmland below, pick a crop and hire hands"
        }</small></div></div>` +
        t()
          .replace(
            /· crops grow \d+% faster<\/small><br><small class="muted">Your workforce also boosts harvests ×([\d.]+) \(more gathering workers = bigger farms\)<\/small>/,
            (t, e) =>
              `· crops grow ${Math.round(100 - 100 * Math.max(0.4, 1 - 0.01 * fhN()))}% faster</small><br><small class="muted">Workforce bonus ×${e} on every harvest</small>`,
          )
          .replace(/≈([\d.,KMBT]+)\/min/g, (t, e) => `≈${e}/min`)
      );
    })(viewFarming)));
let lastLoot = "";
((killMonster = ((t) =>
  function (e) {
    if (OFF) return t(e);
    const o = snapBank();
    t(e);
    const a = diffBank(o),
      n = Object.entries(a.got)
        .sort((t, e) => ITEMS[e[0]].value * e[1] - ITEMS[t[0]].value * t[1])
        .slice(0, 6)
        .map(([t, e]) => `${itemIcon(t)}<span>${e > 1 ? fmt(e) + "× " : ""}${ITEMS[t].name}</span>`);
    (a.coins && n.unshift(`🪙<span>${fmt(a.coins)}</span>`),
      (lastLoot = n.length ? n.join("") : '<span class="muted">nothing this time</span>'));
    const r = document.querySelector('[data-live="killloot"]');
    r && (r.innerHTML = `<small class="muted">Last kill:</small> ${lastLoot}`);
  })(killMonster)),
  (viewCombat = ((t) =>
    function () {
      return t().replace(
        '<div class="fight-btns">',
        `<div class="kill-loot" data-live="killloot">${lastLoot ? `<small class="muted">Last kill:</small> ${lastLoot}` : '<small class="muted">Loot from your last kill shows here</small>'}</div><div class="fight-btns">`,
      );
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (giveKit = ((t) =>
    function () {
      const e = t();
      return (
        (S.kitGear = Object.keys(e.items).filter(
          (t) => ITEMS[t]?.slot && !["pickaxe", "hatchet", "rod", "mattock"].includes(ITEMS[t].slot) && have(t),
        )),
        e
      );
    })(giveKit)),
  (ascend = ((t) =>
    function () {
      const e = S,
        o = S.asc.count;
      if ((t(), S === e || S.asc.count === o || OFF)) return;
      const a = (S.kitGear || []).map((t) => ITEMS[t].name);
      a.length &&
        setTimeout(
          () =>
            toast(
              `🎒 Ascension starter kit added to your bank${a.length ? `: ${a.join(", ")}. Gear equips itself once your levels allow` : ""}.`,
              "pet",
              12e3,
            ),
          1200,
        );
    })(ascend)),
  (transcend2 = ((t) =>
    function (e) {
      const o = tcount();
      (t(e), tcount() > o && (giveKit(), recalc()));
    })(transcend2)));
const gearScore = (t) => {
  const e = ITEMS[t];
  return e ? (e.atk || 0) + (e.str || 0) + (e.def || 0) + (e.ratk || 0) + (e.matk || 0) : 0;
};
let kitT = 0;
tickCore = ((t) =>
  function (e) {
    (t(e),
      (kitT += e),
      kitT < 5 ||
        !S.kitGear?.length ||
        ((kitT = 0),
        (S.kitGear = S.kitGear.filter((t) => {
          const e = ITEMS[t];
          if (!have(t)) return !1;
          if (!reqOk(e.req)) return !0;
          const o = S.equip[e.slot];
          return ((!o || gearScore(o) < gearScore(t)) && (equip(t), OFF || toast(`🎒 Equipped your starter ${e.name}.`)), !1);
        }))));
  })(tickCore);
const KIT_METAL = ["bronze", "iron", "steel"];
((giveKit = function () {
  const t = Math.max(1, S.asc.count || 1),
    e = KIT_METAL[Math.min(t, 3) - 1],
    o = {};
  ["scimitar", "full_helm", "platebody", "platelegs", "kiteshield"].forEach((t) => {
    ITEMS[e + "_" + t] && (o[e + "_" + t] = 1);
  });
  const a = ["shrimp", "trout", "salmon"][Math.min(t, 3) - 1];
  ITEMS[a] && (o[a] = 20 * Math.min(t, 3));
  for (const [t, e] of Object.entries(o)) add(t, e);
  const n = [500, 2e3, 5e3][Math.min(t, 3) - 1];
  return (gainCoins(n), (S.kitGear = Object.keys(o).filter((t) => ITEMS[t]?.slot)), (S.combat.food = a), { items: o, coins: n });
}),
  (ascend = ((t) =>
    function () {
      const e = S,
        o = S.asc.count;
      (t(),
        S !== e &&
          S.asc.count !== o &&
          ((S.carried = [...new Set(Object.values(S.equip).filter(Boolean))]),
          S.carried.forEach((t) => {
            S.locked[t] = !0;
          })));
    })(ascend)));
const isCarried = (t) => (S.carried || []).includes(t);
function boot33() {
  (boot32(), tributeFix(), (UI.force = !0), render());
}
((sell = ((t) =>
  function (e, o) {
    return isCarried(e) ? toast(`${ITEMS[e].name} was carried over from your last run, so it can't be sold.`, "warn") : t(e, o);
  })(sell)),
  (geSell = ((t) =>
    function (e, o) {
      return isCarried(e) ? toast(`${ITEMS[e].name} was carried over from your last run, so it can't be sold.`, "warn") : t(e, o);
    })(geSell)),
  (openItemModal = ((t) =>
    function (e, o) {
      if ((t(e, o), !isCarried(e))) return;
      const a = $("#modal");
      if (!a) return;
      a.querySelectorAll('[data-act="sell"],[data-act="ge-sell"],[data-act="ge-x"][data-mode="sell"]').forEach((t) => t.remove());
      const n = a.querySelector(".item-modal p, p");
      n && n.insertAdjacentHTML("afterend", '<p class="small muted">🔁 Carried over from your last run: can be worn, not sold.</p>');
    })(openItemModal)),
  (autoSellNow = ((t) =>
    function () {
      const e = S.autosell || {},
        o = {};
      for (const t of S.carried || []) e[t] && ((o[t] = 1), (e[t] = !1));
      t();
      for (const t in o) e[t] = !0;
    })(autoSellNow)));
//# sourceURL=ext33.js
