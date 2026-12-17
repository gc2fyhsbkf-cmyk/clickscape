"use strict";
const PET_HOURS = 100,
  PET_FARM = 1 / 1500;
let PET_TICK = null;
tickCore = ((e) =>
  function (t) {
    const a = PET_TICK;
    PET_TICK = { dt: t, seen: new Set() };
    try {
      e(t);
    } finally {
      PET_TICK = a;
    }
  })(tickCore);
const petLuck = () => Math.min(2.5, Math.sqrt(Math.max(1, M.luck || 1)));
rollPet = function (e, t) {
  if (!t || !S?.pets) return;
  if (!PET_BY_ST) {
    PET_BY_ST = {};
    for (const [e, t] of Object.entries(PETS)) t.st && t.chance && (PET_BY_ST[t.st] ||= []).push(e);
  }
  const a = PET_BY_ST[e];
  if (!a) return;
  let s;
  if ("farm" === e) s = 1 - Math.pow(1 - PET_FARM * petLuck(), Math.min(t, 1e3));
  else {
    let a;
    if (PET_TICK) {
      if (PET_TICK.seen.has(e)) return;
      (PET_TICK.seen.add(e), (a = PET_TICK.dt));
    } else a = Math.min(4, 1.5 * t);
    s = (a / 36e4) * petLuck();
  }
  for (const e of a) !S.pets[e] && rnd() < s && givePet(e);
};
const PET_ONEOFF = new Set(["magmor", "pyraxis", "avatar_of_ascension"]),
  PET_SRC = {};
for (const e of MONSTERS) {
  let t = !1;
  for (const a of [e.d0, e.drops])
    for (const s of a || []) String(s[0]).startsWith("pet:") && !s._pn && ((s[1] /= PET_ONEOFF.has(e.id) ? 2 : 3), (s._pn = 1), (t = !0));
  for (const t of e.d0 || e.drops || []) String(t[0]).startsWith("pet:") && (PET_SRC[t[0].slice(4)] ||= [e, t[1]]);
  t && (e.tierV = -1);
}
actInfo = ((e) =>
  function (t) {
    (e(t),
      document.querySelectorAll("#modal .ai-row small").forEach((e) => {
        /^pet · /.test(e.textContent) &&
          (e.innerHTML = e.innerHTML.replace(/pet · [^·]+·/, `pet · about 1 per ${Math.round(100 / petLuck())} hours of work here ·`));
      }));
  })(actInfo);
