"use strict";
const FACTIONS = [
  {
    id: "smith",
    icon: "⚒️",
    name: "Smiths' Guild",
    sts: ["mine", "furnace", "anvil"],
    skills: ["mining", "smithing"],
    skin: ["fc_smith_apron", "Guildmaster's apron", "body", "robe", "#8a5a2a"],
  },
  {
    id: "wood",
    icon: "🌲",
    name: "Woodsmen's Lodge",
    sts: ["forest", "fletch", "sawmill", "workbench"],
    skills: ["woodcutting", "fletching", "construction", "darkmagic"],
    skin: ["fc_lodge_hood", "Lodge ranger hood", "head", "hat", "#2a6a2a"],
  },
  {
    id: "coop",
    icon: "🍲",
    name: "Harvest Co-op",
    sts: ["fish", "range", "herb"],
    farm: !0,
    skills: ["fishing", "cooking", "brewing", "farming"],
    skin: ["fc_coop_hat", "Harvest sun hat", "head", "hat", "#d8b84a"],
  },
  {
    id: "art",
    icon: "🧵",
    name: "Artisans' Circle",
    sts: null,
    skills: null,
    skin: ["fc_artisan_cape", "Artisan's mantle", "cape", "cape", "#8a3ab8"],
  },
  {
    id: "league",
    icon: "🗡️",
    name: "Adventurers' League",
    combat: !0,
    skills: ["attack", "strength", "defence", "ranged", "magic", "health", "prayer", "bosshunter"],
    skin: ["fc_league_helm", "League champion helm", "head", "full_helm", "#b83a2a"],
  },
];
((() => {
  const t = new Set(FACTIONS.flatMap((t) => t.sts || [])),
    e = new Set(["dig", "restore", "rooftop_course", "altar", "harbour", "fire"]),
    n = FACTIONS.find((t) => "art" === t.id);
  ((n.sts = STATION_ORDER.filter((n) => !t.has(n) && !e.has(n) && STATION_ACTIONS[n]?.length)),
    (n.skills = [...new Set(n.sts.map((t) => STATIONS[t].skill))]));
})(),
  FACTIONS.forEach((t) => {
    const [e, n, a, o, i] = t.skin;
    (cosmetic(e, n, a, o, i, [0, 0, 0], { value: 6e7, trim: "#ffd84a", untradeable: !0 }),
      (ITEM_ORDER[e] = 1e6 + Object.keys(ITEM_ORDER).length),
      WARD_IDS.includes(e) || WARD_IDS.push(e));
  }));
const FAC_BY_ID = Object.fromEntries(FACTIONS.map((t) => [t.id, t])),
  REP_TIERS = [
    [0, "Neutral"],
    [50, "Friendly"],
    [150, "Honoured"],
    [400, "Revered"],
    [1e3, "Exalted"],
  ],
  repOf = (t) => S.lifetime.rep?.[t] || 0,
  tierOf = (t) => {
    const e = repOf(t);
    let n = 0;
    return (
      REP_TIERS.forEach(([t], a) => {
        e >= t && (n = a);
      }),
      n
    );
  },
  perkTxt = (t, e) =>
    e
      ? `${t.combat ? `+${4 * e}% damage` : `+${5 * e}% speed`} and +${4 * e}% XP in ${
          t.combat
            ? "combat"
            : t.skills
                .map((t) => SKILLS[t]?.name)
                .filter(Boolean)
                .slice(0, 3)
                .join(", ")
        }${e >= 2 ? ` · contract pay ×${fmtD(1 + 0.25 * e)}` : ""}${e >= 4 ? " · 👑 faction wardrobe piece" : ""}`
      : "No perks yet: reach Friendly (50 rep)",
  nice = (t) => {
    if (t < 10) return Math.max(1, Math.round(t));
    const e = Math.pow(10, Math.floor(Math.log10(t)) - 1);
    return Math.round(t / e) * e;
  };
