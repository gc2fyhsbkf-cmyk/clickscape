"use strict";
const MAT_ST = {},
  matMissText = (e) => {
    for (const t in e.inp || {}) {
      const n = e.inp[t] - have(t);
      if (n > 0) return `⚠ need ${fmt(n)} more ${ITEMS[t]?.name || t}`;
    }
    return "⚠ out of materials";
  };
liveExtra = ((e) =>
  function (t) {
    const n = e.apply(this, arguments),
      o = Date.now();
    return (
      (t?.status || []).forEach((e) => {
        const t = e.dataset.status,
          n = ACTIONS[S.target[t]];
        if (!n) return;
        const r = !canMakeOne(n),
          s = (MAT_ST[t] ||= { shown: r, since: o });
        (r === s.shown ? (s.since = o) : o - s.since > 1500 && ((s.shown = r), (s.since = o)), setT(e, s.shown ? matMissText(n) : ""));
      }),
      n
    );
  })(liveExtra);
const isHScroll = (e) => {
    if (!(e instanceof Element) || e.scrollWidth <= e.clientWidth + 2) return !1;
    const t = getComputedStyle(e).overflowX;
    return "auto" === t || "scroll" === t;
  },
  HSCROLL = new Set();
document.addEventListener(
  "scroll",
  (e) => {
    const t = e.target;
    t instanceof Element && t.scrollLeft > 0 && t.closest("#view, #modal") && HSCROLL.add(t);
  },
  !0,
);
let TOUCH_ROW = !1,
  TOUCH_T = 0;
(document.addEventListener(
  "touchstart",
  (e) => {
    for (let t = e.target; t && "view" !== t.id && t !== document.body; t = t.parentElement) if (isHScroll(t)) return void (TOUCH_ROW = !0);
  },
  { passive: !0, capture: !0 },
),
  document.addEventListener(
    "touchend",
    () => {
      TOUCH_ROW && ((TOUCH_ROW = !1), (TOUCH_T = Date.now()), setTimeout(() => render(), 450));
    },
    { passive: !0, capture: !0 },
  ),
  document.addEventListener(
    "touchcancel",
    () => {
      TOUCH_ROW = !1;
    },
    { passive: !0, capture: !0 },
  ));
const rowKey = (e, t) => {
    const n = t.className && "string" == typeof t.className ? t.className : "",
      o = n
        ? "." +
          n
            .trim()
            .split(/\s+/)
            .map((e) => CSS.escape(e))
            .join(".")
        : (t.parentElement?.className
            ? "." +
              String(t.parentElement.className)
                .trim()
                .split(/\s+/)
                .map((e) => CSS.escape(e))
                .join(".") +
              " > "
            : "") + t.tagName.toLowerCase();
    let r = -1;
    try {
      r = [...e.querySelectorAll(o)].indexOf(t);
    } catch (e) {}
    return o + "#" + r;
  },
  grabScroll = (e) =>
    [...HSCROLL].filter((t) => t.isConnected && e.contains(t) && t.scrollLeft > 0).map((t) => [rowKey(e, t), t.scrollLeft]),
  putScroll = (e, t) => {
    for (const [n, o] of t) {
      const [t, r] = [n.slice(0, n.lastIndexOf("#")), +n.slice(n.lastIndexOf("#") + 1)];
      let s = null;
      try {
        s = e.querySelectorAll(t)[r];
      } catch (e) {}
      s && ((s.scrollLeft = o), HSCROLL.add(s));
    }
  };
((render = ((e) =>
  function () {
    const t = document.getElementById("view");
    if (!t) return e.apply(this, arguments);
    if (!UI.force && (TOUCH_ROW || Date.now() - TOUCH_T < 400)) return;
    const n = grabScroll(t),
      o = t.firstElementChild,
      r = e.apply(this, arguments);
    return (n.length && t.firstElementChild !== o && putScroll(t, n), r);
  })(render)),
  new MutationObserver((e) => {
    for (const t of e) {
      if ("childList" !== t.type || !t.removedNodes.length) continue;
      const e = t.target,
        n = e._hsKeep;
      n?.length && ((e._hsKeep = null), putScroll(e, n));
    }
  }).observe(document.body, { childList: !0, subtree: !0 }),
  document.addEventListener(
    "scroll",
    (e) => {
      const t = e.target;
      if (!(t instanceof Element && t.scrollLeft)) return;
      const n = t.parentElement?.parentElement || t.parentElement;
      n && (n._hsKeep = grabScroll(n));
    },
    !0,
  ));
