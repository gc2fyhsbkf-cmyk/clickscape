"use strict";
const remapId = (e) => ("string" == typeof e && F3_MAP[e]) || e;
((add = ((e) =>
  function (t, n) {
    return e.call(this, remapId(t), n);
  })(add)),
  (pickWeighted = ((e) =>
    function () {
      return remapId(e.apply(this, arguments));
    })(pickWeighted)));
try {
  for (const e in CLUE_COMMON) CLUE_COMMON[e] = f3Loot(CLUE_COMMON[e]);
  for (const e in CLUE_UNIQUES) CLUE_UNIQUES[e] = CLUE_UNIQUES[e].map(remapId);
} catch (e) {}
logItem = ((e) =>
  function (t, n) {
    return e.call(this, remapId(t), n);
  })(logItem);
const GEAR_LADDER = [
    "bronze",
    "iron",
    "steel",
    "gold",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "dusksteel",
    "dragon",
    "primal",
    "void",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ],
  GEAR_BANDS = [12, 24, 35, 55, 75, 90, 105, 140, 200, 260, 330, 420, 600, 900, 1300, 1800, 2500, 3500, 1 / 0],
  GEAR_KINDS = [
    "full_helm",
    "platebody",
    "platelegs",
    "kiteshield",
    "scimitar",
    "dagger",
    "sabatons",
    "gauntlets",
    "pickaxe",
    "hatchet",
    "harpoon",
  ],
  ARMOUR_KINDS = ["full_helm", "platelegs", "scimitar", "kiteshield", "dagger", "platebody", "sabatons", "gauntlets"],
  gearTierFor = (e) => GEAR_BANDS.findIndex((t) => e <= t),
  gearParse = (e) => {
    for (const t of GEAR_LADDER)
      if (e.startsWith(t + "_")) {
        const n = e.slice(t.length + 1);
        if (GEAR_KINDS.includes(n)) return [GEAR_LADDER.indexOf(t), n];
      }
    return null;
  },
  gearId = (e, t) => {
    for (let n = Math.min(e, GEAR_LADDER.length - 1); n >= 0; n--) {
      const e = `${GEAR_LADDER[n]}_${t}`;
      if (ITEMS[e]) return e;
    }
    return null;
  },
  GEAR_RATE = { platebody: 1 / 96, platelegs: 1 / 96, kiteshield: 1 / 80 };
function gearRedo() {
  const band = (e) => REGIONS.find((t) => t.band && "overworld" === e.area && e.lvl >= t.band[0] && e.lvl <= t.band[1]),
    merge = (e) => {
      const t = new Map();
      for (const n of e) {
        const e = n[0];
        t.has(e) && n[1] < 1 ? (t.get(e)[1] = Math.min(1, t.get(e)[1] + n[1])) : t.has(e) || t.set(e, [...n]);
      }
      return [...t.values()];
    };
  for (const e of MONSTERS) {
    if (!e.drops || "event" === e.area) continue;
    const t = gearTierFor(e.lvl || 1);
    e.drops = merge(
      e.drops.map((e) => {
        const n = gearParse(e[0]);
        if (!n) return e;
        const r = gearId(t, n[1]);
        return r ? [r, ...e.slice(1)] : e;
      }),
    );
  }
  for (const e of REGIONS) {
    if (!e.band) continue;
    const t = MONSTERS.filter((t) => band(t) === e && t.drops).sort((e, t) => e.lvl - t.lvl);
    let n = 0;
    for (const e of t) {
      const t = gearTierFor(e.lvl);
      if (e.champBoost) {
        const n = Math.min(GEAR_LADDER.length - 1, t + 1);
        e.drops = e.drops.filter((e) => {
          const t = gearParse(e[0]);
          return !t || !ARMOUR_KINDS.includes(t[1]);
        });
        for (const t of ["full_helm", "platebody", "platelegs", "kiteshield", "scimitar"]) {
          const r = gearId(n, t);
          r &&
            gearParse(r)[0] === n &&
            e.drops.push([r, "full_helm" === t ? 1 / 40 : "scimitar" === t || "kiteshield" === t ? 0.02 : 1 / 60, 1, 1]);
        }
        continue;
      }
      for (
        let r = e.drops.filter((e) => {
          const t = gearParse(e[0]);
          return t && ARMOUR_KINDS.includes(t[1]);
        }).length;
        r < 2;
        r++
      ) {
        let r = ARMOUR_KINDS[n++ % ARMOUR_KINDS.length],
          l = gearId(t, r),
          s = 0;
        for (; (!l || e.drops.some((e) => e[0] === l)) && s++ < ARMOUR_KINDS.length;)
          ((r = ARMOUR_KINDS[n++ % ARMOUR_KINDS.length]), (l = gearId(t, r)));
        l && !e.drops.some((e) => e[0] === l) && e.drops.push([l, GEAR_RATE[r] || 1 / 64, 1, 1]);
      }
    }
  }
  for (const e of MONSTERS) e.drops && ((e.d0 = e.drops.map((e) => [...e])), (e.tierV = 0));
}
try {
  gearRedo();
} catch (e) {
  console.warn("gearRedo", e);
}
try {
  const e = UPGRADES.find((e) => "bonecrusher" === e.id);
  e && ((e.name = "Bone sack"), (e.desc = "Monsters drop 25% more bones (for Prayer and tributes)"));
} catch (e) {}
try {
  SPB("rest").desc = (e) => `+${15 * e} min offline time`;
} catch (e) {}
offlineHours = ((e) =>
  function () {
    return e() - 0.75 * ("function" == typeof spL ? spL("rest") : 0);
  })(offlineHours);
