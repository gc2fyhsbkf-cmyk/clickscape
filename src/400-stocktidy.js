// v14.56 · the item counts under a skill scene: names on up to two lines (no more "Spru… 404"), rows balanced (4 → 2×2,
// 5 → 3+2, 6 → 3+3), and "Materials" as its own heading instead of a cell in the middle of the grid.
const stCols = (n) => (n <= 1 ? 1 : n === 2 || n === 4 ? 2 : 3);
fieldStock = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      if (!/class="fr-list"/.test(h)) return h;
      const t = document.createElement("template");
      t.innerHTML = h;
      const list = t.content.querySelector(".fr-list");
      if (!list) return h;
      const prod = [], mat = [];
      let into = prod;
      for (const e of [...list.children]) {
        if (e.classList.contains("fr-sub")) { into = mat; continue; }
        if (e.classList.contains("fr-row")) into.push(e);
      }
      const grid = (rows, cls) => {
        const g = document.createElement("div");
        g.className = `fr-list st-grid ${cls}`;
        g.style.setProperty("--st-c", stCols(rows.length));
        if (stCols(rows.length) === 3) g.classList.add("st-3");
        for (const r of rows) {
          const nm = r.querySelector("span");
          if (nm) nm.className = "st-nm";
          g.appendChild(r);
        }
        return g;
      };
      const frag = document.createDocumentFragment();
      if (prod.length) frag.appendChild(grid(prod, "st-prod"));
      if (mat.length) {
        const hd = document.createElement("div");
        hd.className = "st-head";
        hd.textContent = "Materials";
        frag.appendChild(hd);
        frag.appendChild(grid(mat, "st-mat"));
      }
      list.replaceWith(frag);
      return t.innerHTML;
    } catch (e) {
      return h;
    }
  })(fieldStock);
