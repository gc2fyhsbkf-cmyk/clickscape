"use strict";
const CALC_KEY = "clickscape_calc_cache";
let CALC_C = null,
  CALC_TMR = null;
try {
  ((CALC_C = JSON.parse(localStorage.getItem(CALC_KEY) || "null")), (CALC_C && CALC_C.h === BUILD_HASH) || (CALC_C = null));
} catch (e) {
  CALC_C = null;
}
if (CALC_C)
  try {
    (Object.assign(REFK, CALC_C.refk || {}), Object.assign(REFK_ST, CALC_C.refkst || {}));
  } catch (e) {}
const calcTrans = () => {
  try {
    return S?.trans?.count || 0;
  } catch (e) {
    return 0;
  }
};
function calcSave() {
  (clearTimeout(CALC_TMR),
    (CALC_TMR = setTimeout(() => {
      try {
        const c = { h: BUILD_HASH, refk: REFK, refkst: REFK_ST };
        (LT_NEED_ON && Object.keys(LT_NEED).length
          ? ((c.lt = LT_NEED), (c.ltT = calcTrans()))
          : CALC_C?.lt && ((c.lt = CALC_C.lt), (c.ltT = CALC_C.ltT)),
          localStorage.setItem(CALC_KEY, JSON.stringify(c)),
          (CALC_C = c));
      } catch (e) {}
    }, 3e3)));
}
((refKit = ((o) =>
  function () {
    const had = Object.keys(REFK).length,
      r = o.apply(this, arguments);
    return (Object.keys(REFK).length !== had && calcSave(), r);
  })(refKit)),
  (ltNeedAll = ((o) =>
    function () {
      if (!LT_NEED_ON && CALC_C?.lt && CALC_C.ltT === calcTrans()) return (Object.assign(LT_NEED, CALC_C.lt), void (LT_NEED_ON = !0));
      const was = LT_NEED_ON,
        r = o.apply(this, arguments);
      return (!was && LT_NEED_ON && calcSave(), r);
    })(ltNeedAll)),
  document.addEventListener(
    "pointerdown",
    (e) => {
      e.target.closest?.("[data-tap]") || (TAP_T = 0);
    },
    !0,
  ),
  (gainXP = ((o) =>
    function (sk) {
      const before = LV[sk],
        r = o.apply(this, arguments);
      return (
        LV[sk] === before ||
          OFF ||
          ((TAP_T = 0),
          (UI.force = !0),
          setTimeout(() => {
            try {
              render();
            } catch (e) {}
          }, 0)),
        r
      );
    })(gainXP)),
  (render = ((o) =>
    function () {
      const r = o.apply(this, arguments),
        sp = document.getElementById("splash");
      return (sp && ((sp.style.transition = "opacity .25s"), (sp.style.opacity = "0"), setTimeout(() => sp.remove(), 260)), r);
    })(render)),
  setTimeout(() => {
    const sp = document.getElementById("splash");
    sp && sp.remove();
  }, 1500),
  window.addEventListener("error", () => {
    const sp = document.getElementById("splash");
    sp && sp.remove();
  }));
const ICO_CACHE = new Map();
let ICO_SPRITE = null,
  ICO_N = 0;
const icoSprite = () => (
  (ICO_SPRITE && ICO_SPRITE.isConnected) ||
    ((ICO_SPRITE = document.createElementNS("http://www.w3.org/2000/svg", "svg")),
    ICO_SPRITE.setAttribute("aria-hidden", "true"),
    (ICO_SPRITE.style.cssText = "position:absolute;width:0;height:0;overflow:hidden"),
    (ICO_SPRITE.innerHTML = "<defs></defs>"),
    document.body.appendChild(ICO_SPRITE)),
  ICO_SPRITE
);
((itemIcon = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    if ("string" != typeof h || h.length < 500 || !h.startsWith("<svg") || !document.body) return h;
    let c = ICO_CACHE.get(h);
    if (!c)
      try {
        const m = h.match(/^<svg([^>]*)>([\s\S]*)<\/svg>\s*$/);
        if (!m) return h;
        const attrs = m[1],
          vb = (attrs.match(/viewBox="([^"]*)"/) || [])[1] || "0 0 64 64",
          cls = (attrs.match(/class="([^"]*)"/) || [])[1] || "ico";
        let inner = m[2],
          defs = "";
        inner = inner.replace(/<defs>([\s\S]*?)<\/defs>/g, (x, d) => ((defs += d), ""));
        const id = "ixc" + ++ICO_N,
          sp = icoSprite();
        (defs && sp.querySelector("defs").insertAdjacentHTML("beforeend", defs),
          sp.insertAdjacentHTML("beforeend", `<symbol id="${id}" viewBox="${vb}" overflow="visible">${inner}</symbol>`),
          (c = `<svg viewBox="${vb}" class="${cls}" aria-hidden="true"><use href="#${id}"></use></svg>`),
          ICO_CACHE.set(h, c));
      } catch (e) {
        return h;
      }
    return c;
  })(itemIcon)),
  (fmt = ((o) => {
    const C = new Map();
    return function (n) {
      if (1 !== arguments.length || "number" != typeof n) return o.apply(this, arguments);
      let r = C.get(n);
      return (void 0 === r && ((r = o.call(this, n)), C.size > 2e4 && C.clear(), C.set(n, r)), r);
    };
  })(fmt)));
//# sourceURL=perf.js
