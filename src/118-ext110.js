"use strict";
const SKH_RANGE = 110;
VIEWS.skill = ((c) =>
  function () {
    const t = c();
    if (!SKILLS[UI.skill]) return t;
    const a = document.createElement("template");
    a.innerHTML = t;
    const n = a.content.querySelector(".skill-head"),
      e = a.content.querySelector(".sk-sticky");
    if ((a.content.querySelectorAll(".sk-mini").forEach((c) => c.remove()), n && e)) {
      const c = [...a.content.children].find((c) => c.classList?.contains("tabs"));
      (c && e.prepend(c), e.prepend(n), e.classList.add("sk-sticky2"));
    }
    return a.innerHTML + (n && e ? '<div class="skh-spacer"></div>' : "");
  })(VIEWS.skill);
let skhRaf = 0;
function skhApply() {
  skhRaf = 0;
  const c = document.querySelector(".sk-sticky2");
  if (!c) return;
  const t = document.querySelector("main"),
    a = t ? t.scrollTop : 0,
    n = Math.max(0, Math.min(1, a / 110)),
    e = n * n * (3 - 2 * n);
  (c.style.setProperty("--cp", e.toFixed(3)), c.classList.toggle("skh-min", e > 0.98));
}
const skhQueue = () => {
  skhRaf || (skhRaf = requestAnimationFrame(skhApply));
};
(document.addEventListener("scroll", skhQueue, { capture: !0, passive: !0 }),
  window.addEventListener("resize", skhQueue),
  (render = ((c) =>
    function () {
      const t = c.apply(this, arguments);
      try {
        skhApply();
      } catch (c) {}
      return t;
    })(render)));
const css107 = document.createElement("style");
((css107.textContent =
  "\n.sk-sticky.sk-sticky2{--cp:0;top:-8px;padding-top:8px;transition:none}\nbody.sk-scrolled .sk-sticky.sk-sticky2{top:-8px}\n.sk-sticky2 .skill-head{margin-bottom:calc(8px - 4px * var(--cp));padding-top:calc(10px - 5px * var(--cp));padding-bottom:calc(10px - 5px * var(--cp));gap:calc(10px - 3px * var(--cp))}\n.sk-sticky2 .skill-head .btn.back{width:calc(38px - 8px * var(--cp));height:calc(38px - 8px * var(--cp));font-size:calc(1.6rem - .3rem * var(--cp))}\n.sk-sticky2 .sh-icon{transform:scale(calc(1 - .3 * var(--cp)));transform-origin:center;margin:calc(-6px * var(--cp)) calc(-5px * var(--cp))}\n.sk-sticky2 .sh-title{font-size:calc(1.15rem - .12rem * var(--cp))}\n.sk-sticky2 .xpbar{margin-top:calc(4px - 2px * var(--cp))}\n.sk-sticky2 .next-unlock{max-height:calc((1 - var(--cp)) * 36px);opacity:calc(1 - var(--cp) * 1.4);overflow:hidden;margin-top:calc(3px * (1 - var(--cp)))}\n.sk-sticky2 .pin-btn,.sk-sticky2 .guide-btn{transform:scale(calc(1 - .25 * var(--cp)));opacity:calc(1 - .35 * var(--cp))}\n.sk-sticky2 > .tabs{margin-bottom:calc(6px - 3px * var(--cp))}.sk-sticky2 > .tabs .tab{padding-top:calc(8px - 4px * var(--cp));padding-bottom:calc(8px - 4px * var(--cp))}\n.sk-sticky2 .stage{grid-template-columns:calc(136px - 50px * var(--cp)) 1fr;padding-top:calc(8px - 4px * var(--cp));padding-bottom:calc(8px - 4px * var(--cp));margin-bottom:calc(6px - 2px * var(--cp))}\n.sk-sticky2 .sk-scene{height:calc(84px - 32px * var(--cp))}\n.sk-sticky2 .sk-hero{width:calc(66px - 25px * var(--cp));height:calc(84px - 32px * var(--cp))}\n.sk-sticky2 .sk-scene .stage-icon .ico,.sk-sticky2 .sk-scene .stage-icon .emo{width:calc(58px - 22px * var(--cp));height:calc(58px - 22px * var(--cp));font-size:calc(48px - 18px * var(--cp));line-height:calc(58px - 22px * var(--cp))}\n.sk-sticky2 .stage-name{font-size:calc(1rem - .08rem * var(--cp))}\n.sk-sticky2 .stage .bar{margin-top:calc(4px - 2px * var(--cp));margin-bottom:calc(4px - 2px * var(--cp))}\n.sk-sticky2 .stage .stage-sub + .stage-sub{max-height:calc((1 - var(--cp)) * 60px);opacity:calc(1 - var(--cp) * 1.3);overflow:hidden}\n.sk-sticky2 .agi-run{height:calc(110px - 30px * var(--cp))}\n.sk-sticky2.skh-min .next-unlock{display:none}\n.skh-spacer{height:110px}\n"),
  document.head.appendChild(css107),
  (xpProgress = ((c) =>
    function (t) {
      const a = "function" == typeof rankOf ? rankOf(t) : 0,
        n = a ? 1 / kOf(t, a) : 1;
      if (1 === n) return c(t);
      const e = LV[t];
      if (e >= MAX_LVL[t]) return [1, `${fmt(S.xp[t] * n)} xp · MAX`];
      const p = xpT(t)[e],
        s = xpT(t)[e + 1];
      return [(S.xp[t] - p) / (s - p), `${fmt(S.xp[t] * n)} / ${fmt(s * n)} xp`];
    })(xpProgress)),
  (VIEWS.combat = ((c) =>
    function () {
      const t = c();
      if (t.indexOf('class="arena') < 0) return t;
      const a = document.createElement("template");
      ((a.innerHTML = t), a.content.querySelectorAll(".cb-mini").forEach((c) => c.remove()));
      const n = a.content.querySelector(".arena");
      if (!n || n.parentNode !== a.content) return a.innerHTML;
      const e = document.createElement("div");
      ((e.className = "cb-sticky"), n.before(e));
      let p = n;
      const s = [];
      for (
        ;
        p &&
        (p === n || p.classList?.contains("fight-strip") || p.classList?.contains("ctabs")) &&
        (s.push(p), (p = p.nextElementSibling), !(s.length > 3));
      );
      return (e.append(...s), a.innerHTML + '<div class="skh-spacer"></div>');
    })(VIEWS.combat)));
