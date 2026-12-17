"use strict";
const PACE_SOFT2 = 1.35;
paceF = ((t) =>
  function (e, a, n) {
    return t.apply(this, arguments) * (a >= 1 ? 1.35 : 1);
  })(paceF);
const V_EXCL = /stormsurge|riftguard|frostbrazier|magmatitan|^m_star$|^m_essence$|crush_nest/,
  V_NAMES2 = { mine: ["Rich", "Richer", "Gleaming", "Glittering"], field: null, pasture: ["Busy", "Thriving", "Bustling", "Prize"] };
{
  let t = 0;
  for (const e of SKILL_ORDER)
    for (const a of SKILL_STATIONS[e] || []) {
      const e = (STATION_ACTIONS[a] || []).filter(
          (t) => !(t.star || t.crate || VAR_OF[t.id] || t.variantOf || "number" != typeof t._L || null == t._s || V_EXCL.test(t.id)),
        ),
        n = 99;
      for (let r = 0; r <= SPREAD; r++) {
        const o = e.filter((t) => t._s === r);
        if (!o.length) continue;
        if (o.some((t) => VARS[t.id]?.length)) continue;
        const s = o.slice().sort((t, e) => e._L - t._L || e.xp / e.hp - t.xp / t.hp)[0],
          i = Math.max(...o.map((t) => t._L)),
          c = Math.min(n - 30, Math.max(30, i + 10)),
          p = (n - 8 - c) / 3;
        (V_NAMES2[a] && !V_NAMES[a] && (V_NAMES[a] = V_NAMES2[a]),
          V_TIER_M.forEach((e, a) => {
            const n = Math.round(c + p * a),
              o = mkVariant(s, a, n);
            ACTIONS[o.id] ||
              ((o._s = r),
              (o._E = s._E),
              (o._L = n),
              delete o._lock,
              (o.lvl = n),
              A7(o),
              (VAR_OF[o.id] = s.id),
              (VARS[s.id] ||= []).push(o.id),
              t++);
          }));
      }
    }
  try {
    applyStars();
  } catch (t) {}
  console.log("v10.39 rich tiers added:", t);
}
const vOpen2 = (t) => {
  const e = ACTIONS[t];
  return !!e && !e._lock && LV[STATIONS[e.st]?.skill] >= e.lvl;
};
function vPicker(t) {
  const e = ACTIONS[t];
  if (!e) return;
  const a = e.st,
    n = STATIONS[a]?.skill,
    r = [t, ...(VARS[t] || [])],
    o = ("function" == typeof vShown ? vShown : varShown)(t),
    s = r
      .map((e, a) => {
        const r = ACTIONS[e];
        if (!r) return "";
        const s = vOpen2(e),
          i = Object.entries(r.out || {})
            .map(([t, e]) => `${e}× ${ITEMS[t]?.name || t}`)
            .join(", "),
          c = Object.entries(r.inp || {})
            .map(([t, e]) => `${e}× ${ITEMS[t]?.name || t}`)
            .join(", "),
          l = r._lock ? `🔒 ${SKILLS[n].name} ★${r._s}` : s ? "" : `🔒 ${SKILLS[n].name} ${r.lvl}`;
        return `<button class="vp-row ${e === o ? "cur" : ""}" ${s ? `data-act="var-pick" data-id="${t}" data-to="${e}"` : "disabled"}><span class="vp-n">${a + 1}</span><span class="vp-main"><b>${r.name}</b><small>${fmtD(r.xp)} XP each${c ? ` · uses ${c}` : ""}${i ? ` · gives ${i}` : ""}</small></span><span class="vp-st">${e === o ? "✓ selected" : l || "pick"}</span></button>`;
      })
      .join("");
  openModal(
    `<div class="vp"><h2>Choose a tier</h2><p class="small muted">${e.name.replace(/^\p{Extended_Pictographic}️?\s*/u, "")} and its richer versions. Richer tiers give more XP per second.</p><div class="vp-list">${s}</div></div>`,
  );
}
(window.addEventListener(
  "click",
  (t) => {
    const e = t.target.closest('[data-act="var-swap"]');
    if (e) return (t.stopImmediatePropagation(), t.preventDefault(), void vPicker(e.dataset.id));
    const a = t.target.closest('[data-act="var-pick"]');
    if (!a) return;
    (t.stopImmediatePropagation(), t.preventDefault());
    const n = a.dataset.id,
      r = a.dataset.to,
      o = ACTIONS[n]?.st;
    if (!o) return;
    (S.varPick ||= {})[n] = r;
    const s = S.target?.[o];
    if (s === n || VAR_OF[s] === n) {
      S.target[o] = r;
      try {
        S.prog[o] = 0;
      } catch (t) {}
      recalc();
    }
    (closeModal(), (UI.force = !0), render());
  },
  !0,
),
  (VIEWS.skill = ((t) =>
    function () {
      const e = t();
      return e.indexOf("var-swap") < 0
        ? e
        : e.replace(/<span class="var-swap" data-act="var-swap" data-id="([^"]+)" data-to="[^"]*" role="button">[^<]*<\/span>/g, (t, e) => {
            const a = [e, ...(VARS[e] || [])],
              n = ("function" == typeof vShown ? vShown : varShown)(e),
              r = a.filter(vOpen2).length;
            return `<span class="var-swap" data-act="var-swap" data-id="${e}" role="button">⇄ Tier ${a.indexOf(n) + 1} of ${a.length}${r < a.length ? ` · ${r} open` : ""}</span>`;
          });
    })(VIEWS.skill)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.vp-list{display:flex;flex-direction:column;gap:6px;margin-top:8px}\n.vp-row{display:grid;grid-template-columns:26px 1fr auto;align-items:center;gap:8px;text-align:left;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer}\n.vp-row:hover:not([disabled]){border-color:var(--orange)}\n.vp-row.cur{border-color:var(--orange);background:rgba(255,160,40,.12)}\n.vp-row[disabled]{opacity:.5;cursor:default}\n.vp-n{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,200,80,.18);font-weight:800;font-size:.8rem}\n.vp-main b{display:block;font-size:.9rem}.vp-main small{font-size:.72rem;color:var(--muted)}\n.vp-st{font-size:.72rem;font-weight:700;color:var(--yellow);white-space:nowrap}"),
    document.head.appendChild(t));
}
try {
  (paceApply(), recalc(), (UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext142.js
