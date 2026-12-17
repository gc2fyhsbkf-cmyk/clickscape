"use strict";
SHAPES.mattock = (e) =>
  `<path d="M6.5 24.5 L9 28.5 L22.5 8.5 Q24.5 4.5 28.5 6 Q31 8 28 11.5" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>\n  <path d="M6.5 24.5 L9 28.5 L22.5 8.5 Q24.5 4.5 28.5 6 Q31 8 28 11.5" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>\n  <path d="M10 26 L22 8.8" stroke="${shade(e, 0.45)}" stroke-width="1" stroke-linecap="round"/><path d="M26.6 6.9 L28.3 10" stroke="#000" stroke-width="1.1" stroke-linecap="round"/>`;
for (const e in _iconCache) ("mattock" !== ITEMS[e]?.kind && "mattock" !== ITEMS[e]?.slot) || delete _iconCache[e];
for (const e of STATION_ACTIONS.thieve || []) e.thieve?.clue && !e.thieve._clue70 && ((e.thieve.clue[1] *= 0.7), (e.thieve._clue70 = 1));
const SOLVE_TIERS = ["easy", "medium", "hard", "elite", "master"].filter((e) => ITEMS["clue_" + e] && ITEMS["casket_" + e]),
  SOLVE_LV = { easy: 1, medium: 30, hard: 80, elite: 150, master: 400 };
for (const e of SOLVE_TIERS)
  item("solver_" + e, `Map solver (${e})`, 50 * (1 + SOLVE_TIERS.indexOf(e)) ** 3, {
    cat: "misc",
    kind: "solver",
    tint: CLUE_TIERS[e]?.tint || "#c03a3a",
    solves: e,
    desc: `Solves one ${e} treasure map instantly: the map goes straight to its treasure chest.`,
  });
((SHAPES.solver = (e) =>
  `<circle cx="16" cy="16" r="11" fill="#e8d8a8" stroke="#000" stroke-width="1.6"/><circle cx="16" cy="16" r="8" fill="none" stroke="${e}" stroke-width="2"/>\n  <path d="M16 7 L19 16 L16 25 L13 16 Z" fill="${e}" stroke="#000" stroke-width="1"/><path d="M16 7 L19 16 L13 16 Z" fill="#c02020"/><circle cx="16" cy="16" r="1.6" fill="#000"/>`),
  (LADDERS.solver = {}));
for (const e of SOLVE_TIERS) LADDERS.solver["solver_" + e] = SOLVE_LV[e];
LADDER_ORDER.solver = SOLVE_TIERS.map((e) => "solver_" + e);
const solverFor = (e) =>
  e.boss && e.lvl >= 400 && SOLVE_TIERS.includes("master")
    ? "master"
    : e.lvl >= 150 || e.boss
      ? "elite"
      : e.lvl >= 80
        ? "hard"
        : e.lvl >= 30
          ? "medium"
          : "easy";
function solveMaps(e, t = 1) {
  const o = Math.min(t, have("solver_" + e), have("clue_" + e));
  return o <= 0
    ? 0
    : (remove("solver_" + e, o),
      remove("clue_" + e, o),
      add("casket_" + e, o),
      logItem("casket_" + e, o),
      (S.clues.done[e] = (S.clues.done[e] || 0) + o),
      (S.lifetime.solved = (S.lifetime.solved || 0) + o),
      toast(`🧭 Solved ${o} ${e} treasure map${o > 1 ? "s" : ""}: ${o} treasure chest${o > 1 ? "s" : ""} added to your bank.`, "rare", 4e3),
      o);
}
function boot88() {
  boot87();
  for (const e of MONSTERS) e.tierV = -1;
  (applyBossScale(), (UI.force = !0), render());
}
(!(function () {
  for (const e of MONSTERS) {
    if (NO_TOUCH(e) || !e.d0?.length || e.lvl < 3) continue;
    const t = solverFor(e);
    if (!SOLVE_TIERS.includes(t)) continue;
    if (
      e.d0.some((e) => {
        const t = ITEMS[e[0]];
        return t && e[1] < 1 && (isSig(e[0]) || "tool" === t.cat);
      }) &&
      "master" !== t
    )
      continue;
    const s = "solver_" + t,
      l = "master" === t ? 1 / 150 : e.boss ? 1 / 60 : 1 / 220;
    (e.d0.push([s, l, 1, 1]), (e.tierV = -1));
    const a = (SOURCES[s] ||= []);
    a.length < 10 && a.push(`${e.name} (1/${Math.round(1 / l)})`);
  }
})(),
  (openItemModal = ((e) =>
    function (t) {
      const o = e.apply(this, arguments),
        s = ITEMS[t],
        l = s?.solves || (s?.clue && SOLVE_TIERS.includes(s.clue) ? s.clue : null);
      if (!l) return o;
      const a = Math.min(have("solver_" + l), have("clue_" + l)),
        r = document.querySelector("#modal .item-modal") || document.querySelector("#modal .modal-card"),
        n = `<div class="panel small solver-row">🧭 <b>Map solvers</b>: ${fmt(have("solver_" + l))} ${l} solver${1 === have("solver_" + l) ? "" : "s"} · ${fmt(have("clue_" + l))} ${l} map${1 === have("clue_" + l) ? "" : "s"}${a ? `<div class="row-btns"><button class="btn" data-act="solve" data-id="${l}" data-q="1">Solve 1</button>${a > 1 ? `<button class="btn" data-act="solve" data-id="${l}" data-q="${a}">Solve all ${a}</button>` : ""}</div>` : `<br><small class="muted">You need a ${l} map and a ${l} solver.</small>`}</div>`;
      return (r?.insertAdjacentHTML("beforeend", n), o);
    })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="solve"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const o = t.dataset.id;
      (solveMaps(o, +t.dataset.q || 1), closeModal(), openItemModal("casket_" + o), (UI.force = !0), render());
    },
    !0,
  ));
const BOOT_RAW = (() => {
    try {
      return localStorage.getItem(SAVE_KEY);
    } catch (e) {
      return null;
    }
  })(),
  BOOT_DEFER = { on: !0, skipped: !1, last: 0 };
((simulateOffline = ((e) =>
  function () {
    return BOOT_DEFER.on
      ? (BOOT_DEFER.skipped || (BOOT_DEFER.last = S?.last || 0), void (BOOT_DEFER.skipped = !0))
      : e.apply(this, arguments);
  })(simulateOffline)),
  boot88());
const BOOT_ITEMS = new Set(Object.keys(ITEMS));
//# sourceURL=ext88.js
