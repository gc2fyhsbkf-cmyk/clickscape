"use strict";
const GRADES = [
    "Rusty",
    "Used",
    "Slightly Worn",
    "Decent",
    "Pretty Good",
    "Great",
    "Excellent",
    "Pristine",
    "Artisan",
    "Epic",
    "Supreme",
    "Mythic",
    "Holy",
    "Ascendant",
    "Celestial",
    "Eternal",
    "Godly",
    "Primordial",
  ],
  TOOLS2 = [
    ["hammer", "smithing", "Smith's Hammer", ["furnace", "anvil"], "🔨"],
    ["pan", "cooking", "Frying Pan", ["range"], "🍳"],
    ["hoe", "farming", "Hoe", ["field", "pasture"], "🌱"],
    ["stopwatch", "rooftop", "Stopwatch", ["rooftop_course"], "⏱️"],
    ["pestle", "brewing", "Pestle & Mortar", ["herb"], "⚗️"],
    ["lockpick", "thieving", "Lockpicks", ["thieve"], "🗝️"],
    ["needle", "crafting", "Sewing Kit", ["craft"], "🧵"],
    ["knife", "fletching", "Whittling Knife", ["fletch"], "🔪"],
    ["binoculars", "hunter", "Binoculars", ["hunt"], "🔭"],
    ["chisel", "spellcraft", "Chisel", ["runealtar"], "🪨"],
    ["saw", "construction", "Saw", ["sawmill", "workbench"], "🪚"],
    ["crucible", "darkmagic", "Crucible", ["fire"], "⚗️"],
  ],
  NEW_TOOL = new Set(TOOLS2.map((t) => t[0])),
  GT_ITEMS = [];
{
  const t = 'stroke="#000" stroke-width="1.2" stroke-linejoin="round"',
    e = "#7a4a22",
    o = "#5a3418",
    ln = (t, e, o) =>
      `<path d="${t}" stroke="#000" stroke-width="${e + 1.6}" stroke-linecap="round" fill="none"/><path d="${t}" stroke="${o}" stroke-width="${e}" stroke-linecap="round" fill="none"/>`;
  Object.assign(SHAPES, {
    hammer: (o) =>
      `${ln("M8 28 L20 12", 3, e)}<path d="M13 7 L24 4 L28 12 L17 15 Z" fill="${o}" ${t}/><path d="M15 9 L25 6" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>`,
    pan: (e) =>
      `${ln("M19 18 L29 28", 3, o)}<ellipse cx="13" cy="13" rx="10" ry="10" fill="${e}" ${t}/><ellipse cx="13" cy="13" rx="7" ry="7" fill="#000" fill-opacity=".28"/><path d="M8 9 Q10 7 13 7" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`,
    hoe: (o) => `${ln("M6 29 L24 7", 2.6, e)}<path d="M20 4 L30 9 L27 13 L22 9 Z" fill="${o}" ${t}/>`,
    stopwatch: (e) =>
      `<rect x="14" y="2.5" width="4" height="4" rx="1" fill="${e}" ${t}/><circle cx="16" cy="18" r="11" fill="${e}" ${t}/><circle cx="16" cy="18" r="8.4" fill="#f4ecd8" ${t}/><path d="M16 18 L16 12 M16 18 L20 20" stroke="#222" stroke-width="1.6" stroke-linecap="round"/>`,
    pestle: (e) =>
      `${ln("M17 18 L27 5", 3, "#d8d0c0")}<path d="M4 17 L28 17 Q27 29 16 29 Q5 29 4 17 Z" fill="${e}" ${t}/><path d="M7 20 Q16 23 25 20" stroke="#fff" stroke-opacity=".3" stroke-width="1" fill="none"/>`,
    lockpick: (t) =>
      `<circle cx="9" cy="9" r="6" fill="none" stroke="#000" stroke-width="4"/><circle cx="9" cy="9" r="6" fill="none" stroke="${t}" stroke-width="2.4"/>${ln("M13 13 L27 27", 1.8, t)}${ln("M12 16 L24 28 L27 25", 1.4, t)}`,
    needle: (o) =>
      `<rect x="5" y="10" width="13" height="16" rx="2" fill="#c84a4a" ${t}/><rect x="3.5" y="8" width="16" height="3.5" rx="1" fill="${e}" ${t}/><rect x="3.5" y="25" width="16" height="3.5" rx="1" fill="${e}" ${t}/><path d="M5 14 L18 14 M5 18 L18 18 M5 22 L18 22" stroke="#000" stroke-opacity=".25"/>${ln("M22 29 L29 4", 1.4, o)}<ellipse cx="28.4" cy="6.5" rx="1" ry="2" fill="#000" fill-opacity=".6" transform="rotate(16 28.4 6.5)"/>`,
    knife: (e) => `<path d="M5 27 L19 13 L28 4 Q29 10 21 17 L11 27 Z" fill="${e}" ${t}/>${ln("M4 28 L10 22", 4, o)}`,
    binoculars: (e) =>
      `<rect x="3" y="9" width="11" height="18" rx="4" fill="${e}" ${t}/><rect x="18" y="9" width="11" height="18" rx="4" fill="${e}" ${t}/><rect x="13" y="13" width="6" height="6" fill="${e}" ${t}/><ellipse cx="8.5" cy="25" rx="4" ry="2" fill="#6ab0e8" ${t}/><ellipse cx="23.5" cy="25" rx="4" ry="2" fill="#6ab0e8" ${t}/>`,
    chisel: (o) => `${ln("M6 29 L14 19", 4.5, e)}<path d="M13 17 L25 5 L29 7 L27 11 L15 21 Z" fill="${o}" ${t}/>`,
    crucible: (e) =>
      `<path d="M5 9 L27 9 L24 26 Q16 30 8 26 Z" fill="${e}" ${t}/><ellipse cx="16" cy="9" rx="11" ry="3" fill="#b04ae0" ${t}/><path d="M10 5 Q12 2 14 5 M18 4 Q20 1 22 4" stroke="#c88aff" stroke-width="1.4" fill="none"/><path d="M9 14 L23 14" stroke="#fff" stroke-opacity=".3"/>`,
    saw: (e) =>
      `<path d="M4 10 L26 6 L28 14 L6 22 Z" fill="${e}" ${t}/><path d="M6 22 L7.5 24.5 L9.5 21.2 L11 23.7 L13 20.4 L14.5 22.9 L16.5 19.6 L18 22.1 L20 18.8 L21.5 21.3 L23.5 18 L25 20.5 L28 14" fill="${e}" ${t}/><path d="M25 3 L31 4 L30 16 L25 15 Z" fill="${o}" ${t}/>`,
  });
}
TOOLS2.forEach(([t, e, o, , i]) => {
  MT_METALS.forEach((i, l) => {
    const n = ITEMS[`${i}_pickaxe`];
    if (!n || !GRADES[l]) return;
    const r = `gt_${t}_${l}`;
    ((ITEMS[r] = {
      id: r,
      name: `${GRADES[l]} ${o}`,
      value: Math.round(1.2 * (n.value || 1)),
      cat: "tool",
      kind: t,
      slot: t,
      tint: 0 === l ? "#8a4f2a" : n.tint,
      tier: n.tier,
      mult: n.mult,
      req: { [e]: 1 },
      _req: { [e]: 1 },
      mtOf: n.id,
      mtMetal: l,
      gtSkill: e,
      gtGrade: l,
      desc: `${SKILLS[e]?.name || e} tool, grade ${l + 1}: ${GRADES[l]}. Grades in order: ${GRADES.slice(0, 13).join(" → ")}.`,
    }),
      (ITEM_ORDER[r] = 1e5 * (20 + TOOLS2.findIndex((e) => e[0] === t)) - 1e7 + 20 * l));
    try {
      DROP_ONLY.add(r);
    } catch (t) {}
    GT_ITEMS.push(ITEMS[r]);
  });
});
for (const [t, , , e] of TOOLS2) for (const o of e) STATIONS[o] && !STATIONS[o].tool && (STATIONS[o].tool = t);
toolMult = ((t) =>
  function (e) {
    const o = STATIONS[e]?.tool;
    return o && NEW_TOOL.has(o) && !ITEMS[S.equip?.[o]] ? 0.5 : t.apply(this, arguments);
  })(toolMult);
