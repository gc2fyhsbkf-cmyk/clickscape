"use strict";
const RB_OLD = rebrand,
  TM_MAP = new Map([
    ["📜 Clue scrolls", "🗺️ Treasure maps"],
    ["📜 Clue scroll", "🗺️ Treasure map"],
    ["Clue scrolls", "Treasure maps"],
    ["Clue scroll", "Treasure map"],
    ["clue scrolls", "treasure maps"],
    ["clue scroll", "treasure map"],
    ["Reward caskets", "Treasure chests"],
    ["Reward casket", "Treasure chest"],
    ["reward caskets", "treasure chests"],
    ["reward casket", "treasure chest"],
    ["📜 Treasure map", "🗺️ Treasure map"],
    ["treasure trail", "treasure hunt"],
    ["Treasure trail", "Treasure hunt"],
    ["clues", "maps"],
    ["clue", "map"],
    ["Clues", "Maps"],
    ["Clue", "Map"],
  ]),
  TM_RE =
    /📜 Clue scrolls|📜 Clue scroll|Clue scrolls|Clue scroll|clue scrolls|clue scroll|Reward caskets|Reward casket|reward caskets|reward casket|📜 Treasure map|treasure trail|Treasure trail|(?<=[\s>(])(?:clues|clue)(?=[\s<.,)!:;])|(?<=[\s>(\d])(?:Clues|Clue)(?=[\s<.,)!:;])/g,
  rbText = (t) =>
    t
      .replace(RB_RE, (t) => RB_MAP.get(t))
      .replace(RBL_RE, (t) => RBL_MAP.get(t))
      .replace(RB_RE2, (t) => RB_MAP.get(t) || t)
      .replace(TM_RE, (t) => TM_MAP.get(t));
rebrand = function (t) {
  if ("string" != typeof t) return t;
  if (t.length < 2e3 || t.indexOf("<svg") < 0) return rbText(t);
  const e = t.split(/(<svg[\s\S]*?<\/svg>)/);
  for (let t = 0; t < e.length; t += 2) e[t] && (e[t] = rbText(e[t]));
  return e.join("");
};
let PET_BY_ST = null;
rollPet = function (t, e) {
  if (!PET_BY_ST) {
    PET_BY_ST = {};
    for (const [t, e] of Object.entries(PETS)) e.st && e.chance && (PET_BY_ST[e.st] ||= []).push(t);
  }
  const a = PET_BY_ST[t];
  if (a) for (const t of a) S.pets[t] || (rollCount(e, PETS[t].chance * M.luck) > 0 && givePet(t));
};
let OCM = {},
  PBM = null;
const clearMemo = () => {
  ((OCM = {}), (PBM = null));
};
((outfitCount = ((t) =>
  function (e) {
    const a = OCM[e];
    return void 0 !== a ? a : (OCM[e] = t(e));
  })(outfitCount)),
  (permBuffs = ((t) =>
    function () {
      return PBM || (PBM = t());
    })(permBuffs)),
  (recalc = ((t) =>
    function () {
      return (clearMemo(), t.apply(this, arguments));
    })(recalc)),
  (tickCore = ((t) =>
    function (e) {
      return (clearMemo(), t(e));
    })(tickCore)),
  (add = ((t) =>
    function (e) {
      return (ITEMS[e]?.outfit && (OCM = {}), t.apply(this, arguments));
    })(add)),
  (remove = ((t) =>
    function (e) {
      return (ITEMS[e]?.outfit && (OCM = {}), t.apply(this, arguments));
    })(remove)),
  document.addEventListener("click", clearMemo, !0));
