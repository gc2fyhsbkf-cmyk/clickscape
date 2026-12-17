"use strict";
const MT_ADJ = [
    "Rusty",
    "Goblin-made",
    "Bandit's",
    "Ogre-bone",
    "Troll-tusk",
    "Giant's",
    "Wyvern-bone",
    "Demonfire",
    "Drakescale",
    "Abyssal",
    "Seraph's",
    "Titan's",
    "Celestial",
    "Ageless",
    "Godtouched",
    "Starfallen",
    "Voidborn",
    "Firstborn",
  ],
  MT_METALS = QT_ORDER.filter((t) => "voidforged" !== t),
  MT_SLOT = [
    ["pickaxe", "pickaxe", "Pick"],
    ["hatchet", "hatchet", "Axe"],
    ["rod", "harpoon", "Trident"],
  ],
  MT_ITEMS = [];
MT_METALS.forEach((t, e) => {
  for (const [n, o, a] of MT_SLOT) {
    const l = ITEMS[`${t}_${o}`];
    if (!l) continue;
    const s = `mt_${n}_${e}`,
      r = JSON.parse(JSON.stringify(l));
    (Object.assign(r, {
      id: s,
      name: `${MT_ADJ[e] || "Ancient"} ${a}`,
      mult: +(1.05 * l.mult).toFixed(2),
      value: Math.round(1.3 * (l.value || 1)),
      mtOf: l.id,
      mtMetal: e,
      rare: !0,
      desc: `Only monsters carry these. About 5% stronger than a smithed ${l.name}.`,
    }),
      delete r._star,
      (ITEMS[s] = r),
      (ITEM_ORDER[s] = (ITEM_ORDER[l.id] || 0) + 0.05));
    try {
      DROP_ONLY.add(s);
    } catch (t) {}
    MT_ITEMS.push(r);
  }
});
{
  const ok = (t) =>
      ["overworld", "bosshunter", "badlands", "bosses", "gwd", "beyond", "rift"].includes(t.area) && t.drops && !t.season && !t.raid,
    t = MONSTERS.filter(ok).sort((t, e) => t.lvl - e.lvl),
    e = MT_METALS.length;
  MT_METALS.forEach((n, o) => {
    const a = t.slice(Math.floor((o * t.length) / e), Math.max(Math.floor((o * t.length) / e) + 1, Math.floor(((o + 1) * t.length) / e)));
    MT_SLOT.forEach(([t], e) => {
      const n = ITEMS[`mt_${t}_${o}`];
      if (n && a.length)
        for (let t = 0; t < Math.min(2, a.length); t++) {
          const o = a[(e + 3 * t) % a.length],
            l = o.boss ? 1 / 12 : 1 / 40,
            s = [n.id, l, 1, 1];
          (o.drops.push(s), (o.d0 ||= []).push([...s]));
        }
    });
  });
}
function gearSources(t) {
  const e = String(t).replace(/__q\d$/, ""),
    n = [];
  for (const t of Object.values(ACTIONS)) {
    if (!t || t.retired || !t.out?.[e]) continue;
    const o = STATIONS[t.st],
      a = o?.skill;
    if (a) {
      n.push(
        `<div>🔨 ${o.name || o.verb}: ${t.name} <small class="muted">· ${SKILLS[a].name} ${t._lock || t.lvl > 2e3 ? "🔒 later star" : "lv " + t.lvl}</small></div>`,
      );
      break;
    }
  }
  const o = MONSTERS.filter((t) => (t.drops || []).some((t) => t[0] === e) && !t.season)
    .sort((t, e) => t.lvl - e.lvl)
    .slice(0, 6);
  for (const t of o) {
    const o = t.drops.find((t) => t[0] === e),
      a = o[1] >= 1 ? "always" : `1/${Math.round(1 / o[1])}`;
    n.push(
      `<div class="src-mon">${t.icon || "⚔️"} <b>${t.name}</b> <small class="muted">lv ${t.lvl} · ${a} · ${"function" == typeof monWhere2 ? monWhere2(t) : ""}</small> <button class="btn small" data-act="mon-goto" data-id="${t.id}">Go</button></div>`,
    );
  }
  return n;
}
openItemModal = ((t) =>
  function (e) {
    const n = t.apply(this, arguments);
    try {
      const t = ITEMS[e];
      if (!t?.slot || t.cosmetic) return n;
      const o = document.querySelector("#modal .item-modal");
      if (!o) return n;
      const a = gearSources(e);
      if (!a.length) return n;
      const l = [...o.querySelectorAll("h3")].find((t) => /Where to get/.test(t.textContent)),
        s = `<div class="sources gsrc">${a.join("")}</div>`;
      if (l) {
        const t = l.nextElementSibling;
        t?.classList.contains("sources") ? (t.outerHTML = s) : l.insertAdjacentHTML("afterend", s);
      } else o.insertAdjacentHTML("beforeend", `<h3>Where to get it</h3>${s}`);
    } catch (t) {}
    return n;
  })(openItemModal);
