"use strict";
const PACE_SOFT = 1.2;
paceF = ((e) =>
  function (t, r, a) {
    return e.apply(this, arguments) * (r >= 1 ? 1.2 : 1);
  })(paceF);
try {
  (paceApply(), recalc());
} catch (e) {}
((VIEWS.upgrades = ((e) =>
  function () {
    return e().replace(/<div class="panel asc">[\s\S]*?<\/button><\/div>/, "");
  })(VIEWS.upgrades)),
  (actInfo = ((e) =>
    function (t) {
      const r = e.apply(this, arguments);
      try {
        const e = ACTIONS[t],
          a = VAR_OF[t] || t,
          n = VARS[a];
        if (!e || !n?.length) return r;
        const i = document.querySelector("#modal .act-info");
        if (!i || i.querySelector(".ai-vars")) return r;
        const o = STATIONS[e.st]?.skill,
          c = [a, ...n]
            .map((e) => {
              const r = ACTIONS[e];
              if (!r) return "";
              const a = !r._lock && LV[o] >= r.lvl,
                n = Object.entries(r.out || {})
                  .map(([e, t]) => `${t}× ${ITEMS[e]?.name || e}`)
                  .join(", "),
                i = Object.entries(r.inp || {})
                  .map(([e, t]) => `${t}× ${ITEMS[e]?.name || e}`)
                  .join(", ");
              return `<div class="ai-var ${e === t ? "cur" : ""} ${a ? "" : "locked"}"><b>${r.name}</b><small>${SKILLS[o]?.name || ""} ${r.lvl} · ${fmtD(r.xp)} XP each · effort ${fmt(r.hp)}${i ? ` · uses ${i}` : ""}${n ? ` · gives ${n}` : ""}</small><span>${e === t ? "this one" : a ? "⇄ on its row" : "🔒 Lv " + r.lvl}</span></div>`;
            })
            .join(""),
          s = [...i.querySelectorAll("h3")].find((e) => /^Also at/.test(e.textContent)) || i.querySelector(".tiny.muted");
        s?.insertAdjacentHTML(
          "beforebegin",
          `<h3>⬆️ Richer versions</h3><p class="tiny muted">They share this row in the list: switch with ⇄ once you have the level.</p><div class="ai-list ai-vars">${c}</div>`,
        );
      } catch (e) {}
      return r;
    })(actInfo)));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".ai-var{display:grid;grid-template-columns:1fr auto;column-gap:8px;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.07)}\n.ai-var b{font-size:.86rem}.ai-var small{grid-column:1;font-size:.72rem;color:var(--muted)}.ai-var span{grid-row:1 / span 2;grid-column:2;align-self:center;font-size:.72rem;font-weight:700;color:var(--yellow)}\n.ai-var.cur{border-color:var(--orange)}.ai-var.locked{opacity:.6}.ai-vars{display:flex;flex-direction:column;gap:5px}"),
    document.head.appendChild(e));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext136.js
