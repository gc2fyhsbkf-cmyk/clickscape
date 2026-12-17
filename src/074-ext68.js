"use strict";
((barrowsKill = ((e) =>
  function () {
    const t = M.luck;
    M.luck = (12 * Math.sqrt(t || 1)) / 18;
    try {
      return e.apply(this, arguments);
    } finally {
      M.luck = t;
    }
  })(barrowsKill)),
  (function () {
    const e = [
        [175, 300, "primal"],
        [300, 600, "void"],
        [600, 1e3, "ascended"],
        [1e3, 1600, "exalted"],
        [1600, 2400, "divine"],
        [2400, 4e3, "eternal"],
      ],
      t = ["full_helm", "platelegs", "kiteshield", "platebody"];
    let a = 0;
    for (const n of MONSTERS) {
      if (!n.boss || n.raid || n.season || !(n.drops || []).length) continue;
      const r = e.find(([e, t]) => n.lvl >= e && n.lvl < t);
      if (!r) continue;
      const s = r[2];
      if (n.drops.some((e) => e[0].startsWith(s + "_"))) continue;
      const o = `${s}_scimitar`,
        i = `${s}_${t[a++ % 4]}`;
      (ITEMS[o] && (n.drops.push([o, 1 / 300, 1, 1]), (SOURCES[o] ||= []).push(`${n.name} (1/300)`)),
        ITEMS[i] && (n.drops.push([i, 1 / 400, 1, 1]), (SOURCES[i] ||= []).push(`${n.name} (1/400)`)));
    }
  })(),
  (BM.next = 1 / 0));
const BM2 = { cur: null, next: 0 },
  bm2Boss = () => {
    const e = curMon();
    return S.combat?.fighting && e?.boss && S.combat.mhp > 0 && S.combat.hp > 0 ? e : null;
  },
  bm2Rage = () => {
    const e = S.combat;
    return !!bm2Boss() && e.mmax > 0 && e.mhp / e.mmax < 0.25;
  };