const canDestroy = (e) => have(e) > 0 && (isCarried(e) || ITEMS[e]?.untradeable) && !ITEMS[e]?.outfit && !ITEMS[e]?.costumeSet;
((openItemModal = ((e) =>
  function (t, n) {
    if ((e.apply(this, arguments), n || !canDestroy(t))) return;
    const o = $("#modal .item-modal") || $("#modal");
    o &&
      o.insertAdjacentHTML(
        "beforeend",
        `<div class="row-btns destroy-row"><button class="btn danger-soft" data-act="destroy" data-id="${t}">🗑️ Destroy${have(t) > 1 ? ` all ${fmt(have(t))}` : ""}</button></div>`,
      );
  })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="destroy"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const n = t.dataset.id;
      if (!canDestroy(n)) return;
      if (!t.dataset.sure)
        return (
          (t.dataset.sure = "1"),
          (t.innerHTML = "⚠️ Tap again to destroy"),
          void setTimeout(() => {
            t.isConnected && (delete t.dataset.sure, (t.innerHTML = "🗑️ Destroy"));
          }, 3e3)
        );
      const o = have(n);
      (S.locked && delete S.locked[n],
        remove(n, o),
        S.carried && !Object.values(S.equip).includes(n) && (S.carried = S.carried.filter((e) => e !== n)),
        toast(`🗑️ Destroyed ${o > 1 ? fmt(o) + " × " : ""}${ITEMS[n].name}.`, "", 3e3),
        closeModal(),
        (UI.force = !0),
        render());
    },
    !0,
  ));
const ROGUE_IDS = ROGUE.map((e) => e[0]),
  rogueOwned = (e) =>
    have(e) > 0 || (S.costume?.[e] || 0) > 0 || Object.values(S.equip).includes(e) || Object.values(S.cosmetic || {}).includes(e);
function tidyRogue() {
  const e = (S.costume ||= {});
  let t = 0;
  for (const n of ROGUE_IDS) {
    const o = have(n);
    if (o <= 0) continue;
    const r = !rogueOwned(n) || e[n] > 0 || Object.values(S.equip).includes(n) ? 0 : 1;
    (r && (e[n] = 1), (t += o - r), (OUTFIT_MOVE = !0));
    try {
      remove(n, o);
    } finally {
      OUTFIT_MOVE = !1;
    }
  }
  return t;
}
function boot59() {
  boot58();
  const e = tidyRogue();
  if (e > 0) {
    const t = Math.min(5e6, 2e3 * (1 + lifeAsc()) * e);
    (gainCoins(t),
      setTimeout(
        () =>
          toast(
            `🦹 Tidied ${fmt(e)} spare Rogue pieces from your bank (traded for 🪙${fmt(t)}). The outfit now works just by owning it.`,
            "rare",
            7e3,
          ),
        2500,
      ));
  }
  (recalc(), (UI.force = !0), render());
}
((recalc = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    return (S && M && (M.rogue = ROGUE_IDS.filter(rogueOwned).length), t);
  })(recalc)),
  (add = ((e) =>
    function (t, n = 1) {
      if (n > 0 && ROGUE_IDS.includes(t) && S?.bank && !OUTFIT_MOVE) {
        if (rogueOwned(t)) {
          const e = 2e3 * (1 + lifeAsc());
          return (gainCoins(e), void (OFF || toast(`🦹 Duplicate ${ITEMS[t].name} traded for 🪙${fmt(e)}.`, "", 3e3)));
        }
        return (
          ((S.costume ||= {})[t] = 1),
          recalc(),
          void (OFF || toast(`🦹 ${ITEMS[t].name} is in your Costume room: it works just by owning it.`, "rare", 4e3))
        );
      }
      return e.apply(this, arguments);
    })(add)),
  SOURCES &&
    ROGUE_IDS.forEach((e) => {
      (SOURCES[e] ||= []).push(
        "Works just by owning it (kept in the Costume room): +15% thieving loot per piece, full set ×2 loot and +5% success",
      );
    }),
  (doYield = ((e) =>
    function (t, n, o) {
      const r = n?.crateDef;
      if (!(r && o > 1)) return e.apply(this, arguments);
      const s = r[1],
        a = M.luck || 1;
      if (o * s * a <= 1) return e.apply(this, arguments);
      n.crateDef = [r[0], 0.9 / (o * a)];
      try {
        return e.apply(this, arguments);
      } finally {
        n.crateDef = r;
      }
    })(doYield)));
//# sourceURL=ext59.js