for (const [t] of TOOLS2) TOOL_LADDER[t] = GT_ITEMS.filter((e) => e.slot === t).sort((t, e) => t.mult - e.mult);
for (const [t, e] of TOOLS2) TOOL_SLOT_OF[e] = t;
TOOLS2.forEach(([t], e) => {
  SLOT_RANK[t] = 16 + e;
});
{
  const t = [];
  for (const e of [2, 5, 8, 11, 14, 17]) {
    const o = MT_METALS[e],
      i = ACTIONS[`a_${o}_pickaxe`];
    if (i)
      for (const l of ["pan", "hoe", "saw"]) {
        const n = `gt_${l}_${e}`;
        if (!ITEMS[n]) continue;
        const r = `a_${o}_${l}gt`;
        if (ACTIONS[r]) continue;
        const a = { ...i, id: r, name: ITEMS[n].name, out: { [n]: 1 } };
        (delete a.retired, (ACTIONS[r] = a));
        const s = STATION_ACTIONS[i.st],
          c = s.indexOf(i);
        (s.splice(c + 1, 0, a), t.push(a));
        try {
          (SOURCES[n] ||= []).push(`Anvil: ${ITEMS[n].name}`);
        } catch (t) {}
      }
  }
}
((refKit = function (t, e) {
  const o = t + "|" + e + "|" + tcount();
  if (REFK[o]) return REFK[o];
  if (REFK_BUSY) return 0;
  if ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on) return 0;
  const i = S,
    l = OFF;
  let n = 0,
    r = {};
  ((REFK_BUSY = !0), (OFF = !0));
  const a = {};
  for (const t in KT) a[t] = KT[t].slice();
  const s = PACE_KEY;
  try {
    ((S = newState({})),
      (S.rank ||= {}),
      (S.upgrades ||= {}),
      (S.workers ||= {}),
      (S.equip ||= {}),
      i.trans?.count && (S.trans = { count: i.trans.count, shards: 0, perks: {} }),
      (S.rank[t] = e));
    for (const t of SKILL_ORDER) S.xp[t] = xpT(t)[99];
    (refreshLevels(), applyCaps(), applyStars());
    for (const o of UPGRADES)
      (!o.req?.skill || o.req.skill === t) && "guild_mastery5" !== o.id && o.cost <= REFK_BUDGET(e) && (S.upgrades[o.id] = 1);
    for (const o of SKILL_STATIONS[t] || []) {
      S.workers[o] = workerCap(o);
      const t = STATIONS[o].tool;
      if (!t) continue;
      const i = Object.values(ITEMS)
          .filter((o) => o.slot === t && !o.cosmetic && !o.id.includes("__q") && itemStar(o) <= e)
          .sort((t, e) => (e.mult || 0) - (t.mult || 0)),
        l = (NEW_TOOL.has(t) && i[1]) || i[0];
      l && (S.equip[t] = l.id);
    }
    (recalc(), (r = {}));
    for (const e of SKILL_STATIONS[t] || []) r[e] = M.rate?.[e] || 0;
    n = Math.max(1, ...Object.values(r));
  } catch (t) {
    (console.warn("refKit", t), (n = 0));
  } finally {
    ((S = i), (OFF = l));
    for (const t in a) KT[t] = a[t];
    PACE_KEY = s;
    try {
      (refreshLevels(), applyCaps(), applyStars(), recalc());
    } catch (t) {}
    REFK_BUSY = !1;
  }
  return (n > 0 && ((REFK[o] = n), (REFK_ST[o] = r)), n || 1);
}),
  (newState = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        if (e?.equip) for (const [t] of TOOLS2) t in e.equip || (e.equip[t] = `gt_${t}_0`);
      } catch (t) {}
      return e;
    })(newState)),
  (ltRows = ((t) =>
    function (e, o) {
      const i = t.apply(this, arguments),
        l = i.findIndex((t) => /^mt_/.test(t[0]));
      if (l < 0) return i;
      const n = +i[l][0].split("_").pop(),
        r = ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0])];
      let a = 0;
      for (const t of e.id) a = (31 * a + t.charCodeAt(0)) >>> 0;
      const s = r[a % r.length],
        c = r[(a >>> 7) % r.length] === s ? r[((a % r.length) + 5) % r.length] : r[(a >>> 7) % r.length],
        idOf = (t) => (ITEMS[`mt_${t}_${n}`] ? `mt_${t}_${n}` : ITEMS[`gt_${t}_${n}`] ? `gt_${t}_${n}` : null),
        p = i[l][1],
        f = i.filter((t, e) => e !== l);
      for (const t of [s, c]) {
        const e = idOf(t);
        if (e) {
          const t = [e, p, 1, 1];
          ((t._gl = 1), f.push(t));
        }
      }
      return f;
    })(ltRows)));
