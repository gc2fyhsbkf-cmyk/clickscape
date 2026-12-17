{
  const CG_STAKES = [0.05, 0.15, 0.35],
    cgStakes = () => {
      const c = Math.floor(S.coins || 0);
      return CG_STAKES.map((f) => Math.max(1, Math.floor(c * f)));
    };
  let CG = null;
  const cgPickGame = () => {
      const ok = (S.coins || 0) >= 10,
        r = Math.random() * (ok ? 100 : 60);
      return r < 40 ? "cards" : r < 60 ? "boxes" : r < 80 ? "flip" : "cups";
    },
    stakeRow = (g) =>
      `<div class="cg-stakes">${cgStakes()
        .map(
          (n, i) =>
            `<button class="btn cg-st" data-act="cg-stake" data-g="${g}" data-n="${n}">🪙 ${fmt(n)}<small>${Math.round(100 * CG_STAKES[i])}%</small></button>`,
        )
        .join("")}</div><button class="btn ghost small cg-walk" data-act="cg-leave">Walk away</button>`;
  function cgOpen(g) {
    ((CG = { g: g, stake: 0, done: !1 }),
      "flip" === g
        ? openModal(
            `<div class="item-modal cg-m"><h2>🪙 Heads or tails?</h2><p class="muted small">A stranger flips a coin. Double or nothing.</p>${stakeRow("flip")}<div class="cg-body"></div></div>`,
          )
        : "cups" === g
          ? openModal(
              `<div class="item-modal cg-m"><h2>🥛 Find the coin</h2><p class="muted small">Three cups. Gold coin: double. Silver coin: your stake back. Empty: lose it.</p>${stakeRow("cups")}<div class="cg-body"></div></div>`,
            )
          : ((CG.box = Math.random() < 0.5 ? 0 : 1),
            openModal(
              `<div class="item-modal cg-m"><h2>🎁 Two boxes</h2><p class="muted small">One is empty. The other holds a bundle of materials. Pick one.</p><div class="cg-boxes">${[0, 1].map((i) => `<button class="cg-box" data-act="cg-box" data-i="${i}"><span class="cg-lid"></span></button>`).join("")}</div><div class="cg-out"></div></div>`,
            )));
  }
  const body = () => document.querySelector(".cg-m .cg-body");
  function cgStake(g, n) {
    if (CG && !CG.stake && !((n = Math.min(n, Math.floor(S.coins || 0))) < 1))
      if (
        ((CG.stake = n),
        (S.coins -= n),
        document.querySelector(".cg-stakes")?.remove(),
        document.querySelector(".cg-walk")?.remove(),
        "flip" === g)
      )
        body().innerHTML = `<p class="cg-q">Staked 🪙${fmt(n)}. Call it:</p><div class="cg-coin"><div class="cg-face h">👑</div><div class="cg-face t">🛡️</div></div><div class="cg-calls"><button class="btn" data-act="cg-call" data-c="h">👑 Heads</button><button class="btn" data-act="cg-call" data-c="t">🛡️ Tails</button></div><div class="cg-out"></div>`;
      else {
        const L = ["gold", "silver", "none"].sort(() => Math.random() - 0.5);
        ((CG.cups = L),
          (body().innerHTML = `<p class="cg-q">Staked 🪙${fmt(n)}. Watch the cups…</p><div class="cg-cups shuf">${[0, 1, 2].map((i) => `<button class="cg-cup" data-act="cg-cup" data-i="${i}" disabled><span class="cg-cupb"></span><span class="cg-under ${L[i]}"></span></button>`).join("")}</div><div class="cg-out"></div>`),
          setTimeout(() => {
            document.querySelectorAll(".cg-cup").forEach((b) => (b.disabled = !1));
            const q = document.querySelector(".cg-q");
            (q && (q.textContent = "Pick a cup."), document.querySelector(".cg-cups")?.classList.remove("shuf"));
          }, 1700));
      }
  }
  function cgEnd(txt, good) {
    CG.done = !0;
    const o = document.querySelector(".cg-m .cg-out");
    o &&
      (o.innerHTML = `<p class="cg-res ${good ? "good" : "bad"}">${txt}</p><button class="btn" data-act="cg-close">${good ? "Nice!" : "Oh well"}</button>`);
    try {
      SFX.play(good ? "rare" : "miss");
    } catch (e) {}
    (S.stats && (S.stats.events = (S.stats.events || 0) + 1), (UI.force = !0));
  }
  function cgCall(c) {
    if (!CG || CG.done || CG.called) return;
    ((CG.called = 1), document.querySelector(".cg-calls")?.remove());
    const res = Math.random() < 0.5 ? "h" : "t",
      coin = document.querySelector(".cg-coin");
    (coin?.classList.add("spin-" + res),
      setTimeout(() => {
        res === c
          ? (gainCoins(2 * CG.stake), cgEnd(`${"h" === res ? "Heads" : "Tails"}! You win 🪙${fmt(2 * CG.stake)}.`, !0))
          : cgEnd(`${"h" === res ? "Heads" : "Tails"}. Your 🪙${fmt(CG.stake)} is gone.`, !1);
      }, 1500));
  }
  function cgCup(i) {
    if (!CG || CG.done || null != CG.picked) return;
    ((CG.picked = i),
      document.querySelectorAll(".cg-cup").forEach((b, j) => {
        ((b.disabled = !0), j === i && b.classList.add("lift"));
      }),
      setTimeout(() => document.querySelectorAll(".cg-cup").forEach((b) => b.classList.add("lift")), 900));
    const r = CG.cups[i];
    setTimeout(() => {
      "gold" === r
        ? (gainCoins(2 * CG.stake), cgEnd(`The gold coin! You win 🪙${fmt(2 * CG.stake)}.`, !0))
        : "silver" === r
          ? (gainCoins(CG.stake), cgEnd(`The silver coin: your 🪙${fmt(CG.stake)} back.`, !0))
          : cgEnd(`Empty. Your 🪙${fmt(CG.stake)} is gone.`, !1);
    }, 600);
  }
  function cgBundle() {
    const sts = ["mine", "forest", "fish", "hunt"],
      pool = [];
    for (const a of Object.values(ACTIONS)) {
      if (!a || !sts.includes(a.st) || a.retired || !(a.lvl <= (LV[STATIONS[a.st].skill] || 1)) || (a._s0 ?? a._s ?? 0) > 0) continue;
      const id = a.spot ? a.spot[0]?.[0] : Object.keys(a.out || {})[0];
      id && ITEMS[id] && !/jar|nestling/.test(id) && pool.push([id, a.st]);
    }
    if (!pool.length) return null;
    const [id, st] = pool[Math.floor(Math.random() * pool.length)],
      L = LV[STATIONS[st].skill] || 1;
    return { id: id, n: 5 + Math.floor(L / 4) };
  }
  function cgBox(i) {
    if (!CG || CG.done) return;
    const boxes = document.querySelectorAll(".cg-box");
    if (
      (boxes.forEach((b, j) => {
        ((b.disabled = !0), b.classList.add("open", j === CG.box ? "full" : "empty"), j !== i && b.classList.add("other"));
      }),
      i !== CG.box)
    )
      return cgEnd("Empty! Just straw and dust.", !1);
    const B = cgBundle();
    if (!B) return (gainCoins(20 * Math.max(1, totalLevel())), cgEnd("A purse of coins!", !0));
    add(B.id, B.n);
    try {
      logItem(B.id, B.n);
    } catch (e) {}
    ((boxes[i].innerHTML += `<span class="cg-loot">${itemIcon(B.id)}</span>`), cgEnd(`${fmt(B.n)} × ${ITEMS[B.id].name}!`, !0));
  }
  ((ccOpen = ((o) =>
    function (src) {
      if ("A card blew in on the wind. Pick one!" === src) {
        const g = cgPickGame();
        if ("cards" !== g) return cgOpen(g);
      }
      return o.apply(this, arguments);
    })(ccOpen)),
    document.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act^="cg-"]');
        if (!b) return;
        e.stopImmediatePropagation();
        const a = b.dataset.act;
        if ("cg-stake" === a) return cgStake(b.dataset.g, +b.dataset.n);
        if ("cg-call" === a) return cgCall(b.dataset.c);
        if ("cg-cup" === a) return cgCup(+b.dataset.i);
        if ("cg-box" === a) return cgBox(+b.dataset.i);
        if ("cg-leave" === a) return cgLeave();
        if ("cg-stay" === a) return document.querySelector(".cg-warn")?.remove();
        if ("cg-close" === a) {
          if (CG && !CG.done && CG.stake) return;
          if (CG && !CG.done) return closeModal();
          ((CG = null), closeModal(), render());
        }
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        ".cg-m{text-align:center}.cg-warn{margin-top:10px;padding:8px;border-radius:8px;background:rgba(120,30,20,.5);border:1px solid #ff8a6a;text-align:center;font-size:.85rem}.cg-warn div{display:flex;gap:8px;justify-content:center;margin-top:6px}.cg-stakes{display:flex;gap:8px;justify-content:center;margin:10px 0}.cg-st{display:flex;flex-direction:column;align-items:center;min-width:84px}.cg-st small{opacity:.7;font-size:.7rem}\n.cg-q{font-weight:700;margin:8px 0}.cg-calls{display:flex;gap:10px;justify-content:center;margin:10px 0}.cg-res{font-weight:800;font-size:1.05rem;margin:10px 0}.cg-res.good{color:#7fe07f}.cg-res.bad{color:#ff8a7a}\n.cg-coin{width:96px;height:96px;margin:12px auto;position:relative;transform-style:preserve-3d}.cg-face{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.4rem;background:radial-gradient(circle at 35% 30%,#ffe9a0,#d4a72c 60%,#8a6410);border:3px solid #6a4a08;backface-visibility:hidden}\n.cg-face.t{transform:rotateY(180deg)}.cg-coin.spin-h{animation:cgSpinH 1.4s cubic-bezier(.2,.7,.3,1) forwards}.cg-coin.spin-t{animation:cgSpinT 1.4s cubic-bezier(.2,.7,.3,1) forwards}\n@keyframes cgSpinH{from{transform:rotateY(0) translateY(0)}50%{transform:rotateY(1080deg) translateY(-40px)}to{transform:rotateY(1800deg) translateY(0)}}@keyframes cgSpinT{from{transform:rotateY(0) translateY(0)}50%{transform:rotateY(1080deg) translateY(-40px)}to{transform:rotateY(1980deg) translateY(0)}}\n.cg-cups{display:flex;gap:14px;justify-content:center;margin:70px 0 6px;min-height:110px;align-items:flex-end}.cg-cup{position:relative;width:78px;height:100px;background:none;border:0;padding:0;cursor:pointer}\n.cg-cupb{position:absolute;left:4px;right:4px;bottom:0;height:86px;z-index:2;border-radius:10px 10px 4px 4px;clip-path:polygon(18% 0,82% 0,100% 100%,0 100%);background:linear-gradient(90deg,#5a3214,#9a6230 45%,#6a3a18);transition:transform .45s ease}\n.cg-cup.lift .cg-cupb{transform:translateY(-52px)}.cg-under{position:absolute;left:50%;bottom:4px;width:34px;height:34px;margin-left:-17px;border-radius:50%;z-index:1}.cg-under.gold{background:radial-gradient(circle at 35% 30%,#fff2b0,#e0b030 60%,#8a6410)}.cg-under.silver{background:radial-gradient(circle at 35% 30%,#fff,#c0c4cc 60%,#6a6e78)}\n.cg-cups.shuf .cg-cup:nth-child(1){animation:cgSh1 .55s ease-in-out 3}.cg-cups.shuf .cg-cup:nth-child(3){animation:cgSh3 .55s ease-in-out 3}.cg-cups.shuf .cg-cup:nth-child(2){animation:cgSh2 .55s ease-in-out 3}\n@keyframes cgSh1{50%{transform:translateX(92px)}}@keyframes cgSh3{50%{transform:translateX(-92px)}}@keyframes cgSh2{50%{transform:translateY(-14px)}}\n.cg-boxes{display:flex;gap:22px;justify-content:center;margin:34px 0 16px}.cg-box{position:relative;width:110px;height:96px;border:3px solid #5a3a14;border-radius:8px;background:repeating-linear-gradient(90deg,#8a5a26 0 18px,#7a4c1e 18px 20px);cursor:pointer;padding:0}\n.cg-lid{position:absolute;left:-6px;right:-6px;top:-16px;height:22px;border:3px solid #5a3a14;border-radius:6px;background:#9a6a30;transition:transform .4s ease;transform-origin:left bottom}.cg-box.open .cg-lid{transform:rotate(-18deg) translateY(-4px)}\n.cg-box.other{opacity:.55}.cg-loot{position:absolute;inset:14px;display:flex;align-items:center;justify-content:center;animation:cgPop .4s ease}.cg-loot .ico,.cg-loot img{width:56px;height:56px}@keyframes cgPop{from{transform:scale(.2);opacity:0}}"),
        document.head.appendChild(s));
    })(),
    (globalThis.cgOpen = cgOpen));
  let CG_FORCE = !1;
  const ccLive = () => {
      try {
        return CC_HAND && !CC_HAND.done && document.querySelector("#modal .cc-m");
      } catch (e) {
        return !1;
      }
    },
    cgLive = () => CG && !CG.done && document.querySelector("#modal .cg-m");
  function cgLeave() {
    (CG && CG.stake && !CG.done && !CG.called && null == CG.picked && gainCoins(CG.stake), (CG = null));
    try {
      CC_HAND && (CC_HAND.done = !0);
    } catch (e) {}
    CG_FORCE = !0;
    try {
      closeModal();
    } finally {
      CG_FORCE = !1;
    }
    render();
  }
  ((closeModal = ((o) =>
    function () {
      if (!CG_FORCE && (ccLive() || cgLive())) {
        const card = document.querySelector("#modal .modal-card");
        return void (
          card &&
          !card.querySelector(".cg-warn") &&
          card.insertAdjacentHTML(
            "beforeend",
            '<div class="cg-warn"><b>Leave?</b> This chance will be gone for good.<div><button class="btn small" data-act="cg-leave">Leave</button><button class="btn small ghost" data-act="cg-stay">Stay</button></div></div>',
          )
        );
      }
      return o.apply(this, arguments);
    })(closeModal)),
    (claimEvent = ((o) =>
      function (t, el) {
        if (UI.modal) {
          CG_FORCE = !0;
          try {
            closeModal();
          } finally {
            CG_FORCE = !1;
          }
        }
        return o.apply(this, arguments);
      })(claimEvent)));
}
{
  const LTH_FULL = { melee: [0, 0, 0, 0, 56, 338] };
  pdSVG = ((o) =>
    function (cls = "") {
      const e = S?.equip;
      if (!e || !/^set_(melee|ranged|magic)_leather(_w[12])?$/.test(e.body || "")) return o.apply(this, arguments);
      const pose = "function" == typeof pdPose ? pdPose() : "melee",
        keep = e.body;
      "undefined" != typeof GL_ANC &&
        ((GL_ANC.ranged_leather ||= { F: [540, 371], pin: [255, 350], Q: [238.2, 555.4] }),
        GL_ANC.magic_bronze && !GL_ANC.magic_leather && (GL_ANC.magic_leather = GL_ANC.magic_bronze));
      const fake = "__lth_" + pose;
      ((SETS[fake] = { style: "caster" === pose ? "magic" : "archer" === pose ? "ranged" : "melee", metal: "leather" }),
        (ST_FULL.leather = LTH_FULL.melee));
      try {
        return ((e.body = fake), o.apply(this, arguments));
      } finally {
        ((e.body = keep), delete SETS[fake]);
      }
    })(pdSVG);
}
//# sourceURL=chance2.js
