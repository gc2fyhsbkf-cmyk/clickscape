"use strict";
doYield = ((e) =>
  function (t, n, o) {
    const r = e.apply(this, arguments);
    if (r > 0 && n?.bonus)
      for (const [e, t, o] of n.bonus) {
        if (!ITEMS[e]) continue;
        const n = t >= 1 ? t : t * (M.luck || 1),
          s = Math.floor(n),
          a = s * r + binom(r, Math.min(1, n - s));
        a && add(e, a * (o || 1));
      }
    return r;
  })(doYield);
const RT_GEM = ["sapphire", "emerald", "ruby", "diamond", "bloodstone", "shadowgem", "shadowgem"],
  rtTier = (e) => +((/_v(\d)$/.exec(e) || [])[1] || 0),
  plainName = (e) => e.replace(/^\p{Extended_Pictographic}️?\s*/u, ""),
  emoOf = (e) => (e.match(/^(\p{Extended_Pictographic}️?\s*)/u) || [""])[0],
  forestLadder = (STATION_ACTIONS.forest || [])
    .filter((e) => !VAR_OF[e.id] && !e.star && Object.keys(e.out || {}).length && !(e.inp && Object.keys(e.inp).length))
    .sort((e, t) => (e._E ?? 0) - (t._E ?? 0));
function rtDesign(e) {
  const t = ACTIONS[VAR_OF[e.id]],
    n = rtTier(e.id);
  if (!t || !n) return;
  const o = t.st,
    r = Object.keys(t.out || {})[0],
    s = r ? t.out[r] : 0,
    a = V_TIER_M[n - 1] || 1,
    c = plainName(t.name),
    i = emoOf(t.name),
    l = RT_GEM[Math.min(RT_GEM.length - 1, t._s || 0)],
    h = !t.inp || !Object.keys(t.inp).length;
  if ("mine" === o && h && r) {
    const o = c.replace(/ (Rock|Ore|Vein)s?$/i, ""),
      h = "coal" === r ? "iron_ore" : "coal",
      u = [
        [`Rich ${c}`, { [r]: 2 * s }, 2, null],
        [`${"coal" === h ? "Coal" : "Ferrous"}-seamed ${c}`, { [r]: s, [h]: s }, 2, null],
        [`Gem-flecked ${c}`, { [r]: 2 * s }, 2, [[l, 0.06, 1]]],
        [`${o} Mother Lode`, { [r]: 3 * s }, 3, null],
      ][n - 1];
    (Object.assign(e, { name: i + u[0], out: u[1], hp: t.hp * u[2], xp: Math.round(t.xp * u[2] * a * 10) / 10 }),
      u[3] ? (e.bonus = u[3]) : delete e.bonus);
  } else if ("forest" === o && h && r) {
    const o = forestLadder.findIndex((e) => e.id === t.id),
      l = o > 0 ? Object.keys(forestLadder[o - 1].out || {})[0] : null,
      h = [
        [`Old ${c}`, { [r]: 2 * s }, 2, null],
        l ? [`Tangled ${c}`, { [r]: s, [l]: s }, 2, null] : [`Tangled ${c}`, { [r]: 2 * s }, 2, [["feather", 0.3, 2]]],
        [`Nesting ${c}`, { [r]: 2 * s }, 2, [["bird_nest", 0.05, 1]]],
        [`Elder ${c}`, { [r]: 3 * s }, 3, null],
      ][n - 1];
    (Object.assign(e, { name: i + h[0], out: h[1], hp: t.hp * h[2], xp: Math.round(t.xp * h[2] * a * 10) / 10 }),
      h[3] ? (e.bonus = h[3]) : delete e.bonus);
  } else if ("hunt" === o && h && r) {
    const o = [
      [`Busy ${c}`, { [r]: 2 * s }, 2, null],
      "feather" === r ? [`Swarming ${c}`, { [r]: 3 * s }, 2, null] : [`Swarming ${c}`, { [r]: s, feather: 5 }, 2, null],
      [`Nesting ${c}`, { [r]: 2 * s }, 2, [["bird_nest", 0.05, 1]]],
      [`Teeming ${c}`, { [r]: 3 * s }, 3, null],
    ][n - 1];
    (Object.assign(e, { name: i + o[0], out: o[1], hp: t.hp * o[2], xp: Math.round(t.xp * o[2] * a * 10) / 10 }),
      o[3] ? (e.bonus = o[3]) : delete e.bonus);
  } else if ("fish" === o && t.spot?.length) {
    const o = t.spot[0][0];
    ((e.bonus =
      [
        null,
        [[o, 0.4, 1]],
        [[o, 0.6, 1]],
        [
          [o, 1, 1],
          ["casket", 0.02, 1],
        ],
      ][n - 1] || void 0),
      e.bonus || delete e.bonus);
  } else if ("thieve" === o && e.thieve) {
    const o = t.thieve?.coins,
      r = [1, 1.5, 2, 2.5][n - 1];
    o && (e.thieve = { ...e.thieve, coins: [Math.round(o[0] * r), Math.round(o[1] * r)] });
    const s = (t.thieve?.loot || []).map((e) => e[0]).find((e) => ITEMS[e]),
      a = !o && s ? [[s, r - 1, 1]] : [];
    ((e.bonus = [null, a, [...a, [l, 0.02, 1]], [...a, [l, 0.04, 1], ["clue_easy", 0.01, 1]]][n - 1] || []),
      e.bonus.length || delete e.bonus);
  }
}
for (const e in VAR_OF)
  if (/_v\d$/.test(e) && ACTIONS[e])
    try {
      rtDesign(ACTIONS[e]);
    } catch (e) {}
