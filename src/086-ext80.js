"use strict";
const BOON_FAM = {
    gather: { name: "Gathering", icon: "⛏️", sts: ["mine", "forest", "fish", "hunt", "harbour", "dig"] },
    craft: {
      name: "Crafting",
      icon: "🔨",
      sts: ["furnace", "anvil", "craft", "fletch", "herb", "range", "fire", "sawmill", "workbench", "runealtar", "altar", "restore"],
    },
    combat: { name: "Combat", icon: "⚔️" },
    fortune: { name: "Fortune", icon: "🍀" },
    mind: { name: "Mind", icon: "📚" },
    crew: { name: "Crew", icon: "👷" },
  },
  BOONS = [
    ["strongback", "gather", "c", "Strong back", "💪", { gat: 0.05 }, "Gathering +5%"],
    ["keeneye", "gather", "r", "Keen eye", "👁️", { gat: 0.1 }, "Gathering +10%"],
    ["greenthumb", "gather", "c", "Green thumb", "🌱", { grow: 0.06, gat: 0.02 }, "Crops grow 6% faster, Gathering +2%"],
    ["motherlode", "gather", "e", "Motherlode", "💎", { gat: 0.18, luck: 0.03 }, "Gathering +18%, rare drops +3%"],
    ["steadyhands", "craft", "c", "Steady hands", "🖐️", { cra: 0.05 }, "Crafting stations +5%"],
    ["masterstouch", "craft", "r", "Master's touch", "🔨", { cra: 0.1 }, "Crafting stations +10%"],
    ["hotforge", "craft", "c", "Hot forge", "🔥", { cra: 0.04, tap: 0.04 }, "Crafting +4%, tap power +4%"],
    ["grandmaster", "craft", "e", "Grandmaster", "🏅", { cra: 0.18, xp: 0.03 }, "Crafting +18%, all XP +3%"],
    ["whetstone", "combat", "c", "Whetstone", "🗡️", { dmg: 0.05 }, "Damage +5%"],
    ["battlehard", "combat", "r", "Battle-hardened", "🛡️", { dmg: 0.08, cxp: 0.06 }, "Damage +8%, combat XP +6%"],
    ["drillmaster", "combat", "c", "Drill master", "🎯", { cxp: 0.07 }, "Combat XP +7%"],
    ["warborn", "combat", "e", "Warborn", "🐉", { dmg: 0.16, cxp: 0.1 }, "Damage +16%, combat XP +10%"],
    ["luckycoin", "fortune", "c", "Lucky coin", "🍀", { luck: 0.04 }, "Rare drops +4%"],
    ["merchant", "fortune", "c", "Merchant", "🪙", { sell: 0.06 }, "Sell prices +6%"],
    ["sigilecho", "fortune", "r", "Sigil echo", "🔆", { sig: 0.08 }, "Sigils per ascension +8%"],
    ["treasure", "fortune", "e", "Treasure sense", "🗝️", { luck: 0.1, sell: 0.08 }, "Rare drops +10%, sell prices +8%"],
    ["studious", "mind", "c", "Studious", "📖", { xp: 0.03 }, "All XP +3%"],
    ["prodigy", "mind", "r", "Prodigy", "🧠", { xp: 0.06 }, "All XP +6%"],
    ["focus", "mind", "c", "Focus", "🧘", { tap: 0.08 }, "Tap power +8%"],
    ["enlightened", "mind", "e", "Enlightened", "✨", { xp: 0.1, tap: 0.06 }, "All XP +10%, tap power +6%"],
    ["whistle", "crew", "c", "Foreman's whistle", "📯", { crew: 0.05 }, "Workers +5% speed"],
    ["unionrep", "crew", "r", "Union rep", "🤝", { crew: 0.1 }, "Workers +10% speed"],
    ["shiftbell", "crew", "c", "Shift bell", "🔔", { crew: 0.03, gat: 0.02, cra: 0.02 }, "Workers +3%, every station +2%"],
    ["guildcharter", "crew", "e", "Guild charter", "📜", { crew: 0.18 }, "Workers +18% speed"],
  ].map(([e, n, t, o, a, r, c]) => ({ id: e, fam: n, rar: t, name: o, icon: a, fx: r, txt: c })),
  BOON_BY = Object.fromEntries(BOONS.map((e) => [e.id, e])),
  RAR = { c: ["Common", "#b8b8b8", 70], r: ["Rare", "#5aa8ff", 25], e: ["Epic", "#c070ff", 5] },
  boons = () => (S.boons ||= {}),
  famCount = (e) => Object.entries(boons()).reduce((n, [t, o]) => n + (BOON_BY[t]?.fam === e ? o : 0), 0),
  famSets = (e) => Math.floor(famCount(e) / 5),
  boonPow = () => (edictOn("mastery") ? 1.5 : 1);
