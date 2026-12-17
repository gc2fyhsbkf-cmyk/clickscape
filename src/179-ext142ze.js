"use strict";
const CBM = { share: 0.85, mh: 60, hp: 80, base: 1.15 },
  cbAvgStar = () => {
    const t = ["attack", "strength", "defence", "ranged", "magic", "health"];
    return t.reduce((t, n) => t + Math.min(starCap(), rankOf(n)), 0) / t.length;
  },
  cbStarLv = (t) => (RK.CB * (1 - Math.pow(RK.CBK, t))) / (1 - RK.CBK),
  cbThreat = () => CBM.share * cbStarLv(cbAvgStar());
function cbSwap(t, n) {
  if (!t) return n();
  const a = cbThreat(),
    e = t.atk,
    i = t.def,
    r = t.mh;
  ((t.atk = e + a), (t.def = i + a), (t.mh = Math.max(1, r * CBM.base * (1 + a / CBM.mh))));
  try {
    return n();
  } finally {
    ((t.atk = e), (t.def = i), (t.mh = r));
  }
}
((monsterAttack = ((t) =>
  function () {
    return cbSwap(curMon(), () => t.apply(this, arguments));
  })(monsterAttack)),
  (hitChance = ((t) =>
    function (n) {
      const a = arguments;
      return cbSwap(n, () => t.apply(this, a));
    })(hitChance)),
  (combatTick = ((t) =>
    function (n) {
      const a = S.combat,
        e = a && a.mhp <= 0,
        i = t.apply(this, arguments);
      try {
        if (e && a.mhp > 0 && a.mhp === a.mmax) {
          const t = 1 + cbThreat() / CBM.hp;
          t > 1.001 && ((a.mmax = Math.round(a.mmax * t)), (a.mhp = a.mmax));
        }
      } catch (t) {}
      return i;
    })(combatTick)));
try {
  "function" == typeof enemyHitChance && (window.cbEnemyHit = (t) => cbSwap(t, () => enemyHitChance(t)));
} catch (t) {}
CBX.starPow = 1.2;
try {
  cbxStars();
} catch (t) {}
const CBT_SK = {
    attack: (t) => "attack" === t,
    strength: (t) => "strength" === t,
    defence: (t) => ["defence", "r_long", "m_def"].includes(t),
    ranged: () => "ranged" === wclass(),
    magic: () => "magic" === wclass(),
    health: () => !0,
  },
  CBT_STYLE = {
    attack: "Accurate (Attack)",
    strength: "Aggressive (Strength)",
    defence: "Defensive",
    ranged: "a ranged weapon",
    magic: "magic",
    health: "any style",
  };
for (const t in CBT_SK)
  ITEMS["cbmark_" + t] ||
    item("cbmark_" + t, `${SKILLS[t]?.name || t} trial kills`, 0, { cat: "misc", untradeable: !0, kind: "mark", icon: "⚔️" });