for (const e in VARS) {
  const t = ACTIONS[e],
    n = VARS[e].map((e) => ACTIONS[e]).filter(Boolean);
  if (!t || !n.length || "number" != typeof t._L || n.every((e) => e._L > t._L)) continue;
  const r = 99 - t._L;
  if (r < n.length) {
    globalThis.__ladDirty = !0;
    for (const e of n) {
      (delete ACTIONS[e.id], delete VAR_OF[e.id]);
      const t = STATION_ACTIONS[e.st],
        n = t ? t.indexOf(e) : -1;
      n >= 0 && t.splice(n, 1);
    }
    delete VARS[e];
  } else
    n.forEach((e, o) => {
      ((e._L = Math.round(t._L + (r * (o + 1)) / n.length)), e._lock || (e.lvl = e._L));
    });
}
{
  let e = 0;
  for (const t of SKILL_ORDER)
    for (const n of SKILL_STATIONS[t] || []) {
      const t = 99,
        o = (STATION_ACTIONS[n] || []).filter(
          (e) => !(e.star || e.crate || VAR_OF[e.id] || e.variantOf || "number" != typeof e._L || null == e._s || V_EXCL.test(e.id)),
        );
      for (const n of [...new Set(o.map((e) => e._s))]) {
        const r = o.filter((e) => e._s === n);
        if (r.some((e) => VARS[e.id]?.length)) continue;
        const s = o.filter((e) => e._s > n).map((e) => e._L),
          a = n <= SPREAD ? t : s.length ? Math.min(...s) : Math.max(...r.map((e) => e._L)) + 50,
          c = r.filter((e) => a - e._L >= 8).sort((e, t) => t._L - e._L || t.xp / t.hp - e.xp / e.hp)[0];
        if (!c) continue;
        const i = a - c._L;
        V_TIER_M.forEach((t, o) => {
          const r = Math.round(c._L + (i * (o + 1)) / V_TIER_M.length - (V_TIER_M.length, 0)),
            s = mkVariant(c, o, r);
          if (!ACTIONS[s.id]) {
            ((s._s = n), (s._E = c._E), (s._L = r), delete s._lock, A7(s), (VAR_OF[s.id] = c.id), (VARS[c.id] ||= []).push(s.id));
            try {
              rtDesign(s);
            } catch (e) {}
            e++;
          }
        });
      }
    }
  try {
    applyStars();
  } catch (e) {}
  console.log("v10.42 extra rich tiers:", e);
}
const bonusTxt = (e) =>
  (e?.bonus || [])
    .filter(([e]) => ITEMS[e])
    .map(([e, t]) => (t >= 1 ? `+1 ${ITEMS[e].name}` : `${Math.round(100 * t)}% ${ITEMS[e].name}`))
    .join(", ");