function boonTotals() {
  const e = {};
  for (const [n, t] of Object.entries(boons())) {
    const o = BOON_BY[n];
    if (!o) continue;
    const a = 1 + 0.25 * famSets(o.fam);
    for (const n in o.fx) e[n] = (e[n] || 0) + o.fx[n] * t * a * boonPow();
  }
  return e;
}
function rollBoons() {
  const e = edictOn("mastery") ? 4 : 3,
    n = [],
    t = BOONS.slice();
  for (; n.length < e && t.length;) {
    let e = 100 * Math.random();
    const o = e < RAR.e[2] ? "e" : e < RAR.e[2] + RAR.r[2] ? "r" : "c",
      a = t.filter((e) => e.rar === o && !n.includes(e.id)),
      r = (a.length ? a : t.filter((e) => !n.includes(e.id)))[Math.floor(Math.random() * (a.length || t.length))];
    if (!r) break;
    (n.push(r.id), t.splice(t.indexOf(r), 1));
  }
  ((S.boonOffer = n), (S.boonReroll = 1));
}
function pickBoon(e) {
  if (!S.boonOffer?.includes(e)) return;
  const n = BOON_BY[e],
    t = famSets(n.fam);
  ((boons()[e] = (boons()[e] || 0) + 1),
    (S.boonOffer = null),
    recalc(),
    OFF ||
      (toast(`${n.icon} <b>${n.name}</b>: ${n.txt}.`, "rare", 3500),
      famSets(n.fam) > t &&
        toast(
          `${BOON_FAM[n.fam].icon} <b>${BOON_FAM[n.fam].name} set ${famSets(n.fam)}</b>: your ${BOON_FAM[n.fam].name.toLowerCase()} boons are now ×${(1 + 0.25 * famSets(n.fam)).toFixed(2)} as strong!`,
          "pet",
          5e3,
        )));
}
function autoPickBoon() {
  if (!S.boonOffer?.length) return;
  const e = { e: 3, r: 2, c: 1 },
    n = S.boonOffer.slice().sort((n, t) => e[BOON_BY[t].rar] - e[BOON_BY[n].rar] || famCount(BOON_BY[t].fam) - famCount(BOON_BY[n].fam))[0],
    t = OFF;
  OFF = !0;
  try {
    pickBoon(n);
  } finally {
    OFF = t;
  }
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.asc)) return;
    const n = boonTotals();
    for (const e of STATION_ORDER) {
      let t = 1;
      (BOON_FAM.gather.sts.includes(e) && (t *= 1 + (n.gat || 0)),
        BOON_FAM.craft.sts.includes(e) && (t *= 1 + (n.cra || 0)),
        void 0 !== M.rate[e] && (M.rate[e] *= t * (1 + (n.crew || 0))),
        void 0 !== M.tap?.[e] && (M.tap[e] *= t * (1 + (n.tap || 0))));
    }
    ((M.xp *= 1 + (n.xp || 0)),
      (M.cxp *= 1 + (n.cxp || 0)),
      (M.dmg *= 1 + (n.dmg || 0)),
      (M.luck *= 1 + (n.luck || 0)),
      (M.sell *= 1 + (n.sell || 0)),
      n.grow && (M.grow /= 1 + n.grow));
  })(recalc4)),
  (sigilGain = ((e) =>
    function () {
      const n = boonTotals();
      return Math.floor(e() * (1 + (n.sig || 0)) * (edictOn("echo") ? 1.5 : 1));
    })(sigilGain)));
