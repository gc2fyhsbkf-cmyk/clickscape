"use strict";
const BM3_KINDS = ["dodge", "hold", "adds"];
((bm2Start = ((t) =>
  function () {
    if (Math.random() < 4 / 7) return t.apply(this, arguments);
    if (!bm2Boss()) return;
    const a = Date.now(),
      n = bm2Rage(),
      o = BM3_KINDS[Math.floor(3 * Math.random())];
    if (
      ("dodge" === o && (BM2.cur = { k: o, side: Math.random() < 0.5 ? "left" : "right", dl: a + (n ? 1500 : 1900) }),
      "hold" === o && (BM2.cur = { k: o, warn: a + 900, dl: a + 900 + (n ? 3e3 : 2500), held: 0, holding: !1, last: a }),
      "adds" === o)
    ) {
      const t = n ? 4 : 3;
      BM2.cur = {
        k: o,
        dl: a + (n ? 3800 : 4500),
        adds: Array.from({ length: t }, () => ({ x: 12 + 76 * Math.random(), y: 28 + 46 * Math.random(), hp: 2 })),
      };
    }
    ((BM2.cur.until = 1 / 0), (BM2.cur.t0 = a), bm2Draw(!0));
  })(bm2Start)),
  (bm2Draw = ((t) =>
    function (e) {
      const a = BM2.cur;
      if (!a || !BM3_KINDS.includes(a.k)) return t.apply(this, arguments);
      const n = $("#mstage");
      if (!n) return;
      let o = n.querySelector(".bm2");
      o || ((o = document.createElement("div")), (o.className = "bm2"), n.appendChild(o), (e = !0));
      const s = curMon(),
        d = Date.now(),
        r = Math.max(0, a.dl - d);
      if ("hold" === a.k) {
        (!e && o.querySelector(".bm2-hold")) ||
          (o.innerHTML = `<div class="bm2-panel"><b>🔥 ${s.name} takes a deep breath…</b><small>Press and HOLD the shield until it's over</small></div><button class="bm2-hold" data-bm2h="1"><span>🛡️</span><small>HOLD</small><i></i></button>`);
        const t = o.querySelector(".bm2-hold"),
          n = d >= a.warn,
          r = a.dl - a.warn;
        return (
          t.classList.toggle("on", a.holding),
          t.classList.toggle("breath", n),
          (t.querySelector("i").style.width = (n ? Math.min(100, (a.held / r) * 100) : 0) + "%"),
          void (t.querySelector("small").textContent = n ? (a.holding ? "BLOCKING!" : "HOLD IT!") : "GET READY")
        );
      }
      if (!e) return;
      const i = `<i class="bm2-timer" style="animation-duration:${r}ms"></i>`;
      ("dodge" === a.k &&
        (o.innerHTML = `<div class="bm2-panel"><b>${"left" === a.side ? "⬅️" : "➡️"} ${s.name} swipes ${a.side.toUpperCase()}!</b><small>Dodge to the other side</small>${i}</div><div class="bm2-sides"><button class="bm2-side ${"left" === a.side ? "danger" : ""}" data-bm2d="left">${"left" === a.side ? "💥" : "🏃"}</button><button class="bm2-side ${"right" === a.side ? "danger" : ""}" data-bm2d="right">${"right" === a.side ? "💥" : "🏃"}</button></div>`),
        "adds" === a.k &&
          (o.innerHTML = `<div class="bm2-panel"><b>👹 Minions rush to heal ${s.name}!</b><small>Tap each one away (2 taps)</small>${i}</div>${a.adds.map((t, e) => (t.hp > 0 ? `<button class="bm2-add ${t.hp < 2 ? "hurt" : ""}" data-bm2a="${e}" style="left:${t.x}%;top:${t.y}%">👹</button>` : "")).join("")}`));
    })(bm2Draw)),
  setInterval(() => {
    const t = BM2.cur;
    if (!t || !BM3_KINDS.includes(t.k)) return;
    if ("combat" !== UI.view || OFF || !bm2Boss()) return void (BM2.cur = null);
    const e = Date.now(),
      a = curMon();
    if (("hold" === t.k && (t.holding && e >= t.warn && (t.held += e - Math.max(t.last, t.warn)), (t.last = e), bm2Draw()), !(e < t.dl))) {
      if (("dodge" === t.k && heavyHit(2, `${a.name}'s swipe`), "hold" === t.k)) {
        const e = t.dl - t.warn,
          n = Math.max(0, 1 - t.held / e);
        n < 0.08
          ? ((BM.counter = Date.now() + 3e3), toast("🛡️ Breath blocked! Counter: +50% damage for 3s.", "rare", 2e3))
          : heavyHit(2.4 * n, `${a.name}'s fire breath (${Math.round(100 * n)}% got through)`);
      }
      if ("adds" === t.k) {
        const e = t.adds.filter((t) => t.hp > 0).length;
        if (e) {
          const t = S.combat,
            n = Math.round(0.05 * t.mmax * e);
          ((t.mhp = Math.min(t.mmax, t.mhp + n)), toast(`👹 ${e} minion${e > 1 ? "s" : ""} healed ${a.name} for ${fmt(n)}!`, "warn", 2200));
        }
      }
      bm2End();
    }
  }, 50),
  document.addEventListener(
    "pointerdown",
    (t) => {
      const e = BM2.cur;
      if (!e) return;
      const a = t.target.closest("[data-bm2h]"),
        n = t.target.closest("[data-bm2d]"),
        o = t.target.closest("[data-bm2a]");
      if (a || n || o) {
        if ((t.preventDefault(), t.stopImmediatePropagation(), a && "hold" === e.k)) {
          ((e.holding = !0), (e.last = Date.now()), bm2Draw());
          try {
            a.setPointerCapture?.(t.pointerId);
          } catch (t) {}
        }
        if (
          (n &&
            "dodge" === e.k &&
            (n.dataset.bm2d !== e.side ? bm2Win("🏃 Dodged!") : heavyHit(2, `Wrong way! ${curMon().name}'s swipe`), bm2End()),
          o && "adds" === e.k)
        ) {
          const t = e.adds[+o.dataset.bm2a];
          t && t.hp > 0 && (t.hp--, e.adds.every((t) => t.hp <= 0) ? (bm2Win("👹 Minions cleared!"), bm2End()) : bm2Draw(!0));
        }
      }
    },
    { capture: !0, passive: !1 },
  ));