vPicker = ((e) =>
  function (t) {
    e(t);
    try {
      document.querySelectorAll("#modal .vp-row").forEach((e, n) => {
        const o = [t, ...(VARS[t] || [])][n],
          r = bonusTxt(ACTIONS[o]);
        r && e.querySelector(".vp-main small")?.insertAdjacentHTML("beforeend", ` · <span class="y">${r}</span>`);
      });
    } catch (e) {}
  })(vPicker);
const heartyOf = (e) => {
  const t = ITEMS[e];
  if (!t?.heal) return null;
  const n = `hearty_${e}`;
  return (
    ITEMS[n] ||
      (item(n, `Hearty ${t.name.replace(/^Cooked /, "")}`, Math.round(1.6 * (t.value || 1)), {
        ...t,
        id: n,
        name: `Hearty ${t.name.replace(/^Cooked /, "")}`,
        heal: Math.round(1.5 * t.heal),
      }),
      FOODS.includes(n) || FOODS.push(n)),
    n
  );
};
for (const e in VAR_OF) {
  const t = ACTIONS[e],
    n = ACTIONS[VAR_OF[e]],
    o = rtTier(e);
  if (!t || !n || !o || t.retired) continue;
  const r = Object.keys(n.inp || {})[0],
    s = Object.keys(n.out || {}).find((e) => "coal" !== e) || Object.keys(n.out || {})[0],
    a = plainName(n.name).replace(/^Cook /, ""),
    c = V_TIER_M[o - 1] || 1;
  if ("range" === n.st && r && s && ITEMS[s]?.heal) {
    n.inp[r];
    const i = n.out[s],
      l = [
        [`Chef's batch: ${a}`, 2, { [s]: 2 * i }],
        [`Portioned ${a}`, 2, { [s]: 3 * i }],
        [`Hearty ${a}`, 3, { [heartyOf(s) || s]: 3 * i }],
        [`Banquet of ${a}`, 4, { [s]: 6 * i }],
      ][o - 1];
    Object.assign(t, {
      name: l[0],
      inp: { ...Object.fromEntries(Object.entries(n.inp).map(([e, t]) => [e, t * l[1]])) },
      out: l[2],
      hp: n.hp * l[1],
      xp: Math.round(n.xp * l[1] * c * 10) / 10,
    });
  } else
    "furnace" === n.st && o >= 2
      ? ((t.name = `Fluxed ${plainName(t.name)}`), (t.fluxed = !0))
      : "fletch" === n.st &&
        o >= 2 &&
        ITEMS.arrow_shaft &&
        !/shafts/.test(n.id) &&
        ((t.bonus = [...(t.bonus || []), ["arrow_shaft", 1, 3 * o]]), (t.name = `${plainName(t.name)} + shafts`));
}
for (const e of [...FOODS]) /^hearty_/.test(e) && !ITEMS[e] && FOODS.splice(FOODS.indexOf(e), 1);
FOODS.sort((e, t) => (ITEMS[t]?.heal || 0) - (ITEMS[e]?.heal || 0));
const fluxChance = () => Math.min(0.5, 0.15 + 0.02 * rankOf("smithing") + 0.001 * (LV.smithing || 0)),
  doseChance = () => Math.min(0.25, 0.05 + 0.02 * rankOf("brewing"));
((doYield = ((e) =>
  function (t, n, o) {
    const r = e.apply(this, arguments);
    if (r > 0 && n) {
      if (n.fluxed && n.inp?.coal) {
        const e = binom(r * n.inp.coal, fluxChance());
        e && add("coal", e);
      }
      if ("herb" === t && n.out)
        for (const [e, t] of Object.entries(n.out))
          if ("potion" === ITEMS[e]?.kind) {
            const n = binom(r, doseChance());
            n && add(e, n * t);
          }
    }
    return r;
  })(doYield)),
  (vPicker = ((e) =>
    function (t) {
      e(t);
      try {
        ACTIONS[t];
        document.querySelectorAll("#modal .vp-row").forEach((e, n) => {
          const o = ACTIONS[[t, ...(VARS[t] || [])][n]],
            r = o?.fluxed ? `${Math.round(100 * fluxChance())}% chance to save each coal` : null;
          r && e.querySelector(".vp-main small")?.insertAdjacentHTML("beforeend", ` · <span class="y">${r}</span>`);
        });
      } catch (e) {}
    })(vPicker)));
