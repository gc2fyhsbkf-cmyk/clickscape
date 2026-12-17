"use strict";
const QUAL = [
    null,
    { n: "Fine", c: "#5ad85a", k: 1.1, p: 0.006, v: 1.6 },
    { n: "Superior", c: "#4aa8ff", k: 1.25, p: 0.0012, v: 3 },
    { n: "Masterwork", c: "#c070ff", k: 1.5, p: 2e-4, v: 8 },
    { n: "Legendary", c: "#ffa020", k: 2, p: 3e-5, v: 25 },
  ],
  Q_STATS = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "prayer"],
  COMBAT_SLOTS = new Set(["head", "body", "legs", "shield", "weapon", "feet", "hands", "cape", "neck", "ring"]),
  qBase = (e) => String(e).split("__q")[0],
  qTier = (e) => +(String(e).split("__q")[1] || 0),
  qCapable = (e) => {
    const t = ITEMS[qBase(e)];
    return !!t && COMBAT_SLOTS.has(t.slot) && !t.cosmetic && !t.outfit && "tool" !== t.cat && Q_STATS.some((e) => t[e] > 0);
  };
function qItem(e, t) {
  if (!t) return e;
  const n = `${e}__q${t}`;
  if (ITEMS[n]) return n;
  const a = ITEMS[e];
  if (!a) return e;
  const o = QUAL[t],
    r = {
      ...a,
      id: n,
      name: `${o.n} ${a.name}`,
      quality: t,
      base: e,
      trim: o.c,
      value: Math.round((a.value || 1) * o.v),
      untradeable: !0,
      rare: t >= 3 || a.rare,
    };
  for (const e of Q_STATS) "number" == typeof a[e] && a[e] > 0 && (r[e] = Math.round(a[e] * o.k * 10) / 10);
  return ((ITEMS[n] = r), (ITEM_ORDER[n] = (ITEM_ORDER[e] || 0) + t / 10), n);
}
function ensureQuality() {
  const e = new Set([
    ...Object.keys(S.bank || {}),
    ...Object.values(S.equip || {}),
    ...Object.keys(S.costume || {}),
    ...(S.carried || []),
    ...(S.kitGear || []),
    ...Object.values(S.loadouts || {}).flatMap((e) => Object.values(e?.equip || {})),
    ...Object.keys(S.locked || {}),
    ...Object.keys(S.fav || {}),
  ]);
  for (const t of e) t && String(t).includes("__q") && qItem(qBase(t), qTier(t));
}
function qOdds(e, t, n = 1) {
  const a = ITEMS[e],
    o = Math.max(1, ...Object.values(a.req || {}), 1),
    r = Math.max(0, (LV[t] || 1) - o),
    s = Math.min(1.5, 1 + r / 120) * ((a.value || 0) < 500 ? 0.5 : 1) * Math.sqrt(M.luck || 1) * n;
  return QUAL.map((e) => (e ? Math.min(0.5, e.p * s) : 0));
}
function rollQ(e) {
  let t = Math.random();
  for (let n = 4; n >= 1; n--) {
    if (t < e[n]) return n;
    t -= e[n];
  }
  return 0;
}
load = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      ensureQuality();
    } catch (e) {}
    return t;
  })(load);
const rr2 = (e) => Math.floor(e) + (Math.random() < e % 1 ? 1 : 0);
doYield = ((e) =>
  function (t, n, a, o) {
    const r = {},
      s = n?.out ? Object.keys(n.out).filter(qCapable) : [];
    for (const e of s) r[e] = have(e);
    const i = e.apply(this, arguments);
    for (const e of s) {
      const n = have(e) - r[e];
      if (n <= 0) continue;
      const a = qOdds(e, STATIONS[t]?.skill),
        o = [];
      if (n <= 50)
        for (let e = 0; e < n; e++) {
          const e = rollQ(a);
          e && (o[e] = (o[e] || 0) + 1);
        }
      else
        for (let e = 1; e <= 4; e++) {
          const t = rr2(n * a[e]);
          t && (o[e] = t);
        }
      let s = 0;
      for (let t = 1; t <= 4; t++)
        if (o[t]) {
          const n = Math.min(o[t], have(e));
          if (n <= 0) continue;
          (remove(e, n), add(qItem(e, t), n), (s = t));
        }
      if (s >= 2 && !OFF) {
        const n = qItem(e, s),
          a = QUAL[s];
        s >= 4 && "function" == typeof fanLegend
          ? fanLegend({
              kind: "🔶 LEGENDARY CRAFT 🔶",
              icon: itemIcon(n),
              name: ITEMS[n].name,
              sub: `Stats ×${a.k} · made at the ${STATIONS[t].name}`,
            })
          : "function" == typeof fanBanner && fanBanner(itemIcon(n), `${a.n} craft!`, `${ITEMS[n].name} · stats ×${a.k}`);
      }
    }
    return i;
  })(doYield);