function heavyHit(e, t) {
  const a = S.combat,
    n = curMon();
  if (!n) return;
  let r = Math.round(enemyMaxHit(n) * e * (bm2Rage() ? 1.5 : 1) * (1 - reduction()));
  ((r = Math.min(r, Math.ceil(0.6 * maxHp()))),
    (a.hp -= r),
    splat("p", r),
    SFX.play("hurt"),
    toast(`💥 ${t}: ${fmt(r)} damage!`, "warn", 2200));
  for (let e = 0; e < 3 && a.hp > 0 && a.hp <= 0.5 * maxHp() && autoEat(); e++);
  a.hp <= 0 && die();
}
function bm2Win(e, t) {
  if (t) {
    const t = playerAttack(!0, 3);
    toast(`${e} Critical hit for ${fmt(t || 0)}!`, "rare", 2200);
  } else ((BM.counter = Date.now() + 5e3), toast(`${e} Counter: +50% damage for 5s.`, "rare", 2200));
  try {
    SFX.play("spec");
  } catch (e) {}
}
const BM2_STYLES = [
  ["melee", "🗡️", "Melee"],
  ["ranged", "🏹", "Ranged"],
  ["magic", "🔮", "Magic"],
];
function bm2Start() {
  if (!bm2Boss()) return;
  const t = Date.now(),
    a = bm2Rage(),
    n = ["race", "seq", "pray", "weak"][Math.floor(4 * Math.random())];
  if (("race" === n && (BM2.cur = { k: "race", bar: 35, until: t + 6e3, last: t }), "seq" === n)) {
    const e = [0, 1, 2].sort(() => Math.random() - 0.5);
    BM2.cur = { k: "seq", order: e, step: 0, until: t + (a ? 2600 : 3400) };
  }
  ("pray" === n && (BM2.cur = { k: "pray", style: BM2_STYLES[Math.floor(3 * Math.random())][0], until: t + (a ? 2800 : 3600) }),
    "weak" === n && (BM2.cur = { k: "weak", x: 18 + 64 * Math.random(), y: 20 + 45 * Math.random(), until: t + (a ? 1500 : 1900) }),
    (BM2.cur.t0 = t),
    bm2Draw(!0));
}
function bm2End(e) {
  ((BM2.cur = null), (BM2.next = Date.now() + (bm2Rage() ? 5e3 + 3e3 * Math.random() : 8e3 + 6e3 * Math.random()) + (e || 0)), bm2Draw(!0));
}
function bm2Draw(e) {
  const t = $("#mstage");
  if (!t) return;
  let a = t.querySelector(".bm2");
  a || ((a = document.createElement("div")), (a.className = "bm2"), t.appendChild(a), (e = !0));
  const n = BM2.cur,
    r = Date.now();
  if (!n) return void (a.innerHTML && (a.innerHTML = ""));
  const s = Math.max(0, n.until - r),
    o = curMon();
  if ("race" === n.k)
    return (
      (!e && a.querySelector(".bm2-race")) ||
        (a.innerHTML = `<div class="bm2-panel"><b>⚡ ${o.name} is charging up!</b><small>Tap the bar as fast as you can</small></div><button class="bm2-race" data-bm2="race"><i></i><span>TAP! TAP! TAP!</span></button>`),
      (a.querySelector(".bm2-race i").style.width = n.bar + "%"),
      void a.querySelector(".bm2-race").classList.toggle("hot", n.bar > 70)
    );
  if (!e) return;
  const i = `<i class="bm2-timer" style="animation-duration:${s}ms"></i>`;
  if (
    ("seq" === n.k &&
      (a.innerHTML = `<div class="bm2-panel"><b>🔢 Strike the runes in order!</b><small>Tap 1 → 2 → 3</small>${i}</div><div class="bm2-pads">${[
        0, 1, 2,
      ]
        .map((e) => {
          const t = n.order.indexOf(e) + 1,
            a = n.order.indexOf(e) < n.step;
          return `<button class="bm2-pad ${a ? "done" : ""}" data-bm2="pad" data-p="${e}">${a ? "✓" : t}</button>`;
        })
        .join("")}</div>`),
    "pray" === n.k)
  ) {
    const e = BM2_STYLES.find((e) => e[0] === n.style);
    a.innerHTML = `<div class="bm2-panel pray-${n.style}"><b>${e[1]} ${o.name} readies a ${e[2].toLowerCase()} attack!</b><small>Pray against it</small>${i}</div><div class="bm2-prays">${BM2_STYLES.map(([e, t, a]) => `<button class="bm2-pr" data-bm2="pray" data-s="${e}"><span>${t}</span><small>Protect from ${a}</small></button>`).join("")}</div>`;
  }
  "weak" === n.k &&
    (a.innerHTML = `<button class="bm2-weak" data-bm2="weak" style="left:${n.x}%;top:${n.y}%"><span>🎯</span></button><div class="bm2-tip">Weak spot!</div>`);
}
function boot68() {
  boot67();
}
(setInterval(() => {
  if ("combat" !== UI.view || document.hidden || OFF) return void (BM2.cur && (BM2.cur = null));
  ((BM.next = 1 / 0), (BM.phase = null));
  const e = bm2Boss(),
    t = Date.now(),
    a = BM2.cur;
  if (!e) return (a && (BM2.cur = null), void bm2Draw());
  if ((BM2.next || (BM2.next = t + 6e3 + 4e3 * Math.random()), a)) {
    if ("race" === a.k) {
      const n = (t - a.last) / 1e3;
      if (((a.last = t), (a.bar = Math.min(100, a.bar + n * (bm2Rage() ? 30 : 22))), a.bar >= 100))
        return (heavyHit(2.5, `${e.name}'s charged blow`), void bm2End());
      if (t > a.until) return (bm2Win("⚡ You held it off!"), void bm2End());
    } else if (t > a.until)
      return (
        "seq" === a.k && heavyHit(1.8, `${e.name}'s strike`),
        "pray" === a.k && heavyHit(2.5, `${e.name}'s ${a.style} attack`),
        void bm2End()
      );
    bm2Draw();
  } else t > BM2.next ? bm2Start() : bm2Draw();
}, 100),
  document.addEventListener(
    "pointerdown",
    (e) => {
      const t = e.target.closest("[data-bm2]");
      if (!t) return;
      (e.preventDefault(), e.stopImmediatePropagation());
      const a = BM2.cur;
      if (!a) return;
      const n = t.dataset.bm2;
      if ("race" === n && "race" === a.k)
        return (
          (a.bar = Math.max(0, a.bar - 7)),
          t.classList.remove("pulse"),
          t.offsetWidth,
          t.classList.add("pulse"),
          void (a.bar <= 0 ? (bm2Win("⚡ Interrupted!"), bm2End()) : bm2Draw())
        );
      if ("pad" !== n || "seq" !== a.k)
        if ("pray" !== n || "pray" !== a.k) "weak" === n && "weak" === a.k && (bm2Win("🎯 Weak spot!", !0), bm2End());
        else {
          if (t.dataset.s === a.style) {
            ((BM.counter = Date.now() + 3e3), toast("🙏 Blocked! Counter: +50% damage for 3s.", "rare", 2e3));
            try {
              SFX.play("spec");
            } catch (e) {}
          } else heavyHit(2.5, `Wrong prayer! ${curMon()?.name || "The boss"}`);
          bm2End();
        }
      else {
        const e = +t.dataset.p;
        a.order[a.step] === e
          ? (a.step++, a.step >= 3 ? (bm2Win("🔢 Perfect sequence!", !0), bm2End()) : bm2Draw(!0))
          : (heavyHit(1.8, "Wrong rune"), bm2End());
      }
    },
    { capture: !0, passive: !1 },
  ),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest("[data-bm2]") && (e.stopImmediatePropagation(), e.preventDefault());
    },
    !0,
  ),
  (openMonsterInfo = ((e) =>
    function (t) {
      e(t);
      const a = $("#modal .bm-info");
      a &&
        (a.innerHTML =
          "⚔️ <b>Boss mechanics</b> (while you watch): ⚡ tap race to stop a charged blow, 🔢 tap three runes in order, 🙏 call the right protection prayer, 🎯 hit the weak spot. Below 25% health it enrages: mechanics come faster and failures hurt more.");
    })(openMonsterInfo)));
//# sourceURL=ext68.js