const NEW_OUTFITS = {
  headchef: ["cooking", "#e8e4d8", "Head chef", "#c02020"],
  devotee: ["prayer", "#e8d890", "Devotee", "#ffffff"],
  alchemist: ["brewing", "#4aa84a", "Alchemist", "#c8e86a"],
  artisan: ["crafting", "#b85ab8", "Artisan", "#ffd84a"],
  bowyer: ["fletching", "#6a8a2a", "Bowyer", "#c8a060"],
  nightshade: ["thieving", "#34344a", "Nightshade", "#8a6ad8"],
  windrunner: ["rooftop", "#3ab8d8", "Windrunner", "#ffffff"],
  excavator: ["archaeology", "#a8743a", "Scrapper", "#e8c070"],
  tracker: ["hunter", "#6a5a32", "Tracker", "#a8c060"],
  corsair: ["sailing", "#2a4a8a", "Corsair", "#e8c040"],
};
for (const [t, [e, a, s, o]] of Object.entries(NEW_OUTFITS))
  !SKILLS[e] ||
    OUTFITS[t] ||
    Object.values(OUTFITS).some((t) => t[0] === e) ||
    ((OUTFITS[t] = [e, a, s]),
    OUTFIT_PIECES.forEach(([e, r, n]) => {
      const i = `${t}_${e}`;
      ITEMS[i] ||
        (gear(i, `${s} ${e}`, r, [0, 0, 0], null, { kind: n, tint: a, trim: o, outfit: t, untradeable: !0, value: 5e4, rare: !0 }),
        (ITEM_ORDER[i] = 1e6 + Object.keys(ITEM_ORDER).length));
    }));
const OUT_SEC = 86400;
let GT = 0;
const LASTY = {};
doYield = ((t) =>
  function (e) {
    const a = t.apply(this, arguments);
    return (a > 0 && (LASTY[e] = GT), a);
  })(doYield);
const outfitOf = (t) => Object.keys(OUTFITS).find((e) => OUTFITS[e][0] === t && "treasure" !== e),
  dropLuck = () => Math.min(2, Math.sqrt(M.luck || 1));
for (const [t] of Object.entries(OUTFITS))
  "treasure" !== t &&
    OUTFIT_PIECES.forEach(([e]) => {
      const a = `${t}_${e}`;
      if (!ITEMS[a]) return;
      const s = (SOURCES[a] ||= []);
      s.some((t) => /while the skill is worked/.test(t)) ||
        s.push(
          `Rare while ${SKILLS[OUTFITS[t][0]]?.name || "the skill"} is worked (by you or your workers) · +5% XP each, full set +10% XP & +25% speed · kept forever`,
        );
    });
const keepOutfits = (t) => {
  return (
    (e = t),
    function (...t) {
      const a = S,
        s = {};
      for (const t in S.costume || {}) ITEMS[t]?.outfit && S.costume[t] > 0 && (s[t] = S.costume[t]);
      for (const t in S.bank || {}) ITEMS[t]?.outfit && have(t) > 0 && (s[t] = (s[t] || 0) + have(t));
      const o = e.apply(this, t);
      if (S !== a) {
        const t = (S.costume ||= {});
        for (const e in s) t[e] = Math.max(t[e] || 0, 1);
        ((OCM = {}), recalc());
      }
      return o;
    }
  );
  var e;
};
((ascend = keepOutfits(ascend)),
  "function" == typeof transcend && (transcend = keepOutfits(transcend)),
  "function" == typeof transcend2 && (transcend2 = keepOutfits(transcend2)),
  "function" == typeof apotheosis && (apotheosis = keepOutfits(apotheosis)),
  (skillHead = ((t) =>
    function (e) {
      return t.apply(this, arguments).replace("Rare from this skill’s reward crates", "Drops rarely while this skill is worked");
    })(skillHead)),
  (rollOutfitPiece = ((t) =>
    function (e) {
      OCM = {};
      const a = outfitCount(e);
      if (a >= 4 || OFF || "function" != typeof fanBanner)
        return (
          t(e),
          (OCM = {}),
          void (OFF && outfitCount(e) > a && OFFLOG.push(`👷 ${rebrand(OUTFITS[e][2])} outfit piece! (${outfitCount(e)}/4) · kept forever`))
        );
      const s = toast;
      toast = () => {};
      try {
        t(e);
      } finally {
        toast = s;
      }
      OCM = {};
      const o = outfitCount(e);
      if (o > a) {
        const t = OUTFIT_PIECES.map(([t]) => `${e}_${t}`).find((t) => S.costume?.[t] > 0 || have(t));
        fanBanner(
          itemIcon(t || `${e}_top`),
          `👷 ${rebrand(OUTFITS[e][2])} outfit ${o}/4`,
          4 === o
            ? "Full set! +30% XP & +25% speed in " + SKILLS[OUTFITS[e][0]].name
            : `+${5 * o}% ${SKILLS[OUTFITS[e][0]].name} XP · kept forever`,
        );
      }
    })(rollOutfitPiece)));
