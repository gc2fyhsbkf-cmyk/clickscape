"use strict";
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n@property --cp{syntax:'<number>';inherits:true;initial-value:0}\n.cb-sticky,.sk-sticky2{transition:--cp .22s ease-out}"),
    document.head.appendChild(t));
}
const HDR = { cb: { on: !1, t: 0 }, sk: { on: !1, t: 0 } };
function hdrState(t, e, o) {
  const n = HDR[t],
    l = performance.now();
  return (l - n.t > 350 && (!n.on && e > 36 ? ((n.on = !0), (n.t = l)) : n.on && o <= 2 && ((n.on = !1), (n.t = l))), n.on);
}
((cbhApply = function () {
  cbhRaf = 0;
  const t = document.querySelector(".cb-sticky");
  if (!t) return void (HDR.cb.on = !1);
  const e = document.querySelector("main");
  if (!e) return;
  const o = t.previousElementSibling,
    n = o ? o.getBoundingClientRect().bottom - e.getBoundingClientRect().top + e.scrollTop : 0,
    l = e.scrollTop - Math.max(0, n - 8);
  t.style.setProperty("--cp", hdrState("cb", l, e.scrollTop) ? "1" : "0");
}),
  (skhApply = function () {
    skhRaf = 0;
    const t = document.querySelector(".sk-sticky2");
    if (!t) return void (HDR.sk.on = !1);
    const e = document.querySelector("main"),
      o = e ? e.scrollTop : 0,
      n = hdrState("sk", o, o);
    (t.style.setProperty("--cp", n ? "1" : "0"), t.classList.toggle("skh-min", n));
  }),
  VIEWS && (UI.__lastView = UI.view),
  (render = ((t) =>
    function () {
      return (
        (UI.view === UI.__lastView && UI.skill === UI.__lastSkill) ||
          ((HDR.cb.on = HDR.sk.on = !1), (UI.__lastView = UI.view), (UI.__lastSkill = UI.skill)),
        t.apply(this, arguments)
      );
    })(render)));
const OLD_RODS = {
  fly_rod: "iron_harpoon",
  harpoon: "steel_harpoon",
  barbed_harpoon: "bluesteel_harpoon",
  crystal_harpoon: "ancientmetal_harpoon",
};
try {
  for (const t in SHOP) Array.isArray(SHOP[t]) && (SHOP[t] = SHOP[t].filter((t) => !OLD_RODS[t.id]));
} catch (t) {}
for (const t in OLD_RODS) {
  delete SOURCES[t];
  for (const e of MONSTERS) e.drops && (e.drops = e.drops.filter((e) => e[0] !== t));
}
function swapOldRods() {
  if (S?.bank)
    for (const [t, e] of Object.entries(OLD_RODS))
      if (ITEMS[e]) {
        for (const o of Object.keys(S.bank))
          if (qBase(o) === t && S.bank[o] > 0) {
            const t = S.bank[o];
            (delete S.bank[o], add(e, t));
          }
        S.equip?.rod && qBase(S.equip.rod) === t && (S.equip.rod = e);
      }
}
load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      (swapOldRods(), recalc());
    } catch (t) {}
    return e;
  })(load);
try {
  (swapOldRods(), recalc());
} catch (t) {}
VIEWS.skill = ((t) =>
  function () {
    const e = t();
    if (!SKILLS[UI.skill] || e.indexOf("worker-row") < 0) return e;
    const o = document.createElement("template");
    o.innerHTML = e;
    const n = o.content.querySelector(".worker-row .pause-row"),
      l = o.content.querySelector('[data-drawer="work"]');
    if (n && l) {
      const t = n.querySelector('button.chip.on[data-id="' + UI.curStation + '"]'),
        e = n.cloneNode(!0);
      (e.querySelector('button.chip.on[data-id="' + UI.curStation + '"]')?.remove(),
        e.querySelector("small, button") && (e.classList.add("panel", "small"), l.prepend(e)),
        n.remove(),
        t && o.content.querySelector(".worker-row")?.insertAdjacentHTML("beforeend", `<div class="pause-row">${t.outerHTML}</div>`));
    }
    const r = [...o.content.querySelectorAll(".panel")].find((t) => /📜 <b>Old hand<\/b>/.test(t.innerHTML) && !t.closest(".sk-drawer")),
      c = o.content.querySelector('[data-drawer="spec"]');
    return (
      r &&
        c &&
        (c.append(r),
        r.querySelector('button[data-act="oh-buy"]:not(.disabled)') &&
          o.content.querySelector('.skc[data-id="spec"]')?.classList.add("hot")),
      o.innerHTML
    );
  })(VIEWS.skill);
try {
  ((UI.force = !0), render());
} catch (t) {}
for (const t in ACTIONS) /^a_gold_/.test(t) && (ACTIONS[t].metal = "gold");
((VIEWS.skill = ((t) =>
  function () {
    const e = t();
    if ("anvil" !== UI.curStation || e.indexOf('data-act="metal" data-id="steel"') < 0) return e;
    const o = `<button class="chip ${"gold" === UI.anvilMetal ? "on" : ""} ${LV.smithing < 52 ? "locked" : ""}" data-act="metal" data-id="gold"><i class="dot" style="background:#e2b23a"></i>Gold</button>`;
    return e
      .replace(/(<button class="chip[^"]*" data-act="metal" data-id="steel">[\s\S]*?<\/button>)/, `$1${o}`)
      .replace(/(<button class="chip) on( [^"]*" data-act="metal" data-id="steel")/, "gold" === UI.anvilMetal ? "$1$2" : "$1 on$2");
  })(VIEWS.skill)),
  (go = ((t) =>
    function (e, o = {}) {
      const n = document.querySelector("main");
      if (
        ("skill" === UI.view && "skill" !== e && "skills" !== e && (UI.backSkill = { skill: UI.skill, y: n ? n.scrollTop : 0 }),
        "skills" === e && "skill" !== UI.view && UI.backSkill && SKILLS[UI.backSkill.skill])
      ) {
        const e = UI.backSkill;
        UI.backSkill = null;
        const n = t.call(this, "skill", { ...o, skill: e.skill });
        return (
          e.y &&
            requestAnimationFrame(() => {
              const t = document.querySelector("main");
              if (t) {
                t.scrollTop = e.y;
                try {
                  skhApply();
                } catch (t) {}
              }
            }),
          n
        );
      }
      return (("skills" !== e && "skill" !== e) || (UI.backSkill = null), t.apply(this, arguments));
    })(go)));
//# sourceURL=ext132.js
