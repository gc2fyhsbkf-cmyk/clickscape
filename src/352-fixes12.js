{
  const prGo = () => {
    (closeModal(),
      go("village"),
      requestAnimationFrame(() => {
        const p = document.querySelector(".pr-panel");
        if (!p) return;
        const d = p.closest("details");
        (d && (d.open = !0), p.scrollIntoView({ block: "start", behavior: "smooth" }));
      }));
  };
  (window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="pr-museum"]');
      b && (e.stopImmediatePropagation(), prGo());
    },
    !0,
  ),
    (VIEWS.village = ((o) =>
      function () {
        const h = o.apply(this, arguments);
        try {
          const P = PRS(),
            held = Object.keys(P.held).filter((id) => P.held[id]).length;
          if (held)
            return (
              `<button class="panel pr-call" data-act="pr-museum">🏛️ <b>Museum</b> · ${held} pristine find${held > 1 ? "s" : ""} waiting to go on display ›</button>` +
              h
            );
        } catch (e) {}
        return h;
      })(VIEWS.village)),
    (bagFood = ((o) =>
      function () {
        return "none" === S.combat.food ? null : o.apply(this, arguments);
      })(bagFood)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="bag-none"],[data-act="bag-pack"]');
        if (!b) return;
        e.stopImmediatePropagation();
        const B = bag();
        if ("bag-none" === b.dataset.act) (B.id && B.n > 0 && add(B.id, B.n), (B.n = 0), (B.id = null), (S.combat.food = "none"));
        else {
          S.combat.food = null;
          try {
            refillBag();
          } catch (x) {}
        }
        ((UI.force = !0), render());
      },
      !0,
    ),
    (VIEWS.combat = ((o) =>
      function () {
        const h = o.apply(this, arguments);
        try {
          return h.replace(/(<div class="bag-line">)([\s\S]*?)(<\/div>)/, (m, a, mid, c) =>
            "none" === S.combat.food
              ? `${a}🎒 <b>Food bag</b> <span class="r">empty by choice: no healing in fights</span> <button class="btn small" data-act="bag-pack">Pack food</button>${c}`
              : `${a}${mid} <button class="btn small ghost" data-act="bag-none">Empty bag</button>${c}`,
          );
        } catch (e) {
          return h;
        }
      })(VIEWS.combat)),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        ".pr-call{display:block;width:100%;text-align:left;margin-bottom:10px;cursor:pointer;border:2px solid #c9a24a}.sf-art{width:72px;height:72px;object-fit:contain}.bag-line{white-space:normal!important;overflow:visible!important;height:auto!important;max-height:none!important;flex-wrap:wrap!important}.bag-line .btn{margin-left:6px}.fan-banner .sf-art,.fb-ic .sf-art{width:28px;height:28px}"),
        document.head.appendChild(s));
    })());
}
//# sourceURL=fixes12.js
