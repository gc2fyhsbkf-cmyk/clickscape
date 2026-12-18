const LK_NEED = 3,
  LK = [
    {
      id: "foundry",
      icon: "🏭",
      name: "Foundry",
      a: "rails",
      b: "flux",
      at: "Smithing",
      eff: (n) => "Anvil recipes smelt their own bars from ore when you run out" + (n >= 2 ? ` · ${2 === n ? 1 : 2} ore in 10 saved` : ""),
      cost: (n) => ({
        bronze_bar: [100, 0, 0][n] || 0,
        iron_bar: [0, 150, 0][n] || 0,
        gold_bar: [0, 0, 150][n] || 0,
        plank: 60 * (n + 1),
        coins: 2e4 * (n + 1) * (n + 1),
      }),
    },
    {
      id: "bowyer",
      icon: "🏹",
      name: "Bowyer's Hall",
      a: "handles",
      b: "bench",
      at: "Woodworking",
      eff: (n) => `Arrows are made 15 at a time, ×${[1.5, 1.75, 2][n - 1] || 1.5} faster per arrow (same XP per hour)`,
      cost: (n) => ({ arrow_shaft: 500 * (n + 1), [["plank", "ash_plank", "cedar_plank"][n]]: 80, coins: 15e3 * (n + 1) * (n + 1) }),
    },
    {
      id: "smoke",
      icon: "🔥",
      name: "Smokehouse",
      a: "barrel",
      b: "bait",
      at: "Cooking",
      eff: (n) => `Food heals +${[20, 35, 50][n - 1] || 20}% in combat and on expeditions`,
      cost: (n) => ({
        [["oak_logs", "elm_logs", "redwood_logs"][n]]: 150,
        [["trout", "pike", "bass"][n]]: 100,
        coins: 15e3 * (n + 1) * (n + 1),
      }),
    },
    {
      id: "market",
      icon: "🐟",
      name: "Fish Market",
      a: "lure",
      b: "barrel",
      at: "Fishing",
      eff: (n) => `Sell cooked fish for +${[25, 50, 75][n - 1] || 25}% over the shop price`,
      cost: (n) => ({
        [["plank", "ash_plank", "cedar_plank"][n]]: 100,
        [["sardine", "salmon", "mackerel"][n]]: 150,
        coins: 1e4 * (n + 1) * (n + 1),
      }),
    },
  ]
    .map((L) => ({ ...L, fa: FH_DEF.find((f) => f[0] === L.a), fb: FH_DEF.find((f) => f[0] === L.b) }))
    .filter((L) => L.fa && L.fb),
  lkS = () => (S.links ||= {}),
  lkLv = (id) => lkS()[id] || 0,
  lkOpen = (L) => fhLvl(L.a) >= 3 && fhLvl(L.b) >= 3,
  lkCost = (L) => Object.fromEntries(Object.entries(L.cost(lkLv(L.id))).filter(([k, v]) => v > 0 && ("coins" === k || ITEMS[k]))),
  lkCan = (L) => Object.entries(lkCost(L)).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v)),
  LK_SMELT = {};
for (const a of Object.values(ACTIONS))
  if (a && "furnace" === a.st && !a.retired && a.inp && a.out)
    for (const k of Object.keys(a.out)) /_bar$/.test(k) && !LK_SMELT[k] && (LK_SMELT[k] = a);
