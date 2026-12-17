"use strict";
const PS_CHOICE = { double: 1, save: 1, dmg: 1, rdmg: 1, mdmg: 1, dr: 1 },
  psHas = (t) => (STAR_LADDER[t] || []).some(([t]) => PS_CHOICE[t]),
  psDefault = (t) => ((STAR_LADDER[t] || []).some(([t]) => "double" === t || "save" === t) ? "lucky" : "steady"),
  psStyle = (t) => S?.pstyle?.[t] || psDefault(t);
((spTotals = function (t, e = rankOf(t)) {
  const a = {
      double: 0,
      save: 0,
      doubleS: 0,
      saveS: 0,
      workers: 1,
      speed: 1,
      xp: 1,
      cap: 0,
      coins: 1,
      dmg: 1,
      rdmg: 1,
      mdmg: 1,
      dr: 1,
      hp: 0,
      keep: 1,
      crit: { dmg: [], rdmg: [], mdmg: [] },
    },
    o = "lucky" === psStyle(t);
  return (
    (STAR_LADDER[t] || []).slice(0, Math.min(e, 10)).forEach(([t, e]) => {
      "double" === t || "save" === t
        ? o
          ? (a[t] += e)
          : (a[t + "S"] += e)
        : "dmg" === t || "rdmg" === t || "mdmg" === t
          ? o
            ? a.crit[t].push(e - 1)
            : (a[t] *= e)
          : "dr" === t
            ? o
              ? (a.keep *= e)
              : (a.dr *= e)
            : "cap" === t || "hp" === t
              ? (a[t] += e)
              : (a[t] *= e);
    }),
    (a.double = Math.min(0.9, a.double)),
    (a.save = Math.min(0.9, a.save)),
    (a.doubleS = Math.min(0.9, a.doubleS)),
    (a.saveS = Math.min(0.9, a.saveS)),
    a
  );
}),
  (SP_CACHE = null),
  (doYield = ((t) =>
    function (e, a, o) {
      const n = t.apply(this, arguments);
      if (!(n > 0) || !a || a.thieve || a.rooftop_course || a.star) return n;
      const r = STATIONS[e]?.skill,
        s = r && spOf(r);
      if (!s) return n;
      const i = (S.pcarry ||= {});
      if (s.doubleS && a.out) {
        const t = r + ":d";
        i[t] = (i[t] || 0) + n * s.doubleS;
        const e = Math.floor(i[t]);
        if (e) {
          i[t] -= e;
          for (const t in a.out) add(t, a.out[t] * e);
        }
      }
      if (s.saveS && a.inp) {
        const t = r + ":s";
        i[t] = (i[t] || 0) + n * s.saveS;
        const e = Math.floor(i[t]);
        if (e) {
          i[t] -= e;
          for (const t in a.inp) add(t, a.inp[t] * e);
        }
      }
      return n;
    })(doYield)));
let PS_CRIT = 0;
function psCritRolls() {
  const t = wclass(),
    e = "ranged" === t ? "rdmg" : "magic" === t ? "mdmg" : "dmg",
    a = "dmg" === e ? ["attack", "strength", "bosshunter"] : [t, "bosshunter"];
  let o = 0;
  for (const t of a) for (const a of spOf(t)?.crit?.[e] || []) rnd() < a && o++;
  return o;
}
playerAttack = ((t) =>
  function (e, a = 1, o = 1, n) {
    let r = 0;
    try {
      r = psCritRolls();
    } catch (t) {}
    if (!r) return t.call(this, e, a, o, n);
    PS_CRIT = r;
    try {
      return t.call(this, e, a * Math.pow(2, r), o, n);
    } finally {
      PS_CRIT = 0;
    }
  })(playerAttack);
let PS_DODGE = !1,
  PS_DODGED = !1,
  PS_DODGE_T = 0;