const TOOL_SLOT_OF = { mining: "pickaxe", woodcutting: "hatchet", fishing: "rod" };
function qProf(t, e) {
  let n = null,
    o = null;
  for (const a of SKILL_STATIONS[e] || [])
    if (((n = (STATION_ACTIONS[a] || []).find((e) => e && !e.retired && e.out?.[t])), n)) {
      o = a;
      break;
    }
  if (!n) return null;
  const a = Math.max(0, (LV[e] || 1) - ("number" == typeof n.lvl && n.lvl < 2e3 ? n.lvl : LV[e]));
  let l = 1;
  try {
    const t = REFK_ST[e + "|" + rankOf(e) + "|" + tcount()]?.[o];
    t > 0 && (l = Math.max(0.25, Math.min(2, (M.rate?.[o] || 0) / t)));
  } catch (t) {}
  const s = qtMetalOf(t);
  return { over: a, spd: l, behind: null == s ? 0 : Math.max(0, qtTop() - s) };
}
((VIEWS.skill = ((t) =>
  function () {
    let e = t();
    const n = TOOL_SLOT_OF[UI.skill];
    if (!n) return e;
    try {
      const t = ITEMS[S.equip[n]],
        a = Object.values(ITEMS)
          .filter((t) => t.slot === n && "tool" === t.cat && !t.id.includes("__") && (t.mtOf || null != qtMetalOf(t.id)))
          .sort((t, e) => t.mult - e.mult)
          .filter((e) => e.mult > (t?.mult || 0))
          .slice(0, 5);
      if (!a.length) return e;
      const row = (t) => {
          const e = itemStar(t),
            n = Object.values(ACTIONS).some((e) => e && !e.retired && e.out?.[t.id]),
            o = t.mtOf ? (n ? "🔨 Anvil · ⚔️ monsters" : "⚔️ monsters") : "🔨 Anvil";
          return `<button class="tl-row" data-act="item-info" data-id="${t.id}">${itemIcon(t.id)}<span><b>${t.name}</b><small class="muted"> ×${t.mult} · ★${e} · ${o}</small></span></button>`;
        },
        l = `<div class="tool-ladder"><small class="muted">Next ${"rod" === n ? "fishing tools" : n + "s"} (tap for where to get it):</small>${a.map(row).join("")}</div>`;
      e = e.replace(/(<div class="panel tool-row">[\s\S]*?)(<\/div><\/div>)/, (t, e, n) => e + n.slice(0, 6) + l + n.slice(6));
    } catch (t) {}
    return e;
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="item-info"]');
      if (e) {
        t.stopImmediatePropagation();
        try {
          openItemModal(e.dataset.id, !1);
        } catch (t) {}
      }
    },
    !0,
  ));
const QF = [0, 2e3, 200, 20, 1];
qOdds = ((t) =>
  function (e, n, o = 1) {
    try {
      if (!n || !ITEMS[e]) return t.apply(this, arguments);
      const a = qProf(e, n);
      if (!a) return t.apply(this, arguments);
      const l =
        1e-8 *
        Math.exp(a.over / 18) *
        a.spd *
        Math.pow(2.5, a.behind) *
        (a.behind ? Math.pow(1.15, rankOf(n)) * Math.pow(1.6, tcount()) : 1) *
        Math.sqrt(M.luck || 1) *
        (o || 1);
      return QF.map((t, e) => (e ? Math.min(QCAP[e], l * t) : 0));
    } catch (e) {
      return t.apply(this, arguments);
    }
  })(qOdds);
{
  const e = ["weapon", "armour", "tool", "jewel", "ammo"].map((t) => BANK_GROUPS.find((e) => e[0] === t)).filter(Boolean);
  for (const t of e) BANK_GROUPS.splice(BANK_GROUPS.indexOf(t), 1);
  BANK_GROUPS.unshift(...e);
}
const SLOT_RANK = {
    weapon: 0,
    head: 1,
    body: 2,
    legs: 3,
    shield: 4,
    hands: 5,
    feet: 6,
    cape: 7,
    neck: 8,
    ring: 9,
    pickaxe: 10,
    hatchet: 11,
    rod: 12,
    mattock: 13,
    ammo: 14,
  },
  KIND_RANK = {};
