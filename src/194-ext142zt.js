"use strict";
const ALK = 4,
  AL_FUEL_MODES = [
    ["all", "Use all", 0],
    ["keep1", "Keep 1", -1],
    ["k50", "Keep 50%", 0.5],
  ];
((SKILLS.darkmagic.name = "Alchemy"),
  (SKILLS.darkmagic.icon = "⚗️"),
  Object.assign(STATIONS.fire, { name: "Transmutation circle", verb: "Transmute", worker: "Apprentice alchemist", upg: "Alchemist's" }),
  (rebrand = ((e) =>
    function (a) {
      return "string" == typeof (a = e(a))
        ? a
            .replace(/\bStoking\b/g, "Alchemy")
            .replace(/\bForge firebox\b/g, "Transmutation circle")
            .replace(/\bStokers?\b/g, (e) => (e.endsWith("s") ? "Apprentice alchemists" : "Apprentice alchemist"))
        : a;
    })(rebrand)),
  item("alch_essence", "Essence", 0, { cat: "misc", untradeable: !0, emoji: "🔮" }));
{
  const e = [
      "Chalk",
      "Copper",
      "Silver",
      "Gold",
      "Runic",
      "Arcane",
      "Astral",
      "Starlit",
      "Void",
      "Celestial",
      "Primeval",
      "Eternal",
      "Godly",
    ],
    a = (STATION_ACTIONS.fire || []).filter((e) => !("undefined" != typeof VAR_OF && VAR_OF[e.id]));
  for (const t of Object.values(ACTIONS)) {
    if (!t || "fire" !== t.st) continue;
    const l = ACTIONS[("undefined" != typeof VAR_OF && VAR_OF[t.id]) || t.id] || t,
      i = Math.max(0, a.indexOf(l));
    ((t.name = `${e[Math.min(i, e.length - 1)]} circle${t !== l ? " (rich)" : ""}`),
      delete t.inp,
      (t.out = {}),
      (t.icon = "alch_essence"),
      (t.heat = 0));
  }
}
const alS = () => (S.alch ||= { pts: 0, refs: [], cur: [] }),
  alStar = () => rankOf("darkmagic"),
  alSlots = () => Math.min(6, 1 + Math.floor(alStar() / 2)),
  alEff = () => 0.5 + 0.015 * Math.min(10, alStar()),
  alVal = (e) => Math.max(0, ITEMS[e]?.value || 0),
  alCost = (e) => {
    const a = Math.max(1, alVal(e));
    return Math.ceil(a * Math.max(2, 2 * Math.pow(a / 12, 0.6)));
  },
  alMakeable = (e) => {
    const a = ITEMS[e];
    return !(
      !a ||
      e.includes("__") ||
      a.untradeable ||
      a.cosmetic ||
      a.outfit ||
      a.pet ||
      a.clue ||
      a.open ||
      a.lamp ||
      "🔮" === a.emoji ||
      !(alVal(e) > 0) ||
      ((a.slot || "tool" === a.cat) && itemStar(a) > alStar())
    );
  },
  alFuelOk = (e) => !!ITEMS[e] && alVal(e) > 0 && !S.locked?.[e] && have(e) > 0,
  AL_H = 5;
let ALFIT = null;
let ALFIT_BUSY = !1;
function alFit() {
  if (ALFIT) return ALFIT;
  if (ALFIT_BUSY) return { c: 6, b: 0.3 }; // v15.01: a burn's work reads this fit; never re-enter while building it
  ALFIT_BUSY = !0;
  try {
    return alFitBuild();
  } finally {
    ALFIT_BUSY = !1;
  }
}
function alFitBuild() {
  const e = [];
  for (const a of Object.values(ACTIONS)) {
    if (!a || "fire" === a.st || a.retired || 0 !== a._s || !a.out || !(a.xp > 0) || !(a.hp > 0)) continue;
    const t = ITEMS[Object.keys(a.out)[0]]?.value;
    t > 0 && e.push([Math.log(t), Math.log(a.xp / a.hp)]);
  }
  if (e.length < 10) return { c: 6, b: 0.3 };
  const a = e.length,
    t = e.reduce((e, a) => e + a[0], 0) / a,
    l = e.reduce((e, a) => e + a[1], 0) / a;
  let i = 0,
    n = 0;
  for (const [a, o] of e) ((i += (a - t) * (o - l)), (n += (a - t) ** 2));
  const o = i / n;
  return (ALFIT = { c: Math.exp(l - o * t), b: o });
}
const alCircles = () =>
    (STATION_ACTIONS.fire || []).filter(
      (e) => !("undefined" != typeof VAR_OF && VAR_OF[e.id]) && !e._lock && !e.retired && e.lvl <= (LV.darkmagic || 1),
    ).length,
  alXpK = () => 1 + 0.05 * Math.max(0, alCircles() - 1);