const COSTUMES = {
    shark: {
      sk: "fishing",
      st: "fish",
      lvl: 70,
      name: "Shark",
      tint: "#5a7a94",
      trim: "#f4f4f4",
      head: "finhood",
      parts: ["hood", "suit", "leggings", "flippers"],
      from: "Fishing at spots of level 70+",
    },
    ent: {
      sk: "woodcutting",
      st: "forest",
      lvl: 60,
      name: "Ent",
      tint: "#6a4a26",
      trim: "#5ac84a",
      head: "leafcap",
      parts: ["leafcap", "bark", "roots", "stumps"],
      from: "Woodcutting trees of level 60+",
    },
    golem: {
      sk: "mining",
      st: "mine",
      lvl: 70,
      name: "Golem",
      tint: "#7a7a82",
      trim: "#e8a040",
      head: "rockhelm",
      parts: ["brow", "chest", "legs", "feet"],
      from: "Mining rocks of level 70+",
    },
  },
  CO_SEC = 108e3;
((SHAPES.finhood = (t, e) =>
  `<path d="M6 26 Q5 12 16 11 Q27 12 26 26 Z" fill="${t}" ${K}/><path d="M13 12 Q15 1 23 3 Q19 7 19 12 Z" fill="${shade(t, -0.15)}" ${K}/><path d="M9 22 L11 25 L13 22 L15 25 L17 22 L19 25 L21 22 L23 25" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="12" cy="17" r="1.6" fill="#111"/>`),
  (SHAPES.leafcap = (t, e) =>
    `<path d="M6 25 Q6 14 16 14 Q26 14 26 25 Z" fill="${t}" ${K}/><path d="M8 15 Q4 6 12 7 Q12 12 10 15 Z M14 13 Q14 2 20 4 Q19 10 17 13 Z M20 15 Q25 6 28 11 Q24 14 22 16 Z" fill="${e || "#5ac84a"}" ${K}/>`),
  (SHAPES.rockhelm = (t, e) =>
    `<path d="M5 26 L6 15 L11 9 L18 8 L25 12 L27 20 L26 26 Z" fill="${t}" ${K}/><path d="M9 14 L14 12 M18 11 L23 15 M8 20 L13 19" stroke="${shade(t, -0.35)}" stroke-width="1.4"/><circle cx="20" cy="20" r="2" fill="${e || "#e8a040"}"/>`));
const coId = (t, e) => `${t}_costume_${e}`;
for (const [t, e] of Object.entries(COSTUMES)) {
  const a = [e.head, "robe", "robeskirt", "boots"],
    s = ["head", "body", "legs", "feet"];
  e.ids = s.map((s, o) => {
    const r = coId(t, o);
    return (
      cosmetic(r, `${e.name} ${e.parts[o]}`, s, a[o], e.tint, [0, 0, 0], { value: 2e6, trim: e.trim, untradeable: !0, costumeSet: t }),
      (ITEM_ORDER[r] = 1e6 + Object.keys(ITEM_ORDER).length),
      (SOURCES[r] ||= []).push(`${e.from} (very rare, a pure look plus wardrobe points)`),
      WARD_IDS.includes(r) || WARD_IDS.push(r),
      r
    );
  });
}
const coOwned = (t) => COSTUMES[t].ids.filter((t) => (S.costume?.[t] || 0) > 0 || have(t) > 0).length;
function giveCostume(t) {
  const e = COSTUMES[t],
    a = e.ids.filter((t) => !((S.costume?.[t] || 0) > 0 || have(t) > 0));
  if (!a.length) return;
  const s = a[randInt(0, a.length - 1)];
  (add(s, 1), logItem(s, 1));
  const o = ITEMS[s].slot,
    r = ((S.lifetime.skLook ||= {})[e.sk] ||= {});
  r[o] || (r[o] = s);
  const n = coOwned(t),
    i = `🎭 ${ITEMS[s].name}! ${e.name} costume ${n}/4 · your character wears it while ${SKILLS[e.sk].name.toLowerCase()}`;
  OFF
    ? OFFLOG.push(i)
    : "function" == typeof fanLegend
      ? fanLegend({
          kind: "🎭 COSTUME PIECE 🎭",
          icon: itemIcon(s),
          name: ITEMS[s].name,
          sub: `${e.name} costume ${n}/4 · a look for ${SKILLS[e.sk].name} (and wardrobe points, kept forever)`,
        })
      : toast(i, "pet", 6e3);
}
add = ((t) =>
  function (e, a = 1) {
    const s = t.apply(this, arguments),
      o = ITEMS[e];
    if (a > 0 && o?.costumeSet && S?.bank && have(e) > 0 && !OUTFIT_MOVE) {
      const t = (S.costume ||= {}),
        a = have(e);
      ((t[e] = (t[e] || 0) + a), (OUTFIT_MOVE = !0));
      try {
        remove(e, a);
      } finally {
        OUTFIT_MOVE = !1;
      }
      recalc();
    }
    return s;
  })(add);