function facPool(t) {
  const e = [];
  if (t.combat) {
    const t = combatLevel();
    for (const n of MONSTERS)
      if (!(n.boss || n.raid || n.crypt || n.season || n.lvl > t + 15 || canFight(n)))
        for (const [t, a, o, i] of n.drops || []) {
          if (t.startsWith("pet:") || "coins" === t || !ITEMS[t] || ITEMS[t].clue || ITEMS[t].untradeable || a < 0.04 || itemSource(t))
            continue;
          const s = 40 + 40 * Math.random();
          e.push({ id: t, q: nice(Math.max(3, (s * Math.min(1, a) * (o + i)) / 2)), w: n.lvl + 5, src: n.name });
        }
  } else {
    for (const n of t.sts) {
      const t = STATIONS[n]?.skill;
      if (!t) continue;
      const a = (STATION_ACTIONS[n] || [])
        .filter((e) => LV[t] >= e.lvl && e.out && 1 === Object.keys(e.out).length)
        .sort((t, e) => e.lvl - t.lvl)
        .slice(0, 5);
      for (const t of a) {
        const [a, o] = Object.entries(t.out)[0];
        if (!ITEMS[a] || ITEMS[a].untradeable || "tool" === ITEMS[a].cat) continue;
        const i = Math.max(2, ((M.rate?.[n] || 0) / Math.max(1, t.hp)) * 60 * ("number" == typeof o ? o : 1));
        e.push({ id: a, q: nice(Math.max(10, i * (25 + 20 * Math.random()))), w: t.lvl + 5, src: STATIONS[n].name });
      }
    }
    if (t.farm)
      for (const t of CROPS)
        !t.livestock &&
          LV.farming >= t.lvl &&
          e.push({
            id: t.cropItem || t.id,
            q: nice((15 + t.lvl) * (1 + 0.2 * fhN()) + 40 * (S.farmlands || []).length),
            w: t.lvl + 5,
            src: "Farming",
          });
  }
  return e.filter((t, e, n) => n.findIndex((e) => e.id === t.id) === e);
}
function rollContract(t) {
  const e = facPool(t);
  if (!e.length) return null;
  const n = Math.min(e.length, tierOf(t.id) >= 2 ? 3 : 2),
    a = [],
    o = [...e];
  for (; a.length < n && o.length;) {
    const t = o.reduce((t, e) => t + e.w, 0);
    let e = Math.random() * t,
      n = 0;
    for (; (e -= o[n].w) > 0 && n < o.length - 1;) n++;
    a.push(o.splice(n, 1)[0]);
  }
  return { f: t.id, items: a.map((t) => [t.id, t.q, 0]), t0: now(), src: a.map((t) => t.src) };
}
function contracts() {
  const t = (S.lifetime.contracts ||= {});
  for (const e of FACTIONS)
    if (!t[e.id]) {
      const n = rollContract(e);
      n && (t[e.id] = n);
    }
  return t;
}
const conPay = (t) => {
    const e = t.items.reduce((t, [e, n]) => t + Math.max(5, ITEMS[e]?.value || 0) * n, 0);
    return Math.round(3 * e * (1 + 0.25 * tierOf(t.f)));
  },
  boughtOf = (t) => Math.min(have(t), S.bought?.[t] || 0),
  ownOf = (t) => (S.locked[t] ? 0 : Math.max(0, have(t) - boughtOf(t))),
  conReady = (t) => t.items.every(([t, e, n]) => n + ownOf(t) >= e),
  REROLL_FREE = 12e5;
