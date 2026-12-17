"use strict";
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.cb-sticky{padding-bottom:calc(6px - 3px * var(--cp))}\n.cb-sticky .arena .f-stats,.cb-sticky .arena .kill-loot,.cb-sticky .arena .bag-line,.cb-sticky .arena .cb-chips{max-height:calc((1 - var(--cp)) * 70px);opacity:calc(1 - var(--cp) * 1.6);overflow:hidden}\n.cb-sticky .arena .kill-loot,.cb-sticky .arena .bag-line{min-height:0;margin-top:calc(4px * (1 - var(--cp)));margin-bottom:calc(6px * (1 - var(--cp)))}\n.cb-sticky .fight-strip{max-height:calc((1 - var(--cp)) * 140px);opacity:calc(1 - var(--cp) * 1.6);overflow:hidden;padding-top:calc(8px * (1 - var(--cp)));padding-bottom:calc(8px * (1 - var(--cp)));border-width:calc(1px * (1 - var(--cp)))}\n.cb-sticky .b-scene{min-height:calc(120px - 92px * var(--cp))}\n.cb-sticky .b-hero{width:calc(104px - 72px * var(--cp));height:calc(128px - 92px * var(--cp))}\n.cb-sticky .b-mon{height:calc(var(--bmh, 84px) - 58px * var(--cp))}\n.cb-sticky .arena .b-mon .mon{transform:scale(calc(1 - .64 * var(--cp)))}\n.cb-sticky .arena .fighter .f-name,.cb-sticky .arena .mstage .f-name{font-size:calc(1rem - .15rem * var(--cp))}\n.cb-sticky .arena .hpbar{height:calc(18px - 3px * var(--cp))}\n.cb-sticky .arena{padding-top:calc(10px - 6px * var(--cp));padding-bottom:calc(10px - 6px * var(--cp))}\n.cb-sticky .fight-btns{margin-top:calc(6px * (1 - var(--cp)))}\n.cb-sticky .fight-btns .btn{padding-top:calc(9px - 6px * var(--cp));padding-bottom:calc(9px - 6px * var(--cp));font-size:calc(1rem - .2rem * var(--cp))}\n"),
    document.head.appendChild(t));
}
function bankSanity() {
  if (S?.bank) {
    for (const t of Object.keys(S.bank)) ITEMS[t] || (delete S.bank[t], S.locked && delete S.locked[t]);
    for (const t in S.equip || {}) S.equip[t] && !ITEMS[S.equip[t]] && (S.equip[t] = null);
  }
}
load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      bankSanity();
    } catch (t) {}
    return e;
  })(load);
try {
  bankSanity();
} catch (t) {}
const GOLD_SET = [
  ["dagger", "Dagger", 2, 52, 90, 12, { atk: 14, str: 10 }],
  ["scimitar", "Sword", 4, 55, 180, 16, { atk: 28, str: 24 }],
  ["full_helm", "Full Helm", 4, 57, 180, 16, { def: 11 }],
  ["kiteshield", "Kiteshield", 6, 62, 270, 20, { def: 17 }],
  ["platelegs", "Platelegs", 6, 64, 270, 20, { def: 21 }],
  ["platebody", "Platebody", 10, 68, 450, 28, { def: 31 }],
];
for (const [t, e, c, a, n, r, o] of GOLD_SET) {
  const i = `gold_${t}`,
    s = SMITH_ITEMS.find((e) => e.k === t) || {};
  (ITEMS[i] ||
    item(i, `Gold ${e}`, Math.round(110 * c * 1.3), {
      cat: "gear",
      kind: t,
      tint: "#e2b23a",
      trim: "#fff0b0",
      slot: s.slot,
      tier: 3.5,
      atk: o.atk || 0,
      str: o.str || 0,
      def: o.def || 0,
      req: "weapon" === s.slot ? { attack: 10 } : { defence: 10 },
    }),
    (ITEMS[i]._star = 0),
    ACTIONS[`a_${i}`] ||
      A7({
        id: `a_${i}`,
        st: "anvil",
        name: `Gold ${e}`,
        lvl: a,
        xp: n,
        hp: r,
        inp: { gold_bar: c },
        out: { [i]: 1 },
        icon: i,
        _s: 0,
        _E: a,
        _L: a,
      }),
    (SOURCES[i] ||= []).includes("Smithing (Gold, level 52+)") || SOURCES[i].push("Smithing (Gold, level 52+)"));
}
try {
  ((AR_ST.gold = { m: "forged", v: 2, base: "#d9a92e", lite: "#fff1b0", dark: "#6e4c0c", acc: "#8a5a1a" }),
    AR_FAMS.includes("gold") || AR_FAMS.push("gold"));
} catch (t) {}
try {
  (QT_ORDER.includes("gold") || QT_ORDER.push("gold"), (QT_IDX.gold = 2.5));
} catch (t) {}
const BLADE_NAME = (t) => {
  const e = "function" == typeof arInfo ? arInfo(ITEMS[qBase(t)] || { id: t }) : null;
  return e ? ("forged" === e.st?.m || "regal" === e.st?.m ? "Sword" : "Saber") : null;
};
function renameBlades() {
  for (const t in ITEMS) {
    const e = ITEMS[t];
    if (!/_scimitar(__q\d)?$/.test(t) || !/Scimitar/.test(e.name || "")) continue;
    const c = BLADE_NAME(t);
    c && (e.name = e.name.replace("Scimitar", c));
  }
  for (const t in ACTIONS) {
    const e = ACTIONS[t],
      c = Object.keys(e.out || {})[0];
    if (c && /_scimitar$/.test(c) && /Scimitar/.test(e.name || "")) {
      const t = BLADE_NAME(c);
      t && (e.name = e.name.replace("Scimitar", t));
    }
  }
  for (const t in _iconCache) delete _iconCache[t];
}
try {
  renameBlades();
} catch (t) {
  console.warn(t);
}
((qItem = ((t) =>
  function (e, c) {
    const a = t.apply(this, arguments);
    try {
      const t = ITEMS[a],
        c = /_scimitar$/.test(e) && BLADE_NAME(e);
      c && t && /Scimitar/.test(t.name) && (t.name = t.name.replace("Scimitar", c));
    } catch (t) {}
    return a;
  })(qItem)),
  (rebrand = ((t) =>
    function (e) {
      return "string" == typeof (e = t(e))
        ? e.replace(/\bscimitars\b/g, "swords & sabers").replace(/\bScimitars\b/g, "Swords & sabers")
        : e;
    })(rebrand)));
