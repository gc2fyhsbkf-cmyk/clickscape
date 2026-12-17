"use strict";
function cbMiniCheck() {
  const t = document.querySelector(".cb-mini");
  if (!t) return void document.body.classList.remove("cb-scrolled");
  const e = document.querySelector("main"),
    n = document.querySelector(".arena");
  if (!e || !n) return;
  const i = e.getBoundingClientRect(),
    o = n.getBoundingClientRect().bottom,
    c = document.body.classList.contains("cb-scrolled"),
    a = c ? o < i.top + 50 : o < i.top + 20;
  a !== c && document.body.classList.toggle("cb-scrolled", a);
  {
    const n = document.getElementById("top")?.getBoundingClientRect().bottom || 0,
      o = Math.max(n, i.top);
    ((t.style.top = o + 4 + "px"), (t.style.left = i.left + 8 + "px"), (t.style.width = i.width - 16 + "px"));
    const c = parseFloat(getComputedStyle(e).paddingTop) || 0;
    document.documentElement.style.setProperty("--cbm-h", Math.max(0, o + 4 + t.offsetHeight + 4 - i.top - c) + "px");
  }
}
((viewCombat = ((t) =>
  function () {
    const e = t(),
      n = S.combat,
      i = MONSTER_BY_ID[n.mon];
    if (!i || e.indexOf('class="arena') < 0) return e;
    const o = (n.fighting && n.sup ? "Superior " : "") + i.name;
    return (
      e +
      `<div class="cb-mini">\n    <div class="cbm-row"><span class="cbm-l">🧍 You</span><div class="hpbar"><i data-live="php"></i><span data-live="phptext"></span></div></div>\n    <div class="cbm-row cbm-mon" data-tap="combat"><span class="cbm-l"><span style="${monFilter(i)}">${i.icon}</span> ${esc(o)}</span><div class="hpbar enemy"><i data-live="mhp"></i><span data-live="mhptext"></span></div></div>\n    <div class="cbm-btns"><button class="btn small ${n.fighting ? "danger" : ""}" data-act="fight">${n.fighting ? "Retreat" : "Fight!"}</button><button class="btn small" data-act="cb-top">⬆</button></div>\n  </div>`
    );
  })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  document.addEventListener("scroll", cbMiniCheck, { capture: !0, passive: !0 }),
  window.addEventListener("resize", cbMiniCheck),
  (render = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        cbMiniCheck();
      } catch (t) {}
      return e;
    })(render)),
  document.addEventListener(
    "click",
    (t) => {
      if (!t.target.closest('[data-act="cb-top"]')) return;
      t.stopImmediatePropagation();
      (document.querySelector("main") || window).scrollTo({ top: 0, behavior: "smooth" });
    },
    !0,
  ));
const css84 = document.createElement("style");
function boot84() {
  (boot83(), (UI.force = !0), render());
}
((css84.textContent =
  ".cb-mini{display:grid;opacity:0;transform:translateY(-10px);pointer-events:none;transition:opacity .22s ease,transform .22s ease;will-change:opacity,transform;position:fixed;z-index:40;padding:6px 8px;border-radius:12px;border:1px solid rgba(232,192,96,.4);background:rgba(28,22,15,.97);box-shadow:0 4px 14px rgba(0,0,0,.5);grid-template-columns:1fr auto;gap:4px 8px;align-items:center}\nbody.cb-scrolled .cb-mini{opacity:1;transform:none;pointer-events:auto}\n.ctabs{transition:top .22s ease}body.cb-scrolled .ctabs{top:var(--cbm-h,0)}\n.cb-mini .cbm-row{grid-column:1;display:grid;grid-template-columns:110px 1fr;align-items:center;gap:6px;font-size:.78rem}\n.cb-mini .cbm-l{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cb-mini .hpbar{margin:0;height:14px}.cb-mini .hpbar span{font-size:.65rem;line-height:14px}\n.cb-mini .cbm-mon{cursor:pointer;border-radius:6px}.cb-mini .cbm-mon:active{background:rgba(255,255,255,.08)}\n.cb-mini .cbm-btns{grid-column:2;grid-row:1 / span 2;display:flex;flex-direction:column;gap:4px}"),
  document.head.appendChild(css84));
//# sourceURL=ext84.js
