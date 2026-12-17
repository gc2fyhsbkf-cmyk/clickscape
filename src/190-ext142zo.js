"use strict";
const LT_SLOTS = new Set(["weapon", "head", "body", "legs", "shield", "hands", "feet"]),
  LT_SKIP = /defender|dfward|dbward|claws|hunter|warhammer|2h_sword|chainbody|lance|tormented|_kq|_g$|_t$/,
  LT_MADE = new Set();
for (const t of Object.values(ACTIONS)) if (t && !t.retired && t.out) for (const e in t.out) LT_MADE.add(e);
const ltStd = (t) =>
    !!t &&
    !t.id.includes("__") &&
    !t.cosmetic &&
    !t.outfit &&
    LT_SLOTS.has(t.slot) &&
    !LT_SKIP.test(t.id) &&
    (metalFam(t) || LT_MADE.has(t.id)),
  ltTool = (t) => !!t && !t.id.includes("__") && (t.mtOf || ("tool" === t.cat && metalFam(t))),
  ltClass = (t) =>
    /staff|wand|trident/.test(t.kind || t.id) || /mystic|wizard|robe/.test(t.id)
      ? "magic"
      : /bow|crossbow/.test(t.kind || t.id) || /dhide|leather|studded|coif/.test(t.id)
        ? "ranged"
        : "melee",
  LT_POOL = {};
for (const t of Object.values(ITEMS))
  if (ltStd(t)) {
    const e = Math.max(1, Math.round(itemTier(t)));
    (LT_POOL[e] ||= { melee: [], ranged: [], magic: [] })[ltClass(t)].push(t.id);
  }
const T2METAL = {};
for (const [t, e] of Object.entries(METAL_TIER)) T2METAL[Math.round(tierG(e))] = t;
const LT_BASE_T = (t) => Math.max(1, lerpLog(MON_TIER, t.lvl || 1)),
  ltOk = (t) => !["minigames", "raids", "echo", "event"].includes(t.area) && !t.season && !t.raid;