let cbhRaf = 0;
function cbhApply() {
  cbhRaf = 0;
  const c = document.querySelector(".cb-sticky");
  if (!c) return;
  const t = document.querySelector("main");
  if (!t) return;
  const a = c.previousElementSibling,
    n = a ? a.getBoundingClientRect().bottom - t.getBoundingClientRect().top + t.scrollTop : 0,
    e = t.scrollTop - Math.max(0, n - 8),
    p = Math.max(0, Math.min(1, e / 110)),
    s = p * p * (3 - 2 * p);
  c.style.setProperty("--cp", s.toFixed(3));
}
(document.addEventListener(
  "scroll",
  () => {
    cbhRaf || (cbhRaf = requestAnimationFrame(cbhApply));
  },
  { capture: !0, passive: !0 },
),
  window.addEventListener("resize", () => {
    cbhRaf || (cbhRaf = requestAnimationFrame(cbhApply));
  }),
  (render = ((c) =>
    function () {
      const t = c.apply(this, arguments);
      try {
        cbhApply();
      } catch (c) {}
      return t;
    })(render)));
const css109 = document.createElement("style");
((css109.textContent =
  "\n#view,main{overflow-anchor:none}\n.cb-sticky{--cp:0;position:sticky;top:-8px;z-index:7;margin:0 -10px 6px;padding:8px 10px 6px;background:linear-gradient(var(--bg) 88%, rgba(21,17,12,0))}\n.cb-sticky .ctabs{position:static;margin:calc(6px - 2px * var(--cp)) 0 0}\n.cb-sticky .ctabs .ctab{padding-top:calc(8px - 4px * var(--cp));padding-bottom:calc(8px - 4px * var(--cp))}\n.cb-sticky .ctabs .ctab small{display:block;max-height:calc((1 - var(--cp)) * 16px);opacity:calc(1 - var(--cp));overflow:hidden}\n.cb-sticky .arena{margin-bottom:calc(8px - 4px * var(--cp));padding-top:calc(10px - 5px * var(--cp));padding-bottom:calc(10px - 5px * var(--cp))}\n.cb-sticky .b-scene{min-height:calc(120px - 64px * var(--cp))}\n.cb-sticky .b-hero{width:calc(104px - 50px * var(--cp));height:calc(128px - 66px * var(--cp))}\n.cb-sticky .b-hero svg{width:100%;height:100%}\n.cb-sticky .b-mon{height:calc(var(--bmh, 84px) - 40px * var(--cp))}.cb-sticky .arena .b-mon .mon{transform:scale(calc(1 - .48 * var(--cp)));transform-origin:50% 0}\n.cb-sticky .kill-loot{min-height:calc(26px - 8px * var(--cp));margin:calc(4px - 2px * var(--cp)) 0;font-size:calc(.82rem - .08rem * var(--cp))}\n.cb-sticky .bag-line{margin:calc(2px * (1 - var(--cp))) 0 calc(6px - 3px * var(--cp))}\n.cb-sticky .bag-line small.muted{display:block;max-height:calc((1 - var(--cp)) * 14px);opacity:calc(1 - var(--cp) * 1.3);overflow:hidden}\n.cb-sticky .fight-btns .btn{padding-top:calc(9px - 4px * var(--cp));padding-bottom:calc(9px - 4px * var(--cp))}\n.cb-sticky .fight-strip{margin-bottom:0;padding-top:calc(8px - 3px * var(--cp));padding-bottom:calc(8px - 3px * var(--cp))}\n"),
  document.head.appendChild(css109));
try {
  const c = document.getElementById("view");
  c &&
    new MutationObserver(() => {
      try {
        (skhApply(), cbhApply());
      } catch (c) {}
    }).observe(c, { childList: !0 });
} catch (c) {}
//# sourceURL=ext110.js