((chanceFormula = ((t) =>
  function () {
    return PS_DODGE ? ((PS_DODGE = !1), (PS_DODGED = !0), 0) : t.apply(this, arguments);
  })(chanceFormula)),
  (monsterAttack = ((t) =>
    function () {
      let e = 1;
      try {
        e = (spOf("defence")?.keep ?? 1) * (spOf("bosshunter")?.keep ?? 1);
      } catch (t) {}
      if (e >= 1) return t.apply(this, arguments);
      ((PS_DODGE = rnd() > e), (PS_DODGED = !1));
      try {
        return t.apply(this, arguments);
      } finally {
        if (((PS_DODGE = !1), PS_DODGED && !OFF && performance.now() - PS_DODGE_T > 1500)) {
          PS_DODGE_T = performance.now();
          try {
            floaterOn(document.getElementById("a-php") ? "#a-php" : "#php", "🎲 Lucky dodge", "good");
          } catch (t) {}
        }
        PS_DODGED = !1;
      }
    })(monsterAttack)),
  (spLabel = ((t) =>
    function (e, a) {
      const [o, n] = a,
        r = SP_NOUN[e] || "products",
        pc = (t) => +(100 * t).toFixed(1) + "%",
        s = psStyle(e);
      if (!PS_CHOICE[o]) return t.apply(this, arguments);
      if ("double" === o)
        return "lucky" === s
          ? `${pc(n)} chance of a free extra (${r})`
          : `+${pc(n)} ${r}: a free extra every ${+(1 / n).toFixed(1)} actions`;
      if ("save" === o)
        return "lucky" === s ? `${pc(n)} chance to keep your materials` : `Every ${+(1 / n).toFixed(1)} actions use no materials`;
      const i = { dmg: "Melee", rdmg: "Ranged", mdmg: "Magic" }[o];
      return i
        ? "lucky" === s
          ? `${pc(n - 1)} chance a ${i.toLowerCase()} hit's max is doubled`
          : `${i} damage +${pc(n - 1)}`
        : "dr" === o
          ? "lucky" === s
            ? `${pc(1 - n)} chance an attack misses you`
            : `Damage taken −${pc(1 - n)}`
          : t.apply(this, arguments);
    })(spLabel)),
  (spPanel = ((t) =>
    function (e) {
      const a = t.apply(this, arguments);
      if (!a || !psHas(e)) return a;
      const o = psStyle(e),
        r = `<div class="ps-tog"><button class="btn small ${"steady" === o ? "on" : ""}" data-act="ps-set" data-id="${e}" data-v="steady">🎯 Steady</button><button class="btn small ${"lucky" === o ? "on" : ""}" data-act="ps-set" data-id="${e}" data-v="lucky">🎲 Lucky</button></div><small class="ps-note">Same average either way — switch any time. ${STAR_LADDER[e].some(([t]) => "double" === t || "save" === t) ? "Steady: extras on a fixed count. Lucky: extras at random, sometimes in streaks." : STAR_LADDER[e].some(([t]) => "dr" === t) && !STAR_LADDER[e].some(([t]) => /dmg$/.test(t)) ? "Steady: every hit you take is a little softer. Lucky: some attacks miss you entirely." : STAR_LADDER[e].some(([t]) => "dr" === t) ? "Steady: a little more every hit, a little less taken. Lucky: some hits much stronger, some attacks miss you." : "Steady: every hit a little stronger. Lucky: some hits much stronger."} XP is the same.</small>`;
      return a.replace(/(<div class="sp-head">[\s\S]*?<\/div>)/, `$1${r}`);
    })(spPanel)),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view ? t() + "|ps" + psStyle(UI.skill) : t();
    })(viewSig)),
  document.addEventListener("click", (t) => {
    const e = t.target.closest('[data-act="ps-set"]');
    if (!e) return;
    const a = e.dataset.id,
      o = e.dataset.v;
    if (SKILLS[a] && ["steady", "lucky"].includes(o)) {
      (((S.pstyle ||= {})[a] = o), (SP_CACHE = null));
      try {
        recalc();
      } catch (t) {}
      (toast(`${"lucky" === o ? "🎲" : "🎯"} ${SKILLS[a].name} perks: ${"lucky" === o ? "Lucky" : "Steady"}`), (UI.force = !0), render());
    }
  }));