const DROP_ST = () => STATION_ORDER.filter((t) => STATIONS[t]?.skill && outfitOf(STATIONS[t].skill));
let DST = null;
((tickCore = ((t) =>
  function (e) {
    (t(e), (GT += e), (DST ||= DROP_ST()));
    const a = dropLuck();
    for (const t of DST)
      if (!(GT - (LASTY[t] ?? -1e9) > 20) && Math.random() < (e * a) / 86400) {
        const e = outfitOf(STATIONS[t].skill);
        outfitCount(e) < 4 && rollOutfitPiece(e);
      }
    for (const t in COSTUMES) {
      const s = COSTUMES[t];
      GT - (LASTY[s.st] ?? -1e9) > 20 ||
        (ACTIONS[S.target?.[s.st]]?.lvl || 0) < s.lvl ||
        (Math.random() < (e * a) / 108e3 && giveCostume(t));
    }
  })(tickCore)),
  (heroSVG = ((t) =>
    function () {
      const e = t.apply(this, arguments),
        a = HERO_LOOK ? HERO_LOOK("head") : lookOf("head"),
        s = a && ITEMS[a];
      if (!s || !["finhood", "leafcap", "rockhelm"].includes(s.kind)) return e;
      const o = "#120d08",
        r = s.tint,
        n = s.trim,
        i =
          "finhood" === s.kind
            ? `<path d="M45 46 Q42 18 60 18 Q74 18 72 30 L66 30 Q64 24 58 25 Q50 27 52 46 Z" fill="${r}" stroke="${o}" stroke-width="1.7"/><path d="M50 21 Q50 2 64 6 Q58 10 58 19 Z" fill="${dshade(r, -0.2)}" stroke="${o}" stroke-width="1.5"/><path d="M64 30 L66 33 L68 30 L70 33 L72 30" stroke="${n}" stroke-width="1.6" fill="none"/>`
            : "leafcap" === s.kind
              ? `<path d="M46 30 Q47 18 59 18 Q71 18 72 28 L46 31 Z" fill="${r}" stroke="${o}" stroke-width="1.6"/><path d="M48 22 Q40 10 50 10 Q52 16 52 20 Z M56 19 Q54 4 62 6 Q62 13 60 18 Z M63 20 Q70 8 74 14 Q70 18 67 21 Z" fill="${n}" stroke="${o}" stroke-width="1.3"/>`
              : `<path d="M45 32 L47 21 L54 16 L63 16 L71 21 L73 30 L45 33 Z" fill="${r}" stroke="${o}" stroke-width="1.7"/><path d="M52 21 L57 19 M62 19 L67 23" stroke="${dshade(r, -0.35)}" stroke-width="1.4"/><circle cx="64" cy="26" r="2" fill="${n}"/>`;
      return e.replace(/<g class="h-arm/, i + '<g class="h-arm');
    })(heroSVG)));
const AUTO_DEFAULT = AUTO_TABS.map(([t]) => t);
function applyTabOrder() {
  const t = S?.settings?.tabOrder,
    idx = (e) => {
      const a = (t || []).indexOf(e);
      return a < 0 ? 100 + AUTO_DEFAULT.indexOf(e) : a;
    };
  AUTO_TABS.sort((t, e) => idx(t[0]) - idx(e[0]));
}
const tabHidden = () => (S.settings.tabHidden ||= {});
function tabEditModal() {
  const t = tabHidden(),
    e = S.settings.bankTabs || [],
    row = (e, a, s, o, r) =>
      `<div class="te-row ${t[e] && "a" === r ? "off" : ""}"><span>${a}</span>\n    <button class="btn mini" data-act="te-move" data-kind="${r}" data-i="${s}" data-d="-1" ${0 === s ? "disabled" : ""}>▲</button><button class="btn mini" data-act="te-move" data-kind="${r}" data-i="${s}" data-d="1" ${o ? "disabled" : ""}>▼</button>\n    ${"a" === r ? `<button class="btn mini" data-act="te-hide" data-k="${e}">${t[e] ? "🚫 Hidden" : "👁️ Shown"}</button>` : ""}</div>`;
  openModal(
    `<div class="item-modal tabedit"><h2>🗂️ Bank tabs</h2><p class="small muted">Items always sort themselves into these tabs. Change the order or hide tabs you don't use (hidden items still show under 🏦 All).</p>\n    <div class="te-list">${AUTO_TABS.map(([t, e], a) => row(t, e, a, a === AUTO_TABS.length - 1, "a")).join("")}</div>\n    ${e.length ? `<h3>Your own tabs</h3><div class="te-list">${e.map((t, a) => row("", esc(t.n), a, a === e.length - 1, "c")).join("")}</div>` : ""}\n    <div class="row-btns"><button class="btn" data-act="te-reset">Reset</button><button class="btn big" data-act="close">Done</button></div></div>`,
  );
}
function boot57() {
  (boot56(), applyTabOrder(), (PET_BY_ST = null), (DST = null));
  const t = (S.costume ||= {});
  for (const e of Object.keys(S.bank))
    if (ITEMS[e]?.costumeSet && have(e) > 0) {
      const a = have(e);
      ((t[e] = (t[e] || 0) + a), (OUTFIT_MOVE = !0));
      try {
        remove(e, a);
      } finally {
        OUTFIT_MOVE = !1;
      }
    }
  (recalc(), (UI.force = !0), render());
}
((viewBank = ((t) =>
  function () {
    const e = tabHidden();
    e[UI.bankFilter] && (UI.bankFilter = "all");
    let a = t();
    for (const t in e)
      e[t] && (a = a.replace(new RegExp(`<button class="chip[^"]*" data-act="bankfilter" data-id="${t}">[\\s\\S]*?</button>`), ""));
    return a.replace(
      /(<div class="chips one-row auto-tabs">[\s\S]*?)(<\/div>)/,
      '$1<button class="chip tab-edit" data-act="tabedit" title="Reorder or hide tabs">⚙️</button>$2',
    );
  })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      if ("tabedit" === a) return (t.stopImmediatePropagation(), void tabEditModal());
      if ("te-move" === a) {
        t.stopImmediatePropagation();
        const a = +e.dataset.i,
          s = a + +e.dataset.d;
        if ("a" === e.dataset.kind) {
          const t = AUTO_TABS.map(([t]) => t);
          if (s < 0 || s >= t.length) return;
          (([t[a], t[s]] = [t[s], t[a]]), (S.settings.tabOrder = t), applyTabOrder());
        } else {
          const t = S.settings.bankTabs || [];
          if (s < 0 || s >= t.length) return;
          (([t[a], t[s]] = [t[s], t[a]]), (UI.bankTab = null));
        }
        return (tabEditModal(), (UI.force = !0), void render());
      }
      if ("te-hide" === a) {
        t.stopImmediatePropagation();
        const a = tabHidden();
        return (
          (a[e.dataset.k] = !a[e.dataset.k]),
          a[e.dataset.k] || delete a[e.dataset.k],
          tabEditModal(),
          (UI.force = !0),
          void render()
        );
      }
      return "te-reset" === a
        ? (t.stopImmediatePropagation(),
          delete S.settings.tabOrder,
          (S.settings.tabHidden = {}),
          applyTabOrder(),
          tabEditModal(),
          (UI.force = !0),
          void render())
        : void 0;
    },
    !0,
  ));
//# sourceURL=ext57.js