for (const e in ITEMS) {
  if (!e.endsWith("_defender")) continue;
  const t = ITEMS[e],
    n = e.slice(0, -9),
    r = ITEMS[`${n}_kiteshield`];
  if (
    ((t.name = t.name.replace(/Defender/g, "Bladeshield")),
    t.desc && (t.desc = t.desc.replace(/defender/gi, "bladeshield")),
    r?._req || r?.req)
  ) {
    const e = (r._req || r.req).defence || 1;
    ((t._req = { defence: e, attack: e }), (t.req = { ...t._req }), null != r.tier && (t.tier = r.tier), (t._star = null));
  }
}
try {
  SWEEP.push(
    [/\bDefenders\b/g, "Bladeshields"],
    [/\bDefender\b/g, "Bladeshield"],
    [/\bdefenders\b/g, "bladeshields"],
    [/\bdefender\b/g, "bladeshield"],
  );
} catch (e) {}
try {
  applyStars();
} catch (e) {}
const FOLD_RANGE = 170;
function foldApply(e, t) {
  const n = document.querySelector("main");
  if (!n || !e) return;
  try {
    hdrMeasure(e);
  } catch (e) {}
  const r = e.previousElementSibling,
    l = r ? r.getBoundingClientRect().bottom - n.getBoundingClientRect().top + n.scrollTop : 0,
    s = n.scrollTop - Math.max(0, l - 8),
    i = HDR[t];
  let o;
  if (i.on) n.scrollTop <= 2 ? ((i.on = !1), (o = 0)) : (o = 1);
  else {
    const e = Math.max(0, Math.min(1, s / 170));
    ((o = e * e * (3 - 2 * e)), e >= 1 && (i.on = !0));
  }
  const a = o.toFixed(3);
  (hdrFresh(e, a) || e.style.setProperty("--cp", a), "sk" === t && e.classList.toggle("skh-min", o > 0.98));
  const c = parseFloat(n.style.getPropertyValue("--foldpad")) || 0,
    d = +e.dataset.cpd || 0,
    p = n.scrollHeight - c - (1 - o) * d - n.clientHeight,
    f = Math.max(0, l - 8) + 170 + 6;
  n.style.setProperty("--foldpad", Math.max(0, Math.ceil(f - p)) + "px");
}
((cbhApply = function () {
  cbhRaf = 0;
  const e = document.querySelector(".cb-sticky");
  e ? foldApply(e, "cb") : (HDR.cb.on = !1);
}),
  (skhApply = function () {
    skhRaf = 0;
    const e = document.querySelector(".sk-sticky2");
    if (!e)
      return (
        (HDR.sk.on = !1),
        void (document.querySelector(".cb-sticky") || document.querySelector("main")?.style.setProperty("--foldpad", "0px"))
      );
    foldApply(e, "sk");
  }));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".cb-sticky,.sk-sticky2{margin-bottom:0!important;transition:--cp .12s linear}\nmain::after{content:'';display:block;height:var(--foldpad,0px)}"),
    document.head.appendChild(e));
}
((VIEWS.skills = ((e) =>
  function () {
    const t = e();
    if (t.indexOf("skill-cell") < 0) return t;
    const n = document.createElement("template");
    return (
      (n.innerHTML = t),
      n.content.querySelectorAll(".skill-cell[data-id]").forEach((e) => {
        if (e.querySelector(".sc-badge")) return;
        const t = e.querySelector(".sc-lvl"),
          n = e.querySelector(".sc-icon");
        if (!t || !n) return;
        const r = document.createElement("span");
        ((r.className = "sc-badge"), t.querySelectorAll(".rk, .sc-ready").forEach((e) => r.appendChild(e)), n.after(r));
      }),
      n.innerHTML
    );
  })(VIEWS.skills)),
  (battPaint = ((e) =>
    function () {
      e.apply(this, arguments);
      try {
        "skills" === UI.view &&
          document.querySelectorAll(".skill-cell[data-id] > .batt-ring").forEach((e) => {
            const t = e.parentNode.querySelector(".sc-badge");
            t && t.prepend(e);
          });
      } catch (e) {}
    })(battPaint)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.skill-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n.skill-grid .skill-cell[data-id]{grid-template-columns:34px 18px minmax(0,1fr);min-width:0}\n.skill-grid .skill-cell[data-id] .sc-icon{grid-column:1;grid-row:1}\n.skill-grid .skill-cell[data-id] .sc-badge{grid-column:2;grid-row:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:26px}\n.skill-grid .skill-cell[data-id] .sc-lvl{grid-column:3;grid-row:1;justify-self:end;white-space:nowrap;font-size:.98rem;min-width:0}\n.skill-grid .skill-cell[data-id] .sc-bar,.skill-grid .skill-cell[data-id] .sc-name{grid-column:1/-1}\n.sc-badge .rk{margin:0;white-space:nowrap;vertical-align:baseline;font-size:.7rem;line-height:1}\n.sc-badge .sc-ready{margin:0;font-size:.75rem;line-height:1}\n.sc-badge .batt-ring{position:static;width:11px;height:11px}"),
    document.head.appendChild(e));
}
//# sourceURL=ext142n.js