let PS_SHAKE_T = 0;
function psShake(t, e) {
  if (!t || document.hidden) return;
  const a = performance.now();
  a - PS_SHAKE_T < 350 ||
    ((PS_SHAKE_T = a),
    t.classList.remove("hx-shake", "hx-shake2"),
    t.offsetWidth,
    t.classList.add(e ? "hx-shake2" : "hx-shake"),
    setTimeout(() => t.classList.remove("hx-shake", "hx-shake2"), 420));
}
splat = ((t) =>
  function (e, a) {
    if ((t.apply(this, arguments), !OFF && !document.hidden))
      try {
        const t = document.getElementById("m" === e ? "msplat" : "psplat"),
          o = t?.lastElementChild;
        if (!o || !o.classList.contains("splat")) return;
        const n = "m" === e ? curMon()?.hp || 1 : maxHp(),
          r = a > 0 && a >= 0.25 * n,
          s = "m" === e && PS_CRIT > 0 && a > 0;
        if (
          (o.classList.add("hx"),
          o.style.setProperty("--hx", (44 * (rnd() - 0.5)).toFixed(0) + "px"),
          r && o.classList.add("hx-big"),
          s && (o.classList.add("hx-crit"), (o.textContent = "💥" + a)),
          r || s)
        ) {
          const o = t.closest(".b-scene, .ba-stage") || document.querySelector(".ba-stage, .cbx-dock.cbx-scene .b-scene");
          (psShake(o, r && (s || a >= 0.5 * n)),
            "p" === e &&
              o &&
              (o.classList.remove("hx-hurt"),
              o.offsetWidth,
              o.classList.add("hx-hurt"),
              setTimeout(() => o.classList.remove("hx-hurt"), 450)));
        }
      } catch (t) {}
  })(splat);