const reforgeCost = (e) => Math.max(1e3, Math.round(20 * (ITEMS[qBase(e)]?.value || 100) * (1 + qTier(e))));
function reforge(e) {
  const t = qBase(e),
    n = qTier(e);
  if (!qCapable(e) || n >= 4) return;
  const a = e === t ? 2 : 1;
  if (have(t) < a || (e !== t && !have(e))) return toast(`🔨 Reforging needs the item plus one plain ${ITEMS[t].name}.`, "warn", 3500);
  const o = reforgeCost(e);
  if (S.coins < o) return toast(`🔨 Reforging costs 🪙${fmt(o)}.`, "warn");
  const r = Object.entries(STATION_ACTIONS).find(([, e]) => e.some((e) => e.out?.[t]))?.[0];
  ((S.coins -= o), remove(t, 1), e !== t ? remove(e, 1) : remove(t, 1));
  const s = Math.max(n, rollQ(qOdds(t, STATIONS[r]?.skill || "smithing", 6))),
    i = qItem(t, s);
  (add(i, 1),
    recalc(),
    s > n
      ? s >= 4 && "function" == typeof fanLegend
        ? fanLegend({ kind: "🔶 LEGENDARY REFORGE 🔶", icon: itemIcon(i), name: ITEMS[i].name, sub: `Stats ×${QUAL[s].k}` })
        : fanBanner?.(itemIcon(i), `Reforged: ${QUAL[s].n}!`, ITEMS[i].name)
      : toast(`🔨 The reforge holds at ${s ? QUAL[s].n : "plain"} quality. (It never drops a tier.)`, "", 3500),
    closeModal(),
    openItemModal(i));
}
function boot43() {
  (boot42(), ensureQuality(), (UI.force = !0), render());
}
((openItemModal = ((e) =>
  function (t, n) {
    if ((e(t, n), !qCapable(t))) return;
    const a = $("#modal .item-modal") || $("#modal");
    if (!a) return;
    const o = qTier(t),
      r = qBase(t),
      s = QUAL[o],
      i = o
        ? `<p class="small" style="color:${s.c}">◆ ${s.n} quality: stats ×${s.k}</p>`
        : '<p class="small muted">◇ Plain quality. Crafting it can roll Fine, Superior, Masterwork or Legendary.</p>',
      c = qOdds(
        r,
        Object.entries(STATION_ACTIONS).find(([, e]) => e.some((e) => e.out?.[r]))
          ? STATIONS[Object.entries(STATION_ACTIONS).find(([, e]) => e.some((e) => e.out?.[r]))[0]].skill
          : "smithing",
        6,
      ),
      l =
        o < 4 && !n
          ? `<div class="reforge"><button class="btn ${have(r) >= (o ? 1 : 2) && S.coins >= reforgeCost(t) ? "" : "poor"}" data-act="reforge" data-id="${t}">🔨 Reforge · 🪙${fmt(reforgeCost(t))} + 1 plain ${ITEMS[r].name}</button>\n    <small class="muted">Rolls again with 6× odds (Legendary ${fmtD(100 * c[4])}%, Masterwork ${fmtD(100 * c[3])}%). Never drops a tier.</small></div>`
          : "";
    (a.querySelector("h2, h3")?.insertAdjacentHTML("afterend", i), a.insertAdjacentHTML("beforeend", l));
  })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      t && "reforge" === t.dataset.act && (e.stopImmediatePropagation(), reforge(t.dataset.id));
    },
    !0,
  ),
  (bankTiles = ((e) =>
    function () {
      return e().replace(
        /data-act="item" data-id="([a-z0-9_]+__q(\d))">/g,
        (e, t, n) => `${e}<span class="qdot" style="background:${QUAL[+n].c}"></span>`,
      );
    })(bankTiles)));
//# sourceURL=ext43.js