function deliver(t) {
  const e = contracts(),
    n = e[t];
  if (!n) return;
  let a = 0;
  for (const t of n.items) {
    const [e, n, o] = t,
      i = Math.min(ownOf(e), n - o);
    i > 0 && (remove(e, i), (t[2] += i), (a += i));
  }
  if (!a)
    return toast(
      n.items.some(([t]) => boughtOf(t))
        ? "📜 Bought items don't count: contracts want things you made or looted yourself."
        : "📜 You have nothing this contract needs yet.",
      "warn",
      4e3,
    );
  if (n.items.every(([, t, e]) => e >= t)) {
    const a = FAC_BY_ID[t],
      o = tierOf(t),
      i = conPay(n),
      s = now() - n.t0 < 72e5,
      r = 10 + (s ? 5 : 0);
    (gainCoins(i), add("mystery_box", 1), Math.random() < 0.1 + 0.05 * o && add(o >= 3 ? "clue_elite" : "clue_hard", 1));
    const c = (S.lifetime.rep ||= {});
    ((c[t] = (c[t] || 0) + r), (S.lifetime.conDone = (S.lifetime.conDone || 0) + 1));
    const l = tierOf(t);
    (toast(
      `📜 ${a.icon} ${a.name} contract complete! +🪙${fmt(i)}, a mystery box and +${r} reputation${s ? " (rush bonus)" : ""}.`,
      "rare",
      6e3,
    ),
      l > o &&
        (!(l >= 4) || S.costume?.[a.skin[0]] > 0 || have(a.skin[0]) || add(a.skin[0], 1),
        setTimeout(
          () =>
            "function" == typeof fanLegend
              ? fanLegend({
                  kind: `${a.icon} REPUTATION UP ${a.icon}`,
                  icon: '<span class="emo">📜</span>',
                  name: `${REP_TIERS[l][1]} with the ${a.name}`,
                  sub: perkTxt(a, l) + (l >= 4 ? `. ${ITEMS[a.skin[0]].name} added to your bank!` : ""),
                })
              : toast(`📜 ${REP_TIERS[l][1]} with the ${a.name}!`, "pet", 6e3),
          400,
        )),
      (e[t] = rollContract(a)),
      recalc());
  } else toast(`📜 Delivered ${fmt(a)} item${1 === a ? "" : "s"} to the ${FAC_BY_ID[t].name}.`);
  ((UI.force = !0), render());
}
recalc4 = ((t) =>
  function () {
    if ((t(), S?.lifetime?.rep))
      for (const t of FACTIONS) {
        const e = tierOf(t.id);
        if (e)
          if (t.combat) M.dmg *= 1 + 0.04 * e;
          else for (const n of t.sts) void 0 !== M.rate[n] && (M.rate[n] *= 1 + 0.05 * e);
      }
  })(recalc4);