const EDICTS = [
    {
      id: "harvest",
      icon: "🌾",
      name: "Edict of Plenty",
      desc: "Every gathering station works 2× as fast",
      st: BOON_FAM.gather.sts,
      mult: 2,
    },
    {
      id: "artisan",
      icon: "🏛️",
      name: "Edict of the Artisan",
      desc: "Every crafting station works 2× as fast",
      st: BOON_FAM.craft.sts,
      mult: 2,
    },
    { id: "legion", icon: "👷", name: "Edict of the Legion", desc: "Workers work 2× as fast and your crew never needs meals" },
    { id: "war", icon: "⚔️", name: "Edict of War", desc: "Damage ×2 and combat XP ×2" },
    { id: "scholar", icon: "📚", name: "Edict of the Scholar", desc: "All XP ×1.75" },
    { id: "gold", icon: "👑", name: "Edict of Gold", desc: "Sell prices ×3" },
    { id: "fortune", icon: "🍀", name: "Edict of Fortune", desc: "Rare drops ×2" },
    { id: "echo", icon: "🔆", name: "Edict of Echoes", desc: "Ascensions give +50% sigils" },
    { id: "swift", icon: "🌀", name: "Edict of the Swift", desc: "Ascension requirement −12%" },
    { id: "mastery", icon: "🌟", name: "Edict of Mastery", desc: "Ascensions offer 4 boons instead of 3, and all boons are 50% stronger" },
    { id: "legacy", icon: "🎖️", name: "Edict of Legacy", desc: "Every ascension starts your skills at 30% of their cap" },
    { id: "hands", icon: "🧤", name: "Edict of Hands", desc: "Tap power ×4" },
  ],
  EDICT_BY = Object.fromEntries(EDICTS.map((e) => [e.id, e])),
  edicts = () => (S.edicts ||= []),
  edictOn = (e) => !!S?.edicts?.includes(e);
function rollEdicts() {
  const e = EDICTS.filter((e) => !edicts().includes(e.id)).sort(() => Math.random() - 0.5);
  ((S.edictOffer = e.slice(0, 3).map((e) => e.id)), S.edictOffer.length || (S.edictOffer = null));
}
function pickEdict(e) {
  S.edictOffer?.includes(e) &&
    (edicts().push(e),
    (S.edictOffer = null),
    applyCaps(),
    refreshLevels(),
    recalc(),
    OFF || toast(`${EDICT_BY[e].icon} <b>${EDICT_BY[e].name}</b> is law: ${EDICT_BY[e].desc}.`, "pet", 6e3));
}
function autoPickEdict() {
  if (S.edictOffer?.length) {
    const e = OFF;
    OFF = !0;
    try {
      pickEdict(S.edictOffer[0]);
    } finally {
      OFF = e;
    }
  }
}
((recalc4 = ((e) =>
  function () {
    if ((e(), S?.edicts?.length)) {
      for (const e of EDICTS)
        if (e.st && edictOn(e.id))
          for (const n of e.st) (void 0 !== M.rate[n] && (M.rate[n] *= e.mult), void 0 !== M.tap?.[n] && (M.tap[n] *= e.mult));
      if (edictOn("legion")) for (const e of STATION_ORDER) void 0 !== M.rate[e] && (M.rate[e] *= 2);
      if (edictOn("hands")) for (const e of STATION_ORDER) void 0 !== M.tap?.[e] && (M.tap[e] *= 4);
      (edictOn("war") && ((M.dmg *= 2), (M.cxp *= 2)),
        edictOn("scholar") && (M.xp *= 1.75),
        edictOn("gold") && (M.sell *= 3),
        edictOn("fortune") && (M.luck *= 2));
    }
  })(recalc4)),
  "function" == typeof mealRate &&
    (mealRate = ((e) =>
      function () {
        return edictOn("legion") ? 0 : e();
      })(mealRate)),
  (ascReqCalc = ((e) =>
    function () {
      return Math.round(e() * (edictOn("swift") ? 0.88 : 1));
    })(ascReqCalc)),
  (ascend = ((e) =>
    function () {
      const n = S,
        t = S.asc?.count || 0;
      S.boonOffer?.length && autoPickBoon();
      const o = S.boons,
        a = S.edicts,
        r = S.edictOffer,
        c = e.apply(this, arguments);
      return (
        S !== n &&
          (S.asc?.count || 0) > t &&
          ((S.boons = o || {}),
          (S.edicts = a || []),
          (S.edictOffer = r || null),
          edictOn("legacy") &&
            SKILL_ORDER.forEach((e) => {
              const n = Math.max(1, Math.floor(0.3 * (MAX_LVL[e] || 99)));
              S.xp[e] = Math.max(S.xp[e] || 0, xpT(e)[n] || 0);
            }),
          rollBoons(),
          refreshLevels(),
          recalc()),
        c
      );
    })(ascend)),
  (transcend2 = ((e) =>
    function (n) {
      const t = tcount(),
        o = S.edicts;
      S.edictOffer?.length && autoPickEdict();
      const a = S.edicts;
      (e(n),
        tcount() > t &&
          ((S.edicts = (a || o || []).slice()),
          (S.boons = {}),
          (S.boonOffer = null),
          rollEdicts(),
          applyCaps(),
          refreshLevels(),
          recalc(),
          n && autoPickEdict()));
    })(transcend2)));
