"use strict";
const CS = () => ((S.lifetime ||= {}), (S.lifetime.cs ||= { have: 0, earned: 0, up: {} })),
  csLvl = (e) => CS().up[e] || 0,
  OBS = [
    {
      id: "hours",
      icon: "🌙",
      name: "Night shift",
      max: 11,
      cost: [25, 40, 60, 85, 115, 150, 190, 240, 300, 370, 450],
      desc: (e) => `Work while you're away for ${2 + 2 * e}h`,
    },
    { id: "teams", icon: "👥", name: "Night team", max: 2, cost: [100, 100], desc: (e) => `${1 + e} Night teams work while you're away` },
    {
      id: "ready",
      icon: "✨",
      name: "Star sense",
      max: 1,
      cost: [15],
      desc: () => "Skills that are ready to ascend right now (level cap + tribute in hand) glow on the Skills grid",
    },
    {
      id: "memory",
      icon: "🧠",
      name: "Muscle memory",
      max: 4,
      cost: [30, 60, 100, 150],
      desc: (e) => `After ascending, a skill restarts ${5 * e} levels higher`,
    },
    {
      id: "thrift",
      icon: "⚖️",
      name: "Star thrift",
      max: 5,
      cost: [80, 150, 250, 375, 500],
      desc: (e) => `Tributes need ${5 * e}% fewer materials`,
    },
    {
      id: "headstart",
      icon: "🚀",
      name: "Head start",
      max: 3,
      cost: [150, 300, 500],
      desc: (e) => `After a Transcendence, every station starts with +${5 * e} workers hired`,
    },
  ];
function csMigrate() {
  const e = CS();
  if (e.v) return;
  e.v = 1;
  let s = 0;
  try {
    for (const e of SKILL_ORDER) s += Math.min(starCap(), rankOf(e));
  } catch (e) {}
  ((s += 150 * tcount()), (e.have += s), (e.earned += s));
  const t = S.lifetime.night || 0;
  t && (e.up.hours = Math.max(e.up.hours || 0, Math.min(11, t)));
}
((skAscend = ((e) =>
  function (s) {
    const t = rankOf(s),
      a = e.apply(this, arguments);
    try {
      if (a && rankOf(s) > t && rankOf(s) <= 10) {
        const e = CS();
        (e.have++, e.earned++, OFF || setTimeout(() => toast(`🌟 +1 Captured Star (${e.have})`, "rare", 2500), 900));
      }
      if (a && csLvl("memory")) {
        const e = Math.min(MAX_LVL[s] - 1, (LV[s] || 1) + 5 * csLvl("memory"));
        xpT(s)[e] > S.xp[s] && ((S.xp[s] = xpT(s)[e]), refreshLevels(), applyStars(), recalc());
      }
    } catch (e) {}
    return a;
  })(skAscend)),
  (offlineParts = function () {
    const e = [["Base", 2]];
    (csLvl("hours") && e.push(["🌙 Night shift", 2 * csLvl("hours")]),
      has("long_rest") && e.push(["🛏️ Feather Bed", 2]),
      perk("tireless") && e.push(["⏳ Tireless", 2 * perk("tireless")]));
    const s = S.trans?.perks?.timeless || 0;
    (s && e.push(["✴️ Timeless", 6 * s]), "function" == typeof relicOn && relicOn("fairy") && e.push(["🧚 Fairy's Flight", 4]));
    const t = permBuffs().reduce((e, s) => e + (s.offline || 0), 0);
    return (t && e.push(["📜 Quests", t]), e);
  }));
