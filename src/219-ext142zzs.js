"use strict";
const RH_TOK = { M: "melee", R: "ranged", G: "magic", S: "slam", B: "big" },
  RH_SCRIPT = {
    bone_lord: "M M G M M G B",
    goblin_warchief: "M M R S M R M B",
    swamp_hag: "G G R G S R R G B",
    rust_colossus: "M M S G M M S G B",
  };
function rhScript(a) {
  if (a._rh) return a._rh;
  let t = RH_SCRIPT[a.id];
  if (!t) {
    const r = (BA_PAT[a.id] || [])[0] || ("magic" === (e = a._ownStyle || monStyle(a)) ? "G" : "ranged" === e ? "R" : "M"),
      n = ["M", "R", "G"].filter((a) => a !== r),
      s = n[Math.floor(2 * svHash(a.id + "o2"))],
      o = n.find((a) => a !== s),
      i = Math.max(6, Math.min(11, 5 + Math.floor((a.lvl || 100) / 140))),
      l = [];
    for (let t = 0; t < i; t++) {
      const e = svHash(a.id + "b" + t);
      l.push(e < 0.58 ? r : e < 0.86 ? s : a.lvl >= 300 ? o : s);
    }
    (a.lvl >= 100 && (l[Math.floor(i / 2)] = "S"),
      a.lvl >= 450 && (l[i - 2] = "S"),
      a.lvl >= 250 && a.weak && (l[1] = "W:" + a.weak),
      l.push("B"),
      (t = l.join(" ")));
  }
  var e;
  return (a._rh = t.split(" ").map((a) => (a.startsWith("W:") ? { t: "ward", st: a.slice(2) } : { t: RH_TOK[a] })));
}
const RH = { mon: null, i: 0, streak: 0, miss: 0, back: !1, slam: null, ward: null, big: !1, bigDodged: !1, start: 0, hard: !1 },
  rhOn = () => arenaOn() && S.combat.fighting && "fight" === ARENA.state,
  rhAuto = (a) => outclass(a) && !deadly(a),
  rhNext = (a) => rhScript(a)[RH.i % rhScript(a).length];