function cbtPick(t, n) {
  const a = n % 3 == 2,
    e = combatLevel(),
    i = tribRng(`cbt|${t}|${n}|${tcount()}`),
    ok = (n) =>
      !(n.transReq > tcount()) &&
      !(n.ascReq > (S.asc?.count || 0)) &&
      !(n.sl > LV.bosshunter) &&
      !n.needs &&
      !n.god &&
      !n.sacrifice &&
      !n.season &&
      !n.raid &&
      !n.leaf &&
      !(["attack", "strength"].includes(t) && n.noMelee) &&
      (() => {
        const t = regionOf(n);
        return !t || !REG_BY_ID[t] || regOpen(t);
      })();
  let r;
  (a &&
    (r = MONSTERS.filter((t) => t.boss && "bosses" === t.area && ok(t) && !(t.minCombat > 1.2 * e) && t.lvl <= 1.4 * e)
      .sort((t, n) => n.lvl - t.lvl)
      .slice(0, 3)),
    r?.length ||
      (r = MONSTERS.filter(
        (t) => !t.boss && ["overworld", "bosshunter"].includes(t.area) && ok(t) && !(t.minCombat > e) && t.lvl <= Math.max(5, e),
      )
        .sort((t, n) => n.lvl - t.lvl)
        .slice(0, 6)),
    r.length || (r = [MONSTERS[0]]));
  const o = r[Math.floor(i() * r.length)];
  return { mon: o.id, n: o.boss ? 3 + n : 40 + 10 * Math.min(n, 10) };
}
function cbtGet(t) {
  const n = rankOf(t),
    a = `2|${t}|${n}|${tcount()}`,
    e = (S.cbTask ||= {});
  (e[t]?.key === a && MONSTER_BY_ID[e[t].mon]) || ((e[t] = { key: a, ...cbtPick(t, n) }), (S.bank["cbmark_" + t] = 0));
  const i = e[t],
    r = MONSTER_BY_ID[i.mon];
  try {
    ((ITEMS["cbmark_" + t].name = `${r.name} kills (${CBT_STYLE[t]})`), (ITEMS["cbmark_" + t].icon = r.icon));
  } catch (t) {}
  return i;
}
function monWhere2(t) {
  const n = "function" == typeof regionOf ? regionOf(t) : null,
    a = n && REG_BY_ID[n];
  return a
    ? `${a.icon || "🗺️"} ${a.name}${regOpen(n) ? "" : ` (locked: ${gateText(n)})`}`
    : "bosshunter" === n
      ? "💀 Slayer area (Monsters → Bounty)"
      : t.boss
        ? "👑 Monsters → Bosses"
        : "🗺️ Monsters";
}
function monGo(t) {
  const n = MONSTER_BY_ID[t];
  if (!n) return;
  closeModal();
  const a = S.combat;
  a.mon !== t && ((a.fighting = !1), (a.mhp = 0), (a.mon = t));
  const e = regionOf(n);
  ((UI.cbxEv = !1),
    (UI.ctab = "monsters"),
    e && REG_BY_ID[e]
      ? ((UI.cbSec = "regions"), (UI.region = e), (UI.regGrid = !1))
      : "bosshunter" === e
        ? (UI.cbSec = "bosshunter")
        : n.boss && ((UI.cbSec = "bosses"), (UI.region = null)),
    go("combat"),
    (UI.force = !0),
    render(),
    setTimeout(() => {
      const t = document.querySelector("main");
      t && (t.scrollTop = 0);
    }, 30),
    toast(`${n.icon} ${n.name} selected: tap Fight when you're ready.`, "", 2500));
}
((skCost = ((t) =>
  function (n) {
    const a = t.apply(this, arguments);
    try {
      if (CBT_SK[n]) {
        const t = cbtGet(n);
        a.items = [["cbmark_" + n, t.n]];
      }
    } catch (t) {}
    return a;
  })(skCost)),
  (killMonster = ((t) =>
    function (n) {
      const a = t.apply(this, arguments);
      try {
        const t = S.combat?.style;
        for (const a in CBT_SK) {
          const e = S.cbTask?.[a];
          if (e && e.mon === n?.id && CBT_SK[a](t) && rankOf(a) === +e.key.split("|")[2]) {
            const t = (S.bank["cbmark_" + a] || 0) + 1;
            ((S.bank["cbmark_" + a] = t),
              t !== e.n ||
                OFF ||
                toast(
                  `⚔️ ${SKILLS[a].name} trial complete: ${e.n} × ${n.name}. You can ascend ${SKILLS[a].name} when it's at the cap.`,
                  "rare",
                  5e3,
                ));
          }
        }
      } catch (t) {}
      return a;
    })(killMonster)),
  (skAscend = ((t) =>
    function (n) {
      const a = t.apply(this, arguments);
      if (a && CBT_SK[n])
        try {
          S.bank["cbmark_" + n] = 0;
        } catch (t) {}
      return a;
    })(skAscend)),
  document.addEventListener(
    "click",
    (t) => {
      const n = t.target.closest('[data-act="mon-goto"]');
      n && (t.stopImmediatePropagation(), monGo(n.dataset.id));
    },
    !0,
  ),
  (skAscModal = ((t) =>
    function (n) {
      const a = t.apply(this, arguments);
      try {
        const t = document.querySelector("#modal .ska-grid > div:nth-child(2)");
        if (!t) return a;
        if (CBT_SK[n]) {
          const a = cbtGet(n),
            e = MONSTER_BY_ID[a.mon];
          e &&
            t.insertAdjacentHTML(
              "beforeend",
              `<small class="muted">Trial: kill ${a.n} × ${e.icon} ${e.name} (lv ${e.lvl}) using ${CBT_STYLE[n]}${e.boss ? " · a boss trial" : ""}.</small><small class="muted">Found in: ${monWhere2(e)}</small><button class="btn small" data-act="mon-goto" data-id="${e.id}">⚔️ Go to ${e.name}</button>`,
            );
        }
        TRIAL[n] && t.insertAdjacentHTML("beforeend", `<small class="muted">${TRIAL[n].text(trialGet(n))}</small>`);
      } catch (t) {}
      return a;
    })(skAscModal)));