const rarTag = (e) => `<span class="rar" style="color:${RAR[e][1]}">${RAR[e][0]}</span>`,
  boonSpan = (e) =>
    tcount() > 0 || ("function" == typeof transRevealed && transRevealed())
      ? e
        ? "reset when you Transcend"
        : "lasts for the rest of this Transcendence"
      : "kept through every ascension";
function boonOfferPanel() {
  return S.boonOffer?.length
    ? `<div class="panel glow boon-offer"><h3>🌟 Choose a boon <small class="muted">· ${boonSpan()}</small></h3><div class="boon-cards">${S.boonOffer
        .map((e) => {
          const n = BOON_BY[e],
            t = BOON_FAM[n.fam],
            o = famCount(n.fam);
          return `<button class="boon-card rar-${n.rar}" data-act="boon-pick" data-id="${e}"><span class="bc-icon">${n.icon}</span><b>${n.name}</b>${rarTag(n.rar)}<small>${n.txt}${boonPow() > 1 ? " (×1.5)" : ""}</small><small class="muted">${t.icon} ${t.name} ${o}/${5 * (famSets(n.fam) + 1)} to set ${famSets(n.fam) + 1}</small></button>`;
        })
        .join(
          "",
        )}</div>\n    ${S.boonReroll ? `<button class="btn small" data-act="boon-reroll">🎲 Reroll (${S.boonReroll} free)</button>` : ""}</div>`
    : "";
}
function boonListPanel() {
  const e = Object.entries(boons());
  if (!e.length && !S.boonOffer?.length) return "";
  const n = boonTotals(),
    t = {
      gat: "Gathering",
      cra: "Crafting",
      crew: "Workers",
      tap: "Tap power",
      xp: "All XP",
      cxp: "Combat XP",
      dmg: "Damage",
      luck: "Rare drops",
      sell: "Sell prices",
      sig: "Sigils",
      grow: "Crop speed",
    };
  return `<div class="panel small boon-list"><h3>🌟 Your boons <small class="muted">· ${boonSpan(1)}</small></h3>\n    <div class="fam-row">${Object.entries(
    BOON_FAM,
  )
    .map(([e, n]) => {
      const t = famCount(e);
      return `<span class="fam ${famSets(e) ? "on" : ""}">${n.icon} ${n.name} <b>${t}</b>${famSets(e) ? ` · set ${famSets(e)} ×${(1 + 0.25 * famSets(e)).toFixed(2)}` : ` · ${5 - (t % 5)} to set`}</span>`;
    })
    .join(
      "",
    )}</div>\n    <div class="fam-row">${e.map(([e, n]) => `<span class="chip">${BOON_BY[e]?.icon} ${BOON_BY[e]?.name} ×${n}</span>`).join("") || '<small class="muted">None yet.</small>'}</div>\n    <small>${Object.entries(
    n,
  )
    .map(([e, n]) => `${t[e] || e} <b class="y">+${Math.round(100 * n)}%</b>`)
    .join(" · ")}</small></div>`;
}
function edictOfferPanel() {
  return S.edictOffer?.length
    ? `<div class="panel glow edict-offer"><h3>📜 Proclaim an edict <small class="muted">· permanent through every Transcendence</small></h3><div class="boon-cards">${S.edictOffer
        .map((e) => {
          const n = EDICT_BY[e];
          return `<button class="boon-card edict" data-act="edict-pick" data-id="${e}"><span class="bc-icon">${n.icon}</span><b>${n.name}</b><small>${n.desc}</small></button>`;
        })
        .join("")}</div></div>`
    : "";
}
function edictListPanel() {
  return edicts().length
    ? `<div class="panel small"><h3>📜 Your edicts</h3><div class="list">${edicts()
        .map((e) => {
          const n = EDICT_BY[e];
          return `<div class="upg got"><div class="upg-icon">${n.icon}</div><div class="upg-main"><b>${n.name}</b><small>${n.desc}</small></div></div>`;
        })
        .join("")}</div></div>`
    : tcount()
      ? ""
      : '<div class="panel small muted">📜 Each Transcendence lets you proclaim an <b>edict</b>: a big, permanent, game-changing bonus (choose 1 of 3).</div>';
}
((viewAscension = ((e) =>
  function () {
    let n = e();
    const t = edictOfferPanel() + boonOfferPanel();
    if (((n = n.replace('<div class="ctabs asc-tabs">', boonListPanel() + '<div class="ctabs asc-tabs">')), !t)) return n;
    const o = ['<div class="panel glow omen-offer">', "Ascension milestones"].map((e) => n.indexOf(e)).filter((e) => e >= 0);
    let a = o.length ? Math.min(...o) : -1;
    return (
      a >= 0 && "<div " !== n.slice(a, a + 5) && (a = n.lastIndexOf('<div class="panel', a)),
      a > 0 ? n.slice(0, a) + t + n.slice(a) : t + n
    );
  })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)),
  (viewTranscend = ((e) =>
    function () {
      return e().replace(/(<div class="panel"><h3>✴️ The Pantheon)/, edictOfferPanel() + edictListPanel() + "$1");
    })(viewTranscend)),
  (VIEWS.transcend = ((e) =>
    function () {
      return rebrand(e());
    })(viewTranscend)),
  (viewSkills = ((e) =>
    function () {
      const n = e();
      return edictOfferPanel() + boonOfferPanel() + n;
    })(viewSkills)),
  (VIEWS.skills = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkills)),
  (viewSig = ((e) =>
    function () {
      return (
        e() +
        "|bo" +
        (S.boonOffer || []).join() +
        (S.edictOffer || []).join() +
        Object.keys(S.boons || {}).length +
        (S.edicts || []).length +
        (S.boonReroll || 0)
      );
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const n = e.target.closest('[data-act="boon-pick"],[data-act="boon-reroll"],[data-act="edict-pick"]');
      if (!n) return;
      e.stopImmediatePropagation();
      const t = n.dataset.act;
      if ("boon-pick" === t) pickBoon(n.dataset.id);
      else if ("boon-reroll" === t) {
        if (S.boonReroll > 0) {
          const e = S.boonReroll - 1;
          (rollBoons(), (S.boonReroll = e));
        }
      } else pickEdict(n.dataset.id);
      (SFX.play?.("ach"), (UI.force = !0), render());
    },
    !0,
  ));
const css80 = document.createElement("style");
function boot80() {
  (boot79(), recalc(), (UI.force = !0), render());
}
((css80.textContent =
  ".boon-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:6px 0}\n.boon-card{display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;padding:10px 8px;border-radius:10px;background:rgba(255,255,255,.05);border:2px solid #777;color:inherit;font:inherit;cursor:pointer}\n.boon-card.rar-r{border-color:#5aa8ff}.boon-card.rar-e{border-color:#c070ff;box-shadow:0 0 12px rgba(192,112,255,.35)}.boon-card.edict{border-color:#e8c060;box-shadow:0 0 14px rgba(232,192,96,.35)}\n.boon-card .bc-icon{font-size:28px}.boon-card small{opacity:.9}.rar{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}\n.fam-row{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.fam{background:rgba(255,255,255,.05);border-radius:8px;padding:2px 7px;font-size:12px}.fam.on{background:rgba(232,192,96,.15)}"),
  document.head.appendChild(css80));
//# sourceURL=ext80.js