const BK_TH = {
    meadow: () =>
      '<defs><linearGradient id="bkMs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a9ad8"/><stop offset=".55" stop-color="#bfe0f4"/><stop offset="1" stop-color="#e8f4e0"/></linearGradient><linearGradient id="bkMg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ab84a"/><stop offset="1" stop-color="#3e7a26"/></linearGradient><radialGradient id="bkMsun" cx=".82" cy=".16" r=".22"><stop offset="0" stop-color="#fff8d0" stop-opacity=".9"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient></defs><rect width="400" height="220" fill="url(#bkMs)"/><rect width="400" height="220" fill="url(#bkMsun)"/>' +
      [
        [70, 40, 1.2],
        [250, 28, 1.6],
        [370, 62, 0.9],
      ]
        .map(([t, e, a], o) => scCloud(t, e, a, 44 + 12 * o))
        .join("") +
      '<path d="M0 132 Q70 104 150 122 Q230 98 310 118 Q360 106 400 116 L400 170 L0 170 Z" fill="#8ab8a0" opacity=".7"/><path d="M0 146 Q90 124 190 140 Q290 122 400 138 L400 176 L0 176 Z" fill="#6aa848"/>' +
      [
        [44, 140, 1],
        [92, 136, 0.8],
        [338, 134, 1.1],
      ]
        .map(
          ([t, e, a]) =>
            `<g transform="translate(${t} ${e}) scale(${a})"><path d="M-2 0 Q-1 -12 -3 -22 L3 -22 Q1 -12 2 0 Z" fill="#5a3a22"/><circle cx="0" cy="-30" r="13" fill="#3e7a2a"/><circle cx="-8" cy="-24" r="9" fill="#4a8a32"/><circle cx="8" cy="-26" r="10" fill="#4a8a32"/><circle cx="-3" cy="-34" r="7" fill="#6aa848" opacity=".8"/></g>`,
        )
        .join("") +
      '<g transform="translate(250 128)"><path d="M0 14 L0 -6 L16 -18 L32 -6 L32 14 Z" fill="#c8a878" stroke="#6a4a2a" stroke-width="1.4"/><path d="M-3 -5 L16 -21 L35 -5" fill="none" stroke="#8a3a2a" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="2" width="8" height="12" fill="#5a3a22"/></g><rect y="166" width="400" height="54" fill="url(#bkMg)"/>' +
      `<g stroke="#8a6a42" stroke-width="2.4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => `<path d="M${8 + 22 * t} 170 v-16"/>`).join("")}<path d="M6 158 H186 M6 165 H186" stroke-width="1.8"/></g>` +
      Array.from(
        { length: 22 },
        (t, e) => `<path d="M${(53 * e) % 400} ${178 + ((17 * e) % 38)} q2 -6 4 0" stroke="#2e6a1e" stroke-width="1.6" fill="none"/>`,
      ).join("") +
      Array.from(
        { length: 9 },
        (t, e) =>
          `<circle cx="${(89 * e + 30) % 400}" cy="${182 + ((23 * e) % 30)}" r="1.8" fill="${["#fff", "#ffd84a", "#ff9ac8"][e % 3]}"/>`,
      ).join(""),
    forest: () =>
      '<defs><linearGradient id="bkFs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a2a"/><stop offset=".6" stop-color="#3a5a4a"/><stop offset="1" stop-color="#5a7a5a"/></linearGradient><linearGradient id="bkFg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a26"/><stop offset="1" stop-color="#1e2a14"/></linearGradient></defs><rect width="400" height="220" fill="url(#bkFs)"/>' +
      Array.from(
        { length: 6 },
        (t, e) => `<path d="M${30 + 70 * e} -10 L${10 + 70 * e} 220 L${60 + 70 * e} 220 Z" fill="#e8f0c0" opacity=".05"/>`,
      ).join("") +
      Array.from({ length: 12 }, (t, e) => {
        const a = 36 * e + 6;
        return `<path d="M${a} ${160 - (70 + ((29 * e) % 40))} L${a - 20} 160 L${a + 20} 160 Z" fill="#24382c" opacity=".8"/>`;
      }).join("") +
      [
        [36, 1.3],
        [130, 1],
        [292, 1.15],
        [380, 1.4],
      ]
        .map(
          ([t, e]) =>
            `<g transform="translate(${t} 170) scale(${e})"><path d="M-6 0 Q-5 -60 -7 -120 L7 -120 Q5 -60 6 0 Z" fill="#2a1e14"/><path d="M-5 -40 Q-4 -80 -2 -120" stroke="#4a3622" stroke-width="2" fill="none"/><g transform="translate(0 -26)"><path d="M0 -150 L-30 -96 L-16 -98 L-36 -60 L-14 -64 L-40 -24 L40 -24 L14 -64 L36 -60 L16 -98 L30 -96 Z" fill="#2a4e32" stroke="#14261a" stroke-width="2" stroke-linejoin="round"/><path d="M0 -150 L-30 -96 L-16 -98 L-36 -60 L-14 -64 L-40 -24 L-8 -24 L-4 -64 L-6 -98 Z" fill="#3a6a40" opacity=".55"/><path d="M-40 -24 L40 -24 L36 -30 L-36 -30 Z" fill="#14261a" opacity=".5"/></g></g>`,
        )
        .join("") +
      '<rect y="164" width="400" height="56" fill="url(#bkFg)"/>' +
      [
        [90, 176],
        [210, 190],
        [330, 182],
      ]
        .map(
          ([t, e]) =>
            `<ellipse cx="${t}" cy="${e}" rx="22" ry="5" fill="#141c0e" opacity=".6"/><path d="M${t - 10} ${e - 2} q4 -10 8 0 M${t + 2} ${e - 1} q5 -12 9 0" stroke="#4a6a2a" stroke-width="2" fill="none"/>`,
        )
        .join("") +
      [
        [170, 178, "#c84a2a"],
        [250, 184, "#d8b878"],
      ]
        .map(
          ([t, e, a]) =>
            `<path d="M${t - 1} ${e} v-6" stroke="#e8dcc0" stroke-width="2"/><path d="M${t - 6} ${e - 5} q6 -8 12 0 Z" fill="${a}"/>`,
        )
        .join("") +
      Array.from(
        { length: 7 },
        (t, e) =>
          `<circle class="sc-tw" style="animation-delay:-${0.6 * e}s" cx="${40 + 55 * e}" cy="${120 + ((31 * e) % 40)}" r="1.6" fill="#e8ff9a"/>`,
      ).join(""),
    hills: () =>
      '<defs><linearGradient id="bkHs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a8ab8"/><stop offset=".6" stop-color="#c8d4e0"/><stop offset="1" stop-color="#e8e0d0"/></linearGradient><linearGradient id="bkHg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8a5a"/><stop offset="1" stop-color="#5a5a38"/></linearGradient></defs><rect width="400" height="220" fill="url(#bkHs)"/>' +
      [
        [90, 34, 1.3],
        [300, 50, 1],
      ]
        .map(([t, e, a], o) => scCloud(t, e, a, 50 + 16 * o))
        .join("") +
      '<path d="M-10 150 L50 74 L80 96 L130 44 L180 104 L230 62 L280 110 L330 58 L410 128 L410 170 L-10 170 Z" fill="#8a94a8"/><path d="M130 44 L144 62 L134 60 L124 70 L118 58 Z M230 62 L242 78 L232 76 L222 82 Z M330 58 L346 76 L334 74 L322 80 Z" fill="#f0f4f8"/><path d="M-10 160 Q60 120 140 146 Q220 116 300 144 Q360 126 410 140 L410 176 L-10 176 Z" fill="#7a8a52"/><rect y="168" width="400" height="52" fill="url(#bkHg)"/>' +
      [
        [40, 172, 1],
        [120, 186, 0.7],
        [300, 176, 1.2],
        [372, 194, 0.8],
      ]
        .map(
          ([t, e, a]) =>
            `<g transform="translate(${t} ${e}) scale(${a})"><path d="M-16 4 Q-18 -8 -6 -12 Q6 -16 14 -6 Q20 2 16 6 Z" fill="#8a8478" stroke="#4a463e" stroke-width="1.4"/><path d="M-8 -8 Q0 -12 8 -6" stroke="#b8b2a4" stroke-width="2" fill="none"/></g>`,
        )
        .join("") +
      '<g transform="translate(206 156)"><path d="M0 14 L2 -30 L8 -30 L10 14 Z" fill="#6a5a46" stroke="#3a3024" stroke-width="1.4"/><path d="M-6 -30 L16 -30" stroke="#3a3024" stroke-width="3"/></g>' +
      Array.from(
        { length: 16 },
        (t, e) => `<path d="M${(61 * e) % 400} ${180 + ((13 * e) % 34)} q2 -5 4 0" stroke="#4a4a2a" stroke-width="1.6" fill="none"/>`,
      ).join(""),
  },
  BK_REGION = {
    farm: "meadow",
    wood: "forest",
    hills: "hills",
    badlands: "wilds",
    waste: "volcano",
    gwd: "divine",
    peaks: "frost",
    lairs: "cave",
    deep: "throne",
    beyond: "abyss",
    rift: "abyss",
    bosshunter: "swamp",
    echo: "cave",
    event: "camp",
  },
  BK_CACHE = {};
