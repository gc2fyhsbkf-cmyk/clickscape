"use strict";
function styleSim(t, a) {
  const s = S.combat,
    e = s.style;
  s.style = t;
  try {
    return a();
  } finally {
    s.style = e;
  }
}
function fightCalc(t = curMon(), a = S.combat.style) {
  return styleSim(a, () => {
    const a = S.combat,
      s = maxHit(!1, t),
      e = hitChance(t),
      i = attackInterval();
    let n = (e * (s + 1)) / 2 / i;
    t.behemoth && !ITEMS[S.equip.weapon]?.spear && (n /= 2);
    const c = t.hp / Math.max(0.01, n),
      l = enemyHitChance(t),
      o = enemyMaxHit(t),
      d = (((l * (o + 1)) / 2) * (1 - reduction())) / t.spd,
      m = (M.regen || 1) / 8;
    let v = 0;
    for (const t of FOODS) v += have(t) * ITEMS[t].heal;
    const u = d - m,
      h = a.fighting ? a.hp : maxHp();
    return {
      max: s,
      hc: e,
      dps: n,
      ttk: c,
      ehc: l,
      emh: o,
      inc: d,
      net: u,
      food: v,
      survive: u <= 0 ? 1 / 0 : (Math.max(0, h - 0.5 * maxHp()) + v + 0.5 * maxHp()) / u,
      kph: 3600 / (c + 1.2),
      xph: 3600 * Math.min(n, t.hp / (c + 1.2)) * 4,
      spd: i,
    };
  });
}
function riskOf(t) {
  if (t.survive === 1 / 0) return ["safe", "🟢 Safe", "You out-heal everything it does."];
  const a = t.survive / (t.ttk + 1.2);
  return t.survive > 1800
    ? ["safe", "🟢 Safe", `Food lasts ${fmtTime(t.survive)}.`]
    : t.survive > 300
      ? ["ok", "🟡 Steady", `Food lasts ~${fmtTime(t.survive)} (~${fmt(Math.floor(a))} kills).`]
      : t.survive > 60
        ? ["risky", "🟠 Risky", `Food runs out in ~${fmtTime(t.survive)}.`]
        : [
            "deadly",
            "🔴 Deadly",
            t.food ? `You will die in ~${fmtTime(Math.max(1, t.survive))}.` : "No food and it out-damages your regen.",
          ];
}
function fightTip(t, a) {
  const s = wclass(),
    e = S.combat,
    i = riskOf(t)[0],
    n = { melee: "defence", ranged: "r_long", magic: "m_def" }[s],
    c = [];
  if (
    (canFight(a) && c.push("🔒 " + canFight(a)),
    fireMult(a) > 1 && c.push(`🔥 ${fireTip(a)}`),
    ("risky" === i || "deadly" === i) && e.style !== n)
  ) {
    const s = fightCalc(a, n);
    (s.ehc < t.ehc - 0.04 || s.survive > 1.3 * t.survive) &&
      c.push(
        `🛡️ Defensive style: they hit ${Math.round(100 * t.ehc)}% → ${Math.round(100 * s.ehc)}% of the time${s.survive === 1 / 0 ? " (fully safe)" : `, food lasts ${fmtTime(s.survive)}`}.`,
      );
  }
  return (
    ("risky" !== i && "deadly" !== i) || FOODS.some((t) => have(t)) || c.push("🍖 You have no food: cook fish or buy some."),
    "deadly" === i &&
      combatLevel() < a.lvl - 15 &&
      c.push(`⚠️ ${a.name} is ${a.lvl - combatLevel()} levels above you: train up, bring better armour or switch target.`),
    ("risky" === i || "deadly" === i) && LV.prayer < 43 && c.push("🙏 Protect from Melee unlocks at Prayer 43 (−25% damage)."),
    a.weak && a.weak !== s && c.push(`🎯 Weak to ${a.weak}: its defence drops 40% against that style.`),
    "safe" === i && e.style === n && "melee" === s && c.push("💪 You are safe here: Aggressive or Accurate will kill faster."),
    t.hc < 0.35 && c.push(`🎯 Only ${Math.round(100 * t.hc)}% accuracy: Accurate style, Attack potions or better weapon bonuses help.`),
    c.slice(0, 2)
  );
}
function fightStripHTML() {
  const t = curMon(),
    a = fightCalc(t),
    [s, e, i] = riskOf(a),
    n = fightTip(a, t);
  return `<div class="fs-grid">\n      <div><small>Your hit</small><b>${hpD(a.max)}</b><i>${Math.round(100 * a.hc)}% acc</i></div>\n      <div><small>Your DPS</small><b>${fmtD(10 * a.dps)}</b><i>kill ~${fmtTime(Math.max(1, a.ttk))}</i></div>\n      <div><small>Their hit</small><b class="cb-red">${hpD(a.emh)}</b><i>${Math.round(100 * a.ehc)}% acc</i></div>\n      <div><small>Taken/s</small><b>${fmtD(10 * a.inc)}</b><i>regen ${fmtD((10 * (M.regen || 1)) / 8)}</i></div>\n    </div>\n    <div class="fs-risk ${s}"><b>${e}</b> <span>${i}</span> <span class="muted">· ~${fmt(a.kph)} kills/h · ~${fmt(a.xph)} XP/h</span></div>\n    ${n.map((t) => `<div class="fs-tip">${t}</div>`).join("")}`;
}
function statsTabHTML() {
  const t = curMon(),
    a = wclass(),
    s = prayerBoost(),
    e = M.gear,
    i = (STYLE_XP[S.combat.style] || []).map(([t]) => SKILLS[t].name).join(" + ") || "Attack",
    n = ["attack", "strength", "defence", "ranged", "magic", "health", "prayer", "bosshunter"]
      .map((t) => {
        const a = LV[t],
          s = BOOST_KEY[t] ? boosted(t) : a,
          e = MAX_LVL[t],
          i = xpT(t)[a] || 0,
          n = xpT(t)[Math.min(e, a + 1)] || i,
          c = a >= e ? 100 : Math.max(0, Math.min(100, ((S.xp[t] - i) / Math.max(1, n - i)) * 100));
        return `<div class="cs-row"><span class="cs-ic">${SKILLS[t].icon}</span><span class="cs-name">${SKILLS[t].name}</span>\n      <b class="cs-lvl">${s > a ? `<span class="cb-green">${s}</span><small>/${a}</small>` : a}</b>\n      <span class="cs-bar"><i style="width:${c}%"></i><em>${a >= e ? "MAX" : fmt(Math.max(0, n - S.xp[t])) + " xp"}</em></span></div>`;
      })
      .join(""),
    c =
      "ranged" === a
        ? [
            ["🎯 Ranged acc", e.ratk],
            ["🏹 Ranged str", e.rstr + (ITEMS[S.combat.ammo]?.rstr || 0)],
          ]
        : "magic" === a
          ? [
              ["🔮 Magic acc", e.matk],
              ["✨ Magic dmg", e.mdmg + "%"],
            ]
          : [
              ["⚔️ Attack", e.atk],
              ["💪 Strength", e.str],
            ];
  return `<div class="panel"><h3>📊 Your combat stats <small class="muted">· combat level ${combatLevel()}</small></h3>\n      <p class="small">Style <b>${(STYLES[a].find((t) => t[0] === S.combat.style) || STYLES[a][0])[1]}</b> trains <b class="y">${i}</b> (+ Hitpoints).</p>\n      <div class="cs-list">${n}</div></div>\n    <div class="panel"><h3>🛡️ Bonuses</h3><div class="stats">\n      ${c.map(([t, a]) => `<div>${t}</div><b>+${a}</b>`).join("")}<div>🛡️ Defence</div><b>+${e.def}</b>\n      <div>🙏 Prayer</div><b>${s.n}</b><div>Damage reduction</div><b>${Math.round(100 * reduction())}%</b>\n      <div>Attack speed</div><b>${fmtD(attackInterval())}s</b><div>Max HP</div><b>${hpD(maxHp())}</b>\n      ${M.set ? `<div>Set effect</div><b>${cap1(M.set)}</b>` : ""}</div>\n      <div class="f-stats boosts" data-live="boosts"></div></div>\n    <div class="panel"><h3>${t.icon} ${t.name} <small class="muted">· level ${t.lvl}</small></h3><div class="stats">\n      <div>Health</div><b>${hpD(t.hp)}</b><div>Attack / Defence</div><b>${t.atk} / ${t.def}</b>\n      <div>Max hit</div><b>${hpD(enemyMaxHit(t))}</b><div>Attacks every</div><b>${t.spd}s</b>\n      <div>Weak to</div><b>${t.weak ? cap1(t.weak) : "—"}</b><div>Kills</div><b>${fmt(S.kills[t.id] || 0)}</b></div>\n      <h3>All styles vs this monster</h3><div class="style-cmp">${STYLES[
    a
  ]
    .map(([a, s, e]) => {
      const i = fightCalc(t, a),
        n = riskOf(i);
      return `<button class="sc ${S.combat.style === a ? "on" : ""}" data-act="style" data-id="${a}"><b>${e} ${s}</b><small>DPS ${(10 * i.dps).toFixed(1)} · hit on you ${Math.round(100 * i.ehc)}%</small><small class="fs-risk ${n[0]}">${n[1]}</small></button>`;
    })
    .join("")}</div></div>`;
}
((viewCombat = ((t) =>
  function () {
    const a = t(),
      s = a.indexOf('<div class="tabs scroll">'),
      e = a.indexOf('<div class="panel"><h3>Combat style</h3>'),
      i = a.indexOf('<div class="panel"><h3>Loot</h3>');
    if (s < 0 || e < 0 || i < 0) return a;
    const n = a.slice(0, s),
      c = a.slice(s, e),
      l = a.slice(e, i),
      o = a.slice(i),
      r = UI.ctab || "setup",
      d = curMon(),
      m = UI.area || d.area,
      v = (AREAS.find((t) => t[0] === m) || ["", "Monsters"])[1],
      u = "monsters" === r ? c : "stats" === r ? statsTabHTML() : l;
    return (
      n +
      `<div class="panel fight-strip" id="fstrip">${fightStripHTML()}</div>\n    <div class="ctabs"><button class="ctab ${"setup" === r ? "on" : ""}" data-act="ctab" data-id="setup">🎒 Setup</button><button class="ctab ${"monsters" === r ? "on" : ""}" data-act="ctab" data-id="monsters">👹 Monsters <small>${v.replace(/^\S+\s/, "")}</small></button><button class="ctab ${"stats" === r ? "on" : ""}" data-act="ctab" data-id="stats">📊 Stats</button></div>\n    ${u}${o}`
    );
  })(viewCombat)),
  (VIEWS.combat = viewCombat),
  (viewSig = ((t) =>
    function () {
      return "combat" === UI.view
        ? t() +
            (UI.ctab || "setup") +
            ("stats" === UI.ctab
              ? ["attack", "strength", "defence", "ranged", "magic", "health", "prayer", "bosshunter"].map((t) => LV[t]).join() +
                Math.floor(Date.now() / 5e3)
              : "")
        : t();
    })(viewSig)),
  setInterval(() => {
    const t = $("#fstrip");
    if (!t || "combat" !== UI.view || document.hidden) return;
    const a = fightStripHTML();
    t._h !== a && ((t._h = a), (t.innerHTML = a));
  }, 1e3),
  document.addEventListener(
    "click",
    (t) => {
      if (t.target.closest("[data-nav]")) return;
      const a = t.target.closest("[data-act]");
      if (!a) return;
      const s = a.dataset;
      "ctab" === s.act
        ? ((UI.ctab = s.id), (UI.force = !0), render(), liveUpdate(), t.stopImmediatePropagation())
        : "area" === s.act && "combat" === UI.view && (UI.ctab = "monsters");
    },
    !0,
  ));
//# sourceURL=ext6.js