function rhReset(a) {
  (Object.assign(RH, {
    mon: a?.id,
    i: 0,
    streak: 0,
    miss: 0,
    back: !1,
    slam: null,
    ward: null,
    big: !1,
    bigDodged: !1,
    start: ARENA.t || 0,
  }),
    (S.combat.guard = null),
    (BAX.i = 0));
}
function rhGood() {
  RH.streak++;
}
function rhBad(a) {
  if (RH.streak >= 3 && !OFF)
    try {
      floaterOn("#a-php", `Streak lost (${a})`, "bad");
    } catch (a) {}
  ((RH.streak = 0), RH.miss++);
}
function rhHit(a, t) {
  const e = S.combat,
    n = rhAuto(a) ? t : e.guard;
  if (RH.back && "melee" === t) {
    if ((rhGood(), !OFF))
      try {
        floaterOn("#a-php", "Out of reach", "good");
      } catch (a) {}
    return;
  }
  let s = rnd() < enemyHitChance(a) ? randInt(1, enemyMaxHit(a)) : 0;
  const o = e.pray,
    i = o?.prot;
  o && (o.prot = null);
  let l = 0;
  try {
    l = reduction();
  } finally {
    o && (o.prot = i);
  }
  if (
    ((s = Math.round(s * (1 - l) * (n === t ? 0.3 : 1.25) * (RH.hard ? 1.3 : 1))),
    n === t ? rhGood() : rhBad("unguarded"),
    (e.hp -= s),
    !OFF && (splat("p", s), s && SFX.play("hurt"), n === t))
  )
    try {
      floaterOn("#a-php", "🛡️ Guarded", "good");
    } catch (a) {}
  e.hp <= 0 && die();
}
((monsterAttack = ((a) =>
  function () {
    const t = curMon();
    if (!arenaOn() || t?.id !== ARENA.id || !isArenaBoss(t)) return a.apply(this, arguments);
    RH.mon !== t.id && rhReset(t);
    const e = rhNext(t);
    if ((RH.i++, (BAX.i = RH.i), (BAX.wind = null), RH.ward && "ward" !== e.t && --RH.ward.left <= 0 && ((RH.ward = null), !OFF)))
      try {
        floaterOn("#ba-boss", "Ward fades", "tap");
      } catch (a) {}
    if ("melee" === e.t || "ranged" === e.t || "magic" === e.t) {
      if ((rhHit(t, e.t), !OFF))
        try {
          (baSetClass(["a-" + e.t]), baTele(null));
          const a = document.getElementById("ba-proj");
          (a && "melee" !== e.t && ((a.className = "ba-proj"), a.offsetWidth, (a.className = "ba-proj fly p-" + e.t)),
            setTimeout(() => {
              const a = document.querySelector("#ba-boss .bz");
              a?.classList.contains("a-" + e.t) && baSetClass([]);
            }, 520));
        } catch (a) {}
    } else if ("slam" === e.t) {
      if (((RH.slam = { end: (ARENA.t || 0) + 1.8 }), rhAuto(t) && (RH.back = !0), !OFF))
        try {
          (baSetClass(["w-slam"]), baTele("slam"));
        } catch (a) {}
    } else if ("ward" === e.t) {
      if (((RH.ward = { st: e.st, left: 3 }), rhGood(), !OFF))
        try {
          (floaterOn("#ba-boss", `🛡️ Warded against ${e.st}!`, "bad"), baSetClass([]), baTele(null));
        } catch (a) {}
    } else
      "big" === e.t &&
        ((ARENA.warn = (ARENA.t || 0) + ("function" == typeof knownFoe && knownFoe(t.id) ? 3.5 : 2.5)),
        (ARENA.dodged = rhAuto(t)),
        (RH.big = !0),
        (RH.bigDodged = ARENA.dodged));
    arenaPaint();
  })(monsterAttack)),
  (playerAttack = ((a) =>
    function () {
      return rhOn() && RH.back ? 0 : a.apply(this, arguments);
    })(playerAttack)),
  (maxHit = ((a) =>
    function (t, e) {
      let r = a.apply(this, arguments);
      try {
        arenaOn() &&
          isArenaBoss(e || curMon()) &&
          (RH.ward && wclass() === RH.ward.st && (r = Math.max(1, Math.floor(0.1 * r))),
          RH.streak && (r = Math.floor(r * (1 + 0.03 * Math.min(10, RH.streak)))));
      } catch (a) {}
      return r;
    })(maxHit)),
  (tickCore = ((a) =>
    function (t) {
      rhOn() && ARENA.warn && !ARENA.dodged ? (RH.bigDodged = !1) : rhOn() && ARENA.warn && ARENA.dodged && (RH.bigDodged = !0);
      const e = a.apply(this, arguments);
      try {
        if (!arenaOn() || "fight" !== ARENA.state) return e;
        ARENA.next = 1 / 0;
        const a = arenaMon();
        if (!a) return e;
        if (
          (RH.big && !ARENA.warn && ((RH.big = !1), RH.bigDodged ? rhGood() : rhBad("the big hit")),
          RH.slam && (ARENA.t || 0) >= RH.slam.end)
        ) {
          if (((RH.slam = null), !OFF))
            try {
              (baSetClass(["a-melee"]), setTimeout(() => baSetClass([]), 500), baTele(null));
            } catch (a) {}
          if (RH.back) (rhGood(), rhAuto(a) && (RH.back = !1));
          else {
            const a = S.combat,
              t = Math.round(0.5 * maxHp() * (RH.hard ? 1.3 : 1));
            if (((a.hp -= t), rhBad("the slam"), !OFF))
              try {
                (splat("p", t), SFX.play("hurt"));
              } catch (a) {}
            a.hp <= 0 && die();
          }
        }
      } catch (a) {}
      return e;
    })(tickCore)),
  (arenaFight = ((a) =>
    function () {
      const t = a.apply(this, arguments);
      try {
        const a = arenaMon();
        ((ARENA.next = 1 / 0),
          rhReset(a),
          (RH.start = ARENA.t || 0),
          (RH.hard = !!(ARENA.hard && rhRec(a.id).kc >= 50)),
          RH.hard && S.combat.fighting && ((S.combat.mmax = Math.round(1.5 * S.combat.mmax)), (S.combat.mhp = S.combat.mmax)));
      } catch (a) {}
      return t;
    })(arenaFight)));