const TRIAL = {
  rooftop: {
    pick(t) {
      const n = (STATION_ACTIONS.rooftop_course || [])
          .filter((t) => !t._lock && !t.retired && !t.star && (t.lvl ?? 0) <= (MAX_LVL.rooftop || 99) && !VAR_OF[t.id] && !t.variantOf)
          .sort((t, n) => n.lvl - t.lvl),
        a = n[0] || STATION_ACTIONS.rooftop_course?.[0];
      return { act: a?.id, n: 15 + 3 * Math.min(10, t) };
    },
    text: (t) =>
      `Trial: reach a score of ${t.n} in one run on ${ACTIONS[t.act]?.name || "the course"} (best this star: ${have("trial_rooftop")}).`,
  },
  thieving: {
    pick(t) {
      const n = (STATION_ACTIONS.thieve || [])
          .filter((t) => !t._lock && !t.retired && !t.star && (t.lvl ?? 0) <= (MAX_LVL.thieving || 99) && !VAR_OF[t.id] && !t.variantOf)
          .sort((t, n) => n.lvl - t.lvl),
        a = n[Math.floor(tribRng(`th|${t}|${tcount()}`)() * Math.min(3, n.length))] || n[0],
        e = Math.max(t ? 1 : 40, M.rate?.thieve || 0),
        i = Math.max(100, Math.round((e / Math.max(1, a?.hp || 1)) * 60 * TRIB_FIX_MIN));
      return { act: a?.id, n: i };
    },
    text: (t) =>
      `Trial: ${fmt(t.n)} successful steals at ${ACTIONS[t.act]?.thieve?.name || ACTIONS[t.act]?.name || "the stall"} (any tier of it; your crew counts).`,
  },
};
for (const t in TRIAL)
  ITEMS["trial_" + t] || item("trial_" + t, `${SKILLS[t]?.name} trial`, 0, { cat: "misc", untradeable: !0, kind: "mark" });
