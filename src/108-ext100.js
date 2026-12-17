"use strict";
const BOSS_STYLES = {
    prayer: {
      icon: "🙏",
      name: "Prayer flicker",
      kit: [
        ["flick", 3],
        ["pray", 1],
      ],
      desc: "fires volleys of mixed attacks: switch protection prayers to match each one as it lands",
    },
    brute: {
      icon: "🐗",
      name: "Brute",
      kit: [
        ["charge", 3],
        ["race", 2],
        ["dodge", 2],
      ],
      desc: "charges at you (dodge just as it hits), winds up heavy blows (tap race) and swipes (move to the safe side)",
    },
    dragon: {
      icon: "🐉",
      name: "Dragon",
      kit: [
        ["hold", 3],
        ["dodge", 2],
        ["charge", 1],
      ],
      desc: "breathes fire (hold the shield until it ends), swipes with its claws and dives at you",
    },
    summoner: {
      icon: "👹",
      name: "Summoner",
      kit: [
        ["adds", 3],
        ["pray", 1],
        ["weak", 1],
      ],
      desc: "calls minions to heal it (tap them away), switches attack styles and exposes weak spots",
    },
    trickster: {
      icon: "🌀",
      name: "Trickster",
      kit: [
        ["combo", 3],
        ["seq", 2],
        ["weak", 1],
      ],
      desc: "strikes in fast combos (dodge, pray and hit in order), demands rune sequences and shows brief weak spots",
    },
    warlord: {
      icon: "👑",
      name: "Warlord",
      kit: [
        ["combo", 2],
        ["charge", 2],
        ["adds", 1],
        ["pray", 1],
      ],
      desc: "uses a bit of everything: combos, charges, minions and prayer calls",
    },
  },
  BOSS_STYLE_OF = {};
function bossStyle(e) {
  if (!e) return null;
  let a = BOSS_STYLE_OF[e.id];
  return (
    a ||
      ((a = e.dragon ? "dragon" : Object.keys(BOSS_STYLES)[[...e.id].reduce((e, a) => e + a.charCodeAt(0), 0) % 6]),
      (BOSS_STYLE_OF[e.id] = a)),
    BOSS_STYLES[a]
  );
}
[
  [
    "prayer",
    "magmor fc_magmor zuk inf_pyraxis zulrah echo_serpenta hydra cerberus g_hunllef cg_hunllef sunvault_wardens esunvault_wardens chaos_elemental",
  ],
  ["brute", "grukk callisto echo_ursa massive_golem deepkin_rex scorpia corp echo_behemoth aurelion primeval the_unmaker kreearra"],
  ["dragon", "elder_wyrm kbd echo_wyrmking vorkath echo_rimewyrm eternal_wyrm voidborn_leviathan"],
  [
    "summoner",
    "brinemaw hive_queen echo_hive_queen sarachnis voidborn_sire ba_queen vetion pumpkin_king snow_queen grotesque_guardians thermy deepkin_supreme zilyana venenatis",
  ],
  ["trickster", "chaos_fanatic nightmare maelstrom umbra bloodhall_vexra ebloodhall_vexra echo_bloodhall_vexra"],
  ["warlord", "nyxara echo_nyxara chambers_elderbasilisk echambers_elderbasilisk solarch avatar_of_ascension kril"],
].forEach(([e, a]) => a.split(" ").forEach((a) => (BOSS_STYLE_OF[a] = e)));
const pickW = (e) => {
    let a = Math.random() * e.reduce((e, a) => e + a[1], 0);
    for (const [t, n] of e) if ((a -= n) <= 0) return t;
    return e[0][0];
  },
  STY = () => BM2_STYLES[Math.floor(3 * Math.random())][0];