const rhRec = (a) => ((S.bossRec ||= {})[a] ||= { kc: 0, pb: 0, perfect: 0, hard: 0 });
((killMonster = ((a) =>
  function (t) {
    const e = arenaOn() && t?.id === ARENA.id && isArenaBoss(t),
      r = (ARENA.t || 0) - (RH.start || 0),
      n = 0 === RH.miss,
      s = RH.hard,
      o = a.apply(this, arguments);
    if (!e) return o;
    try {
      const a = rhRec(t.id);
      (a.kc++, (!a.pb || r < a.pb) && (a.pb = Math.round(10 * r) / 10), n && a.perfect++, s && a.hard++);
      const e = (n ? 1 : 0) + (s ? 1 : 0),
        o = [];
      for (let a = 0; a < e; a++)
        for (const a of t.drops || []) {
          const e = ITEMS[a[0]];
          e?.bossUnique &&
            e.bossUnique === t.id &&
            rnd() < a[1] &&
            (add(a[0], 1), (ARENA.loot[a[0]] = (ARENA.loot[a[0]] || 0) + 1), o.push(e.name));
        }
      (OFF ||
        (n &&
          toast(
            "✨ Perfect kill! " +
              (o.length ? "The extra roll found " + o.join(", ") + "!" : "An extra roll at the unique (no luck this time)."),
            o.length ? "rare" : "",
            5e3,
          )),
        rhReset(t),
        (RH.start = ARENA.t || 0));
    } catch (a) {}
    return o;
  })(killMonster)),
  document.addEventListener(
    "click",
    (a) => {
      const t = a.target.closest('[data-act^="rh-"]');
      if (!t) return;
      a.stopImmediatePropagation();
      const e = t.dataset.act;
      if ("rh-guard" === e) S.combat.guard = S.combat.guard === t.dataset.id ? null : t.dataset.id;
      else if ("rh-step" === e)
        if (RH.back) {
          RH.back = !1;
          try {
            floaterOn("#a-php", "➡️ Stepped in", "tap");
          } catch (a) {}
        } else {
          RH.back = !0;
          try {
            floaterOn("#a-php", "⬅️ Stepped back", "good");
          } catch (a) {}
        }
      else {
        if ("rh-hard" === e) return ((ARENA.hard = !ARENA.hard), (UI.force = !0), void render());
        if ("rh-kit" === e) {
          try {
            kitSwitch(t.dataset.id);
          } catch (a) {}
          return;
        }
      }
      arenaPaint();
    },
    !0,
  ),
  (arenaView = ((a) =>
    function () {
      let t = a.apply(this, arguments);
      const e = arenaMon();
      if (!e) return t;
      const r = rhRec(e.id),
        n = rhScript(e),
        s = "undefined" != typeof KIT_STYLES ? KIT_STYLES : [],
        o =
          `<div class="rh-rec"><span>🏆 Kills <b>${fmt(r.kc)}</b></span><span>⏱️ Best <b>${r.pb ? r.pb.toFixed(1) + "s" : "–"}</b></span><span>✨ Perfect <b>${fmt(r.perfect)}</b></span>` +
          (r.kc >= 50
            ? `<button class="btn small ${ARENA.hard ? "on" : ""}" data-act="rh-hard">💀 Hard mode ${ARENA.hard ? "ON" : "off"}</button>`
            : '<small class="muted">Hard mode at 50 kills</small>') +
          "</div>",
        i = `<div class="rh-bar" id="rh-bar"><div class="rh-g"><small>GUARD</small>${["melee", "ranged", "magic"].map((a) => `<button class="rh-btn" data-act="rh-guard" data-id="${a}">${{ melee: "⚔️", ranged: "🏹", magic: "🔮" }[a]}</button>`).join("")}</div><button class="rh-btn rh-step" data-act="rh-step" id="rh-step">⬅️ Step back</button><div class="rh-st"><small>STREAK</small><b id="rh-streak">0</b></div></div><div class="rh-kits"><small>Swap set:</small>${s.map(([a, t, e]) => `<button class="btn small" data-act="rh-kit" data-id="${a}">${t} ${e}</button>`).join("")}<span id="rh-ward" class="rh-ward"></span></div><details class="rh-learn"><summary>📜 What I've learned of its rhythm</summary><div>${r.kc >= 3 ? n.map((a) => `<span class="rh-tok">${{ melee: "⚔️", ranged: "🏹", magic: "🔮", slam: "⬇️", big: "💥", ward: "🛡️" }[a.t]}${"ward" === a.t ? `<small>${a.st}</small>` : ""}</span>`).join("") + ' <small class="muted">↻ repeats</small>' : '<small class="muted">Beat it 3 times and you\'ll have its rhythm written down here.</small>'}</div></details>`;
      return t.replace(/(<div class="a-me">)/, `${o}${"fight" === ARENA.state && S.combat.fighting ? i : ""}$1`);
    })(arenaView)),
  (arenaPaint = ((a) =>
    function () {
      const t = a.apply(this, arguments);
      try {
        const a = arenaMon();
        if (!a || "boss" !== UI.view) return t;
        const e = rhAuto(a),
          r = e ? null : S.combat.guard;
        document.querySelectorAll('[data-act="rh-guard"]').forEach((a) => a.classList.toggle("on", a.dataset.id === r));
        const n = document.getElementById("rh-step");
        n &&
          ((n.textContent = RH.back ? "➡️ Step in" : "⬅️ Step back"),
          n.classList.toggle("hot", !!RH.slam && !RH.back),
          n.classList.toggle("back", RH.back));
        const s = document.getElementById("rh-streak");
        s && (s.textContent = RH.streak + (RH.streak ? ` (+${Math.min(30, 3 * RH.streak)}%)` : ""));
        const o = document.getElementById("rh-ward");
        o && (o.textContent = RH.ward ? `🛡️ Warded vs ${RH.ward.st} (${RH.ward.left})` : "");
        const i = document.getElementById("rh-bar");
        i && i.classList.toggle("auto", e);
        const l = document.querySelector("#ba-boss .bz");
        l && l.classList.toggle("warded", !!RH.ward);
      } catch (a) {}
      return t;
    })(arenaPaint)),
  (baNext = (a) => {
    const t = rhNext(a);
    return "ward" === t.t ? "ward" : t.t;
  }),
  (baTele = function (a) {
    const t = document.getElementById("ba-tele");
    if (t) {
      if (!a) return ((t.className = "ba-tele"), void (t.innerHTML = ""));
      ((t.className = "ba-tele on t-" + a),
        (t.innerHTML = { melee: "⚔️", ranged: "🏹", magic: "🔮", slam: "⬇️", big: "💥", ward: "🛡️" }[a] || ""));
    }
  }));
{
  const a = document.createElement("style");
  ((a.textContent =
    "\n.rh-rec{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:.8rem;padding:2px 4px}.rh-rec .btn.on{background:#7a1a1a;color:#fff}\n.rh-bar{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;padding:8px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid var(--edge,#5a4a30)}\n.rh-bar.auto{opacity:.55}\n.rh-g{display:flex;align-items:center;gap:6px}.rh-g small,.rh-st small{font-size:.6rem;letter-spacing:.08em;color:var(--muted,#a89)}\n.rh-btn{font-size:1.5rem;min-width:52px;min-height:52px;border-radius:12px;border:2px solid #000;background:linear-gradient(#5a4a38,#3a2e22);color:#fff;cursor:pointer}\n.rh-btn.on{background:linear-gradient(#3a7ad8,#1e4a9a);box-shadow:0 0 12px #4ab0ff}\n.rh-step{font-size:.95rem;padding:0 10px}.rh-step.hot{background:linear-gradient(#d8542a,#8a2a10);animation:aw .3s ease-in-out infinite alternate}.rh-step.back{background:linear-gradient(#3a8a3a,#1e5a1e)}\n.rh-st{text-align:center;min-width:64px}.rh-st b{display:block;font-size:1rem;color:#ffd23a}\n.rh-kits{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:.75rem}.rh-ward{color:#c8a8ff;font-weight:700}\n.rh-learn{font-size:.8rem}.rh-learn summary{cursor:pointer;color:var(--muted,#a89)}.rh-tok{display:inline-flex;flex-direction:column;align-items:center;margin:4px 3px;padding:3px 6px;border-radius:8px;background:rgba(0,0,0,.3);font-size:1.1rem}.rh-tok small{font-size:.55rem}\n.bz.w-slam .bz-all{animation:none;transform:translateY(-16px) scale(1.05);transition:transform .5s;filter:drop-shadow(0 0 8px #ffb02a)}\n.bz.w-ward .bz-all,.bz.warded .bz-all{filter:drop-shadow(0 0 6px #c8a8ff) drop-shadow(0 0 14px #8a5aff)}\n.ba-tele.t-slam{background:rgba(255,170,40,.35);box-shadow:0 0 14px #ffb02a}.ba-tele.t-big{background:rgba(255,40,80,.4);box-shadow:0 0 14px #ff2a5a}.ba-tele.t-ward{background:rgba(160,120,255,.35);box-shadow:0 0 14px #8a5aff}\n"),
    document.head.appendChild(a));
}
//# sourceURL=ext142zzs.js
