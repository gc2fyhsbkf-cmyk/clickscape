"use strict";
regionOf = ((t) =>
  function (a) {
    const n = t.apply(this, arguments);
    if ("bosshunter" !== n) return n;
    const e = REGIONS.find((t) => t.band && a.lvl >= t.band[0] && a.lvl <= t.band[1]);
    return e ? e.id : "deep";
  })(regionOf);
for (const t of MONSTERS) ("bosshunter" === t.area || t.sl) && (delete t.sl, t.needs && "mirror_shield" !== t.needs && delete t.needs);
{
  const t = CB_SECS.findIndex((t) => "bosshunter" === t[0]);
  (t >= 0 && CB_SECS.splice(t, 1), "bosshunter" === UI.cbSec && (UI.cbSec = "regions"));
}
for (const t in REG_CACHE) delete REG_CACHE[t];
for (const t in CHAMP) delete CHAMP[t];
((regionPage = ((t) =>
  function (a) {
    const n = t.apply(this, arguments),
      e = n.indexOf('<h3 class="sec-h">👑 Bosses</h3>');
    if (e < 0) return n;
    const o = regMons(a).filter((t) => t.boss);
    return (
      n.slice(0, e) +
      `<div class="panel small">👑 <b>Bosses here:</b> ${o.map((t) => `${t.icon} ${t.name}`).join(" · ")} <button class="btn small" data-act="cb-sec" data-id="bosses">Boss arena ›</button></div>`
    );
  })(regionPage)),
  (SKILLS.bosshunter.name = "Boss Hunter"),
  (SKILLS.bosshunter.icon = "🎯"),
  RB_MAP.set("Slayer", "Boss Hunter"),
  RBL_MAP.set("bosshunter", "boss hunter"));