bm2Start = function () {
  const e = bm2Boss();
  if (!e) return;
  const a = Date.now(),
    t = bm2Rage(),
    n = pickW(bossStyle(e).kit);
  if (("race" === n && (BM2.cur = { k: n, bar: 35, until: a + 6e3, last: a }), "seq" === n)) {
    const e = [0, 1, 2].sort(() => Math.random() - 0.5);
    BM2.cur = { k: n, order: e, step: 0, until: a + (t ? 2600 : 3400) };
  }
  if (
    ("pray" === n && (BM2.cur = { k: n, style: STY(), until: a + (t ? 2800 : 3600) }),
    "weak" === n && (BM2.cur = { k: n, x: 18 + 64 * Math.random(), y: 20 + 45 * Math.random(), until: a + (t ? 1500 : 1900) }),
    "dodge" === n && (BM2.cur = { k: n, side: Math.random() < 0.5 ? "left" : "right", dl: a + (t ? 1500 : 1900), until: 1 / 0 }),
    "hold" === n && (BM2.cur = { k: n, warn: a + 900, dl: a + 900 + (t ? 3e3 : 2500), held: 0, holding: !1, last: a, until: 1 / 0 }),
    "adds" === n)
  ) {
    const e = t ? 4 : 3;
    BM2.cur = {
      k: n,
      dl: a + (t ? 3800 : 4500),
      adds: Array.from({ length: e }, () => ({ x: 12 + 76 * Math.random(), y: 28 + 46 * Math.random(), hp: 2 })),
      until: 1 / 0,
    };
  }
  if ("flick" === n) {
    const e = t ? 5 : 4,
      s = t ? 950 : 1300;
    BM2.cur = { k: n, n: e, i: 0, win: s, styles: Array.from({ length: e }, STY), next: a + 1500, prayer: null, blocked: 0, until: 1 / 0 };
  }
  if (("charge" === n && (BM2.cur = { k: n, impact: a + (t ? 1400 : 1900), win: 280, until: 1 / 0 }), "combo" === n)) {
    const e = t ? 4 : 3,
      s = ["side", "pray", "tap"];
    ((BM2.cur = {
      k: n,
      i: 0,
      step: t ? 1300 : 1700,
      steps: Array.from({ length: e }, () => {
        const e = s[Math.floor(3 * Math.random())];
        return "side" === e
          ? { s: e, side: Math.random() < 0.5 ? "left" : "right" }
          : "pray" === e
            ? { s: e, style: STY() }
            : { s: e, x: 18 + 64 * Math.random(), y: 40 + 30 * Math.random() };
      }),
      until: 1 / 0,
    }),
      (BM2.cur.dl = a + BM2.cur.step));
  }
  ((BM2.cur.t0 = a), bm2Draw(!0));
};
const prayBtns = (e, a) =>
  `<div class="bm2-prays">${BM2_STYLES.map(([t, n, s]) => `<button class="bm2-pr ${a === t ? "on" : ""}" ${e} data-s="${t}"><span>${n}</span><small>Protect from ${s}</small></button>`).join("")}</div>`;