function trialGet(t) {
  const n = rankOf(t),
    a = `1|${t}|${n}|${tcount()}`,
    e = (S.trials ||= {});
  (e[t]?.key === a && ACTIONS[e[t].act]) || ((e[t] = { key: a, ...TRIAL[t].pick(n) }), (S.bank["trial_" + t] = 0));
  const i = e[t];
  try {
    ITEMS["trial_" + t].name =
      "rooftop" === t ? `Best score on ${ACTIONS[i.act]?.name}` : `Steals at ${ACTIONS[i.act]?.thieve?.name || ACTIONS[i.act]?.name}`;
  } catch (t) {}
  return i;
}
const trialFam = (t) => VAR_OF[t] || ACTIONS[t]?.variantOf || t;
function trialAgi(t, n) {
  try {
    const a = S.trials?.rooftop;
    if (!a || rankOf("rooftop") !== +a.key.split("|")[2] || trialFam(t) !== trialFam(a.act)) return;
    n > (S.bank.trial_rooftop || 0) &&
      ((S.bank.trial_rooftop = n), n !== a.n || OFF || toast(`🏃 Agility trial done: ${n} on ${ACTIONS[a.act].name}!`, "rare", 4e3));
  } catch (t) {}
}
((skCost = ((t) =>
  function (n) {
    const a = t.apply(this, arguments);
    try {
      if (TRIAL[n]) {
        const t = trialGet(n);
        ((a.items = [["trial_" + n, t.n]]), (a.coins = Math.round(8e3 * Math.pow(2.4, Math.min(rankOf(n), 12)) * Math.pow(1.5, tcount()))));
      }
    } catch (t) {}
    return a;
  })(skCost)),
  (skAscend = ((t) =>
    function (n) {
      const a = t.apply(this, arguments);
      if (a && TRIAL[n])
        try {
          S.bank["trial_" + n] = 0;
        } catch (t) {}
      return a;
    })(skAscend)),
  (doYield = ((t) =>
    function (n, a, e) {
      const i = t.apply(this, arguments);
      try {
        if ("thieve" === n && i > 0) {
          const t = S.trials?.thieving;
          if (t && rankOf("thieving") === +t.key.split("|")[2] && trialFam(a.id) === trialFam(t.act)) {
            const n = S.bank.trial_thieving || 0;
            ((S.bank.trial_thieving = n + i),
              n < t.n && n + i >= t.n && !OFF && toast(`🧤 Thieving trial done: ${fmt(t.n)} steals!`, "rare", 4e3));
          }
        }
      } catch (t) {}
      return i;
    })(doYield)),
  "function" == typeof mealRate &&
    (mealRate = ((t) =>
      function () {
        const n = t.apply(this, arguments);
        if (n <= 0) return n;
        let a = 0;
        for (const t of STATION_ORDER) a += M.rate?.[t] || 0;
        const e = Math.max(1, crewSize()),
          i = Math.max(1, a / Math.max(1, 0.2 * e)) * (S.hungry ? 1 / 0.75 : 1);
        return n / Math.pow(i, 0.92 - 0.72);
      })(mealRate)));
const WK = { base: 10, perStar: 10, tdStart: 5 },
  wkCapSk = (t) => WK.base + (t ? WK.perStar * Math.min(starCap(), rankOf(t)) + (("function" == typeof spOf && spOf(t)?.cap) || 0) : 0);