const FAC_SKILL = {};
function viewContracts() {
  const t = contracts(),
    e = FACTIONS.map((e) => {
      const n = t[e.id],
        a = tierOf(e.id),
        o = repOf(e.id),
        i = REP_TIERS[a + 1],
        s = REP_TIERS[a][0],
        r = i ? Math.min(100, (100 * (o - s)) / (i[0] - s)) : 100,
        c = n
          ? n.items
              .map(([t, e, a], o) => {
                const i = ownOf(t),
                  r = a >= e;
                return `<div class="con-item ${r ? "ok" : i >= e - a ? "can" : ""}" data-act="info" data-id="${t}">${itemIcon(t)}<div><b>${fmt(e)} × ${ITEMS[t]?.name || t}</b><small>${r ? "✔ delivered" : `${fmt(a)}/${fmt(e)} delivered · you have ${fmt(ownOf(t))}${boughtOf(t) ? ` (+${fmt(boughtOf(t))} bought, don't count)` : ""}${S.locked[t] ? " 🔒 locked" : ""}`}${n.src?.[o] ? ` · from ${n.src[o]}` : ""}</small><div class="bar"><i style="width:${Math.min(100, (100 * a) / e)}%"></i></div></div></div>`;
              })
              .join("")
          : '<p class="small muted">Nothing you can make for them yet. Level their skills to get orders.</p>',
        l = n && now() - n.t0 >= 12e5,
        d = n && conReady(n),
        f = n && n.items.some(([t, e, n]) => n < e && ownOf(t) > 0);
      return `<div class="panel con-card"><div class="con-head"><span class="con-icon">${e.icon}</span><div><b>${e.name}</b><small>${REP_TIERS[a][1]} · ${fmt(o)} rep${i ? ` / ${i[0]} for ${i[1]}` : " · max"}</small><div class="bar rep"><i style="width:${r}%"></i></div></div></div>\n      <small class="con-perk">${a ? "✨ " : ""}${perkTxt(e, a)}</small>\n      ${c}\n      ${n ? `<div class="con-foot"><small>Pays 🪙${fmt(conPay(n))} + mystery box + ${now() - n.t0 < 72e5 ? `15 rep <span class="y">(rush bonus for ${fmtTime((72e5 - (now() - n.t0)) / 1e3)})</span>` : "10 rep"}</small>\n        <div class="row-btns"><button class="btn ${d || f ? "" : "poor"} ${d ? "glow" : ""}" data-act="con-deliver" data-id="${e.id}">${d ? "✅ Complete" : "Deliver what I have"}</button><button class="btn small" data-act="con-reroll" data-id="${e.id}">↻ ${l ? "New order" : fmtTime((12e5 - (now() - n.t0)) / 1e3)}</button></div></div>` : ""}</div>`;
    }).join("");
  return (
    subHead("📜 Contracts") +
    `<div class="panel small">Factions post big orders sized to what you can make. Deliver bit by bit or all at once. Every contract pays coins, a mystery box and <b>reputation</b>, which is kept forever: each tier gives permanent speed and XP in that faction's skills, and Exalted gives their own 👑 wardrobe piece. Done: <b>${fmt(S.lifetime.conDone || 0)}</b>.</div>${e}`
  );
}
function boot41() {
  (boot40(), contracts(), (UI.force = !0), render());
}
(FACTIONS.forEach((t) =>
  t.skills.forEach((e) => {
    FAC_SKILL[e] ||= t.id;
  }),
),
  (gainXP = ((t) =>
    function (e, n) {
      const a = FAC_SKILL[e];
      if (a && S?.lifetime?.rep?.[a]) {
        const t = tierOf(a);
        void t; // v14.68: no XP multipliers
      }
      return t(e, n);
    })(gainXP)),
  (VIEWS.contracts = () => rebrand(viewContracts())),
  HUB_VIEWS.push("contracts"),
  (viewMenu = ((t) =>
    function () {
      const e = contracts(),
        n = Object.values(e).filter((t) => t && conReady(t)).length;
      return t().replace(
        '<button class="hub-tile" data-act="hub" data-id="worldboss">',
        `<button class="hub-tile" data-act="hub" data-id="contracts"><span class="ht-icon">📜</span><b>Contracts</b><small>${n ? `<span class="y">${n} ready to complete</span>` : "5 factions, big orders"}</small></button><button class="hub-tile" data-act="hub" data-id="worldboss">`,
      );
    })(viewMenu)),
  (VIEWS.menu = ((t) =>
    function () {
      return rebrand(t());
    })(viewMenu)),
  (viewSkills = ((t) =>
    function () {
      const e = t();
      if (!S.lifetime.contracts) return e;
      const n = FACTIONS.filter((t) => S.lifetime.contracts[t.id] && conReady(S.lifetime.contracts[t.id]));
      return n.length
        ? `<div class="panel row-between con-nudge"><div>📜 <b>${n.length} contract${n.length > 1 ? "s" : ""} ready</b><br><small class="muted">${n.map((t) => t.icon + " " + t.name).join(" · ")}</small></div><button class="btn" data-act="hub" data-id="contracts">Hand in</button></div>` +
            e
        : e;
    })(viewSkills)),
  (VIEWS.skills = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkills)),
  (viewSig = ((t) =>
    function () {
      return "contracts" === UI.view
        ? "con" +
            JSON.stringify(S.lifetime.contracts) +
            Object.values(S.lifetime.contracts || {})
              .flatMap((t) => (t ? t.items.map(([t]) => have(t)) : []))
              .join() +
            Math.floor(now() / 3e4)
        : "skills" === UI.view
          ? t() + "|cn" + Object.values(S.lifetime.contracts || {}).filter((t) => t && conReady(t)).length
          : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const n = e.dataset.act,
        a = e.dataset.id;
      if (("con-deliver" === n && (t.stopImmediatePropagation(), deliver(a)), "con-reroll" === n)) {
        t.stopImmediatePropagation();
        const e = contracts(),
          n = e[a];
        if (!n) return;
        if (now() - n.t0 < 12e5)
          return toast(
            `↻ A new order is available in ${fmtTime((12e5 - (now() - n.t0)) / 1e3)}. Items already delivered stay with the faction.`,
            "warn",
            4e3,
          );
        ((e[a] = rollContract(FAC_BY_ID[a])), toast("📜 New order posted."), (UI.force = !0), render());
      }
    },
    !0,
  ),
  (ascend = ((t) =>
    function () {
      const e = S,
        n = t.apply(this, arguments);
      if (S !== e) {
        const t = S.lifetime.contracts || {};
        for (const e of FACTIONS) t[e.id] && t[e.id].items.every(([, , t]) => !t) && delete t[e.id];
      }
      return n;
    })(ascend)));
//# sourceURL=ext41.js
