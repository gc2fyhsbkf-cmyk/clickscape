tutTarget = ((o) =>
  function () {
    const el = o.apply(this, arguments);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return el;
    }
    try {
      const s = tutSel();
      if (!s) return null;
      for (const x of document.querySelectorAll(s)) {
        const card = x.closest(".hx-card.hx-mini");
        if (card) {
          const id = card.id.replace("hx-", "");
          return (
            UI.vilOpen !== id &&
              ((UI.vilOpen = id),
              (UI.force = !0),
              setTimeout(() => {
                try {
                  render();
                } catch (e) {}
              }, 0)),
            null
          );
        }
        const d = x.closest("details:not([open])");
        if (d) return ((d.open = !0), null);
      }
    } catch (e) {}
    return null;
  })(tutTarget);
let TUT_AUTO = "",
  TUT_AUTO_T = 0;
((tutPaint = ((o) =>
  function () {
    try {
      if (tutOn() && !tutAside()) {
        const el = tutStep().free ? null : tutTarget();
        if (el && !el.closest("#modal")) {
          const key = S.tut.step + ":" + (tutSel() || ""),
            r = el.getBoundingClientRect(),
            navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 74;
          (TUT_AUTO !== key && ((TUT_AUTO = key), (TUT_AUTO_T = Date.now())),
            (r.top < 60 || r.bottom > innerHeight - navH - 10) && Date.now() - TUT_AUTO_T < 2500 && el.scrollIntoView({ block: "center" }));
        }
      }
    } catch (e) {}
    const res = o.apply(this, arguments);
    try {
      const E = document.getElementById("tut-box");
      E && tutOn() && tutStep()?.free && ((E.style.top = ""), (E.style.bottom = "calc(var(--navh, 74px) + 4px)"));
    } catch (e) {}
    return res;
  })(tutPaint)),
  (() => {
    const st = document.createElement("style");
    ((st.textContent =
      "#tut-box.free{padding:5px 10px!important;font-size:.85rem}#tut-box.free .tut-row{margin-top:2px}#tut-box.free .tut-row small,#tut-box.free .tut-skip{font-size:.65rem}\nbody.tut-on #toasts,body.tut-on .toasts{bottom:calc(var(--navh, 74px) + 70px)!important}"),
      document.head.appendChild(st));
  })());
//# sourceURL=tutfix2.js