let AL_SRC = null;
function alSrcRate(e) {
  if (!AL_SRC) {
    const S0 = {};
    AL_SRC = S0; // v15.01: set first so a re-entrant call sees a (partial) table instead of rebuilding it
    for (const e of Object.values(ACTIONS))
      if (e && "fire" !== e.st && !e.retired && e.out && e.xp > 0 && e.hp > 0 && !e.star)
        for (const a in e.out) {
          const t = e.xp / e.hp / Math.max(1, e.out[a]);
          (S0[a] > 0 && !(t < S0[a])) || (S0[a] = t);
        }
  }
  if (AL_SRC[e] > 0) return AL_SRC[e];
  const a = alFit();
  return a.c * Math.pow(Math.max(1, alVal(e)), a.b);
}
const alXpItem = (e) => 4 * alSrcRate(e) * alXpK(),
  alXpMake = (e) => 3 * alXpItem(e);
function alMake() {
  const e = alS(),
    a = e.refs.filter((e) => e && ITEMS[e.id] && alMakeable(e.id));
  if (!a.length) return 0;
  let t = 0,
    l = 0;
  for (; t++ < 200;) {
    let t = !1;
    for (const i of a) {
      const n = alCost(i.id);
      if (e.pts < n) continue;
      const o = 1 === a.length ? Math.floor(e.pts / n) : 1;
      if (((e.pts -= n * o), add(i.id, o), (i.made = (i.made || 0) + o), (l += o * alXpMake(i.id)), (t = !0), !OFF))
        try {
          logItem(i.id, o);
        } catch (e) {}
    }
    if (!t) break;
  }
  return l;
}
function alPanel() {
  const e = alS(),
    a = alSlots(),
    t = Array.from({ length: a }, (a, t) => {
      const l = e.refs[t];
      if (!l || !ITEMS[l.id])
        return `<button class="al-slot empty" data-act="al-ref" data-i="${t}"><span class="emo">🎯</span><small>Choose a reference</small></button>`;
      const i = alCost(l.id),
        n = Math.min(1, e.pts / i);
      return `<div class="al-slot"><div class="al-ic">${itemIcon(l.id)}</div><div class="al-main"><b>${ITEMS[l.id].name}</b><small class="muted">costs 🔮 ${fmt(i)} · ✨ ${fmt(Math.round(alXpMake(l.id)))} xp each</small><small><b>made ${fmt(l.made || 0)}</b> <span class="muted">· ${fmt(have(l.id))} in bank</span></small><div class="al-bar"><i style="width:${(100 * n).toFixed(1)}%"></i></div></div><button class="btn small" data-act="al-ref-clear" data-i="${t}">✕</button></div>`;
    }).join(""),
    l = Array.from({ length: a }, (a, t) => {
      const l = e.cur[t];
      if (!l || !ITEMS[l.id])
        return `<button class="al-slot empty" data-act="al-cur" data-i="${t}"><span class="emo">🔥</span><small>Choose fuel</small></button>`;
      const i = "kx" === l.mode ? ["kx", `Keep ${l.pct}%`] : AL_FUEL_MODES.find((e) => e[0] === l.mode) || AL_FUEL_MODES[0],
        n = "keep1" === l.mode ? 1 : l.keep || 0;
      return `<div class="al-slot"><div class="al-ic">${itemIcon(l.id)}</div><div class="al-main"><b>${ITEMS[l.id].name}</b><small class="muted">${fmt(have(l.id))} in bank · ${i[1]}${n > 1 ? ` (keeps ${fmt(n)})` : ""}</small><small>destroys for 🔮 ${fmtD(alVal(l.id) * alEff())} · ✨ ${fmtD(alXpItem(l.id))} xp each <span class="muted">· used ${fmt(l.used || 0)}</span></small></div><button class="btn small" data-act="al-cur-clear" data-i="${t}">✕</button></div>`;
    }).join(""),
    i = e.cur.some((e) => e && ITEMS[e.id] && have(e.id) > ("keep1" === e.mode ? 1 : e.keep || 0));
  return `<div class="panel al-panel"><div class="row-between"><h3>🔮 Essence <span class="y">${fmt(Math.floor(e.pts))}</span></h3><small class="muted">fuel gives ${Math.round(100 * alEff())}% of its value · circles +${Math.round(100 * (alXpK() - 1))}% xp</small></div>\n    ${i ? "" : '<p class="small cb-red">No fuel: the circle is idle. Choose something to destroy below.</p>'}\n    <h4>🎯 Make more of <small class="muted">${a} slot${a > 1 ? "s" : ""} · more every second star</small></h4><div class="al-list">${t}</div>\n    <h4>🔥 Fuel <small class="muted">used from top to bottom</small></h4><div class="al-list">${l}</div></div>`;
}
function alInfo(e, a) {
  const t = ITEMS[a];
  return "ref" === e
    ? `<p class="small"><b>${t.name}</b> · worth 🪙${fmt(alVal(a))} · <b>costs 🔮 ${fmt(alCost(a))}</b> · ✨ ${fmt(Math.round(alXpMake(a)))} xp each made. One goes into the slot until you clear it.</p><button class="btn big" data-act="al-ok" data-k="ref" data-id="${a}">Use as reference</button>`
    : `<p class="small"><b>${t.name}</b> · ${fmt(have(a))} in bank · <b>destroys for 🔮 ${fmtD(alVal(a) * alEff())}</b> · ✨ ${fmtD(alXpItem(a))} xp each. How much may go?</p><div class="chips wrap">${AL_FUEL_MODES.map(([e, t]) => `<button class="chip" data-act="al-ok" data-k="cur" data-id="${a}" data-m="${e}">${t}</button>`).join("")}</div><div class="al-kx">Keep <input type="number" id="al-kx" min="1" max="99" step="1" value="25">% <button class="chip" data-act="al-ok" data-k="cur" data-id="${a}" data-m="kx">Set</button></div>`;
}
function alPicker(e, a) {
  const t = alS(),
    l = new Set([...t.refs, ...t.cur].filter(Boolean).map((e) => e.id));
  UI.alPick = { kind: e, i: a };
  const i = Object.keys(S.bank).filter((a) => have(a) > 0 && ("ref" === e ? alMakeable(a) : alFuelOk(a) && !l.has(a))),
    n = {};
  for (const e of i) (n[bankGroupOf(ITEMS[e])] ||= []).push(e);
  const tile = (a) =>
      `<button class="tile" data-act="al-pick" data-id="${a}">${itemIcon(a)}<span class="qty">${qtyText(have(a))}</span><span class="al-v">🔮${fmt("ref" === e ? alCost(a) : Math.floor(alVal(a) * alEff()))}</span></button>`,
    o =
      BANK_GROUPS.filter((e) => n[e[0]])
        .map(
          (e) =>
            `<div class="bank-h">${e[1]} <small>${n[e[0]].length}</small></div>` +
            n[e[0]]
              .sort((e, a) => (ITEM_ORDER[e] ?? 0) - (ITEM_ORDER[a] ?? 0))
              .map(tile)
              .join(""),
        )
        .join("") || '<p class="muted small">Nothing in your bank fits.</p>';
  openModal(
    `<div class="item-modal al-pick"><h2>${"ref" === e ? "🎯 Choose a reference" : "🔥 Choose fuel"}</h2><p class="small muted">${"ref" === e ? "Each tile shows what one costs in Essence. Equipped gear and tools must be taken off first." : "Each tile shows the Essence one gives. Locked items are left alone."}</p><div class="bank-grid al-grid">${o}</div><div class="al-foot"><p class="small muted">Tap an item.</p></div></div>`,
  );
}
((doYield = ((e) =>
  function (a, t, l, i) {
    if ("fire" !== a || !t) return e.apply(this, arguments);
    const n = alS();
    let o = (l * t.hp) / 5 + (n.carry || 0),
      s = 0,
      r = 0,
      c = 0;
    if (!n.cur.some((e) => e && ITEMS[e.id] && have(e.id) > ("keep1" === e.mode ? 1 : e.keep || 0))) return ((n.carry = 0), 0);
    for (const e of n.cur) {
      if (o < 1) break;
      if (!e || !ITEMS[e.id]) continue;
      const a = alVal(e.id) * alEff();
      if (!(a > 0)) continue;
      const t = "keep1" === e.mode ? 1 : e.keep || 0,
        l = Math.max(0, have(e.id) - t);
      if (!l) continue;
      const i = Math.min(l, Math.floor(o));
      remove(e.id, i) && ((s += i * a), (r += i * alXpItem(e.id)), (o -= i), (c += i), (e.used = (e.used || 0) + i));
    }
    if (((n.carry = Math.min(50, o)), !c)) return l;
    ((n.pts += s), (S.lifetime.alchPts = (S.lifetime.alchPts || 0) + s), (r += alMake()), gainXP("darkmagic", r * (i || 1)));
    try {
      e.call(this, a, { ...t, xp: 0 }, l, i);
    } catch (e) {}
    return l;
  })(doYield)),
  (recalc4 = ((e) =>
    function () {
      e.apply(this, arguments);
      try {
        for (const e of ["furnace", "anvil", "range"])
          (void 0 !== M.rate?.[e] && (M.rate[e] *= 1.15), void 0 !== M.tap?.[e] && (M.tap[e] *= 1.15));
      } catch (e) {}
    })(recalc4)),
  (VIEWS.skill = ((e) =>
    function () {
      let a = e();
      try {
        if ("fire" === UI.curStation) {
          const e = document.createElement("template");
          e.innerHTML = a;
          const t = e.content.querySelector(".stage");
          (t && t.insertAdjacentHTML("afterend", alPanel()), (a = e.innerHTML));
        }
      } catch (e) {}
      return a;
    })(VIEWS.skill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view && "fire" === UI.curStation
        ? e() + "|al" + Math.floor(alS().pts) + JSON.stringify(alS().refs) + JSON.stringify(alS().cur)
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest('[data-act^="al-"]');
      if (!a) return;
      const t = a.dataset.act;
      e.stopImmediatePropagation();
      const l = alS(),
        i = +a.dataset.i;
      if ("al-ref" === t) return alPicker("ref", i);
      if ("al-cur" === t) return alPicker("cur", i);
      if ("al-pick" !== t) {
        if ("al-ok" === t) {
          const e = a.dataset.id;
          if (!have(e)) return;
          const t = UI.alPick?.i ?? 0;
          if ("ref" === a.dataset.k) {
            if (!alMakeable(e)) return;
            (l.refs[t]?.id && add(l.refs[t].id, 1),
              remove(e, 1),
              (l.refs[t] = { id: e, made: 0 }),
              toast(`🎯 ${ITEMS[e].name} is your reference: Essence now makes more of it.`));
          } else if ("kx" === a.dataset.m) {
            const a = Math.max(1, Math.min(99, Math.round(+document.getElementById("al-kx")?.value || 25)));
            ((l.cur[t] = { id: e, mode: "kx", pct: a, keep: Math.floor((have(e) * a) / 100), used: 0 }),
              toast(`🔥 ${ITEMS[e].name} will be used as fuel (keep ${a}%).`));
          } else {
            const i = AL_FUEL_MODES.find((e) => e[0] === a.dataset.m) || AL_FUEL_MODES[0];
            ((l.cur[t] = { id: e, mode: i[0], keep: i[2] > 0 ? Math.floor(have(e) * i[2]) : 0, used: 0 }),
              toast(`🔥 ${ITEMS[e].name} will be used as fuel (${i[1]}).`));
          }
          return (closeModal(), (UI.force = !0), void render());
        }
        if ("al-ref-clear" === t) {
          const e = l.refs[i];
          return (e?.id && ITEMS[e.id] && add(e.id, 1), (l.refs[i] = null), (UI.force = !0), void render());
        }
        return "al-cur-clear" === t ? ((l.cur[i] = null), (UI.force = !0), void render()) : void 0;
      }
      {
        const e = UI.alPick || {};
        (document.querySelectorAll(".al-grid .tile.on").forEach((e) => e.classList.remove("on")), a.classList.add("on"));
        const t = document.querySelector(".al-foot");
        t && (t.innerHTML = alInfo(e.kind, a.dataset.id));
      }
    },
    !0,
  ),
  (DRAW2.fire = function (e, a, t, l) {
    const i = performance.now() / 900,
      o = l - 26,
      s = alS().cur.some((e) => e && ITEMS[e.id] && have(e.id) > 0);
    return (
      `<ellipse cx="34" cy="${o}" rx="24" ry="9" fill="#2a1a3a" opacity=".85"/><ellipse cx="34" cy="${o}" rx="22" ry="8" fill="none" stroke="#b46aff" stroke-width="1.6" opacity="${s ? 0.9 : 0.4}"/><ellipse cx="34" cy="${o}" rx="14" ry="5" fill="none" stroke="#e0b0ff" stroke-width="1" stroke-dasharray="3 2" opacity="${s ? 0.8 : 0.3}"/>` +
      [0, 1, 2, 3, 4, 5]
        .map((e) => {
          const a = i * (s ? 1 : 0.2) + (e * Math.PI) / 3,
            t = 34 + 17 * Math.cos(a),
            l = o + 7 * Math.sin(a);
          return `<circle cx="${t.toFixed(1)}" cy="${l.toFixed(1)}" r="1.8" fill="#e0b0ff" opacity="${s ? 0.9 : 0.35}"/>`;
        })
        .join("") +
      (s
        ? `<path d="M34 ${o - 4} Q37 ${o - 14 - 3 * Math.sin(3 * i)} 34 ${o - 24}" stroke="#c88aff" stroke-width="2" fill="none" opacity=".6"/>`
        : "") +
      ((e, a, t, l) => `<circle cx="34" cy="${o}" r="${e}" fill="none" stroke="${t}" stroke-width="${a}" opacity="${l}"/>`)(0, 0, "#000", 0)
    );
  }),
  (RES_DRAW.fire = DRAW2.fire));