const ROCK_VAR = [
    ["m_bronze_rock", "m_copper_ore", "Bronze Rock", 45, 80, 14, { copper_ore: 2, tin_ore: 2 }],
    ["m_steel_rock", "m_iron_ore", "Steel Rock", 55, 105, 18, { iron_ore: 1, coal: 2 }],
    ["m_rich_silver", "m_silver_ore", "Rich Silver Rock", 65, 74, 12, { silver_ore: 2 }],
    ["m_rich_coal", "m_coal", "Rich Coal Rock", 75, 104, 16, { coal: 3 }],
    ["m_rich_gold", "m_gold_ore", "Rich Gold Rock", 85, 96, 14, { gold_ore: 2 }],
  ],
  VAR_OF = {},
  VARS = {};
for (const [t, e, c, a, n, r, o] of ROCK_VAR)
  if (ACTIONS[e]) {
    (ACTIONS[t] ||
      A7({
        id: t,
        st: "mine",
        name: c,
        lvl: a,
        xp: n,
        hp: r,
        out: o,
        icon: Object.keys(o).find((t) => "coal" !== t) || "coal",
        _s: 0,
        _E: a,
        _L: a,
        variantOf: e,
      }),
      (VAR_OF[t] = e),
      (VARS[e] ||= []).push(t));
    for (const t in o) (SOURCES[t] ||= []).includes(`Mining ${a} (${c})`) || SOURCES[t].push(`Mining ${a} (${c})`);
  }
const varOpen = (t) => {
  const e = ACTIONS[t];
  return e && !e._lock && LV.mining >= e.lvl;
};
function varShown(t) {
  const e = S.varPick?.[t],
    c = S.target?.mine;
  return VAR_OF[c] === t ? c : e && varOpen(e) ? e : t;
}
((VIEWS.skill = ((t) =>
  function () {
    const e = t();
    if ("mining" !== UI.skill || e.indexOf('data-id="m_copper_ore"') < 0) return e;
    const c = document.createElement("template");
    c.innerHTML = e;
    const row = (t) => c.content.querySelector(`.act-row[data-id="${t}"]`);
    for (const t in VARS) {
      const e = [t, ...VARS[t].filter(varOpen)],
        c = varShown(t),
        a = row(t);
      for (const e of VARS[t]) {
        const t = row(e);
        t && e !== c && t.remove();
      }
      if (a) {
        if (c !== t) {
          const t = row(c);
          t && (a.before(t), a.remove());
        }
        if (e.length > 1) {
          const a = row(c),
            n = e.indexOf(c),
            r = e[(n + 1) % e.length];
          a?.querySelector(".ar-main small")?.insertAdjacentHTML(
            "beforeend",
            ` <span class="var-swap" data-act="var-swap" data-id="${t}" data-to="${r}" role="button">⇄ ${ACTIONS[r].name}</span>`,
          );
        }
      }
    }
    return c.innerHTML;
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="var-swap"]');
      if (!e) return;
      (t.stopPropagation(), t.preventDefault());
      const c = e.dataset.id,
        a = e.dataset.to,
        n = S.target?.mine;
      if ((((S.varPick ||= {})[c] = a), n === c || VAR_OF[n] === c)) {
        S.target.mine = a;
        try {
          S.prog.mine = 0;
        } catch (t) {}
        recalc();
      }
      ((UI.force = !0), render());
    },
    !0,
  ));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".var-swap{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:9px;background:rgba(255,200,80,.16);border:1px solid rgba(255,200,80,.45);color:var(--yellow);font-size:.72rem;font-weight:700;cursor:pointer}"),
    document.head.appendChild(t));
}
try {
  (applyStars(), recalc(), (UI.force = !0), render());
} catch (t) {
  console.warn(t);
}
try {
  SP_NAMES.speed._ = "Swift hands";
} catch (t) {}
//# sourceURL=ext126.js