for (const t of Object.values(ITEMS)) t?.name?.includes("Bounty") && (t.name = t.name.replace(/Bounty/g, "Boss Hunter"));
const isArenaBoss = (t) => !!t && t.boss && !t.raid && !t.crypt && !t.season;
function huntPick() {
  const t = weaponTier();
  return (
    MONSTERS.filter((a) => isArenaBoss(a) && !canFight(a) && mTier(a) <= t + 0.75).sort(
      (a, n) => Math.abs(mTier(a) - t) - Math.abs(mTier(n) - t),
    )[0] ||
    MONSTERS.filter((t) => isArenaBoss(t) && !canFight(t)).sort((t, a) => t.lvl - a.lvl)[0] ||
    null
  );
}
function huntNew() {
  const t = huntPick();
  if (!t) return toast("No boss you can fight yet: open more regions first.", "warn");
  const a = S.bosshunter;
  ((a.mon = t.id),
    (a.left = 3 + Math.floor(5 * Math.random())),
    (a.master = "hunt"),
    (a.huntN = a.total = a.left),
    toast(`🎯 New hunt: kill ${a.left} × ${t.icon} ${t.name}.`, "rare", 3500),
    (UI.force = !0),
    render());
}
function huntPanel() {
  const t = S.bosshunter,
    a = t.mon && t.left > 0 ? MONSTER_BY_ID[t.mon] : null;
  return `<div class="panel hunt"><div class="row-between"><b>🎯 Boss Hunter <small class="muted">★${rankOf("bosshunter")} · level ${LV.bosshunter}</small></b>${a ? "" : '<button class="btn small" data-act="hunt-new">Get a hunt</button>'}</div>\n    ${a ? `<div class="row-between"><span>Hunt: <b>${fmt(t.left)} × ${a.icon} ${a.name}</b> left</span><button class="btn small" data-act="arena" data-id="${a.id}">Go</button></div>` : "<small class=\"muted\">Every boss kill gives Boss Hunter XP; a hunt (a boss at about your gear's tier) gives more, and a bonus when it's done.</small>"}</div>`;
}
((killMonster = ((t) =>
  function (a) {
    const n = "function" == typeof onTask && onTask(a),
      e = t.apply(this, arguments);
    try {
      a?.boss && !n && gainXP("bosshunter", ("function" == typeof knownFoe && knownFoe(a.id) ? 1.5 : 1) * a.hp * 0.5 * (M.sxp || 1));
    } catch (t) {}
    return e;
  })(killMonster)),
  (completeTask = ((t) =>
    function () {
      const a = S.bosshunter,
        n = MONSTER_BY_ID[a.mon];
      if ("hunt" !== a.master || !n) return t.apply(this, arguments);
      const e = Math.round(("function" == typeof knownFoe && knownFoe(n.id) ? 1.5 : 1) * n.hp * (a.huntN || 5) * 2 * (M.sxp || 1));
      (gainXP("bosshunter", e), (a.streak = (a.streak || 0) + 1), (a.done = (a.done || 0) + 1), (a.mon = null), (a.left = 0));
      const o = `🎯 Hunt complete: ${a.huntN} × ${n.name}! +${fmt(e)} Boss Hunter XP bonus.`;
      (OFF ? OFFLOG.push(o) : (toast(o, "pet", 5e3), buzz(40)), (UI.force = !0));
    })(completeTask)),
  (cbTopHTML = ((t) =>
    function () {
      const a = t.apply(this, arguments),
        n = S.bosshunter,
        e = n.mon && n.left > 0 ? MONSTER_BY_ID[n.mon] : null,
        o = e
          ? `<button class="cb-tb" data-act="fighttask"><span class="emo">🎯</span><span>${"hunt" === n.master ? "Hunt" : "Task"}: ${e.name}<small><b class="y" data-live="taskleft">${n.left}</b> / ${n.total || n.left} left · tap to go</small></span></button>`
          : '<button class="cb-tb" data-act="hunt-open"><span class="emo">🎯</span><span>Boss Hunter<small>No hunt · get one</small></span></button>';
      return a.replace(/<button class="cb-tb[^"]*"[^>]*>(?:(?!<\/button>)[\s\S])*?<span class="emo">💀<\/span>[\s\S]*?<\/button>/, o);
    })(cbTopHTML)),
  (bossesPage = ((t) =>
    function () {
      return (
        huntPanel() +
        t
          .apply(this, arguments)
          .replace(
            "Tap one for its drops and the Fight button.",
            "Tap one for its drops; Fight takes you to the Boss arena, where you eat, drink and dodge yourself.",
          )
      );
    })(bossesPage)),
  (gearBoot = ((t) =>
    function () {
      const a = t.apply(this, arguments);
      try {
        arenaRestore();
      } catch (t) {}
      return a;
    })(gearBoot)));
const ARENA = { id: null, state: "ready", loot: {}, kills: 0, next: 0, warn: 0, dodged: !1, auto: !1 },
  DEADLY = new Set(["magmor", "fc_magmor", "pyraxis", "inf_pyraxis", "nyxara", "behemoth", "echo_nyxara", "echo_behemoth"]),
  arenaMon = () => MONSTER_BY_ID[ARENA.id],
  arenaOn = () => "boss" === UI.view && !!ARENA.id && S.combat.mon === ARENA.id,
  outclass = (t) => t && weaponTier() - mTier(t) >= 2 && armourTier() - mTier(t) >= 2,
  deadly = (t) => !!t && DEADLY.has(t.id),
  canAfk = (t) => outclass(t) && !deadly(t);