function wkTrim(t) {
  let n = 0;
  for (const t in S.workers || {}) {
    const a = workerCap(t),
      e = S.workers[t] || 0;
    e > a && ((n += e - a), (S.workers[t] = a));
  }
  if (
    (!n ||
      t ||
      OFF ||
      setTimeout(
        () =>
          toast(`👷 Worker caps now come from each skill's own stars (10, +10 a star): ${fmt(n)} extra workers went home.`, "warn", 7e3),
        2500,
      ),
    n)
  )
    try {
      recalc();
    } catch (t) {}
  return n;
}
((workerCap = function (t) {
  return "function" == typeof activeChal && "minimal" === activeChal()
    ? 5
    : (t = t || ("undefined" != typeof WCAP_ST ? WCAP_ST : null)) && "*" !== t
      ? wkCapSk(STATIONS[t]?.skill)
      : !t && "skill" === UI.view && SKILLS[UI.skill]
        ? wkCapSk(UI.skill)
        : Math.max(...SKILL_ORDER.map(wkCapSk));
}),
  (transcend2 = ((t) =>
    function () {
      const n = tcount(),
        a = t.apply(this, arguments);
      try {
        if (tcount() > n) {
          for (const t of STATION_ORDER)
            STATIONS[t]?.skill &&
              !BATT_CB.has(STATIONS[t].skill) &&
              (S.workers[t] = Math.max(S.workers[t] || 0, Math.min(workerCap(t), WK.tdStart * tcount())));
          recalc();
        }
      } catch (t) {}
      return a;
    })(transcend2)),
  (apotheosis = function () {
    toast("☀️ Apotheosis is coming soon.", "warn", 4e3);
  }),
  (VIEWS.apotheosis = () =>
    '<div class="panel glow" style="text-align:center;padding:24px"><div style="font-size:3rem">☀️</div><h2>Apotheosis</h2><p>The third tier of rebirth is <b class="y">coming soon</b>.</p><p class="small muted">Keep transcending: everything you earn now will count when it arrives.</p></div>'));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.cbx-head{display:none}\n.cbx-dock{padding:5px 8px 5px}\n.cbx-dock .arena{padding:4px 6px;margin:0 0 4px;gap:2px 8px}\n.cbx-dock .f-name{font-size:.78rem}\n.cbx-dock .hpbar{height:13px;margin:1px 0}.cbx-dock .hpbar span{font-size:.66rem;line-height:13px}\n.cbx-dock .kill-loot,.cbx-dock .bag-line{font-size:.68rem}\n.cbx-dock .fight-btns{margin-top:2px;gap:4px}.cbx-dock .fight-btns .btn.big{padding:4px 6px;font-size:.92rem}.cbx-dock .fight-btns .btn{padding:4px 8px;font-size:.82rem}\n.cbx-dock .fight-strip{margin:0 0 4px;padding:2px 4px}\n.cbx-dock .cb-hud b{font-size:.74rem}.cbx-dock .cb-hud small{font-size:.54rem}\n.cbx-dock .fight-strip .cb-chips{margin-top:1px}.cbx-dock .fight-strip .cb-chip{font-size:.58rem;padding:0 5px}\n.cbx-dock.cbx-scene .b-scene{min-height:56px;max-height:76px}\n.cbx-menu{gap:3px}\n.cbx-tile{flex-direction:row;justify-content:center;gap:4px;padding:5px 2px}\n.cbx-tile .cbx-ic{font-size:.95rem}.cbx-tile b{font-size:.74rem}.cbx-tile small{display:none}\n.cbx-body .seg4{gap:3px!important;margin-bottom:6px!important}.cbx-body .seg4 button{padding:5px 2px!important;font-size:.74rem!important;display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:3px;min-height:0!important}.cbx-body .seg4 button span{font-size:.9rem!important;display:inline!important;margin:0!important}\n.cbx-body .reg-grid{grid-template-columns:1fr!important;gap:4px!important}\n.cbx-body .reg-card{display:grid!important;grid-template-columns:28px 1fr auto;grid-template-rows:auto auto;align-items:center;column-gap:8px;row-gap:0;padding:6px 8px!important;min-height:0!important;text-align:left}\n.cbx-body .reg-card .rc-icon{grid-row:1/3;font-size:1.3rem!important;margin:0!important}.cbx-body .reg-card b{font-size:.9rem!important;margin:0!important}\n.cbx-body .reg-card small{font-size:.68rem!important;margin:0!important}.cbx-body .reg-card .rc-st,.cbx-body .reg-card .rd-row{grid-column:2/4}\n.cbx-body .reg-card .rc-here{position:static!important;grid-column:3;grid-row:1;font-size:.7rem}.cbx-body .reg-card .rd-best{grid-column:2/4;font-size:.68rem}\n.cbx-body{font-size:.86rem}.cbx-body .panel{padding:8px 10px!important;margin-bottom:6px!important}.cbx-body .panel h3,.cbx-body .panel h2{font-size:.95rem!important;margin:0 0 4px!important}.cbx-body .chip,.cbx-body .chips button{padding:3px 9px!important;font-size:.78rem!important}.cbx-body .small,.cbx-body p{margin:3px 0!important}\n"),
    document.head.appendChild(t));
}
//# sourceURL=ext142ze.js
