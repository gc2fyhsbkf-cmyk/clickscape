"use strict";
const TSTRIP = new Set();
function tierMerge() {
  let e = 0;
  const fix = (e) => {
    if (!e || !/__t\d+/.test(e)) return e;
    const t = /__q(\d)$/.exec(e),
      n = e.replace(/__t\d+/g, "").replace(/__q\d$/, "");
    if (!ITEMS[n]) return e;
    const i = t ? qItem(n, +t[1]) : n;
    return ITEMS[i] ? (TSTRIP.add(e), i) : e;
  };
  try {
    for (const t of Object.keys(S.bank)) {
      const n = fix(t);
      n !== t &&
        ((S.bank[n] = (S.bank[n] || 0) + S.bank[t]),
        delete S.bank[t],
        S.locked?.[t] && ((S.locked[n] = S.locked[t]), delete S.locked[t]),
        e++);
    }
    for (const t of [S.equip, ...Object.values(S.loadouts || {}).map((e) => e?.equip)])
      if (t)
        for (const n in t) {
          const i = fix(t[n]);
          i !== t[n] && ((t[n] = i), e++);
        }
  } catch (e) {}
  return e;
}
function gearBoot() {
  try {
    (applyStars(), unwearCheck());
  } catch (e) {}
  (tierMerge(),
    setTimeout(() => {
      if (tierMerge()) {
        UI.force = !0;
        try {
          render();
        } catch (e) {}
      }
    }, 200),
    (S.settings ||= {}),
    void 0 === S.settings.bankGroup && (S.settings.bankGroup = !0));
}
lateRestore = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      for (const e of TSTRIP) e in S.bank && delete S.bank[e];
    } catch (e) {}
    return t;
  })(lateRestore);
let NOFORGE = !1;
((tierItem = ((e) =>
  function (t, n, i) {
    return tierBase(t) || NOFORGE ? t : e.apply(this, arguments);
  })(tierItem)),
  (VIEWS.bank = ((e) =>
    function () {
      const t = e();
      try {
        const e = document.createElement("template");
        e.innerHTML = t;
        const n = e.content.querySelector(".eq-fold .row-between");
        if (n && !n.querySelector(".eq-strip")) {
          const e = ["head", "body", "legs", "shield", "weapon", "hands", "feet", "neck", "ring"].map((e) => S.equip[e]).filter(Boolean);
          n.insertAdjacentHTML(
            "beforeend",
            `<span class="eq-strip"><span class="eq-mini">${dollSVG()}</span>${e.length ? e.map((e) => `<span title="${ITEMS[e]?.name || ""}">${itemIcon(e)}</span>`).join("") : '<small class="cb-red">nothing worn!</small>'}${(() => {
              const t = ["head", "body", "legs"].filter((e) => !S.equip[e]);
              return t.length && e.length ? `<small class="eq-miss">no ${t.join(", ")}</small>` : "";
            })()}</span>`,
          );
        }
        return (
          e.content.querySelectorAll(".tile[data-id]").forEach((e) => {
            const t = ITEMS[e.dataset.id];
            if (!t) return;
            const n = tierBase(e.dataset.id);
            (n && !e.querySelector(".tb-tier") && e.insertAdjacentHTML("beforeend", `<span class="tb-tier">✴️${n[1]}</span>`),
              t.quality && e.classList.add("tq" + t.quality),
              S.bank[e.dataset.id] > 0 || e.classList.add("tile-empty"));
          }),
          e.innerHTML
        );
      } catch (e) {
        return t;
      }
    })(VIEWS.bank)));
const placeOK = (e) => e && !e.slot && !e.ammo && !e.potion && !e.clue && !e.outfit && !e.cosmetic && !/_seed$/.test(e.id);
remove = ((e) =>
  function (t, n) {
    const i = t in (S.bank || {}),
      a = e.apply(this, arguments);
    try {
      a && i && !(t in S.bank) && !OFF && placeOK(ITEMS[t]) && (S.bank[t] = 0);
    } catch (e) {}
    return a;
  })(remove);
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.eq-fold .row-between{flex-wrap:wrap}.eq-strip{display:flex;flex-wrap:wrap;gap:3px;align-items:center;order:3;flex-basis:100%;margin-top:4px}.eq-strip .eq-miss{color:#ff7a6a;margin-left:6px;font-weight:700}.panel:not(.eq-fold) .eq-strip{display:none}.eq-strip .ico{width:22px;height:22px}.eq-mini{width:38px;height:50px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;background:radial-gradient(ellipse at 50% 35%,rgba(255,215,140,.16),rgba(0,0,0,.25));margin-right:4px;overflow:hidden}.eq-mini svg{width:100%;height:100%}\n.tile{position:relative}.tile .tb-tier{position:absolute;right:2px;bottom:1px;font-size:.58rem;color:#ffd24a;text-shadow:0 1px 0 #000}\n.tile.tq1{box-shadow:inset 0 0 0 2px #4ac86a}.tile.tq2{box-shadow:inset 0 0 0 2px #4a9aff}.tile.tq3{box-shadow:inset 0 0 0 2px #b46aff}.tile.tq4{box-shadow:inset 0 0 0 2px #ffcc33,0 0 8px rgba(255,204,51,.35)}\n.tile.tile-empty{opacity:.4}"),
    document.head.appendChild(e));
}
const QCAP = [0, 0.6, 0.3, 0.15, 0.9];
//# sourceURL=ext142zl.js