const nightTeamsMax = () => 1 + Math.min(4, csLvl("teams"));
function nightTeams() {
  const e = nightTeamsMax();
  let s = (S.nightTeams || []).filter((e) => SKILLS[e]).slice(0, e);
  return (
    Array.isArray(S.nightTeams) ||
      (s = SKILL_ORDER.filter((e) => !BATT_CB.has(e))
        .map((e) => [e, (SKILL_STATIONS[e] || []).reduce((e, s) => e + (S.workers?.[s] || 0), 0)])
        .filter((e) => e[1] > 0)
        .sort((e, s) => s[1] - e[1])
        .slice(0, e)
        .map((e) => e[0])),
    s
  );
}
((simulateOffline = ((e) =>
  function () {
    const s = nightTeams(),
      t = {},
      a = S.last;
    try {
      for (const e of STATION_ORDER) {
        const a = STATIONS[e]?.skill;
        a && !BATT_CB.has(a) && !s.includes(a) && S.workers?.[e] && ((t[e] = S.workers[e]), (S.workers[e] = 0));
      }
      recalc();
    } catch (e) {}
    try {
      return e.apply(this, arguments);
    } finally {
      try {
        const e = Math.min(offlineHours(), Math.max(0, (Date.now() - a) / 36e5)),
          n = 0.5 * STATION_ORDER.filter((e) => s.includes(STATIONS[e]?.skill)).reduce((e, s) => e + wageOf(s), 0) * e;
        if (n > 0) {
          const e = Math.min(S.coins, n);
          ((S.coins -= e), (S.lifetime.wages = (S.lifetime.wages || 0) + e));
        }
        for (const e in t) S.workers[e] = t[e];
        recalc();
      } catch (e) {}
    }
  })(simulateOffline)),
  (transcend2 = ((e) =>
    function () {
      const s = tcount(),
        t = e.apply(this, arguments);
      try {
        if (tcount() > s && csLvl("headstart")) {
          for (const e of STATION_ORDER)
            STATIONS[e]?.skill &&
              !BATT_CB.has(STATIONS[e].skill) &&
              (S.workers[e] = Math.min(workerCap(e), (S.workers[e] || 0) + 5 * csLvl("headstart")));
          recalc();
        }
      } catch (e) {}
      return t;
    })(transcend2)),
  (skCost = ((e) =>
    function (s) {
      const t = e.apply(this, arguments);
      try {
        const e = csLvl("thrift");
        e &&
          t.items?.length &&
          !/^(cbmark_|trial_)/.test(t.items[0][0]) &&
          (t.items = t.items.map(([s, t]) => [s, Math.max(1, Math.ceil(t * (1 - 0.05 * e)))]));
      } catch (e) {}
      return t;
    })(skCost)),
  (nightPanel = function () {
    const e = CS(),
      s = nightTeams(),
      t = nightTeamsMax(),
      a = offlineHours();
    return `<div class="panel night obs"><div class="row-between"><div><b>🌟 Star Observatory</b> <small class="muted">· ${fmt(e.have)} Captured Stars</small><br><small class="muted">1 per star a skill earns (up to ★10 each per Transcendence)</small></div></div>\n    <div class="obs-night"><b>🌙 While you're away</b> <small class="muted">· ${a}h · ${s.length}/${t} Night teams work (overtime ×1.5 wages), the rest rest</small>\n      <div class="chips wrap">${s.map((e) => `<span class="chip on">${SKILLS[e].icon} ${SKILLS[e].name}</span>`).join("")}<button class="chip" data-act="night-teams">✏️ Choose</button></div></div>\n    <div class="list">${OBS.map(
      (s) => {
        const t = csLvl(s.id),
          a = t >= s.max,
          n = a ? 0 : s.cost[t];
        return `<div class="upg ${t ? "got" : ""}"><div class="upg-icon"><span class="emo">${s.icon}</span></div><div class="upg-main"><b>${s.name} <small class="muted">${t}/${s.max}</small></b><small>${t ? s.desc(t) : s.desc(1)}${!a && t ? ` → ${s.desc(t + 1)}` : ""}</small></div>${a ? '<span class="y">MAX</span>' : `<button class="btn buy-price ${e.have >= n ? "" : "disabled"}" data-act="obs-buy" data-id="${s.id}">Buy<small>🌟${n}</small></button>`}</div>`;
      },
    ).join("")}</div></div>`;
  }),
  (viewSig = ((e) =>
    function () {
      return "upgrades" === UI.view ? e() + "|cs" + CS().have + JSON.stringify(CS().up) + (S.nightTeams || []).join() : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest('[data-act="obs-buy"],[data-act="night-teams"],[data-act="nt-pick"]');
      if (!s) return;
      e.stopImmediatePropagation();
      const t = s.dataset.act;
      if ("obs-buy" === t) {
        const e = OBS.find((e) => e.id === s.dataset.id),
          t = CS(),
          a = csLvl(e.id);
        if (!e || a >= e.max) return;
        const n = e.cost[a];
        return t.have < n
          ? toast(`You need 🌟${n} Captured Stars.`, "warn")
          : ((t.have -= n),
            (t.up[e.id] = a + 1),
            toast(`${e.icon} ${e.name} → ${e.desc(a + 1)}`, "rare", 4e3),
            recalc(),
            (UI.force = !0),
            void render());
      }
      if ("nt-pick" === t) {
        const e = s.dataset.id,
          t = nightTeams().slice(),
          a = t.indexOf(e);
        if (a >= 0) t.splice(a, 1);
        else if (t.length < nightTeamsMax()) t.push(e);
        else {
          if (1 !== nightTeamsMax()) return toast(`You have ${nightTeamsMax()} Night teams: take one off first.`, "warn");
          t.splice(0, 1, e);
        }
        S.nightTeams = t;
      }
      const a = nightTeams();
      (openModal(
        `<div class="item-modal"><h2>🌙 Night teams (${a.length}/${nightTeamsMax()})</h2><p class="small muted">These skills keep working while you're away, on overtime (wages ×1.5). The rest rest and cost nothing. More teams from the Star Observatory (up to 3).</p>\n    <div class="chips wrap">${SKILL_ORDER.filter(
          (e) => !BATT_CB.has(e) && SKILL_STATIONS[e]?.length,
        )
          .map(
            (e) =>
              `<button class="chip ${a.includes(e) ? "on" : ""}" data-act="nt-pick" data-id="${e}">${SKILLS[e].icon} ${SKILLS[e].name}</button>`,
          )
          .join("")}</div>\n    <div class="row-btns"><button class="btn big" data-act="close">Done</button></div></div>`,
      ),
        (UI.force = !0));
    },
    !0,
  ),
  (VIEWS.skills = ((e) =>
    function () {
      const s = e();
      if (!csLvl("ready")) return s;
      try {
        const e = document.createElement("template");
        return (
          (e.innerHTML = s),
          e.content.querySelectorAll(".skill-cell[data-id]").forEach((e) => {
            const s = e.dataset.id;
            try {
              skReady(s) && costOk(skCost(s)) && e.classList.add("asc-ready");
            } catch (e) {}
          }),
          e.innerHTML
        );
      } catch (e) {
        return s;
      }
    })(VIEWS.skills)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "@keyframes ascGlow{0%,100%{box-shadow:0 0 0 1px #b48cff,0 0 8px rgba(180,140,255,.45)}50%{box-shadow:0 0 0 2px #d8b8ff,0 0 16px rgba(200,160,255,.75)}}\n.skill-cell.asc-ready{border-color:#b48cff!important;animation:ascGlow 1.8s ease-in-out infinite}.skill-cell.asc-ready .sc-name::after{content:' 🌀';}\n.obs .obs-night{margin:6px 0 8px;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.2)}"),
    document.head.appendChild(e));
}
((VIEWS.ascension = ((e) =>
  function () {
    let s = e();
    try {
      ((s = s.replace(/<span class="chip">([^<]*?) ([^<]*?) (\d+) <small class="muted">/g, (e, s, t, a) => {
        const n = SPERKS.find((e) => e.icon === s && e.name === t);
        return n
          ? `<span class="chip sp-own" data-act="sp-refund" data-id="${n.id}" title="Refund for half a pick">${s} ${t} ${a} <small class="muted">`
          : e;
      })),
        (S.spHalf || 0) > 0 &&
          (s = s.replace(/(<span class="chip sp-own")/, '<small class="y">½ pick banked · refund one more for a new pick </small>$1')));
    } catch (e) {}
    return s;
  })(VIEWS.ascension)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest('[data-act="sp-refund"],[data-act="sp-refund-yes"]');
      if (!s) return;
      e.stopImmediatePropagation();
      const t = s.dataset.id,
        a = SPERKS.find((e) => e.id === t);
      if (a && S.sperks?.[t] > 0) {
        if ("sp-refund" === s.dataset.act)
          return openModal(
            `<div class="item-modal"><h2>↩️ Refund ${a.icon} ${a.name}?</h2><p>Take back one level of ${a.name} (${a.desc(S.sperks[t])}). You get <b>half a pick</b> back: two refunds make one new pick.</p><div class="row-btns"><button class="btn big danger" data-act="sp-refund-yes" data-id="${t}">Refund</button><button class="btn" data-act="close">Keep it</button></div></div>`,
          );
        (S.sperks[t]--,
          S.sperks[t] || delete S.sperks[t],
          (S.spHalf = (S.spHalf || 0) + 1),
          S.spHalf >= 2 && ((S.spHalf -= 2), (S.spUsed = Math.max(0, (S.spUsed || 0) - 1)), S.spOffer || spRoll()),
          closeModal(),
          recalc(),
          toast(`↩️ ${a.name} refunded: ${S.spHalf ? "½ pick banked" : "a new pick is ready"}.`, "rare", 3500),
          (UI.force = !0),
          render());
      }
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent = ".chip.sp-own{cursor:pointer}.chip.sp-own:hover{filter:brightness(1.2)}"), document.head.appendChild(e));
}
function nextStarPanel(e) {
  const s = rankOf(e) + 1;
  if (s > 14) return "";
  const t = (SKILL_STATIONS[e] || [])
    .flatMap((e) => STATION_ACTIONS[e] || [])
    .filter((t) => t && !t.retired && !t.star && !t.crate && t._s === s && (t._L ?? 0) <= (MAX_LVL[e] || 99));
  if (!t.length)
    return `<div class="panel small muted">⭐ ★${s} opens nothing new for ${SKILLS[e].name} in this Transcendence: it's speed, XP and its star perk.</div>`;
  const lvlAt = (e) => {
      try {
        return ladderL(e, s);
      } catch (s) {
        return e._L;
      }
    },
    a = t
      .sort((e, s) => lvlAt(e) - lvlAt(s))
      .slice(0, 10)
      .map((s) => {
        const t = s.spot ? s.spot.map((e) => e[0]) : Object.keys(s.out || {}),
          a = {};
        for (const s of t)
          for (const t of Object.values(ACTIONS)) {
            if (!t || t.retired || t.star || !t.inp?.[s]) continue;
            const n = STATIONS[t.st]?.skill;
            n && n !== e && !PACE_CB.has(n) && (a[n] = Math.min(a[n] ?? 99, t._s ?? 0));
          }
        const n = Object.entries(a)
            .slice(0, 3)
            .map(
              ([e, s]) =>
                `<span class="${rankOf(e) >= s ? "cb-green" : "cb-red"}">${rankOf(e) >= s ? "✓" : "✗"} ${SKILLS[e].name} ★${s}</span>`,
            )
            .join(" "),
          i = VAR_OF[s.id] || s.variantOf ? ' <small class="muted">(richer)</small>' : "";
        return `<div class="ns-row"><span>${itemIcon(t[0] || "")}</span><div><b>${s.name}</b>${i} <small class="muted">Lv ${lvlAt(s)}</small>${n ? `<br><small>uses: ${n}</small>` : ""}</div></div>`;
      })
      .join("");
  return `<div class="panel ns"><h3>⭐ Next star: ★${s} opens</h3>${a}${t.length > 10 ? `<small class="muted">+${t.length - 10} more</small>` : ""}</div>`;
}
VIEWS.skill = ((e) =>
  function () {
    const s = e();
    try {
      const e = UI.skill;
      if (e && SKILLS[e] && !PACE_CB.has(e)) return s + nextStarPanel(e);
    } catch (e) {}
    return s;
  })(VIEWS.skill);
{
  const e = document.createElement("style");
  ((e.textContent =
    ".ns .ns-row{display:flex;gap:8px;align-items:center;padding:4px 0;border-top:1px solid rgba(255,255,255,.05)}.ns .ns-row .ico{width:28px;height:28px}.ns .ns-row small{font-size:.72rem}"),
    document.head.appendChild(e));
}
//# sourceURL=ext142zk.js