try {
  POSE2.fire = { tool: "hand", two: 0, hand: [70, 70], tr: 0, a: "tap" };
} catch (e) {}
gearBoot = ((e) =>
  function () {
    const a = e.apply(this, arguments);
    try {
      const e = ACTIONS[S.target?.fire];
      if (!e || "fire" !== e.st) {
        const e = (STATION_ACTIONS.fire || []).filter((e) => !e._lock && !e.retired && e.lvl <= LV.darkmagic);
        e.length && (S.target.fire = e[e.length - 1].id);
      }
      delete S.heat;
    } catch (e) {}
    return a;
  })(gearBoot);
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.al-panel h4{margin:8px 0 4px;font-size:.9rem}.al-list{display:flex;flex-direction:column;gap:5px}\n.al-slot{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.22);border:1px solid var(--edge,#5a4a30);color:inherit;text-align:left;width:100%}\n.al-slot.empty{border-style:dashed;opacity:.85;justify-content:center}.al-slot .al-ic .ico{width:30px;height:30px}.al-main{flex:1;display:flex;flex-direction:column;min-width:0}.al-main small{line-height:1.3}\n.al-bar{height:6px;border-radius:4px;background:rgba(0,0,0,.4);overflow:hidden;margin-top:3px}.al-bar i{display:block;height:100%;background:linear-gradient(90deg,#8a4ae0,#e0b0ff)}\n.al-grid{max-height:46vh;overflow-y:auto}.al-grid .tile{position:relative}.al-grid .al-v{position:absolute;left:2px;bottom:1px;font-size:.55rem;color:#e0b0ff;text-shadow:0 1px 0 #000}.al-foot{margin-top:6px}.al-kx{margin-top:6px;display:flex;align-items:center;gap:6px;font-size:.85rem}.al-kx input{width:60px;padding:3px 5px;border-radius:6px;border:1px solid var(--edge,#5a4a30);background:rgba(0,0,0,.3);color:inherit}.al-grid .tile.on{outline:2px solid #e0b0ff}"),
    document.head.appendChild(e));
}
((VIEWS.skill = ((e) =>
  function () {
    let a = e();
    try {
      "fire" === UI.curStation && (a = a.replace(/(Lv \d+) · [\d,.]+[KMBT]? xp/g, "$1 · +5% Alchemy xp"));
    } catch (e) {}
    return a;
  })(VIEWS.skill)),
  (openItemModal = ((e) =>
    function (a) {
      const t = e.apply(this, arguments);
      try {
        const e = document.querySelector("#modal .item-modal");
        if (e && ITEMS[a] && alVal(a) > 0 && !e.querySelector(".al-line")) {
          const t = alMakeable(a);
          e.insertAdjacentHTML(
            "beforeend",
            `<p class="small al-line">⚗️ Alchemy: destroys for 🔮 ${fmtD(alVal(a) * alEff())} (✨ ${fmtD(alXpItem(a))} xp)${t ? ` · makes for 🔮 ${fmt(alCost(a))} (✨ ${fmt(Math.round(alXpMake(a)))} xp)` : " · can't be made"}</p>`,
          );
        }
      } catch (e) {}
      return t;
    })(openItemModal)),
  (VIEWS.skill = ((e) =>
    function () {
      let a = e();
      try {
        if ("fire" === UI.curStation) {
          const e = alS().cur.find((e) => e && ITEMS[e.id] && have(e.id) > ("keep1" === e.mode ? 1 : e.keep || 0)),
            t = e ? ((60 * (M.rate?.fire || 0)) / 5) * alXpItem(e.id) * WORKER_XP * xpVis("darkmagic") : 0;
          a = a.replace(/~[\d,.]+[KMBT]? xp\/min/g, e ? `~${fmt(Math.round(t))} xp/min` : "0 xp/min (no fuel)");
        }
      } catch (e) {}
      return a;
    })(VIEWS.skill)));
//# sourceURL=ext142zt.js