const PET_CAT = [
  ["skill", "⛏️ Skilling pets"],
  ["boss", "🐉 Boss & monster pets"],
  ["raid", "🏛️ Raids & challenges"],
  ["event", "🎉 Event pets"],
  ["other", "✨ Special pets"],
];
function petCat(e) {
  const t = PETS[e];
  return t.st && "combat" !== t.st
    ? "skill"
    : /halloween|christmas|easter|event|season/i.test(t.desc)
      ? "event"
      : PET_SRC[e]
        ? "boss"
        : /ToB|ToA|CoX|Gauntlet|Crystal Trial|raid|Inferno|Colosseum/i.test(t.desc) || "olmlet" === e
          ? "raid"
          : "other";
}
function petRarity(e) {
  const t = petCat(e);
  if ("skill" === t) return ["rare", "Rare"];
  if ("boss" === t) {
    const t = PET_SRC[e][1];
    return t <= 1 / 1500 ? ["legend", "Legendary"] : t <= 1 / 700 ? ["epic", "Epic"] : ["rare", "Rare"];
  }
  return "raid" === t ? ["epic", "Epic"] : "event" === t ? ["event", "Event"] : ["unique", "Unique"];
}
const PET_HINT = {
  snail: "🌱 Farming harvests",
  olmlet: "🏛️ Chambers raid",
  wolfbeast: "📜 Master treasure maps",
  crystalling: "💎 Crystal Trial",
  lil_zik: "🩸 Theatre raid",
  tumekens_guardian: "🏺 Tombs raid",
  kovac: "⚒️ Foundry crates",
  voidborn_protector: "🌀 Rift pouches",
  explorer: "🧭 Expeditions",
  phoenix: "🔥 Frostheart (Firemaking)",
  tiny_tempor: "🌩️ Stormspirit (Fishing)",
  lavaling: "🌋 Magma Titan (Mining)",
};
function petWhere(e) {
  const t = PETS[e],
    a = petCat(e);
  if (PET_HINT[e]) return PET_HINT[e];
  if ("skill" === a) {
    const e = STATIONS[t.st]?.skill;
    return e ? `${SKILLS[e].icon} ${SKILLS[e].name}` : "⛏️ Skilling";
  }
  if ("boss" === a) {
    const [t, a] = PET_SRC[e];
    return `${t.icon || "⚔️"} ${t.name} · 1/${fmt(Math.round(1 / (a * (M.luck || 1))))}`;
  }
  const s = /\(([^)]+)\)/.exec(t.desc);
  return s ? s[1].replace(/ pet$/i, "") : "Somewhere special";
}
const petHue = (e) => {
  let t = 0;
  for (const a of e) t = (31 * t + a.charCodeAt(0)) % 360;
  return t;
};
function petPic(e, t = 56, a = {}) {
  const s = PETS[e],
    o = !!S.pets[e] && !a.locked,
    n = o && "function" == typeof evoOf ? evoOf(e) : 0,
    [r] = petRarity(e);
  return `<span class="ppic r-${r} ${o ? "" : "locked"} ${a.bob ? "bob" : ""} evo${n}" style="--h:${petHue(e)};--s:${t}px"><i class="pp-aura"></i><span class="pp-emo">${s.icon}</span>${n ? `<b class="pp-evo">${2 === n ? "👑" : "⭐"}</b>` : ""}</span>`;
}
const petBonus = (e) => PETS[e].desc.replace(/\s*\([^)]*\)\s*$/, "");
function petPips(e) {
  const t = petLvl(e);
  return `<span class="pips">${Array.from({ length: 10 }, (e, a) => `<i class="${a < t ? "on" : ""}"></i>`).join("")}</span>`;
}
function petModal(e) {
  const t = PETS[e],
    a = !!S.pets[e],
    [s, o] = petRarity(e),
    n = follower(),
    r = a ? evoOf(e) : 0,
    p = a ? petLvl(e) : 0;
  openModal(
    rebrand(
      `<div class="pet-modal" style="--h:${petHue(e)}"><div class="pm-stage">${petPic(e, 120, { bob: a })}</div>\n    <span class="pm-rar r-${s}">${o}</span><h2>${a ? ("function" == typeof evoName ? evoName(e) : t.name) : "???"}</h2>\n    <p class="small">${a ? petBonus(e) : "Not found yet."}</p>\n    <div class="stats">${a ? `<div>Pet level</div><b class="y">${p}/10</b><div>Evolution</div><b>${EVO[r].n || "Young"}</b>` : ""}<div>Found from</div><b>${petWhere(e)}</b></div>\n    <div class="row-btns">${a ? (n?.id === e ? '<button class="btn" disabled>Following you</button>' : `<button class="btn big" data-act="pet-follow" data-id="${e}">🐾 Follow me</button>`) : ""}\n    ${a && r < 2 ? (petEvoReady(e) ? "" : `<p class="small muted">${petEvoNote(e)}</p>`) : ""}${a && petEvoReady(e) ? `<button class="btn glow" data-act="pet-evolve" data-id="${e}">Evolve · 🪙${fmt(evoCost(e))}</button>` : ""}<button class="btn" data-act="close">Close</button></div></div>`,
    ),
  );
}
((VIEWS.pets = function () {
  const e = Object.keys(PETS),
    t = e.filter((e) => S.pets[e]).length,
    a = follower(),
    s = Math.round((t / e.length) * 100),
    o = `<div class="panel pets-sum"><div class="ps-top"><div><b class="ps-n">${t}</b><span class="muted"> / ${e.length} pets found</span></div><div class="ps-bonus">+${t}% XP · +${t}% luck</div></div>\n    <div class="hh-bar"><i style="width:${s}%"></i></div>\n    <div class="ps-cats">${PET_CAT.map(
      ([t, a]) => {
        const s = e.filter((e) => petCat(e) === t);
        return s.length ? `<span>${a.split(" ")[0]} <b>${s.filter((e) => S.pets[e]).length}</b>/${s.length}</span>` : "";
      },
    ).join("")}</div></div>`,
    n = a
      ? (() => {
          const e = a.id,
            t = a.lvl || 0,
            s = t >= 20;
          return `<div class="pet-spot" style="--h:${petHue(e)}" data-act="pet-info" data-id="${e}">\n      <div class="psp-stage">${petPic(e, 96, { bob: !0 })}</div>\n      <div class="psp-info"><small class="muted">Following you</small><h3>${"function" == typeof evoName ? evoName(e) : PETS[e].name}</h3>\n        <small>${petBonus(e)} · <b class="y">+${10 + 2 * t}%</b> as follower</small>\n        <div class="psp-row"><span>Follower lv <b class="y">${t}</b>/20</span><span>Pet lv <b class="y">${petLvl(e)}</b>/10</span></div>\n        <div class="hh-bar"><i style="width:${s ? 100 : Math.min(100, ((a.xp || 0) / FOLLOW_XP(t)) * 100)}%"></i></div>\n        <small class="muted">${s ? "Max follower level" : `Next level in ${fmtTime(Math.max(0, FOLLOW_XP(t) - (a.xp || 0)))}`}</small></div></div>`;
        })()
      : `<div class="pet-spot empty"><div class="psp-stage"><span class="ppic locked" style="--h:30;--s:80px"><i class="pp-aura"></i><span class="pp-emo">🐾</span></span></div><div class="psp-info"><h3>No follower</h3><small class="muted">${t ? "Tap a pet below and choose “Follow me”. A follower gets +10% to its bonus and levels up as you play." : "Pets turn up rarely while you train skills and fight bosses. Your first one will appear here."}</small></div></div>`,
    r = PET_CAT.map(([t, s]) => {
      const o = e.filter((e) => petCat(e) === t).sort((e, t) => (S.pets[t] ? 1 : 0) - (S.pets[e] ? 1 : 0));
      return o.length
        ? `<h3 class="home-sec">${s} <span class="hs-count">${o.filter((e) => S.pets[e]).length}/${o.length}</span></h3><div class="pet-grid2">${o
            .map((e) => {
              const t = !!S.pets[e],
                [s, o] = petRarity(e),
                r = (t && evoOf(e), t && petEvoReady(e));
              return `<button class="pet-card r-${s} ${t ? "got" : ""} ${a?.id === e ? "follow" : ""}" data-act="pet-info" data-id="${e}">${petPic(e, 54)}\n        <b>${t ? PETS[e].name : "???"}</b>${t ? petPips(e) : `<small class="pc-where">${petWhere(e)}</small>`}\n        <small class="pc-bonus">${t ? petBonus(e) : o}</small>${r ? '<span class="pc-flag">Evolve!</span>' : a?.id === e ? '<span class="pc-flag f">Following</span>' : ""}</button>`;
            })
            .join("")}</div>`
        : "";
    }).join("");
  return rebrand(
    subHead("🐾 Pets") +
      o +
      n +
      r +
      '<details class="panel small pets-how"><summary>How pets work</summary><p>🐾 Each pet you own gives <b>+1% XP and +1% rare-drop luck</b>, kept forever. Skilling pets speed up their skill; combat pets add max hit.</p><p>📈 Pets level up while they\'re with you (3× faster when their station is busy): +1.5% to their station per level, up to level 10. At level 10 a pet can <b>evolve</b>: Grown doubles the level bonus, Elder makes it ×3.5.</p><p>⭐ Your <b>follower</b> gets +10% to its bonus, plus 2% per follower level (up to 20).</p><p>🔎 Skilling pets turn up about once per ~100 hours a station spends working; boss pets are rare drops.</p></details>',
  );
}),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="pet-info"],[data-act="pet-follow"],[data-act="pet-evolve"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const a = t.dataset.id,
        s = t.dataset.act;
      if ("pet-info" === s) return petModal(a);
      if ("pet-follow" === s) {
        if (!S.pets[a]) return;
        const e = (S.followLv ||= {}),
          t = follower();
        return (
          t && (e[t.id] = t.lvl || 0),
          (S.follow = { id: a, lvl: e[a] || 0, xp: 0 }),
          recalc(),
          closeModal(),
          toast(`${PETS[a].icon} ${PETS[a].name} is now following you.`, "pet"),
          (UI.force = !0),
          void render()
        );
      }
      "pet-evolve" === s && (closeModal(), evolve(a));
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return "pets" === UI.view
        ? e() +
            "|" +
            Object.keys(S.pets).length +
            (S.follow?.id || "") +
            (S.follow?.lvl || 0) +
            JSON.stringify(S.lifetime.evo || {}) +
            Object.keys(S.pets).map(petLvl).join("")
        : e();
    })(viewSig)),
  (fanLegend = ((e) =>
    function (t) {
      if ("pet" === t?.cls) {
        const e = Object.keys(PETS).find((e) => t.name && (t.name === PETS[e].name || t.name.endsWith(" " + PETS[e].name)));
        e && (t = { ...t, icon: petPic(e, 110, { bob: !0 }) });
      }
      return e.call(this, t);
    })(fanLegend)));