const holdOff = () => {
  const t = BM2.cur;
  if ("hold" === t?.k && t.holding) {
    const e = Date.now();
    (e >= t.warn && (t.held += e - Math.max(t.last, t.warn)), (t.last = e), (t.holding = !1), bm2Draw());
  }
};
function boot69() {
  boot68();
}
(["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => document.addEventListener(t, holdOff, !0)),
  document.addEventListener(
    "click",
    (t) => {
      t.target.closest("[data-bm2h],[data-bm2d],[data-bm2a]") && (t.stopImmediatePropagation(), t.preventDefault());
    },
    !0,
  ),
  document.addEventListener(
    "contextmenu",
    (t) => {
      t.target.closest("[data-bm2h]") && t.preventDefault();
    },
    !0,
  ),
  (openMonsterInfo = ((t) =>
    function (e) {
      t(e);
      const a = $("#modal .bm-info");
      a &&
        (a.innerHTML =
          "⚔️ <b>Boss mechanics</b> (while you watch): ⚡ tap race, 🔢 rune sequence, 🙏 prayer call, 🎯 weak spot, ↔️ dodge to the safe side, 🛡️ hold the shield through a breath, 👹 tap away the healing minions. Below 25% health it enrages: faster mechanics, harder hits.");
    })(openMonsterInfo)));
//# sourceURL=ext69.js