let KIND_N = 0;
function gearOrder(t) {
  const e = ITEMS[t];
  if (!e || (!e.slot && "ammo" !== e.cat)) return null;
  const n = String(t).replace(/__q\d$/, ""),
    o = ITEMS[n] || e,
    a = e.quality || 0,
    l = o.kind || o.slot || "x";
  null == KIND_RANK[l] && (KIND_RANK[l] = ++KIND_N);
  const s = o.mtMetal ?? qtMetalOf(n) ?? Math.min(30, 2 * Math.log10((o.value || 1) + 1));
  return 1e5 * (SLOT_RANK[o.slot] ?? 15) - 1e7 + 1e3 * KIND_RANK[l] + 20 * s + (o.mtOf ? 10 : 0) + a;
}
function gearOrderAll() {
  for (const t of Object.keys(S?.bank || {})) {
    const e = gearOrder(t);
    null != e && (ITEM_ORDER[t] = e);
  }
}
for (const t in ITEMS) {
  const e = gearOrder(t);
  null != e && (ITEM_ORDER[t] = e);
}
((qItem = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      const t = gearOrder(e);
      null != t && (ITEM_ORDER[e] = t);
    } catch (t) {}
    return e;
  })(qItem)),
  (gearBoot = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        gearOrderAll();
      } catch (t) {}
      return e;
    })(gearBoot)),
  (VIEWS.bank = ((t) =>
    function () {
      let e = t();
      try {
        if (!S.settings?.eqOpen) return e;
        const slot = (t, e) => {
            const n = S.equip[t],
              o = n ? ITEMS[n] : null,
              a = o?.quality ? QUAL[o.quality].c : null;
            return `<button class="cslot ${n ? "" : "empty"}" data-act="${n ? "item-eq" : ""}" data-slot="${t}" ${a ? `style="--q:${a}"` : ""}>${n ? itemIcon(n) : `<span class="emo ph">${e}</span>`}<small>${t}</small></button>`;
          },
          n = [
            ["cape", "🧣"],
            ["weapon", "🗡️"],
            ["shield", "🛡️"],
            ["hands", "🧤"],
            ["ring", "💍"],
          ],
          o = [
            ["pickaxe", "⛏️"],
            ["hatchet", "🪓"],
            ["rod", "🎣"],
          ],
          a = `<div class="char-stage bank-stage"><div class="cs-col">${[
            ["head", "⛑️"],
            ["neck", "📿"],
            ["body", "🦺"],
            ["legs", "👖"],
            ["feet", "👢"],
          ]
            .map(([t, e]) => slot(t, e))
            .join(
              "",
            )}</div><div class="doll-wrap v2">${dollSVG()}</div><div class="cs-col">${n.map(([t, e]) => slot(t, e)).join("")}</div></div><div class="bank-tools">${o.map(([t, e]) => slot(t, e)).join("")}</div>`;
        e = e.replace(/<div class="eq-grid">[\s\S]*?<\/div>(\s*<div class="gear-sum">)/, a + "$1");
      } catch (t) {}
      return e;
    })(VIEWS.bank)),
  (viewSig = ((t) =>
    function () {
      return "bank" === UI.view ? t() + "|eq" + JSON.stringify(S.equip) : t();
    })(viewSig)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.bank-stage{grid-template-columns:48px 1fr 48px!important;max-width:360px;margin:6px auto 4px!important}.bank-stage .doll-wrap{min-height:200px;position:relative}.bank-stage .doll-wrap svg{max-height:240px}\n.bank-tools{display:flex;gap:6px;justify-content:center;margin-bottom:6px}.bank-tools .cslot{width:48px}\n.tool-ladder{display:flex;flex-direction:column;gap:4px;margin-top:8px}.tl-row{display:flex;gap:8px;align-items:center;text-align:left;background:rgba(0,0,0,.2);border:1px solid var(--edge,#5a4a30);border-radius:9px;padding:4px 8px;color:inherit}.tl-row .ico{width:28px;height:28px;flex:0 0 28px}\n.gsrc .src-mon{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:3px 0}.gsrc .src-mon .btn{margin-left:auto;padding:2px 8px!important}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zm.js