((bm2Draw = ((e) =>
  function (a) {
    const t = BM2.cur;
    if (!t || !["flick", "charge", "combo"].includes(t.k)) return e.apply(this, arguments);
    const n = $("#mstage");
    if (!n) return;
    let s = n.querySelector(".bm2");
    if ((s || ((s = document.createElement("div")), (s.className = "bm2"), n.appendChild(s), (a = !0)), !a)) return;
    const r = curMon(),
      o = Date.now();
    if ("flick" === t.k) {
      const e = Math.max(0, t.next - o),
        ico = (e) => BM2_STYLES.find((a) => a[0] === e)[1];
      s.innerHTML = `<div class="bm2-panel pray-${t.styles[t.i] || "melee"}"><b>🙏 ${r.name} unleashes a volley!</b><small>Switch prayers to match each attack as it lands · ${t.blocked}/${t.n} blocked</small></div>\n      <div class="bmx-volley">${t.styles.map((a, n) => `<span class="bmx-orb ${n < t.i ? "gone" : n === t.i ? "next" : ""} st-${a}">${ico(a)}${n === t.i ? `<i style="animation-duration:${e}ms"></i>` : ""}</span>`).join("")}</div>${prayBtns('data-bmx="flick"', t.prayer)}`;
    }
    if ("charge" === t.k) {
      const e = Math.max(0, t.impact - o);
      s.innerHTML = `<div class="bm2-panel"><b>💨 ${r.name} lowers its head and charges!</b><small>Tap DODGE the moment the rings meet</small></div>\n      <div class="bmx-charge"><span class="bmx-ring target"></span><span class="bmx-ring closing" style="animation-duration:${e}ms"></span><button class="bmx-dodge" data-bmx="charge">DODGE</button></div>`;
    }
    if ("combo" === t.k) {
      const e = t.steps[t.i],
        n = `<i class="bm2-timer" style="animation-duration:${Math.max(0, t.dl - o)}ms"></i>`,
        i = `<div class="bm2-panel"><b>🥊 Combo! ${t.i + 1}/${t.steps.length}</b><small>${"side" === e.s ? `${r.name} swipes ${e.side.toUpperCase()}: dodge the other way` : "pray" === e.s ? `Incoming ${e.style}: pray against it` : "Opening: strike the weak spot!"}</small>${n}</div>`,
        c =
          "side" === e.s
            ? `<div class="bm2-sides"><button class="bm2-side ${"left" === e.side ? "danger" : ""}" data-bmx="combo" data-v="left">${"left" === e.side ? "💥" : "🏃"}</button><button class="bm2-side ${"right" === e.side ? "danger" : ""}" data-bmx="combo" data-v="right">${"right" === e.side ? "💥" : "🏃"}</button></div>`
            : "pray" === e.s
              ? prayBtns('data-bmx="combo"', null)
              : `<button class="bm2-weak" data-bmx="combo" data-v="tap" style="left:${e.x}%;top:${e.y}%"><span>🎯</span></button>`;
      s.innerHTML = i + c;
    }
  })(bm2Draw)),
  setInterval(() => {
    const e = BM2.cur;
    if (!e || !["flick", "charge", "combo"].includes(e.k)) return;
    if ("combat" !== UI.view || OFF || !bm2Boss()) return void (BM2.cur = null);
    const a = Date.now(),
      t = curMon();
    if ("flick" === e.k && a >= e.next) {
      const n = e.styles[e.i];
      if (
        (e.prayer === n
          ? (e.blocked++, floaterOn?.("#php", "🙏 Blocked", "good"))
          : heavyHit(0.9, `${t.name}'s ${n} attack${e.prayer ? " (wrong prayer)" : ""}`),
        e.i++,
        (e.next = a + e.win),
        e.i >= e.n || !BM2.cur)
      )
        return (BM2.cur && e.blocked === e.n && bm2Win("🙏 Flawless flicks!"), void (BM2.cur && bm2End()));
      bm2Draw(!0);
    }
    ("charge" === e.k && a > e.impact + e.win && (heavyHit(2.2, `${t.name}'s charge`), bm2End()),
      "combo" === e.k && a > e.dl && (heavyHit(1.6, `Combo broken! ${t.name}`), bm2End()));
  }, 50),
  document.addEventListener(
    "pointerdown",
    (e) => {
      const a = e.target.closest("[data-bmx]");
      if (!a) return;
      (e.preventDefault(), e.stopImmediatePropagation());
      const t = BM2.cur;
      if (!t || a.dataset.bmx !== t.k) return;
      const n = Date.now(),
        s = curMon();
      if ("flick" === t.k) return ((t.prayer = a.dataset.s), void bm2Draw(!0));
      if ("charge" === t.k) {
        const e = n - t.impact;
        return (
          Math.abs(e) <= t.win ? bm2Win("💨 Perfect dodge!", !0) : heavyHit(2.2, `${e < 0 ? "Too early" : "Too late"}! ${s.name}'s charge`),
          void bm2End()
        );
      }
      if ("combo" === t.k) {
        const e = t.steps[t.i],
          r = a.dataset.v || a.dataset.s;
        if (!("side" === e.s ? r !== e.side : "pray" === e.s ? r === e.style : "tap" === r))
          return (heavyHit(1.6, `Combo broken! ${s.name}`), void bm2End());
        if ((t.i++, t.i >= t.steps.length)) return (bm2Win("🥊 Combo countered!", !0), void bm2End());
        ((t.dl = n + t.step), bm2Draw(!0));
      }
    },
    { capture: !0, passive: !1 },
  ),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest("[data-bmx]") && (e.stopImmediatePropagation(), e.preventDefault());
    },
    !0,
  ),
  setInterval(() => {
    if ("combat" !== UI.view) return;
    const e = $("#mstage");
    if (!e) return;
    const a = curMon(),
      t = a?.boss ? bossStyle(a) : null;
    let n = e.querySelector(".bmx-style");
    if (!t) return void n?.remove();
    n || ((n = document.createElement("div")), (n.className = "bmx-style"), e.appendChild(n));
    const s = `${t.icon} ${t.name}`;
    (n.textContent !== s && (n.textContent = s), (n.hidden = !!BM2.cur));
  }, 400),
  (openMonsterInfo = ((e) =>
    function (a) {
      e(a);
      const t = MONSTER_BY_ID[a],
        n = t?.boss && bossStyle(t),
        s = $("#modal .bm-info");
      s &&
        n &&
        (s.innerHTML = `${n.icon} <b>${n.name}</b>: ${n.desc}. Mechanics appear while you watch the fight; below 25% health it enrages and they come faster and hit harder. Beat one for a counter-attack or a critical hit.`);
    })(openMonsterInfo)));
//# sourceURL=ext100.js