const css93 = document.createElement("style");
((css93.textContent =
  "\n.ppic{--c:#7a8aa0;position:relative;display:inline-grid;place-items:center;width:var(--s);height:var(--s);border-radius:50%;flex:none;\n  background:radial-gradient(circle at 50% 38%,hsl(var(--h) 55% 46%) 0%,hsl(var(--h) 45% 26%) 58%,hsl(var(--h) 40% 14%) 100%);\n  box-shadow:0 0 0 2px #000,0 0 0 calc(var(--s)*.045 + 1px) var(--c),0 3px 8px rgba(0,0,0,.55),inset 0 calc(var(--s)*-.08) calc(var(--s)*.18) rgba(0,0,0,.45),inset 0 calc(var(--s)*.06) calc(var(--s)*.12) rgba(255,255,255,.18)}\n.ppic .pp-aura{position:absolute;inset:12%;border-radius:50%;background:radial-gradient(circle,hsla(var(--h),90%,75%,.45),transparent 70%)}\n.ppic .pp-emo{position:relative;font-size:calc(var(--s)*.56);line-height:1;filter:drop-shadow(0 calc(var(--s)*.04) 0 rgba(0,0,0,.45)) drop-shadow(0 0 calc(var(--s)*.06) rgba(0,0,0,.4))}\n.ppic.bob .pp-emo{animation:ppBob 2.4s ease-in-out infinite}\n@keyframes ppBob{0%,100%{transform:translateY(2%)}50%{transform:translateY(-6%)}}\n.ppic.locked{background:radial-gradient(circle at 50% 38%,#3a342c,#1e1a15 70%);--c:#4a4238}\n.ppic.locked .pp-aura{display:none}.ppic.locked .pp-emo{filter:brightness(0) opacity(.55)}\n.ppic.r-rare{--c:#4a90e8}.ppic.r-epic{--c:#b46af0}.ppic.r-legend{--c:#ffa632}.ppic.r-event{--c:#4ac87a}.ppic.r-unique{--c:#e8c040}\n.ppic.evo1{box-shadow:0 0 0 2px #000,0 0 0 calc(var(--s)*.045 + 1px) #d8e0ea,0 0 calc(var(--s)*.2) rgba(216,224,234,.55),0 3px 8px rgba(0,0,0,.55)}\n.ppic.evo2{box-shadow:0 0 0 2px #000,0 0 0 calc(var(--s)*.05 + 1px) #ffd84a,0 0 calc(var(--s)*.28) rgba(255,216,74,.7),0 3px 8px rgba(0,0,0,.55)}\n.ppic .pp-evo{position:absolute;right:-4%;top:-4%;font-size:calc(var(--s)*.26);filter:drop-shadow(0 1px 1px #000)}\n.pets-sum .ps-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}.ps-n{font-size:1.5rem;color:var(--yellow)}\n.ps-bonus{font-size:.78rem;color:#8fe08a}.ps-cats{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:7px;font-size:.72rem;color:var(--muted)}.ps-cats b{color:var(--text)}\n.pet-spot{cursor:pointer;display:flex;gap:12px;align-items:center;padding:12px;margin:8px 0;border-radius:12px;border:2px solid #000;\n  background:radial-gradient(120% 100% at 15% 50%,hsla(var(--h),50%,35%,.55),transparent 60%),linear-gradient(#3a3026,#241c15);box-shadow:inset 0 0 0 1px rgba(255,220,150,.12),0 3px 10px rgba(0,0,0,.45)}\n.pet-spot.empty{cursor:default}.psp-stage{flex:none;padding:4px}.psp-info{flex:1;min-width:0}.psp-info h3{margin:0 0 2px}.psp-info small{display:block}\n.psp-row{display:flex;justify-content:space-between;font-size:.74rem;margin:6px 0 4px}\n.pet-grid2{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n.pet-card{position:relative;font:inherit;color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px 8px;border-radius:10px;\n  background:linear-gradient(#3a3026,#2a221a);border:1px solid rgba(0,0,0,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);text-align:center;min-width:0}\n.pet-card b{font-size:.74rem;line-height:1.15;color:var(--orange);margin-top:3px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pet-card:not(.got) b{color:var(--muted)}.pet-card small{font-size:.62rem;line-height:1.2;color:var(--muted)}\n.pet-card .pc-where{color:#c8b890}.pet-card.follow{border-color:#ffd84a;box-shadow:0 0 0 1px #ffd84a inset,0 0 10px rgba(255,216,74,.25)}\n.pc-flag{position:absolute;top:4px;right:4px;font-size:.56rem;font-weight:700;padding:1px 5px;border-radius:6px;background:#b46af0;color:#fff}.pc-flag.f{background:#ffd84a;color:#000}\n.pips{display:flex;gap:2px}.pips i{width:5px;height:5px;border-radius:50%;background:rgba(0,0,0,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.pips i.on{background:var(--yellow);box-shadow:0 0 3px rgba(255,255,0,.5)}\n.pets-how summary{cursor:pointer;color:var(--orange);font-weight:700}.pets-how p{margin:.5em 0}\n.pet-modal{text-align:center}.pm-stage{display:flex;justify-content:center;padding:14px 0 8px;margin:-4px -4px 6px;border-radius:10px;background:radial-gradient(60% 80% at 50% 55%,hsla(var(--h),55%,40%,.6),transparent 70%)}\n.pm-rar{display:inline-block;font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;padding:2px 8px;border-radius:8px;background:#4a90e8;color:#fff}\n.pm-rar.r-epic{background:#b46af0}.pm-rar.r-legend{background:#ffa632;color:#000}.pm-rar.r-event{background:#4ac87a;color:#000}.pm-rar.r-unique{background:#e8c040;color:#000}\n.pet-modal h2{margin:.3em 0 .1em}.pet-modal .stats{text-align:left;margin:8px 0}\n.fan-icon .ppic{margin:6px auto}\n"),
  document.head.appendChild(css93));
//# sourceURL=ext93.js
