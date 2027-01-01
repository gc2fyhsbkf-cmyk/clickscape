// v14.90 (Daniel 25 Dec, iPhone): taps landing on the wrong thing.
// 1) Only #view scrolls. A scrollIntoView (goal "Go", village, tutorial) could still scroll the page itself, which on iOS
//    shifts everything up while the tap areas stay put: a tap on "Chop" then hit the goal tracker. Now scrollIntoView
//    scrolls the box the element sits in, and the page is snapped back to the top if anything moves it.
// 2) A screen redraw while a finger is down replaced the button under it and the tap was lost (making things redraws
//    the skill page every few seconds). Redraws wait until the finger is lifted.
(function () {
  const doc = () => document.scrollingElement || document.documentElement,
    snap = () => {
      const d = doc();
      d && d.scrollTop && (d.scrollTop = 0);
      document.body && document.body.scrollTop && (document.body.scrollTop = 0);
    },
    scroller = (el, axis) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p),
          ov = "y" === axis ? cs.overflowY : cs.overflowX;
        if (/(auto|scroll)/.test(ov) && ("y" === axis ? p.scrollHeight > p.clientHeight : p.scrollWidth > p.clientWidth)) return p;
      }
      return null;
    },
    native = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    try {
      const opt = "object" == typeof o && o ? o : { block: !1 === o ? "end" : "start" },
        smooth = "smooth" === opt.behavior ? "smooth" : "auto",
        r = this.getBoundingClientRect(),
        sy = scroller(this, "y"),
        sx = scroller(this, "x");
      if (sy) {
        const b = sy.getBoundingClientRect(),
          k = opt.block || "start";
        let d = 0;
        "center" === k
          ? (d = r.top - b.top - (b.height - r.height) / 2)
          : "end" === k
            ? (d = r.bottom - b.bottom)
            : "nearest" === k
              ? (d = r.top < b.top ? r.top - b.top : r.bottom > b.bottom ? r.bottom - b.bottom : 0)
              : (d = r.top - b.top - (sy.id === "view" ? 70 : 0));
        d && sy.scrollBy({ top: d, behavior: smooth });
      }
      if (sx && opt.inline) {
        const b = sx.getBoundingClientRect();
        let d = 0;
        "center" === opt.inline
          ? (d = r.left - b.left - (b.width - r.width) / 2)
          : "nearest" === opt.inline
            ? (d = r.left < b.left ? r.left - b.left : r.right > b.right ? r.right - b.right : 0)
            : (d = r.left - b.left);
        d && sx.scrollBy({ left: d, behavior: smooth });
      }
      if (!sy && !sx) native.call(this, o);
    } catch (e) {
      try {
        native.call(this, o);
      } catch (e) {}
    }
    snap();
    setTimeout(snap, 400);
  };
  addEventListener("scroll", snap, { passive: !0 });
  document.addEventListener("scroll", snap, { passive: !0, capture: !0 });
  window.visualViewport && visualViewport.addEventListener("scroll", snap, { passive: !0 });

  let down = 0,
    pending = 0,
    held = 0;
  const lift = () => {
    if (!down) return;
    down = 0;
    clearTimeout(held);
    // after the click handler has run
    pending && setTimeout(() => ((pending = 0), render()), 60);
  };
  addEventListener("pointerdown", () => ((down = 1), clearTimeout(held), (held = setTimeout(lift, 700))), { passive: !0, capture: !0 });
  addEventListener("pointerup", lift, { passive: !0, capture: !0 });
  addEventListener("pointercancel", lift, { passive: !0, capture: !0 });
  render = ((o) =>
    function () {
      if (down && !UI.force) return void (pending = 1);
      return o.apply(this, arguments);
    })(render);
})();
//# sourceURL=touchfix.js
// v14.90b (Daniel: phone first): the skill header's XP text no longer wraps. Big numbers are short (21.9k / 36.4k), the text
// never breaks a line, and the bar keeps room next to the rate figures.
const xpShort = (n) => (n < 1e4 ? fmt(Math.floor(n)) : n < 1e6 ? (n / 1e3).toFixed(n < 1e5 ? 1 : 0) + "k" : n < 1e9 ? (n / 1e6).toFixed(n < 1e7 ? 2 : 1) + "M" : fmt(n));
xpProgress = ((o) =>
  function (sk) {
    const r = o.apply(this, arguments);
    try {
      const m = /^([\d.,]+[KMBT]?) \/ ([\d.,]+[KMBT]?) xp$/.exec(r[1]);
      // shorten the two numbers the text already shows (no recount)
      const num = (s) => (/[KMBT]$/.test(s) ? null : +s.replace(/,/g, ""));
      if (m) {
        const a = num(m[1]),
          b = num(m[2]);
        r[1] = `${null == a ? m[1] : xpShort(a)} / ${null == b ? m[2] : xpShort(b)}`;
      }
    } catch (e) {}
    return r;
  })(xpProgress);
(() => {
  const s = document.createElement("style");
  s.textContent =
    ".fview .fhead .fh-xp .xpbar{flex:1 1 92px;min-width:92px}.fview .fhead .fh-xp .xpbar span{white-space:nowrap;overflow:hidden;text-overflow:clip}" +
    ".fview .fh-stats{min-width:0;overflow:hidden}";
  document.head.appendChild(s);
})();