try {
  for (const e of Object.values(ACTIONS)) {
    if (!e || "number" != typeof e._s || !e._s) continue;
    const t = STATIONS[e.st]?.skill;
    t && !PACE_CB.has(t) && (e._s = starStretch(e._s));
  }
  for (const e of CROPS || []) "number" == typeof e._s && e._s && (e._s = starStretch(e._s));
  for (const e of METALS || []) "number" == typeof e._s && e._s && (e._s = starStretch(e._s));
} catch (e) {
  console.warn("stretch", e);
}
try {
  for (const e in VARS) {
    const t = ACTIONS[e];
    if (t) {
      for (const n of VARS[e]) {
        const e = ACTIONS[n],
          o = rtTier(n);
        e &&
          o &&
          e._s >= 1 &&
          !e.retired &&
          !e._spread &&
          ((e._s = Math.min(17, e._s === t._s ? t._s + o : e._s + o - 1)), (e._spread = 1), (e._E = e._L));
      }
      VARS[e].sort((e, t) => ACTIONS[e]._s - ACTIONS[t]._s || ACTIONS[e]._L - ACTIONS[t]._L);
    }
  }
} catch (e) {
  console.warn("rtspread", e);
}
try {
  deepVeins();
} catch (e) {
  console.warn("deep", e);
}
try {
  xpRetier();
} catch (e) {
  console.warn("xpRetier", e);
}
try {
  tdLayout();
} catch (e) {
  console.warn("tdLayout", e);
}
try {
  xpCurveInit(BOOT_RAW);
} catch (e) {
  console.warn("xpCurve", e);
}
try {
  tdBoot(BOOT_RAW);
} catch (e) {
  console.warn("tdBoot", e);
}
try {
  (recalc(), spowMigrate());
} catch (e) {
  console.warn("spow", e);
}
try {
  econRevalue();
} catch (e) {
  console.warn("econ", e);
}
try {
  foodsRebuild();
} catch (e) {}
function bootTargets(e) {
  if (!e || !S?.target) return 0;
  let t;
  try {
    t = JSON.parse(e);
  } catch (e) {
    return 0;
  }
  let n = 0;
  for (const [e, o] of Object.entries(t.target || {}))
    STATIONS[e] &&
      ACTIONS[o] &&
      ACTIONS[o].st === e &&
      !ACTIONS[o].retired &&
      S.target[e] !== o &&
      ((S.target[e] = o), t.prog && "number" == typeof t.prog[e] && (S.prog[e] = t.prog[e]), n++);
  return n;
}
load = ((e) =>
  function () {
    let t = null;
    try {
      t = localStorage.getItem(SAVE_KEY);
    } catch (e) {}
    const n = e.apply(this, arguments);
    try {
      bootTargets(t) && recalc();
    } catch (e) {}
    return n;
  })(load);
try {
  try {
    lateRestore(BOOT_RAW, !1);
  } catch (e) {}
  (bootTargets(BOOT_RAW), applyStars(), recalc());
  try {
    wkTrim(!1);
  } catch (e) {}
  try {
    est2Migrate();
  } catch (e) {}
  try {
    csMigrate();
  } catch (e) {}
  try {
    gearBoot();
  } catch (e) {}
} catch (e) {
  console.warn("boot finish", e);
}
BOOT_DEFER.on = !1;
try {
  (paceApply(), recalc());
} catch (e) {}
if (BOOT_DEFER.skipped && BOOT_DEFER.last)
  try {
    ((S.last = BOOT_DEFER.last), simulateOffline());
  } catch (e) {
    console.warn("offline", e);
  }
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext143.js