function lkSmelt(bar, need) {
  const s = LK_SMELT[bar];
  if (!s || need <= 0) return 0;
  const per = s.out[bar] || 1;
  let can = Math.ceil(need / per);
  for (const [i, q] of Object.entries(s.inp)) can = Math.min(can, Math.floor(have(i) / q));
  if (can <= 0) return 0;
  const save = [0, 0, 0.1, 0.2][lkLv("foundry")] || 0;
  for (const [i, q] of Object.entries(s.inp)) {
    const n = q * can;
    remove(i, n - (/_ore$|^coal$/.test(i) ? Math.floor(n * save) : 0));
  }
  return (add(bar, per * can), per * can);
}
const lkFoundryOn = (e) => lkLv("foundry") > 0 && "anvil" === e?.st && e.inp && Object.keys(e.inp).some((k) => /_bar$/.test(k));
((canMakeOne = ((o) =>
  function (t) {
    if (o.apply(this, arguments)) return !0;
    try {
      if (!lkFoundryOn(t)) return !1;
      for (const [k, q] of Object.entries(t.inp)) {
        if (have(k) >= q) continue;
        if (!/_bar$/.test(k) || !LK_SMELT[k]) return !1;
        const s = LK_SMELT[k];
        if (!Object.entries(s.inp).every(([i, n]) => have(i) >= n * Math.ceil((q - have(k)) / (s.out[k] || 1)))) return !1;
      }
      return !0;
    } catch (e) {
      return !1;
    }
  })(canMakeOne)),
  (doYield = ((o) =>
    function (st, e, a) {
      try {
        if (lkFoundryOn(e)) for (const [k, q] of Object.entries(e.inp)) /_bar$/.test(k) && have(k) < q * a && lkSmelt(k, q * a - have(k));
      } catch (x) {}
      return o.apply(this, arguments);
    })(doYield)));
const LK_ARROWS = Object.values(ACTIONS).filter((a) => a && "fletch" === a.st && /^fl_[a-z]+_arrow$/.test(a.id) && a.inp && a.out);
for (const a of LK_ARROWS) a._lkBase = { inp: { ...a.inp }, out: { ...a.out }, hp: a.hp };
function lkBowyer() {
  const n = lkLv("bowyer"),
    sp = [1, 1.5, 1.75, 2][n];
  for (const a of LK_ARROWS) {
    const B = a._lkBase,
      k = n ? 15 : 1;
    ((a.inp = Object.fromEntries(Object.entries(B.inp).map(([i, q]) => [i, q * k]))),
      (a.out = Object.fromEntries(Object.entries(B.out).map(([i, q]) => [i, q * k]))),
      (a.hp = Math.max(1, Math.round((B.hp * k) / sp))));
  }
}
autoEat = ((o) =>
  function () {
    const c = S.combat,
      before = c?.hp ?? 0,
      r = o.apply(this, arguments);
    try {
      const k = [0, 0.2, 0.35, 0.5][lkLv("smoke")] || 0;
      r && k && (c.hp = Math.min(maxHp(), c.hp + Math.round((c.hp - before) * k)));
    } catch (e) {}
    return r;
  })(autoEat);
const LK_FISH = () =>
    Object.keys(S.bank).filter(
      (id) => S.bank[id] > 0 && ITEMS[id] && ITEMS[id].heal > 0 && /cookedfish|a3c_/.test(ITEMS[id].kind || "") && ITEMS[id].value > 0,
    ),
  lkFishPrice = (id) => Math.round((ITEMS[id].value || 0) * (1 + ([0, 0.25, 0.5, 0.75][lkLv("market")] || 0)));