(() => {
  const s = document.createElement("style");
  s.textContent = `.fres .fr-list.st-grid{display:grid!important;grid-template-columns:repeat(var(--st-c),minmax(0,1fr))!important;gap:6px;overflow:visible}
.fres .st-grid .fr-row{min-height:52px;padding:5px 8px;gap:7px}
.fres .st-grid .fr-row .ico{width:30px;height:30px;flex:none}
.fres .st-grid .st-nm{flex:1;min-width:0;font-size:.74rem;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;word-break:normal;overflow-wrap:normal;hyphens:auto}
.fres .st-grid .fr-row b{flex:none;font-size:.95rem}
.fres .st-3 .fr-row{display:grid!important;grid-template-columns:auto 1fr;grid-template-areas:'i b' 'n n';align-items:center;row-gap:3px;padding:6px 8px}
.fres .st-3 .fr-row .ico{grid-area:i}.fres .st-3 .fr-row b{grid-area:b;text-align:right}.fres .st-3 .st-nm{grid-area:n;font-size:.7rem}
.fres .st-head{font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin:10px 2px 5px}`;
  document.head.appendChild(s);
})();
// v14.56 · the "Next goal" strip: the goal's name gets the full width (it was clipped by the spin column)
(() => {
  const s = document.createElement("style");
  s.textContent = `.ch-strip .ch-row{grid-template-columns:1fr auto auto!important;row-gap:3px}
.ch-strip .ch-k{grid-column:1;grid-row:1}.ch-strip .ch-n{grid-column:2;grid-row:1;align-self:center;font-size:.72rem}
.ch-strip .ch-r{grid-column:3;grid-row:1}
.ch-strip .ch-t{grid-column:1/-1!important;grid-row:2;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;max-height:none!important;display:block!important}
.ch-strip .ch-bar{grid-column:1/-1;grid-row:3}`;
  document.head.appendChild(s);
})();
// v14.56 · Improve tabs: "Bind" was clipped in the two-pane menu
(() => { const s = document.createElement("style"); s.textContent = `.imp-tabs .imp-t{flex:0 0 auto!important;min-width:0!important;width:auto!important;max-width:none!important;white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important}`; document.head.appendChild(s); })();
// v14.56 · Chance Cards: an overdue one used to pop the moment you opened the game, every time. Now an overdue card only
// survives the reopen 1 time in 4 (and turns up somewhere in the first minute); otherwise the timer starts over.
function ccReopen() {
  try {
    if (!S || !S.nextEvent || Date.now() < S.nextEvent) return;
    if (Math.random() < 0.25) S.nextEvent = Date.now() + 1e3 * (10 + Math.random() * 50);
    else scheduleEvent();
  } catch (e) {}
}
setTimeout(ccReopen, 0);   // after the save is restored at boot
load = ((o) => function () { const r = o.apply(this, arguments); ccReopen(); return r; })(load);
// v14.56 · out-levelled resources: proficiency grows faster the further you are above them (×1 at its level, +1× per 15
// levels above, up to ×5), so old resources reach their XP-bonus and extra-item perks quickly instead of being dead weight.
profCarry = function (a) {
  try {
    const sk = STATIONS[a.st]?.skill, d = (LV[sk] || 1) - (a.lvl != null && a.lvl < 9999 ? a.lvl : a._L || 1); // v14.98: its level at this AC
    return Math.min(5, 1 + Math.max(0, d) / 15);
  } catch (e) { return 1; }
};
// v14.56 · searching nests opens a small loot window (it was a toast hidden behind the bird-house window)
bhSearch = function (id, all) {
  const t = ITEMS[id]?.nest;
  if (!t) return;
  const n = all ? have(id) : Math.min(1, have(id));
  if (!n) return;
  remove(id, n);
  const pool = bhSeeds(), got = {};
  for (let k = 0; k < n; k++) {
    const lo = Math.floor((pool.length * (t - 1)) / 6), hi = Math.max(lo + 1, Math.floor((pool.length * (t + 1)) / 6)), sd = pool[rint(lo, Math.min(pool.length - 1, hi))];
    sd && (got[sd] = (got[sd] || 0) + rint(1, 1 + t));
    Math.random() < 0.02 * t && (got[`__gem_c${Math.min(7, t + 1)}`] = (got[`__gem_c${Math.min(7, t + 1)}`] || 0) + 1);
  }
  for (const [k, q] of Object.entries(got)) add(k, q);
  try {
    const items = Object.entries(got);
    openModal(`<div class="item-modal bhl"><h2>🪺 ${fmt(n)} ${esc(ITEMS[id].name)}${n > 1 ? "s" : ""} searched</h2>
      <div class="bhl-house"><div class="bhl-grid">${items.map(([k, q]) => `<div class="bhl-it">${bhLootIcon(k)}<b>${fmt(q)}</b><small>${esc(bhLootName(k))}</small></div>`).join("") || '<small class="muted">Nothing but twigs.</small>'}</div></div>
      <button class="btn big vg-ok" data-act="bh-open">Back to bird houses</button></div>`);
    SFX.play("rare");
  } catch (e) {}
};
// nests: say where they come from
try { for (const id of Object.keys(ITEMS)) if (ITEMS[id]?.nest) (SOURCES[id] ||= []).includes("Bird houses (Trapping)") || SOURCES[id].unshift("Bird houses (Trapping)"); } catch (e) {}
ipSources = ((o) => function (id) {
  const r = o.apply(this, arguments) || [];
  try { if (ITEMS[id]?.nest) r.unshift(ipRow("🐦", "Bird houses", "Trapping · hang a house, bait it, collect: nests are a rarer find", 'data-act="bh-open"')); } catch (e) {}
  return r;
})(ipSources);
// v14.58 · load speed: memoise the melee-gear lookup for the length of one loot-table rebuild
ltAll = ((o) => function () { const was = LTM_MEMO; if (!was) LTM_MEMO = {}; try { return o.apply(this, arguments); } finally { if (!was) LTM_MEMO = null; } })(ltAll);
// v14.59 · tier 2 (anchor level 46: Ferrous ore, Elm logs) opens sooner: the Ferrous bar smelts at 46, and the first
// Ferrous tools (Smithing) and Elm tools (Woodworking) are made from 46 to 48 instead of 48 to 50
function tier2Levels() {
  const shift = (a) => {
    if (!a || a.retired) return;
    if (a._t2L == null) { if (!(a.lvl < 9999)) return; a._t2L = Math.max(46, Math.min(49, a.lvl - 2)); }
    if (Object.getOwnPropertyDescriptor(a, "lvl")?.get?._t2) return;
    const g = () => a._t2L; g._t2 = 1;
    try { Object.defineProperty(a, "lvl", { get: g, set() {}, configurable: !0, enumerable: !0 }); Object.defineProperty(a, "_L", { get: g, set() {}, configurable: !0, enumerable: !0 }); } catch (e) {}
  };
  for (const a of Object.values(ACTIONS)) {
    if (!a || !a.out) continue;
    const o = Object.keys(a.out)[0], sk = STATIONS[a.st]?.skill;
    if (sk === "smithing" && (o === "iron_bar" || ((/^iron_(hatchet|pickaxe)$/.test(o) || /^gt_[a-z]+_1$/.test(o)) && a.inp?.iron_bar))) shift(a);
    else if (sk === "fletching" && a.inp?.elm_logs && (/^gt_[a-z]+_1$/.test(o) || o === "iron_harpoon")) shift(a);
  }
}
try { tier2Levels(); } catch (e) {}
for (const t of [700, 2500, 9000]) setTimeout(() => { try { tier2Levels(); } catch (e) {} }, t);
