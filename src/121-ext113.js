"use strict";
const RETIRED_SK = new Set(["sailing", "archaeology"]),
  RETIRED_ST = new Set(["harbour", "dig", "restore"]),
  RETIRED_ITEMS = new Set();
{
  const e = new Set(["leviathan_scale", "star_coral"]),
    t = new Set(),
    o = new Set(),
    r = new Set();
  for (const e in ACTIONS) {
    const s = ACTIONS[e],
      a = RETIRED_ST.has(s.st);
    for (const e in s.out || {}) (a ? o : t).add(e);
    for (const e in s.inp || {}) (a ? o : r).add(e);
  }
  for (const s of o) t.has(s) || r.has(s) || e.has(s) || RETIRED_ITEMS.add(s);
  for (const t in ITEMS) {
    const o = ITEMS[t];
    e.has(t) || (("mattock" === o.slot || /_mattock$|crowbar/.test(t) || "arch" === o.cat) && RETIRED_ITEMS.add(t));
  }
  try {
    for (const e of ["excavator", "corsair"]) for (const t of ["helm", "top", "legs", "boots"]) RETIRED_ITEMS.add(`${e}_${t}`);
  } catch (e) {}
  for (const e of [...RETIRED_ITEMS]) ITEMS[e] || RETIRED_ITEMS.delete(e);
}
for (const e of RETIRED_SK) {
  const t = SKILL_ORDER.indexOf(e);
  t >= 0 && SKILL_ORDER.splice(t, 1);
}
for (const e of RETIRED_ST) {
  const t = STATION_ORDER.indexOf(e);
  t >= 0 && STATION_ORDER.splice(t, 1);
}
for (const e of RETIRED_SK) delete SKILL_STATIONS[e];
for (const e of Object.keys(ACTIONS)) RETIRED_ST.has(ACTIONS[e].st) && delete ACTIONS[e];
for (const e of RETIRED_ST) STATION_ACTIONS[e] = [];
{
  const e = TOOL_SLOTS.indexOf("mattock");
  e >= 0 && TOOL_SLOTS.splice(e, 1);
}
for (const e of MONSTERS) e.drops && (e.drops = e.drops.filter((e) => !RETIRED_ITEMS.has(e[0])));
try {
  for (const e in SHOP) Array.isArray(SHOP[e]) && (SHOP[e] = SHOP[e].filter((e) => !RETIRED_ITEMS.has(e.id)));
} catch (e) {}
for (const e of RETIRED_ITEMS) delete SOURCES[e];
for (let e = CLOG.length - 1; e >= 0; e--) {
  const t = CLOG[e];
  (Array.isArray(t.items) && (t.items = t.items.filter((e) => !RETIRED_ITEMS.has(e))),
    ("sailing" === t.id || /salvag|archaeolog/i.test(t.name || "") || (Array.isArray(t.items) && !t.items.length)) && CLOG.splice(e, 1));
}
{
  const e = BANK_GROUPS.findIndex((e) => "arch" === e[0]);
  e >= 0 && BANK_GROUPS.splice(e, 1);
}
for (let e = CH_TPL.length - 1; e >= 0; e--) (RETIRED_SK.has(CH_TPL[e].sk) || RETIRED_ST.has(CH_TPL[e].key)) && CH_TPL.splice(e, 1);
for (let e = UPGRADES.length - 1; e >= 0; e--) {
  const t = UPGRADES[e];
  (/archaeolog|salvag|sailing|voyage/i.test(t.desc || "") ||
    (t.req && RETIRED_ST.has(t.req.workers)) ||
    (t.eff && RETIRED_ST.has(t.eff.st)) ||
    Object.keys(t.items || {}).some((e) => RETIRED_ITEMS.has(e))) &&
    UPGRADES.splice(e, 1);
}
for (let e = ACHIEVEMENTS.length - 1; e >= 0; e--)
  /_(sailing|archaeology)$|voyage|salvag|museum/i.test(
    ACHIEVEMENTS[e].id + " " + (ACHIEVEMENTS[e].name || "") + " " + (ACHIEVEMENTS[e].desc || ""),
  ) && ACHIEVEMENTS.splice(e, 1);
try {
  for (const e of ["excavator", "corsair"]) delete OUTFITS[e];
} catch (e) {}
try {
  for (const e in PETS) RETIRED_ST.has(PETS[e].st) && delete PETS[e];
} catch (e) {}
for (const e of RETIRED_ITEMS) delete ITEMS[e];
museumBuff = function () {
  return 1;
};
try {
  voyTick = function () {};
} catch (e) {}
function retireSave() {
  if (S?.bank) {
    for (const e of RETIRED_ITEMS) (delete S.bank[e], S.locked && delete S.locked[e]);
    for (const e in S.equip || {}) (RETIRED_ITEMS.has(S.equip[e]) || "mattock" === e) && (S.equip[e] = null);
    for (const e of RETIRED_ST) (S.workers && delete S.workers[e], S.target && delete S.target[e], S.paused && delete S.paused[e]);
    ((S.voy = []), (S.museum = {}), S.house?.shrines && (S.house.shrines = {}));
    for (const e of RETIRED_SK) S.rank && delete S.rank[e];
    RETIRED_SK.has(UI.skill) && (UI.skill = "mining");
  }
}
load = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      (retireSave(), recalc());
    } catch (e) {
      console.warn(e);
    }
    return t;
  })(load);