function lkMarketModal() {
  const list = LK_FISH().sort((a, b) => lkFishPrice(b) * have(b) - lkFishPrice(a) * have(a));
  openModal(
    `<div class="item-modal lk-m"><h2>🐟 Fish Market</h2><p class="muted small">Set buyers pay +${[0, 25, 50, 75][lkLv("market")]}% over the shop price for cooked fish.</p>\n    ${list.map((id) => `<div class="gar-row">${itemIcon(id)}<span>${ITEMS[id].name}<small>${fmt(have(id))} · 🪙${fmt(lkFishPrice(id))} each</small></span><button class="btn small" data-act="lk-sell" data-id="${id}" data-n="10">Sell 10</button><button class="btn small" data-act="lk-sell" data-id="${id}" data-n="all">All</button></div>`).join("") || '<p class="muted">No cooked fish in the bank.</p>'}</div>`,
  );
}
function lkPanel() {
  if (!LK.length) return "";
  const rows = LK.map((L) => {
    const n = lkLv(L.id),
      open = lkOpen(L),
      cost = lkCost(L),
      side = (f) => `${f[1]} ${f[2]} ${Math.min(fhLvl(f[0]), 3)}/3`,
      btn = open
        ? n >= 3
          ? '<small class="muted">Max level</small>'
          : `<small class="muted">${Object.entries(cost)
              .map(([k, v]) => ("coins" === k ? `🪙${fmt(v)}` : `${fmt(v)} ${ITEMS[k].name}`))
              .join(
                " · ",
              )}</small><button class="btn small" data-act="lk-build" data-id="${L.id}" ${lkCan(L) ? "" : "disabled"}>${n ? `Upgrade to ${n + 1}` : "Build"}</button>`
        : `<small class="muted">Needs ${side(L.fa)} · ${side(L.fb)}</small>`;
    return `<div class="lk-row ${n ? "built" : open ? "open" : ""}"><span class="lk-ic">${L.icon}</span><span class="lk-main"><b>${L.name}${n ? ` <small>level ${n}</small>` : ""}</b><small>${L.fa[2]} + ${L.fb[2]} · ${L.at}</small><small>${L.eff(Math.max(1, n))}</small>${btn}${"market" === L.id && n ? '<button class="btn small" data-act="lk-market">Open market</button>' : ""}</span></div>`;
  }).join("");
  return `<details class="panel lk-p" ${LK.some((L) => lkOpen(L)) ? "open" : ""}><summary><b>🔗 Linked buildings</b> <small class="muted">two features at level 3 unlock one</small></summary>${rows}</details>`;
}
(document.addEventListener(
  "click",
  (ev) => {
    const b = ev.target.closest?.('[data-act^="lk-"]');
    if (!b) return;
    ev.stopImmediatePropagation();
    const a = b.dataset.act;
    if ("lk-build" === a) {
      const L = LK.find((x) => x.id === b.dataset.id);
      if (L && lkOpen(L) && lkLv(L.id) < 3 && lkCan(L)) {
        for (const [k, v] of Object.entries(lkCost(L))) "coins" === k ? (S.coins -= v) : remove(k, v);
        ((lkS()[L.id] = lkLv(L.id) + 1), lkBowyer());
        try {
          toast(`${L.icon} ${L.name} ${lkLv(L.id) > 1 ? `upgraded to level ${lkLv(L.id)}` : "built"}: ${L.eff(lkLv(L.id))}`, "rare", 5e3);
        } catch (e) {}
        recalc();
      }
      return ((UI.force = !0), void render());
    }
    if ("lk-market" === a) return lkMarketModal();
    if ("lk-sell" === a) {
      const id = b.dataset.id,
        n = "all" === b.dataset.n ? have(id) : Math.min(10, have(id));
      return (n > 0 && !1 !== remove(id, n) && gainCoins(lkFishPrice(id) * n), (UI.force = !0), lkMarketModal());
    }
  },
  !0,
),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        lkBowyer();
      } catch (e) {}
      return r;
    })(load)));
try {
  lkBowyer();
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".lk-p summary{cursor:pointer}.lk-row{display:grid;grid-template-columns:34px 1fr;gap:6px;padding:6px;margin-top:6px;border-radius:10px;background:rgba(255,255,255,.04)}.lk-row.open{border:1px solid #d6b46b}.lk-row.built{border:1px solid #7be07b}\n.lk-ic{font-size:1.5rem}.lk-main{display:flex;flex-direction:column;gap:2px;min-width:0}.lk-main small{color:var(--muted)}.lk-main .btn{align-self:flex-start;margin-top:3px}"),
    document.head.appendChild(s));
}
//# sourceURL=links.js