function arenaOpen(t) {
  const a = MONSTER_BY_ID[t];
  return (
    !!isArenaBoss(a) &&
    (closeModal(),
    S.combat.fighting && S.combat.mon !== t && retreat(),
    isArenaBoss(MONSTER_BY_ID[S.combat.mon]) || (ARENA.prev = S.combat.mon),
    (S.combat.mon = t),
    Object.assign(ARENA, { id: t, state: "ready", loot: {}, kills: 0, next: 0, warn: 0, dodged: !1, auto: !1 }),
    go("boss"),
    !0)
  );
}
function arenaFight() {
  const t = arenaMon();
  if (!t) return;
  const a = canFight(t);
  if (a) return toast("🔒 " + a, "warn");
  ((ARENA.state = "fight"),
    (ARENA.loot = {}),
    (ARENA.t = 0),
    (ARENA.next = 15 + 10 * Math.random()),
    (ARENA.warn = 0),
    startFight() || (ARENA.state = "ready"),
    (UI.force = !0),
    render());
}
function arenaEat() {
  if (S.combat.hp >= maxHp()) return toast("You're at full health.", "warn", 1500);
  (bag().n > 0 || refillBag(), (ARENA.manual = !0));
  try {
    autoEat() ? OFF || floaterOn("#a-php", "🍖", "good") : toast("No food left: choose one in Loadout.", "warn");
  } finally {
    ARENA.manual = !1;
  }
  arenaPaint();
}
function arenaDrink() {
  const t = (S.combat.pots || []).filter((t) => t && have(t));
  if (!t.length) return toast("No potions on your belt (Loadout tab).", "warn");
  const a = t.filter((t) => potionNeeded(t));
  if (!a.length) return toast("Your potions are still working.", "", 1500);
  for (const t of a) drinkPotion(t);
}
function arenaPaint() {
  const t = S.combat,
    a = arenaMon();
  if (!a || "boss" !== UI.view) return;
  const set = (t, a, n) => {
    const e = document.getElementById(t);
    if (e && (null != a && (e.style.width = Math.max(0, Math.min(100, a)) + "%"), null != n && e.dataset.t !== n)) {
      e.dataset.t = n;
      const a = document.getElementById(t + "-t");
      a && (a.textContent = n);
    }
  };
  (set("a-mhp", t.mmax ? (t.mhp / t.mmax) * 100 : 0, `${fmt(Math.max(0, Math.round(t.mhp)))} / ${fmt(t.mmax || a.hp)}`),
    set("a-php", (t.hp / maxHp()) * 100, `${fmt(Math.max(0, Math.round(t.hp)))} / ${fmt(maxHp())}`));
  const n = document.getElementById("a-warn");
  if (n) {
    const t = !!ARENA.warn && !ARENA.dodged;
    if (((n.hidden = !t), t)) {
      const t = Math.max(0, ARENA.warn - (ARENA.t || 0)),
        a = n.querySelector("small");
      a && (a.textContent = `${t.toFixed(1)}s`);
    }
  }
  const e = document.getElementById("a-food");
  e && (e.textContent = fmt(bag().n || 0));
}
function arenaView() {
  const t = arenaMon();
  if (!t) return '<div class="panel">No boss chosen. <button class="btn" data-act="arena-leave">Back</button></div>';
  const a = S.combat,
    n = ARENA.state,
    e = outclass(t),
    o = deadly(t),
    s = bag(),
    r = Object.entries(ARENA.loot).filter(([t, a]) => a > 0),
    i =
      "won" === n
        ? `<div class="panel a-chest"><h2>🏆 ${t.name} defeated!</h2><div class="a-loot">${r.map(([t, a]) => ("__coins" === t ? `<span>🪙 ${fmt(a)}</span>` : `<span>${itemIcon(t)}<small>${fmt(a)} × ${ITEMS[t]?.name || t}</small></span>`)).join("") || '<small class="muted">Nothing this time.</small>'}</div>\n      <div class="row-btns"><button class="btn big" data-act="arena-go">⚔️ Fight again</button><button class="btn" data-act="arena-leave">Leave</button></div></div>`
        : "",
    l =
      "lost" === n
        ? `<div class="panel a-chest lost"><h2>💀 You fell to ${t.name}</h2><p class="small">Eat earlier, dodge the big hit, bring potions, or come back with better gear (yours ⚡${fmtPow(weaponTier())} / ${fmtPow(armourTier())}, the boss ⚡${fmtPow(mTier(t))}).</p><div class="row-btns"><button class="btn big" data-act="arena-go">Try again</button><button class="btn" data-act="arena-leave">Leave</button></div></div>`
        : "";
  return `<div class="barena">\n    <div class="a-top"><button class="btn small" data-act="arena-leave">‹ Bosses</button><small class="muted">${e ? "🟢 You outclass it: food, potions" + (o ? "" : " and dodging") + " are automatic" : "🔴 Not idle: eat, drink and dodge yourself"}</small></div>\n    <div class="a-boss"><div id="msplat" class="a-spl"></div><div class="a-ic" style="${monFilter(t)}">${t.icon}</div><h2>${t.name}</h2><small>Lv ${fmt(t.lvl)} · ⚡${fmtPow(mTier(t))} vs your ⚡${fmtPow(weaponTier())} / ${fmtPow(armourTier())}${o ? ' · <b class="cb-red">its big hit kills</b>' : ""}</small>\n      <div class="a-bar boss"><i id="a-mhp"></i><span id="a-mhp-t"></span></div></div>\n    <div id="a-warn" class="a-warn" hidden><b>⚠️ ${t.name} winds up a huge attack!</b><button class="btn big danger" data-act="arena-dodge">DODGE</button><small></small></div>\n    ${i}${l}\n    <div class="a-me"><div id="psplat" class="a-spl"></div><div class="row-between"><b>You</b><small>Kills this visit: ${ARENA.kills}</small></div><div class="a-bar me"><i id="a-php"></i><span id="a-php-t"></span></div></div>\n    <div class="a-btns">\n      ${"fight" === n && a.fighting ? `<button class="btn big" data-act="arena-eat">🍖 Eat <small>(<span id="a-food">${fmt(s.n || 0)}</span> ${s.id ? ITEMS[s.id].name : "food"})</small></button>\n        <button class="btn big" data-act="arena-drink">🧪 Drink</button>\n        ${M.spec ? '<button class="btn big" data-act="arena-spec">⚡ Special</button>' : ""}\n        <button class="btn" data-act="arena-flee">🏃 Flee</button>` : "ready" === n ? `<button class="btn big" data-act="arena-go">⚔️ Fight ${t.name}</button>` : ""}\n      ${canAfk(t) ? `<label class="a-auto"><input type="checkbox" data-act="arena-auto" ${ARENA.auto ? "checked" : ""}> Keep fighting (loot fills the chest)</label>` : ""}\n    </div></div>`;
}
function arenaRestore() {
  const t = S.combat;
  if (t.fighting || !isArenaBoss(MONSTER_BY_ID[t.mon])) return;
  const a =
    MONSTER_BY_ID[ARENA.prev] && !isArenaBoss(MONSTER_BY_ID[ARENA.prev])
      ? ARENA.prev
      : (MONSTERS.filter((t) => !t.boss && "overworld" === t.area && !canFight(t)).sort((t, a) => a.lvl - t.lvl)[0] || MONSTERS[0]).id;
  t.mon = a;
}
function toBosses() {
  (arenaRestore(), (UI.cbSec = "bosses"), (UI.region = null), (UI.ctab = "monsters"), (UI.cbxEv = !1), (UI.force = !0), go("combat"));
}
((autoEat = ((t) =>
  function () {
    return !(arenaOn() && !ARENA.manual && S.combat.fighting && !outclass(arenaMon())) && t.apply(this, arguments);
  })(autoEat)),
  (potTick = ((t) =>
    function () {
      const a = S.combat;
      if (!arenaOn() || !a.fighting || outclass(arenaMon())) return t.apply(this, arguments);
      const n = a.pots;
      a.pots = [];
      try {
        return t.apply(this, arguments);
      } finally {
        a.pots = n;
      }
    })(potTick)),
  (killMonster = ((t) =>
    function (a) {
      if (!arenaOn() || a?.id !== ARENA.id) return t.apply(this, arguments);
      const n = { ...S.bank },
        e = S.coins,
        o = t.apply(this, arguments);
      try {
        for (const t in S.bank) {
          const a = (S.bank[t] || 0) - (n[t] || 0);
          a > 0 && (ARENA.loot[t] = (ARENA.loot[t] || 0) + a);
        }
        ((ARENA.loot.__coins = (ARENA.loot.__coins || 0) + Math.max(0, S.coins - e)),
          ARENA.kills++,
          (ARENA.auto && canAfk(a)) || ((S.combat.fighting = !1), (ARENA.state = "won"), OFF || (SFX.play("rare"), burst?.())),
          (UI.force = !0));
      } catch (t) {}
      return o;
    })(killMonster)),
  (die = ((t) =>
    function () {
      const a = arenaOn(),
        n = t.apply(this, arguments);
      return (a && ((ARENA.state = "lost"), (UI.force = !0)), n);
    })(die)),
  (tickCore = ((t) =>
    function (a) {
      const n = t.apply(this, arguments);
      try {
        const t = S.combat,
          a = MONSTER_BY_ID[t.mon];
        !t.fighting ||
          !isArenaBoss(a) ||
          (arenaOn() && !OFF) ||
          (ARENA.id === a.id && ARENA.auto && canAfk(a)) ||
          (retreat(),
          arenaRestore(),
          OFF || toast(`🏃 You left the fight with ${a.name}: bosses are fought in the Boss arena.`, "warn", 3500));
      } catch (t) {}
      try {
        if (arenaOn() && S.combat.fighting && "fight" === ARENA.state && S.combat.mhp > 0) {
          ARENA.t = (ARENA.t || 0) + (a || 0);
          const t = ARENA.t,
            n = arenaMon();
          if (
            (!ARENA.warn &&
              t >= ARENA.next &&
              ((ARENA.warn = t + ("function" == typeof knownFoe && knownFoe(n.id) ? 3.5 : 2.5)),
              (ARENA.dodged = outclass(n) && !deadly(n)),
              arenaPaint()),
            ARENA.warn && t >= ARENA.warn)
          ) {
            if (ARENA.dodged) {
              if (!OFF)
                try {
                  floaterOn("#a-php", "Dodged!", "good");
                } catch (t) {}
            } else {
              const t = S.combat,
                a = deadly(n) ? 1.5 * maxHp() : Math.round(0.45 * maxHp());
              t.hp -= a;
              try {
                (splat("p", a), SFX.play("hurt"));
              } catch (t) {}
              t.hp <= 0 && die();
            }
            ((ARENA.warn = 0), (ARENA.next = t + 15 + 10 * Math.random()));
          }
          arenaPaint();
        }
      } catch (t) {}
      return n;
    })(tickCore)),
  (go = ((t) =>
    function (a) {
      if ("combat" === a)
        try {
          arenaRestore();
        } catch (t) {}
      return t.apply(this, arguments);
    })(go)),
  (VIEWS.boss = () => rebrand(arenaView())),
  (viewSig = ((t) =>
    function () {
      return "boss" === UI.view ? "boss|" + ARENA.id + ARENA.state + S.combat.fighting + ARENA.kills + (ARENA.auto ? 1 : 0) : t();
    })(viewSig)),
  (postRender = ((t) =>
    function () {
      const a = t.apply(this, arguments);
      try {
        "boss" === UI.view && arenaPaint();
      } catch (t) {}
      return a;
    })(postRender)),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest("[data-act]");
      if (!a) return;
      const n = a.dataset.act,
        e = a.dataset.id;
      if (("mon-go" === n || "mon-pick" === n || "arena" === n) && e && isArenaBoss(MONSTER_BY_ID[e]))
        return (t.stopImmediatePropagation(), void arenaOpen(e));
      if ("fight" === n && isArenaBoss(curMon()) && !S.combat.fighting) return (t.stopImmediatePropagation(), void arenaOpen(curMon().id));
      if ("fighttask" === n && isArenaBoss(MONSTER_BY_ID[S.bosshunter?.mon]))
        return (t.stopImmediatePropagation(), void arenaOpen(S.bosshunter.mon));
      if (("area" === n && "bosshunter" === e) || "hunt-open" === n) return (t.stopImmediatePropagation(), void toBosses());
      if (n.startsWith("arena") || "hunt-new" === n) {
        if ((t.stopImmediatePropagation(), "hunt-new" === n)) return huntNew();
        if ("arena-go" === n) return arenaFight();
        if ("arena-eat" === n) return arenaEat();
        if ("arena-drink" === n) return arenaDrink();
        if ("arena-spec" !== n) {
          if ("arena-dodge" !== n) {
            if ("arena-flee" === n) return (retreat(), (ARENA.state = "ready"), (UI.force = !0), void render());
            if ("arena-leave" === n) {
              const t = arenaMon();
              return (
                !S.combat.fighting || (ARENA.auto && canAfk(t)) || retreat(),
                (ARENA.auto && canAfk(t)) || (ARENA.id = null),
                void toBosses()
              );
            }
          } else if (ARENA.warn && !ARENA.dodged) {
            ARENA.dodged = !0;
            try {
              (floaterOn("#a-php", "🌀 Dodging!", "good"), SFX.play("perfect"));
            } catch (t) {}
            arenaPaint();
          }
        } else
          try {
            doSpec();
          } catch (t) {}
      }
    },
    !0,
  ),
  document.addEventListener("change", (t) => {
    const a = t.target.closest('[data-act="arena-auto"]');
    a && (ARENA.auto = !!a.checked);
  }));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.barena{display:flex;flex-direction:column;gap:8px;padding-bottom:20px}.a-top{display:flex;align-items:center;gap:8px}\n.a-boss,.a-me{position:relative}.a-spl{position:absolute;inset:0;pointer-events:none}.a-boss{text-align:center;padding:12px;border-radius:14px;background:radial-gradient(ellipse at 50% 30%,rgba(200,60,40,.25),rgba(0,0,0,.35));border:1px solid var(--edge,#5a4a30)}\n.a-ic{font-size:96px;line-height:1.1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))}.a-boss h2{margin:4px 0}\n.a-bar{position:relative;height:18px;border-radius:9px;background:rgba(0,0,0,.5);overflow:hidden;margin-top:6px}.a-bar i{display:block;height:100%;transition:width .25s}.a-bar.boss i{background:linear-gradient(90deg,#a01a1a,#e04a3a)}.a-bar.me i{background:linear-gradient(90deg,#2a8a3a,#6ad05a)}\n.a-bar span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;text-shadow:0 1px 2px #000}\n.a-warn{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;border-radius:12px;background:rgba(200,30,20,.35);border:2px solid #ff5a3a;animation:aw .5s ease-in-out infinite alternate}.a-warn .btn{min-width:60%;font-size:1.3rem}\n@keyframes aw{to{background:rgba(255,60,40,.5)}}\n.a-me{padding:8px 10px;border-radius:12px;background:rgba(0,0,0,.25);border:1px solid var(--edge,#5a4a30)}\n.a-btns{display:grid;grid-template-columns:1fr 1fr;gap:6px}.a-btns .btn.big{font-size:1rem}.a-btns small{opacity:.8}.a-auto{grid-column:1/-1;font-size:.85rem}\n.a-chest{text-align:center}.a-chest.lost{border-color:#a03a2a!important}.a-loot{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.a-loot span{display:flex;flex-direction:column;align-items:center;font-size:.75rem;max-width:90px}.a-loot .ico{width:40px;height:40px}\n.hunt{display:flex;flex-direction:column;gap:4px}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zx.js