for (const t of MONSTERS) {
  const clean = (t) =>
    (t || []).filter((t) => {
      const e = ITEMS[t[0]];
      return !(ltStd(e) || ltTool(e));
    });
  if ((ltOk(t) && ((t.d0 = clean(t.d0)), (t.drops = clean(t.drops))), !t.boss))
    for (const e of [t.d0, t.drops])
      for (const o of e || []) {
        const e = ITEMS[o[0]];
        if (!e?.slot || e.cosmetic) continue;
        const a = itemTier(e) - (LT_BASE_T(t) + 1.5);
        a > 0 && (o[1] = o[1] / Math.pow(4, a));
      }
}
const ltRnd = (t) => {
  let e = 2166136261;
  for (let o = 0; o < t.length; o++) ((e ^= t.charCodeAt(o)), (e = Math.imul(e, 16777619)));
  return () => (
    (e = Math.imul(e ^ (e >>> 15), 2246822507)),
    (e = Math.imul(e ^ (e >>> 13), 3266489909)),
    (e ^= e >>> 16),
    (e >>> 0) / 4294967296
  );
};
function ltTop() {
  const t = metalLadder();
  let e = 1;
  for (const [o, a] of Object.entries(t.gear)) a <= 10 && METAL_TIER[o] && (e = Math.max(e, Math.round(tierG(METAL_TIER[o]))));
  return e;
}
function ltRows(t, e) {
  const o = null == e ? mTier(t) : Math.max(1, lerpLog(MON_TIER, t.lvl || 1) + 1.5 * e),
    a = Math.max(1, Math.min(ltTop(), Math.floor(o) - (t.boss ? 0 : 1))),
    n = LT_POOL[a] || LT_POOL[a - 1] || LT_POOL[1],
    s = ltRnd(t.id + "|" + a),
    c = [],
    l = ["melee", "ranged", "magic"].sort(() => s() - 0.5),
    r = t.boss ? 4 : 3,
    i = new Set();
  for (let e = 0; e < 3 * r && c.length < r; e++) {
    const o = n[l[e % 3]].filter((t) => !i.has(t));
    if (!o.length) continue;
    const a = o[Math.floor(s() * o.length)];
    (i.add(a), c.push([a, t.boss ? 0.004 : 0.001, 1, 1]));
  }
  const d = T2METAL[a],
    m = MT_METALS.indexOf(d),
    f = ["pickaxe", "hatchet", "rod"][Math.floor(3 * s())],
    h = ITEMS[`mt_${f}_${m}`] ? `mt_${f}_${m}` : ITEMS[`mt_pickaxe_${m}`] ? `mt_pickaxe_${m}` : null;
  h && c.push([h, t.boss ? 0.01 : 1 / 400, 1, 1]);
  for (const t of c) t._gl = 1;
  return c;
}
function ltApply(t) {
  if (!ltOk(t) || !t.drops) return;
  const e = mTier(t).toFixed(2) + "|" + ltTop();
  (t._glk === e && t.drops.some((t) => t._gl)) || ((t.drops = t.drops.filter((t) => !t._gl).concat(ltRows(t))), (t._glk = e));
}
function ltAll() {
  for (const t of MONSTERS)
    try {
      ltApply(t);
    } catch (t) {}
}
function ltNames() {
  for (const t of MONSTERS) {
    t.name0 ||= t.name;
    const e = t.tierV || 0;
    t.name = e > 0 ? `${t.name0} +${e}` : t.name0;
  }
}
applyBossScale = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      (ltAll(), ltNames());
    } catch (t) {}
    return e;
  })(applyBossScale);
{
  const t = document.createElement("style");
  ((t.textContent = ".mtier{display:none}"), document.head.appendChild(t));
}
for (const t of MONSTERS) {
  const e = LT_BASE_T(t);
  if (e <= 5 || t._hpFlat) continue;
  const o = Math.max(0.3, Math.pow(0.74, e - 5));
  ((t.hp = Math.max(1, Math.round(t.hp * o))), t.b0 && (t.b0.hp = Math.max(1, Math.round(t.b0.hp * o))), (t._hpFlat = o));
}
const MT_TINT = [
  "#8a4f2a",
  "#5e6b36",
  "#4f4a5e",
  "#c8b89a",
  "#7d8a5a",
  "#7a6650",
  "#b8b0a0",
  "#a03a1e",
  "#2f6b4a",
  "#3a2a5a",
  "#e8d8a0",
  "#8a7040",
  "#6a9ad8",
  "#9a8a70",
  "#e8b84a",
  "#c8d8f8",
  "#4a2a6a",
  "#d8784a",
];
for (const t of MT_ITEMS) {
  t.tint = MT_TINT[t.mtMetal] || t.tint;
  try {
    delete _iconCache[t.id];
  } catch (t) {}
}
function monSetV(t, e) {
  if (((S.monTier ||= {}), S.combat.fighting && S.combat.mon === t))
    try {
      retreat();
    } catch (t) {}
  (e === tcount() ? delete S.monTier[t] : (S.monTier[t] = e), applyBossScale(), recalc());
}
((itemIcon = ((t) =>
  function (e) {
    let o = t(e);
    const a = ITEMS[e];
    return (
      a?.mtOf &&
        !a.gtSkill &&
        "string" == typeof o &&
        o.startsWith("<svg") &&
        !o.includes("data-mt") &&
        (o = o.replace(
          /<\/svg>$/,
          '<g data-mt="1"><circle cx="26" cy="26" r="5.6" fill="#2a1410" stroke="#000" stroke-width="1"/><path d="M23.2 25.4 a2.8 2.8 0 0 1 5.6 0 v1.6 h-1 v1.4 h-3.6 v-1.4 h-1 z" fill="#ece0c4"/><circle cx="24.9" cy="25.6" r=".75" fill="#2a1410"/><circle cx="27.1" cy="25.6" r=".75" fill="#2a1410"/></g></svg>',
        )),
      o
    );
  })(itemIcon)),
  ltAll(),
  ltNames(),
  (VIEWS.combat = ((t) =>
    function () {
      let e = t();
      const o = MONSTER_BY_ID?.[S.combat?.mon];
      if (!o || !tcount()) return e;
      const a = monTier(o),
        n = tcount() + 1,
        s = Array.from(
          { length: n },
          (t, e) =>
            `<button class="chip mv-chip ${e === a ? "on" : ""}" data-act="mon-v" data-id="${o.id}" data-v="${e}">${o.name0 || o.name}${e ? " +" + e : ""}</button>`,
        ).join("");
      return e.replace(/(<div class="fight-btns">)/, `<div class="mv-row"><small class="muted">⇄ Version:</small>${s}</div>$1`);
    })(VIEWS.combat)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="mon-v"],[data-act="mon-gov"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const o = e.dataset.id,
        a = +e.dataset.v;
      MONSTER_BY_ID[o] && (monSetV(o, a), "mon-gov" === e.dataset.act ? monGo(o) : ((UI.force = !0), render()));
    },
    !0,
  ),
  (gearSources = ((t) =>
    function (e) {
      const o = t(e).filter((t) => !t.includes('class="src-mon"')),
        a = String(e).replace(/__q\d$/, ""),
        n = tcount(),
        s = [];
      for (const t of MONSTERS)
        if (!t.season)
          if (ltOk(t))
            for (let e = 0; e <= n; e++) {
              const o = ltRows(t, e).find((t) => t[0] === a);
              o && s.push([t, e, o[1]]);
            }
          else {
            const e = (t.drops || []).find((t) => t[0] === a);
            e && s.push([t, monTier(t), e[1]]);
          }
      s.sort((t, e) => t[0].lvl - e[0].lvl || t[1] - e[1]);
      for (const [t, e, a] of s.slice(0, 8))
        o.push(
          `<div class="src-mon">${t.icon || "⚔️"} <b>${t.name0 || t.name}${e ? " +" + e : ""}</b> <small class="muted">lv ${t.lvl} · ${a >= 1 ? "always" : "1/" + Math.round(1 / a)} · ${"function" == typeof monWhere2 ? monWhere2(t) : ""}</small> <button class="btn small" data-act="mon-gov" data-id="${t.id}" data-v="${e}">Go</button></div>`,
        );
      return (
        n &&
          s.some((t) => t[1] < n) &&
          o.push(
            '<small class="muted">A monster\'s base version and its +1, +2 … versions drop different loot: pick the version under its Fight button (⇄ Version).</small>',
          ),
        o
      );
    })(gearSources)));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".mv-row{display:flex;gap:5px;align-items:center;justify-content:center;flex-wrap:wrap;margin:4px 0 6px}.mv-chip{padding:3px 9px!important;font-size:.74rem!important}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zo.js