try {
  (retireSave(), applyStars(), recalc());
} catch (e) {
  console.warn(e);
}
try {
  const e = MONSTERS.find((e) => /Abyssal Leviathan/.test(e.name));
  e &&
    ITEMS.star_coral &&
    ((e.drops ||= []),
    e.drops.some((e) => "star_coral" === e[0]) || e.drops.push(["star_coral", 1 / 6, 1, 3]),
    (SOURCES.star_coral = [`${e.name} (1/6)`]));
} catch (e) {}
rebrand = ((e) =>
  function (t) {
    return "string" == typeof (t = e(t))
      ? t
          .replace(/,? ?(Salvaging|Sailing) & /g, " & ")
          .replace(/, (Hunter) & Sailing/g, " & $1")
          .replace(/Sailing speed/g, "speed")
      : t;
  })(rebrand);
try {
  syncGadgetCost = function () {};
} catch (e) {}
try {
  for (const e of ["excavator", "corsair"]) delete NEW_OUTFITS[e];
} catch (e) {}
try {
  skillsWithOutfit = ((e) =>
    function () {
      return e().filter((e) => !RETIRED_SK.has(e));
    })(skillsWithOutfit);
} catch (e) {}
for (const e of ["archaeology_cape", "sailing_cape"]) ITEMS[e] && (RETIRED_ITEMS.add(e), delete ITEMS[e], delete SOURCES[e]);
for (let e = ACHIEVEMENTS.length - 1; e >= 0; e--) {
  const t = ACHIEVEMENTS[e],
    o = `${t.id} ${t.name || ""} ${"string" == typeof t.desc ? t.desc : ""}`;
  /sailing|archaeolog|salvag|seafarer|voyage|museum|crowbar/i.test(o) && ACHIEVEMENTS.splice(e, 1);
}
try {
  retireSave();
} catch (e) {}
rebrand = ((e) =>
  function (t) {
    return "string" != typeof (t = e(t))
      ? t
      : t
          .replace(/Pickaxes, hatchets, harpoons and crowbars/g, "Pickaxes, hatchets and harpoons")
          .replace(/, artifacts &amp; food|, artifacts & food/g, " & food")
          .replace(/ and museum bonuses are kept/g, " are kept")
          .replace(/, the museum, your ship and the Pantheon/g, " and the Pantheon")
          .replace(/museum, /g, "");
  })(rebrand);
for (const e of ["bank", "character"])
  VIEWS[e] &&
    (VIEWS[e] = ((e) =>
      function () {
        return e().replace(/<button class="eq-slot[^"]*"[^>]*data-slot="mattock"[^>]*>[\s\S]*?<\/button>/g, "");
      })(VIEWS[e]));
for (const e of RETIRED_ST) delete STATIONS[e];
for (const e in SOURCES)
  Array.isArray(SOURCES[e]) && (SOURCES[e] = SOURCES[e].filter((e) => !/sailing|voyage|salvag|archaeolog|harbour|museum|crowbar/i.test(e)));
try {
  for (const e in SHOP) Array.isArray(SHOP[e]) && (SHOP[e] = SHOP[e].filter((e) => ITEMS[e.id] && !RETIRED_ITEMS.has(e.id)));
} catch (e) {}
for (const e of MONSTERS)
  e.drops && (e.drops = e.drops.filter((e) => "string" != typeof e[0] || ITEMS[e[0]] || /^__/.test(e[0]) || !RETIRED_ITEMS.has(e[0])));
try {
  for (let e = GE_ITEMS.length - 1; e >= 0; e--) ITEMS[GE_ITEMS[e]] || (GE_SET.delete(GE_ITEMS[e]), GE_ITEMS.splice(e, 1));
} catch (e) {}
try {
  geStep = ((e) =>
    function () {
      for (let e = GE_ITEMS.length - 1; e >= 0; e--) ITEMS[GE_ITEMS[e]] || GE_ITEMS.splice(e, 1);
      return e.apply(this, arguments);
    })(geStep);
} catch (e) {}
try {
  for (const e of Object.values(ACTIONS))
    e.thieve?.loot && (e.thieve.loot = e.thieve.loot.filter(([e]) => "seedtable" === e || "gemtable" === e || ITEMS[e]));
} catch (e) {}
try {
  for (const e in STATION_ACTIONS) {
    const t = STATION_ACTIONS[e];
    for (let e = t.length - 1; e >= 0; e--) {
      const o = t[e];
      o.out && Object.keys(o.out).some((e) => !ITEMS[e]) && (t.splice(e, 1), delete ACTIONS[o.id]);
    }
  }
  for (const e in S?.target || {}) ACTIONS[S.target[e]] || (S.target[e] = STATION_ACTIONS[e]?.[0]?.id);
} catch (e) {}
//# sourceURL=ext113.js