for (const t of MONSTERS) t._glk = null;
VIEWS.bank = ((t) =>
  function () {
    let e = t();
    try {
      const t = ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0]), "symbol"],
        o = Object.fromEntries([["pickaxe", "⛏️"], ["hatchet", "🪓"], ["rod", "🎣"], ...TOOLS2.map((t) => [t[0], t[4]]), ["symbol", "🌙"]]),
        cell = (t) => {
          const e = S.equip[t];
          return `<button class="cslot tb-cell ${e ? "" : "empty"}" data-act="${e ? "item-eq" : ""}" data-slot="${t}" title="${e ? ITEMS[e].name : "No " + t}">${e ? itemIcon(e) : `<span class="emo ph">${o[t]}</span>`}</button>`;
        };
      if (
        ((e = e.replace(
          /<div class="bank-tools">[\s\S]*?<\/button><\/div>/,
          `<div class="bank-tools belt"><small class="muted belt-h">🧰 Tools</small>${t.map(cell).join("")}</div>`,
        )),
        e.includes("eq-strip"))
      ) {
        const o = document.createElement("template");
        o.innerHTML = e;
        const i = o.content.querySelector(".eq-strip");
        i &&
          !i.querySelector(".eq-tools") &&
          (i.insertAdjacentHTML(
            "beforeend",
            `<span class="eq-tools">${t
              .filter((t) => S.equip[t])
              .map((t) => `<span title="${ITEMS[S.equip[t]].name}">${itemIcon(S.equip[t])}</span>`)
              .join("")}</span>`,
          ),
          (e = o.innerHTML));
      }
    } catch (t) {}
    return e;
  })(VIEWS.bank);
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.bank-stage .doll-wrap{min-height:260px!important}.bank-stage .doll-wrap svg{max-height:320px!important;width:100%}\n.bank-tools.belt{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:360px;margin:2px auto 8px}.bank-tools.belt .belt-h{grid-column:1/-1;text-align:center}\n.bank-tools.belt .cslot{width:auto!important;min-height:40px;padding:3px}.bank-tools.belt .cslot .ico{width:30px;height:30px}\n.eq-mini{width:58px!important;height:78px!important}.eq-mini svg{width:100%!important;height:100%!important}.eq-tools{display:flex;flex-wrap:wrap;gap:2px;flex-basis:100%;margin-top:3px;padding-left:62px}.eq-tools .ico{width:20px;height:20px}"),
    document.head.appendChild(t));
}
((VIEWS.skill = ((t) =>
  function () {
    let e = t();
    try {
      const t = STATIONS[UI.curStation]?.tool;
      t &&
        NEW_TOOL.has(t) &&
        (e = e
          .replace(
            /Buy better ones in the Shop|Forge better ones at the Anvil or buy[^<·]*/,
            "Better grades: monsters, rare finds while skilling, some from the Anvil",
          )
          .replace(
            /No ([a-z]+) equipped!<\/b><div class="muted">Tool power ×0\.25/,
            'No $1 equipped!</b><div class="muted">Tool power ×0.5 (half a Rusty one)',
          ));
    } catch (t) {}
    return e;
  })(VIEWS.skill)),
  (gearBoot = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        if (S?.lifetime && !S.lifetime.gtStart) {
          S.lifetime.gtStart = 1;
          if (SKILL_ORDER.every((t) => !(S.xp?.[t] > ("health" === t ? xpT("health")[10] : 0))))
            for (const [t] of TOOLS2) S.equip[t] || (S.equip[t] = `gt_${t}_0`);
          recalc();
        }
      } catch (t) {}
      return e;
    })(gearBoot)));
//# sourceURL=ext142zp.js