function bkTheme(t) {
  let e = null;
  try {
    e = regionOf(t);
  } catch (t) {}
  return BK_REGION[e] || ("function" == typeof baArena ? baArena(t) : "meadow");
}
function bkSVG(t) {
  return (BK_CACHE[t] ||=
    `<svg class="ar-bg bk-bg" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(BK_TH[t] || BA_AR[t] || BK_TH.meadow)()}</svg>`);
}
((VIEWS.combat = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    let a = null;
    try {
      a = curMon();
    } catch (t) {}
    if (!a || "string" != typeof e) return e;
    const o = bkTheme(a);
    return e.replace('<div class="b-scene">', `<div class="b-scene has-bk bk-${o}">${bkSVG(o)}`);
  })(VIEWS.combat)),
  (viewSig = ((t) =>
    function () {
      if ("combat" !== UI.view) return t();
      let e = null;
      try {
        e = curMon();
      } catch (t) {}
      return t() + "|bk" + (e ? bkTheme(e) : "");
    })(viewSig)));
const IRON_NEXT = "clickscape_iron_next";
let IRON_SHOP = null;
function ironShopOk(t) {
  if (!IRON_SHOP) {
    const t = new Set();
    for (const e in ACTIONS) for (const a in ACTIONS[e].out || {}) t.add(a);
    for (const e of MONSTERS) for (const a of e.drops || []) t.add(a[0]);
    try {
      for (const e of CROPS) for (const a in e.out || {}) t.add(a);
    } catch (t) {}
    IRON_SHOP = (e) => !t.has(e);
  }
  return IRON_SHOP(t);
}
const isIron = () => !!S?.iron;
function ironView(t) {
  if (!isIron() || "string" != typeof t) return t;
  const e = /data-act="(?:ge-)?buy"/.test(t);
  return (
    (t = (t = (t = t.replace(/<button([^>]*?)data-act="buy"([^>]*?)data-id="([a-z0-9_]+)"([^>]*)>/g, (t, e, a, o, n) =>
      ironShopOk(o) ? t : `<button${e}data-act="buy"${a}data-id="${o}"${n} disabled title="Ironmen make their own">`,
    )).replace(
      /<button([^>]*?)data-act="ge-buy"([^>]*)>/g,
      '<button$1data-act="ge-buy"$2 disabled title="No Grand Exchange for Ironmen">',
    )).replace(
      '<button class="btn danger" data-act="wipe">',
      '<button class="btn" data-act="iron-leave">⚙️ Leave Ironman</button> <button class="btn danger" data-act="wipe">',
    )),
    e
      ? '<div class="panel iron-note">⚙️ <b>Ironman</b> — you can sell, but you only buy what can’t be made or found (capes and a few starter items). The Grand Exchange is closed to you.</div>' +
        t
      : t
  );
}
((buy = ((t) =>
  function (e) {
    return isIron() && !ironShopOk(e)
      ? toast("⚙️ Ironmen make or find their own — this one isn’t for sale to you.", "warn")
      : t.apply(this, arguments);
  })(buy)),
  (geBuy = ((t) =>
    function () {
      return isIron() ? toast("⚙️ Ironmen can’t buy from the Grand Exchange.", "warn") : t.apply(this, arguments);
    })(geBuy)));
