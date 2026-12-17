"use strict";
((viewSkill = ((t) =>
  function () {
    const e = t(),
      n = UI.skill;
    return !SKILLS[n] || e.indexOf('<div class="sk-sticky">') < 0
      ? e
      : e +
          `<button class="sk-mini" data-act="sk-top"><span class="skm-ico">${SKILLS[n].icon}</span><b>${SKILLS[n].name}</b> <span class="lvlnum" data-lvl="${n}">${LV[n]}</span><span class="skm-bar">${xpBar(n)}</span></button>`;
  })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
let SKM_ON = !1;
function skMiniCheck() {
  const t = document.querySelector("main"),
    e = document.querySelector(".skill-head"),
    n = document.querySelector(".sk-mini");
  if (!t || !e || !n) return void (SKM_ON && ((SKM_ON = !1), document.body.classList.remove("sk-scrolled")));
  const o = t.getBoundingClientRect(),
    s = e.getBoundingClientRect().bottom,
    i = SKM_ON ? s < o.top + 14 : s < o.top - 2,
    r = document.getElementById("top")?.getBoundingClientRect().bottom || 0,
    a = Math.max(r, o.top);
  ((n.style.top = a + 4 + "px"), (n.style.left = o.left + 10 + "px"), (n.style.width = o.width - 20 + "px"));
  const c = parseFloat(getComputedStyle(t).paddingTop) || 0;
  (document.documentElement.style.setProperty("--skm-h", Math.max(0, a + 4 + n.offsetHeight + 2 - o.top - c) + "px"),
    i !== SKM_ON && ((SKM_ON = i), document.body.classList.toggle("sk-scrolled", i)));
}
(document.addEventListener("scroll", skMiniCheck, { capture: !0, passive: !0 }),
  window.addEventListener("resize", skMiniCheck),
  (render = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        skMiniCheck();
      } catch (t) {}
      return e;
    })(render)),
  document.addEventListener(
    "click",
    (t) => {
      if (!t.target.closest('[data-act="sk-top"]')) return;
      t.stopImmediatePropagation();
      (document.querySelector("main") || window).scrollTo({ top: 0, behavior: "smooth" });
    },
    !0,
  ));
const css83 = document.createElement("style");
function boot83() {
  (boot82(), (UI.force = !0), render());
}
((css83.textContent =
  ".sk-mini{position:fixed;z-index:30;display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid rgba(232,192,96,.35);background:rgba(30,24,16,.97);box-shadow:0 4px 12px rgba(0,0,0,.45);color:inherit;font:inherit;font-size:.85rem;text-align:left;cursor:pointer;\n  opacity:0;transform:translateY(-10px);pointer-events:none;transition:opacity .22s ease,transform .22s ease;will-change:opacity,transform}\nbody.sk-scrolled .sk-mini{opacity:1;transform:none;pointer-events:auto}\n.sk-mini b{color:var(--gold,#e8c060)}.sk-mini .lvlnum{font-weight:800;color:#ffe066;margin-right:4px}.sk-mini .skm-ico{font-size:18px}\n.sk-mini .skm-bar{flex:1;min-width:0}.sk-mini .skm-bar .xpbar,.sk-mini .skm-bar>*{margin:0!important;height:14px;font-size:.66rem}\n.sk-sticky{transition:top .22s ease}body.sk-scrolled .sk-sticky{top:calc(var(--skm-h,0px) - 8px)}"),
  document.head.appendChild(css83));
//# sourceURL=ext83.js