for (const t of Object.keys(VIEWS))
  VIEWS[t] = ((t) =>
    function () {
      return ironView(t.apply(this, arguments));
    })(VIEWS[t]);
(document.addEventListener("click", (t) => {
  t.target.closest('[data-act="wipe"]') &&
    setTimeout(() => {
      const t = document.querySelector('#modal [data-act="wipe-yes"]');
      t &&
        !document.getElementById("ng-iron") &&
        t.insertAdjacentHTML(
          "beforebegin",
          '<label class="iron-pick"><input type="checkbox" id="ng-iron"> <span><b>⚙️ Start as an Ironman</b><small>No Grand Exchange, and the Shop only sells what can’t be made or found. You can leave Ironman later; you can’t go back.</small></span></label>',
        );
    }, 0);
}),
  window.addEventListener(
    "click",
    (t) => {
      if (t.target.closest('[data-act="wipe-yes"]'))
        try {
          document.getElementById("ng-iron")?.checked ? localStorage.setItem(IRON_NEXT, "1") : localStorage.removeItem(IRON_NEXT);
        } catch (t) {}
    },
    !0,
  ));
let IRON_WANT = null;
try {
  IRON_WANT = localStorage.getItem(IRON_NEXT);
} catch (t) {}
function ironBoot() {
  if (IRON_WANT && S?.xp) {
    IRON_WANT = null;
    try {
      localStorage.removeItem(IRON_NEXT);
    } catch (t) {}
    S.iron ||
      totalLevel() > 3 * SKILL_ORDER.length ||
      ((S.iron = { t: Date.now() }), save(), toast("⚙️ Ironman mode — you stand alone. Good luck!", "pet", 5e3), (UI.force = !0));
  }
}
function ironTag() {
  const t = document.querySelector("#top .brand");
  if (!t) return;
  const e = t.querySelector(".iron-tag");
  isIron() && !e
    ? t.insertAdjacentHTML("beforeend", '<span class="iron-tag" title="Ironman">⚙️ Iron</span>')
    : !isIron() && e && e.remove();
}
((liveUpdate = ((t) =>
  function () {
    try {
      (ironBoot(), ironTag());
    } catch (t) {}
    return t.apply(this, arguments);
  })(liveUpdate)),
  document.addEventListener("click", (t) => {
    const e = t.target.closest('[data-act="iron-leave"], [data-act="iron-leave-yes"]');
    e &&
      ("iron-leave" === e.dataset.act
        ? openModal(
            '<h2>⚙️ Leave Ironman?</h2><p>The Shop and Grand Exchange open up fully. This can’t be undone — you can’t become an Ironman again on this save.</p><button class="btn big danger" data-act="iron-leave-yes">Leave Ironman</button><button class="btn" data-act="close">Stay</button>',
          )
        : ((S.iron = null), (S.ironLeft = Date.now()), closeModal(), toast("You are no longer an Ironman."), (UI.force = !0), render()));
  }),
  (viewSig = ((t) =>
    function () {
      return t() + (isIron() ? "|iron" : "");
    })(viewSig)));
{
  const t = document.createElement("style");
  ((t.textContent =
    '\n.ps-tog{display:flex;gap:6px;margin:2px 0 4px}.ps-tog .btn.on{background:var(--orange);color:#000;border-color:var(--orange)}\n.ps-note{display:block;color:var(--muted);font-size:.7rem;margin-bottom:6px;line-height:1.35}\n.splat.hx{animation:hxPop .95s cubic-bezier(.2,.7,.3,1) forwards}\n.splat.hx-big{width:46px;height:40px;margin-left:-23px;font-size:1.3rem;background:#e01a0a;z-index:2}\n.splat.hx-crit{width:auto;min-width:46px;padding:0 10px;height:38px;margin-left:-26px;background:linear-gradient(#ffe46a,#e89a0a);color:#3a1a00;text-shadow:0 1px 0 #fff6c0;font-size:1.15rem;z-index:3;clip-path:none;border-radius:10px;box-shadow:0 0 0 2px #6a3a00,0 0 14px #ffd84a}\n@keyframes hxPop{0%{transform:translate(0,0) scale(.3)}12%{transform:translate(calc(var(--hx) * .2),-6px) scale(1.25)}25%{transform:translate(calc(var(--hx) * .35),-12px) scale(1)}70%{opacity:1}100%{transform:translate(var(--hx),-30px) scale(.9);opacity:0}}\n@keyframes hxShake{0%,100%{transform:translate(0,0)}20%{transform:translate(-3px,1px)}40%{transform:translate(3px,-1px)}60%{transform:translate(-2px,1px)}80%{transform:translate(2px,0)}}\n@keyframes hxShake2{0%,100%{transform:translate(0,0)}15%{transform:translate(-6px,2px)}30%{transform:translate(6px,-2px)}45%{transform:translate(-5px,1px)}60%{transform:translate(4px,-1px)}80%{transform:translate(-2px,0)}}\n.hx-shake{animation:hxShake .32s linear}.hx-shake2{animation:hxShake2 .4s linear}\n.hx-hurt{box-shadow:inset 0 0 40px rgba(220,20,20,.55)!important}\n@media (prefers-reduced-motion:reduce){.hx-shake,.hx-shake2{animation:none}}\n.cbx .cbx-dock.cbx-scene .b-scene.has-bk{position:relative;background:#1a1a1a}\n.b-scene.has-bk>.bk-bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}\n.b-scene.has-bk>.b-hero,.b-scene.has-bk>.b-mon{z-index:1}\n.b-scene.has-bk::after{content:"";position:absolute;left:0;right:0;bottom:0;height:22px;background:radial-gradient(ellipse at 50% 100%,rgba(0,0,0,.35),transparent 70%);pointer-events:none;z-index:0}\n.iron-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:#3a3e46;border:1px solid #8a92a0;color:#dfe6f0;font:700 .55rem system-ui;vertical-align:middle;letter-spacing:.03em}\n.iron-note{font-size:.78rem;padding:8px 10px;border-left:3px solid #8a92a0}\n.iron-pick{display:flex;gap:8px;align-items:flex-start;margin:10px 0;padding:8px;border-radius:8px;background:rgba(0,0,0,.25);text-align:left}.iron-pick span{display:flex;flex-direction:column}.iron-pick small{color:var(--muted);font-size:.72rem}\nbutton[disabled][data-act="buy"],button[disabled][data-act="ge-buy"]{opacity:.35;filter:grayscale(1)}'),
    document.head.appendChild(t));
}
try {
  (recalc(), (UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext142zzu.js
