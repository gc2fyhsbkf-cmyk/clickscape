"use strict";
let LOOT_MUTE = 0;
function snapBank() {
  return { bank: { ...S.bank }, coins: S.coins };
}
function diffBank(a) {
  const e = {};
  for (const t in S.bank) {
    const n = (S.bank[t] || 0) - (a.bank[t] || 0);
    n > 0 && (e[t] = n);
  }
  return { got: e, coins: Math.max(0, Math.round(S.coins - a.coins)) };
}
function lootTile(a, e, t) {
  const n = ITEMS[a];
  return `<button class="loot-tile ${t ? "uniq" : n.rare ? "rare" : ""}" data-act="lootinfo" data-id="${a}" title="${esc(n.name)}">${itemIcon(a)}<b>${fmt(e)}</b><small>${esc(n.name)}</small></button>`;
}
function showLoot(a, e, t, n = []) {
  const o = Object.keys(t.got).sort((a, e) => n.includes(e) - n.includes(a) || sellPrice(e) * t.got[e] - sellPrice(a) * t.got[a]),
    s = t.coins ? `<div class="loot-tile coin"><span class="emo">🪙</span><b>${fmt(t.coins)}</b><small>Coins</small></div>` : "",
    i = t.coins + o.reduce((a, e) => a + sellPrice(e) * t.got[e], 0);
  openModal(
    `<div class="item-modal loot-modal"><h2>${a}</h2>${e ? `<p class="muted small">${e}</p>` : ""}\n    <div class="loot-grid">${s}${o.map((a) => lootTile(a, t.got[a], n.includes(a))).join("") || '<p class="muted">It was empty…</p>'}</div>\n    <p class="small">Total value: <b class="y">🪙${fmt(i)}</b></p>\n    <div id="loot-info" class="panel small muted">Tap an item to see what it is.</div>\n    <button class="btn big" data-act="close">Close</button></div>`,
  );
}
function lootInfo(a) {
  const e = ITEMS[a],
    t = $("#loot-info");
  if (!t || !e) return;
  const n = itemSources(a).slice(0, 2);
  (t.classList.remove("muted"),
    (t.innerHTML = `<div class="row-between"><b>${itemIcon(a)} ${esc(e.name)}</b><span class="y">🪙${fmt(sellPrice(a))} ea</span></div>\n    ${itemDesc(e) ? `<div>${itemDesc(e)}</div>` : ""}${n.length ? `<div class="muted">From: ${n.join(" · ")}</div>` : ""}\n    <div class="muted">You now have ${fmt(have(a))}.</div>`),
    $$(".loot-tile").forEach((e) => e.classList.toggle("sel", e.dataset.id === a)));
}
function openWithLoot(a, e) {
  const t = ITEMS[a];
  if (t.lamp) return openLampPicker();
  if (t.clue) return (closeModal(), readClue(t.clue));
  e = Math.max(1, Math.min(e || 1, have(a)));
  const n = snapBank();
  ((n.bank[a] = n.bank[a] || 0), LOOT_MUTE++);
  try {
    openItem(a, e);
  } finally {
    LOOT_MUTE--;
  }
  const o = diffBank(n);
  Object.keys(o.got).length || o.coins
    ? (SFX.play("rare"),
      showLoot(
        `${t.emoji || "🎁"} You open ${e > 1 ? e + " × " + t.name.replace(/(x|s|sh|ch)$/i, "$1e") + "s" : "the " + t.name}`,
        have(a) ? `${fmt(have(a))} left in your bank.` : "",
        o,
      ),
      have(a) &&
        $("#modal .loot-modal").insertAdjacentHTML(
          "beforeend",
          `<div class="row-btns"><button class="btn" data-act="open" data-id="${a}" data-q="1">Open another</button>${have(a) > 1 ? `<button class="btn" data-act="open" data-id="${a}" data-q="${have(a)}">Open all ${fmt(have(a))}</button>` : ""}</div>`,
        ))
    : have(a)
      ? openItemModal(a)
      : closeModal();
}
((toast = ((a) =>
  function (e, t = "", n) {
    if (!LOOT_MUTE || "warn" === t || "pet" === t) return a(e, t, n);
  })(toast)),
  (finishClue = ((a) =>
    function (e) {
      if (OFF) return a(e);
      const t = snapBank();
      LOOT_MUTE++;
      try {
        a(e);
      } finally {
        LOOT_MUTE--;
      }
      const n = diffBank(t);
      showLoot(
        `📜 ${CLUE_TIERS[e].name} treasure trail complete!`,
        `You have completed ${fmt(S.clues.done[e])} ${e} clue${S.clues.done[e] > 1 ? "s" : ""}.`,
        n,
        CLUE_UNIQUES[e] || [],
      );
    })(finishClue)));
const SEASON_KEEP = new Set();
function seasonKeepRefresh() {
  (SEASONS.forEach((a) => {
    (SEASON_KEEP.add(a.token), a.shop.forEach(([a]) => SEASON_KEEP.add(a)), (a.extra || []).forEach(([a]) => SEASON_KEEP.add(a)));
  }),
    HWEEN_ITEMS.forEach((a) => SEASON_KEEP.add(a)));
}
ascend = ((a) =>
  function () {
    const e = S.asc.count,
      t = S,
      n = {};
    for (const a in t.bank) SEASON_KEEP.has(a) && (n[a] = t.bank[a]);
    for (const a in t.equip) t.equip[a] && SEASON_KEEP.has(t.equip[a]) && (n[t.equip[a]] = (n[t.equip[a]] || 0) + 1);
    if ((a(), S !== t && S.asc.count !== e)) {
      for (const a in n) add(a, n[a]);
      ((S.ch = t.ch || {}), (S.sboost = t.sboost || {}), (S.academy = { t: {}, grounds: t.academy?.grounds || 0, on: !0 }), save());
    }
  })(ascend);
const CLUE_SWAP = { easy: 500, medium: 3e3, hard: 12e3, elite: 5e4, master: 2e5 },
  clueSwapCost = () => {
    const a = S.clues.active;
    return a ? Math.round((CLUE_SWAP[a.tier] || 5e3) * (1 + 0.5 * (a.swaps || 0))) : 0;
  };
function clueSwap() {
  const a = S.clues.active;
  if (!a) return;
  const e = clueSwapCost();
  if (S.coins < e) return toast(`You need 🪙${fmt(e)} to swap this step.`, "warn");
  ((S.coins -= e), (a.swaps = (a.swaps || 0) + 1));
  const t = a.steps[a.idx];
  let n,
    o = 0;
  do {
    ((n = makeClueStep(a.tier, 1)), o++);
  } while (o < 10 && n.type === t.type && n.q === t.q && n.mon === t.mon && n.act === t.act);
  ((a.steps[a.idx] = n), toast("📜 You study the clue from a different angle… a new step appears.", "rare"), SFX.play("clue"));
}
viewClue = ((a) =>
  function () {
    const e = a();
    if (!S.clues.active) return e;
    const n = clueSwapCost(),
      o = `<div class="panel"><h3>Stuck?</h3><p class="muted small">Swap this step for a different one, or throw the clue away so you can read another.</p>\n    <div class="row-btns"><button class="btn" data-act="clueswap" data-afford="${n}">🔁 Swap step <span class="nowrap-cost">🪙${fmt(n)}</span></button><button class="btn danger" data-act="cluedrop">🗑️ Destroy clue</button></div></div>`,
      s = e.match(/<div class="panel"><h3>(Clues in your bank|Completed)/);
    return s ? e.slice(0, s.index) + o + e.slice(s.index) : e + o;
  })(viewClue);
const BANK_GROUPS = [
  ["coins", "🪙 Tokens & currency", (a) => a.untradeable && "misc" === a.cat && !a.slot && !a.open && !a.lamp && !a.clue],
  ["clue", "📜 Clues, caskets & lamps", (a) => a.clue || a.open || a.lamp || ["casket", "mystery_box", "bird_nest"].includes(a.id)],
  ["ore", "⛏️ Ores", (a) => "ore" === a.cat],
  ["bar", "🧱 Bars", (a) => "bar" === a.cat],
  ["log", "🪵 Logs", (a) => "log" === a.cat],
  ["fish", "🐟 Raw fish", (a) => "fish" === a.cat],
  ["food", "🍖 Food", (a) => "food" === a.cat || a.heal > 0],
  ["seed", "🌱 Seeds", (a) => /_seed$/.test(a.id)],
  ["farm", "🌿 Herbs & produce", (a) => "farm" === a.cat],
  ["pot", "🧪 Potions & brewing", (a) => a.potion || "herb" === a.cat],
  ["gem", "💎 Gems", (a) => "gem" === a.cat],
  ["craft", "🧵 Crafting", (a) => "craft" === a.cat],
  ["ammo", "🏹 Ammo & fletching", (a) => "ammo" === a.cat],
  ["tool", "🛠️ Tools", (a) => "tool" === a.cat],
  ["weapon", "⚔️ Weapons", (a) => "weapon" === a.slot && !a.cosmetic],
  ["armour", "🛡️ Armour", (a) => ["head", "body", "legs", "shield", "hands", "feet"].includes(a.slot) && !a.cosmetic],
  ["jewel", "📿 Jewellery & capes", (a) => ["neck", "ring", "cape"].includes(a.slot) && !a.cosmetic],
  ["cosm", "✨ Cosmetics", (a) => a.cosmetic],
  ["drop", "🦴 Bones, hides & drops", (a) => "drop" === a.cat],
  ["arch", "♻️ Salvaging", (a) => "arch" === a.cat],
  ["misc", "📦 Other", () => !0],
];
function bankGroupOf(a) {
  for (const e of BANK_GROUPS)
    try {
      if (e[2](a)) return e[0];
    } catch (a) {}
  return "misc";
}
((bankTiles = ((a) =>
  function () {
    const e = (UI.bankQ || "").trim();
    if (!S.settings.bankGroup || e || "all" !== UI.bankFilter) return a();
    const t = {};
    for (const a of Object.keys(S.bank)) (t[bankGroupOf(ITEMS[a])] ||= []).push(a);
    const tile = (a) =>
      `<button class="tile ${ITEMS[a].rare ? "rare" : ""}" data-act="item" data-id="${a}">${itemIcon(a)}<span class="qty" data-count="${a}" data-qty>${qtyText(have(a))}</span>${S.locked[a] ? '<span class="lock">🔒</span>' : ""}</button>`;
    return (
      BANK_GROUPS.filter((a) => t[a[0]])
        .map(
          (a) =>
            `<div class="bank-h">${a[1]} <small>${t[a[0]].length}</small></div>` +
            t[a[0]]
              .sort((a, e) => ITEM_ORDER[a] - ITEM_ORDER[e])
              .map(tile)
              .join(""),
        )
        .join("") || '<p class="muted pad">Your bank is empty.</p>'
    );
  })(bankTiles)),
  (viewBank = ((a) =>
    function () {
      return a().replace(
        '<div class="chips">',
        `<div class="chips"><button class="chip ${S.settings.bankGroup ? "on" : ""}" data-act="bankgroup">🗂️ ${S.settings.bankGroup ? "Grouped" : "Group"}</button>`,
      );
    })(viewBank)));
const ACAD_SKILLS = ["attack", "strength", "defence", "ranged", "magic", "prayer"],
  ACAD_NAMES = {
    attack: "Sword master",
    strength: "Strongman",
    defence: "Shield drill-master",
    ranged: "Archery tutor",
    magic: "Arcane tutor",
    prayer: "Monk",
  },
  acadN = (a) => S.academy?.t?.[a] || 0,
  acadCost = (a, e = 1) => {
    const t = acadN(a);
    return Math.ceil((300 * Math.pow(1.17, t) * (Math.pow(1.17, e) - 1)) / 0.17);
  },
  acadGroundsCost = (a) => Math.round(25e3 * Math.pow(6, a)),
  acadBase = (a) => 0.2 + 0.008 * LV[a],
  acadMult = () => (1 + 0.5 * (S.academy?.grounds || 0)) * (M.asc || 1),
  acadWage = (a) => 0.6 * acadBase(a);
function acadTotals() {
  let a = 0,
    e = 0;
  for (const t of ACAD_SKILLS) {
    const n = acadN(t);
    n && ((a += n * acadBase(t) * acadMult()), (e += n * acadWage(t)));
  }
  return { xp: a, wage: e };
}
let acadPoor = !1;
function academyTick(a) {
  const e = S.academy;
  if (!e || !1 === e.on) return;
  const t = acadTotals();
  if (!t.wage) return;
  const n = t.wage * a;
  if (S.coins < n)
    return void (acadPoor || ((acadPoor = !0), OFF || toast("🎓 Your combat trainers stop: you can’t pay their wages.", "warn", 5e3)));
  if (((acadPoor = !1), (e.owed = (e.owed || 0) + n), e.owed >= 1)) {
    const a = Math.floor(e.owed);
    ((S.coins -= a), (e.owed -= a), (S.stats.wages = (S.stats.wages || 0) + a));
  }
  let o = 0;
  for (const e of ACAD_SKILLS) {
    const t = acadN(e);
    if (!t) continue;
    const n = t * acadBase(e) * acadMult() * a;
    (gainXP(e, n), "prayer" !== e && (o += n));
  }
  o && gainXP("health", o / 3);
}
function acadHire(a, e) {
  if (((S.academy ||= { t: {}, grounds: 0, on: !0 }), "max" === e)) {
    for (e = 0; acadCost(a, e + 1) <= S.coins && e < 300;) e++;
    e || (e = 1);
  }
  const t = acadCost(a, e);
  if (S.coins < t) return toast("You don't have enough coins.", "warn");
  ((S.coins -= t),
    (S.academy.t[a] = acadN(a) + e),
    toast(`🎓 Hired ${e} ${ACAD_NAMES[a]}${e > 1 ? "s" : ""}. ${SKILLS[a].name} now trains on its own.`, "rare"),
    SFX.play("coin"));
}
function viewAcademy() {
  const a = (S.academy ||= { t: {}, grounds: 0, on: !0 }),
    e = acadTotals(),
    t = a.grounds || 0,
    n = acadGroundsCost(t);
  return (
    subHead("🎓 Combat academy") +
    `<div class="panel"><p>Hire trainers to level your combat skills while you skill, fight or sleep. Trainers earn XP every second (works offline) and <b>Hitpoints</b> gets a third of it. They charge wages from your coins as they work.</p>\n      <div class="stats"><div>Total XP/hour</div><b class="y">${fmt(3600 * e.xp)}</b><div>Wages/hour</div><b class="cb-red">🪙${fmt(3600 * e.wage)}</b><div>Wages paid (this run)</div><b>🪙${fmt(S.stats.wages || 0)}</b></div>\n      <div class="row-btns"><button class="btn ${!1 === a.on ? "" : "danger"}" data-act="acad-toggle">${!1 === a.on ? "▶️ Resume training" : "⏸️ Pause training"}</button></div></div>\n    <div class="panel"><h3>🏟️ Training grounds ${t}/10 <small class="muted">· kept through ascension</small></h3><p class="small">Every level gives trainers <b>+50%</b> XP without raising wages (now ×${fmtD(1 + 0.5 * t)}).</p>\n      ${t >= 10 ? '<span class="y">MAX</span>' : `<button class="btn big" data-act="acad-grounds" data-afford="${n}">Upgrade · 🪙${fmt(n)}</button>`}</div>\n    <div class="list">${ACAD_SKILLS.map(
      (a) => {
        const e = acadN(a),
          t = e * acadBase(a) * acadMult() * 3600,
          n = e * acadWage(a) * 3600;
        return `<div class="upg"><div class="upg-icon">${SKILLS[a].icon}</div><div class="upg-main"><b>${SKILLS[a].name} ${LV[a]} · ${e} ${ACAD_NAMES[a]}${1 === e ? "" : "s"}</b><small>${e ? `+${fmt(t)} XP/h · 🪙${fmt(n)}/h wages` : `Each trainer: ~${fmt(acadBase(a) * acadMult() * 3600)} XP/h for 🪙${fmt(3600 * acadWage(a))}/h`}</small></div>\n        <div class="shop-btns"><button class="btn" data-act="acad-hire" data-id="${a}" data-k="1" data-afford="${acadCost(a, 1)}">+1 🪙${fmt(acadCost(a, 1))}</button><button class="btn" data-act="acad-hire" data-id="${a}" data-k="10" data-afford="${acadCost(a, 10)}">+10</button></div></div>`;
      },
    ).join(
      "",
    )}</div>\n    <div class="panel muted small">Hiring costs grow ×1.17 per trainer. Wages scale with the skill's level. If you can’t pay, trainers wait until you can.</div>`
  );
}
((tickCore = ((a) =>
  function (e) {
    (a(e), academyTick(e), seasonTick());
  })(tickCore)),
  (viewCombat = ((a) =>
    function () {
      const e = acadTotals();
      return (
        a() +
        `<div class="panel row-between"><div><b>🎓 Combat academy</b><br><small class="muted">${e.xp ? `Training: +${fmt(3600 * e.xp)} XP/h · 🪙${fmt(3600 * e.wage)}/h` : "Hire trainers to level combat in the background"}</small></div><button class="btn" data-act="hub" data-id="academy">Open</button></div>`
      );
    })(viewCombat)),
  Object.assign(SHAPES, {
    skullmask: (a) =>
      `<path d="M7 15 C 6 7, 11 3, 16 3 C 21 3, 26 7, 25 15 C 25 19, 23 21, 22 22 L22 27 L10 27 L10 22 C 9 21, 7 19, 7 15 Z" fill="${a}" ${K}/>\n    <ellipse cx="12" cy="15" rx="3" ry="3.4" fill="#1a1410"/><ellipse cx="20" cy="15" rx="3" ry="3.4" fill="#1a1410"/><path d="M16 18 L14.5 21 L17.5 21 Z" fill="#1a1410"/>\n    <path d="M12 24 L12 27 M14.7 24 L14.7 27 M17.3 24 L17.3 27 M20 24 L20 27" stroke="#1a1410" stroke-width="1"/>`,
    ribcage: (a) =>
      `<path d="M9 5 L13 4 C 14 7, 18 7, 19 4 L23 5 L28 11 L25 15 L23 13 L23 28 L9 28 L9 13 L7 15 L4 11 Z" fill="#241c16" ${K}/>\n    <path d="M16 6 L16 26" stroke="${a}" stroke-width="2.4"/><path d="M10 10 C 13 9, 15 10, 16 11 C 17 10, 19 9, 22 10 M10 14 C 13 13, 15 14, 16 15 C 17 14, 19 13, 22 14 M10 18 C 13 17, 15 18, 16 19 C 17 18, 19 17, 22 18 M11 22 C 13 21, 15 22, 16 23 C 17 22, 19 21, 21 22" stroke="${a}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    bonelegs: (a) =>
      `<path d="M8 4 L24 4 L25 28 L18 28 L16 13 L14 28 L7 28 Z" fill="#241c16" ${K}/>\n    <path d="M11 6 L10.5 26 M21 6 L21.5 26" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/><circle cx="10.7" cy="15" r="2" fill="${a}"/><circle cx="21.3" cy="15" r="2" fill="${a}"/><path d="M9 5 L23 5" stroke="${a}" stroke-width="2"/>`,
    bonehand: (a) =>
      `<path d="M10 28 L10 16 M13 16 L12 6 M16 16 L16 4 M19 16 L20 6 M22 18 L25 11" stroke="#000" stroke-width="3.6" stroke-linecap="round"/>\n    <path d="M10 28 L10 16 M13 16 L12 6 M16 16 L16 4 M19 16 L20 6 M22 18 L25 11" stroke="${a}" stroke-width="2" stroke-linecap="round"/><path d="M9 16 C 9 22, 12 25, 16 25 C 20 25, 23 22, 23 17 L9 16 Z" fill="${a}" ${K}/>`,
    boneboot: (a) =>
      `<path d="M6 5 L14 5 L14 20 L24 22 C 28 23, 28 28, 26 28 L6 28 Z" fill="#241c16" ${K}/><path d="M10 6 L10 22" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/>\n    <path d="M10 24 L26 25" stroke="${a}" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="23" r="1.4" fill="${a}"/><circle cx="21" cy="24" r="1.4" fill="${a}"/>`,
    hweenmask: (a) =>
      `<path d="M5 9 C 5 5, 10 3, 16 3 C 22 3, 27 5, 27 9 L26 20 C 25 25, 20 29, 16 29 C 12 29, 7 25, 6 20 Z" fill="${a}" ${K}/>\n    <path d="M9 12 L14 14 L13 17 L9 15 Z M23 12 L18 14 L19 17 L23 15 Z" fill="#000"/><path d="M10 21 C 13 25, 19 25, 22 21 L19 22 L16 21 L13 22 Z" fill="#000"/>\n    <path d="M8 7 C 11 5, 14 5, 16 5" stroke="${shade(a, 0.45)}" fill="none"/>`,
    pumpkinhead: (a) =>
      `<path d="M16 7 C 12 4, 15 2, 17 2 L18 6" fill="#3a6a1a" ${K}/><ellipse cx="16" cy="18" rx="12" ry="10" fill="${a}" ${K}/>\n    <path d="M11 9 C 9 14, 9 22, 11 27 M21 9 C 23 14, 23 22, 21 27 M16 8 L16 28" stroke="${shade(a, -0.3)}" fill="none"/>\n    <path d="M9 15 L13 13 L13 17 Z M23 15 L19 13 L19 17 Z" fill="#ffe14a"/><path d="M9 21 L12 23 L14 21 L16 23 L18 21 L20 23 L23 21 C 21 26, 11 26, 9 21 Z" fill="#ffe14a"/>`,
    witchhat: (a) =>
      `<path d="M3 24 C 8 21, 24 21, 29 24 C 25 27, 7 27, 3 24 Z" fill="${shade(a, -0.15)}" ${K}/><path d="M9 23 C 11 16, 13 9, 22 3 C 20 9, 21 16, 23 23 Z" fill="${a}" ${K}/>\n    <path d="M9.5 21 C 13 19.5, 19 19.5, 22.8 21" stroke="#8a3ad8" stroke-width="2.2" fill="none"/><rect x="14" y="19" width="4" height="3.4" fill="#e0c040" ${K}/>`,
    lantern: (a) =>
      `<path d="M14 3 L18 3 L18 6" stroke="#000" stroke-width="2" fill="none"/><path d="M10 6 L22 6 L21 9 L11 9 Z" fill="#3a3a3a" ${K}/>\n    <ellipse cx="16" cy="19" rx="10" ry="9" fill="${a}" ${K}/><path d="M11 17 L14 15 L14 19 Z M21 17 L18 15 L18 19 Z" fill="#ffe14a"/><path d="M10 22 C 13 26, 19 26, 22 22 L19 23 L16 22 L13 23 Z" fill="#ffe14a"/>`,
    batcape: (a) =>
      `<path d="M16 6 C 14 4, 10 4, 9 6 L3 10 L5 14 C 4 18, 3 22, 2 27 L7 24 L10 28 L13 24 L16 28 L19 24 L22 28 L25 24 L30 27 C 29 22, 28 18, 27 14 L29 10 L23 6 C 22 4, 18 4, 16 6 Z" fill="${a}" ${K}/>\n    <path d="M16 7 L16 26 M9 10 L7 24 M23 10 L25 24" stroke="${shade(a, 0.3)}" fill="none"/>`,
    ghostrobe: (a) =>
      `<path d="M16 3 C 9 3, 6 9, 6 16 L5 29 L9 26 L12 29 L16 26 L20 29 L23 26 L27 29 L26 16 C 26 9, 23 3, 16 3 Z" fill="${a}" ${K}/>\n    <ellipse cx="12.5" cy="12" rx="2" ry="2.8" fill="#1a1410"/><ellipse cx="19.5" cy="12" rx="2" ry="2.8" fill="#1a1410"/><ellipse cx="16" cy="18" rx="2.2" ry="3" fill="#1a1410"/>`,
    pumpkin: (a) =>
      `<path d="M16 8 C 14 4, 16 2, 18 3 L17.5 8" fill="#3a6a1a" ${K}/><ellipse cx="16" cy="18" rx="12" ry="10" fill="${a}" ${K}/>\n    <path d="M11 9 C 8 14, 8 22, 11 27 M21 9 C 24 14, 24 22, 21 27 M16 8.5 L16 28" stroke="${shade(a, -0.3)}" fill="none"/><path d="M8 13 C 9 11, 11 10, 12 10" stroke="${shade(a, 0.4)}" fill="none"/>`,
    candy: (a) =>
      `<path d="M10 16 L4 11 L4 21 Z M22 16 L28 11 L28 21 Z" fill="${shade(a, -0.2)}" ${K}/><ellipse cx="16" cy="16" rx="7" ry="6" fill="${a}" ${K}/>\n    <path d="M12 13 C 14 15, 18 17, 20 19 M11 16 C 13 18, 15 19, 17 20" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/>`,
    pie: (a) =>
      `<ellipse cx="16" cy="20" rx="13" ry="6" fill="#d8a050" ${K}/><ellipse cx="16" cy="18" rx="11" ry="4.6" fill="${a}" ${K}/><path d="M8 18 C 10 16, 12 16, 14 18 C 16 16, 18 16, 20 18 C 22 16, 24 16, 25 18" stroke="#e8c070" stroke-width="1.6" fill="none"/>`,
    treatbag: (a) =>
      `<path d="M9 9 C 9 6, 23 6, 23 9 L26 27 C 22 29, 10 29, 6 27 Z" fill="${a}" ${K}/><path d="M11 8 C 11 3, 21 3, 21 8" stroke="#3a2a10" stroke-width="2" fill="none"/>\n    <path d="M11 17 L14 15 L14 19 Z M21 17 L18 15 L18 19 Z" fill="#1a1410"/><path d="M11 22 C 14 25, 18 25, 21 22 L18 23 L16 22 L14 23 Z" fill="#1a1410"/>`,
  }));
for (const a in _iconCache) delete _iconCache[a];
(Object.assign(ITEMS.skeleton_mask, { kind: "skullmask", tint: "#ece6d6" }),
  Object.assign(ITEMS.skeleton_shirt, { kind: "ribcage", tint: "#ece6d6" }),
  Object.assign(ITEMS.skeleton_leggings, { kind: "bonelegs", tint: "#ece6d6" }),
  Object.assign(ITEMS.skeleton_gloves, { kind: "bonehand", tint: "#ece6d6" }),
  Object.assign(ITEMS.skeleton_boots, { kind: "boneboot", tint: "#ece6d6" }),
  ["red", "green", "blue"].forEach((a) => (ITEMS["halloween_mask_" + a].kind = "hweenmask")),
  Object.assign(ITEMS.scythe_cosmetic, { tint: "#d8dce4" }),
  delete ITEMS.pumpkin.emoji,
  Object.assign(ITEMS.pumpkin, { kind: "pumpkin", tint: "#e87a1a" }),
  cosmetic("pumpkin_head", "Pumpkin head", "head", "pumpkinhead", "#e8781a", [0, 0, 0], { untradeable: !0, value: 1e6 }),
  cosmetic("witch_hat", "Witch hat", "head", "witchhat", "#2a2236", [0, 0, 0], { untradeable: !0 }),
  cosmetic("jack_lantern", "Jack-o'-lantern", "shield", "lantern", "#e8781a", [0, 0, 0], { untradeable: !0 }),
  cosmetic("bat_cape", "Bat-wing cape", "cape", "batcape", "#2a2030", [0, 0, 0], { untradeable: !0, value: 1e6 }),
  cosmetic("ghostly_robe", "Ghostly robe", "body", "ghostrobe", "#eef2f8", [0, 0, 0], { untradeable: !0 }),
  item("trick_bag", "Trick-or-treat bag", 1, { cat: "misc", kind: "treatbag", tint: "#e8781a", open: !0, untradeable: !0 }),
  item("halloween_candy", "Spooky candy", 40, { cat: "food", kind: "candy", tint: "#a050d8", heal: 18, untradeable: !0 }),
  item("pumpkin_pie", "Pumpkin pie", 120, { cat: "food", kind: "pie", tint: "#d8781a", heal: 26, untradeable: !0 }),
  FOODS.push("halloween_candy", "pumpkin_pie"),
  FOODS.sort((a, e) => ITEMS[e].heal - ITEMS[a].heal),
  (PETS.jack = { name: "Jack", icon: "🎃", st: "combat", chance: 0, desc: "+3% combat max hit (Halloween pet)" }));
const HWEEN_ITEMS = ["pumpkin_head", "witch_hat", "jack_lantern", "bat_cape", "ghostly_robe", "trick_bag"],
  hw = SEASONS.find((a) => "halloween" === a.id);
hw.shop.push(["witch_hat", 120], ["jack_lantern", 100], ["ghostly_robe", 150], ["bat_cape", 300], ["pumpkin_head", 500]);
const SEASON_GOODS = [
    ["trick_bag", 12, "🎁 Trick-or-treat bag", "Coins, candy, lamps, clues, gems… and a small chance of rare cosmetics"],
    ["xp_lamp", 40, "🃏 Chance Card", "XP in a skill of your choice"],
    ["pumpkin_pie", 1, "🥧 Pumpkin pie ×3", "Heals 260 each"],
    ["mystery_box", 20, "🎁 Mystery box", "A random reward box"],
  ],
  SEASON_BOOSTS = [
    { id: "xp", icon: "📚", name: "Spooky studies", desc: "+30% all XP for 30 min", cost: 30 },
    { id: "luck", icon: "🍀", name: "Haunted luck", desc: "+30% rare drop chance for 30 min", cost: 30 },
    { id: "work", icon: "👻", name: "Ghostly helpers", desc: "Workers +50% faster for 30 min", cost: 40 },
    { id: "war", icon: "🦇", name: "Bat frenzy", desc: "+20% combat damage for 30 min", cost: 30 },
  ],
  sbOn = (a) => (S.sboost?.[a] || 0) > now();
recalc4 = ((a) =>
  function () {
    if ((a(), S.sboost && (sbOn("xp") && (M.xp *= 1.3), sbOn("luck") && (M.luck *= 1.3), sbOn("war") && (M.dmg *= 1.2), sbOn("work"))))
      for (const a of STATION_ORDER) M.rate[a] *= 1.5;
  })(recalc4);
let sbLast = "";
function seasonTick() {
  const a = SEASON_BOOSTS.map((a) => +sbOn(a.id)).join("");
  a !== sbLast && ((sbLast = a), recalc());
}
(MON({
  id: "spooky_bat",
  name: "Spooky bat",
  icon: "🦇",
  hue: 280,
  lvl: 22,
  hp: 28,
  atk: 18,
  def: 14,
  mh: 3,
  spd: 2.2,
  coins: [5, 60],
  area: "event",
  season: "halloween",
  drops: [
    ["pumpkin", 1, 1, 2],
    ["halloween_candy", 1 / 3, 1, 2],
    ["trick_bag", 0.05, 1, 1],
    ["bat_cape", 5e-4, 1, 1],
  ],
}),
  MON({
    id: "haunted_scarecrow",
    name: "Haunted scarecrow",
    icon: "🧟",
    hue: 40,
    lvl: 88,
    hp: 140,
    atk: 75,
    def: 60,
    mh: 11,
    spd: 2.6,
    coins: [40, 400],
    area: "event",
    season: "halloween",
    weak: "magic",
    drops: [
      ["pumpkin", 1, 2, 5],
      ["pumpkin_pie", 1 / 4, 1, 2],
      ["trick_bag", 1 / 8, 1, 1],
      ["witch_hat", 1 / 150, 1, 1],
      ["ghostly_robe", 0.005, 1, 1],
    ],
  }),
  MON({
    id: "pumpkin_king",
    name: "The Pumpkin King",
    icon: "🎃",
    hue: 0,
    boss: !0,
    lvl: 175,
    hp: 320,
    atk: 150,
    def: 110,
    mh: 18,
    spd: 3,
    coins: [400, 4e3],
    area: "event",
    season: "halloween",
    weak: "ranged",
    drops: [
      ["pumpkin", 1, 6, 14],
      ["trick_bag", 1 / 3, 1, 2],
      ["pumpkin_pie", 0.5, 2, 4],
      ["pumpkin_head", 1 / 80, 1, 1],
      ["bat_cape", 1 / 60, 1, 1],
      ["jack_lantern", 1 / 40, 1, 1],
      ["clue_hard", 0.05, 1, 1],
      ["pet:jack", 0.002, 1, 1],
    ],
  }));
for (const a of MONSTERS) MONSTER_BY_ID[a.id] = a;
function buySeasonGood(a) {
  const e = activeSeason();
  if (!e) return;
  const t = SEASON_GOODS.find((e) => e[0] === a);
  if (!t) return;
  if (have(e.token) < t[1]) return toast(`Not enough ${ITEMS[e.token].name.toLowerCase()}s.`, "warn");
  remove(e.token, t[1]);
  const n = "pumpkin_pie" === a ? 3 : 1;
  (add(a, n), toast(`${e.icon} You get ${n > 1 ? n + " × " : "a "}${ITEMS[a].name}.`, "rare"), SFX.play("coin"));
}
function buySeasonBoost(a) {
  const e = activeSeason();
  if (!e) return;
  const t = SEASON_BOOSTS.find((e) => e.id === a);
  if (have(e.token) < t.cost) return toast(`Not enough ${ITEMS[e.token].name.toLowerCase()}s.`, "warn");
  (remove(e.token, t.cost),
    (S.sboost ||= {}),
    (S.sboost[a] = Math.max(now(), S.sboost[a] || 0) + 18e5),
    recalc(),
    toast(`${t.icon} ${t.name}: ${t.desc}.`, "pet"),
    SFX.play("ach"));
}
function boot5() {
  (seasonKeepRefresh(), boot4(), (S.academy ||= { t: {}, grounds: 0, on: !0 }), (S.sboost ||= {}), recalc(), (UI.force = !0), render());
}
((canFight = ((a) =>
  function (e) {
    return e.season && activeSeason()?.id !== e.season ? `Only appears during the ${cap1(e.season)} event` : a(e);
  })(canFight)),
  (taskPool = ((a) =>
    function (e) {
      return a(e).filter((a) => !a.season);
    })(taskPool)),
  (function () {
    const a = activeSeason();
    (a && MONSTERS.some((e) => e.season === a.id) && AREAS.push(["event", a.icon + " Event"]),
      CLOG.push({ id: "halloween", name: "Halloween", icon: "🎃", cat: "Events", items: [...hw.shop.map((a) => a[0]), "pet:jack"] }),
      CLOG.flatMap((a) => a.items).forEach((a) => CLOG_ITEMS.add(a)));
    const addS = (a, e) => {
      (SOURCES[a] ||= []).push(e);
    };
    (["witch_hat", "jack_lantern", "ghostly_robe", "bat_cape", "pumpkin_head"].forEach((a) => addS(a, "Halloween event shop")),
      addS("pumpkin_head", "The Pumpkin King (1/80)"),
      addS("bat_cape", "The Pumpkin King (1/60)"),
      addS("jack_lantern", "The Pumpkin King (1/40)"),
      addS("witch_hat", "Haunted scarecrow (1/150)"),
      addS("ghostly_robe", "Haunted scarecrow (1/200)"),
      addS("trick_bag", "Halloween event monsters & shop"),
      addS("pumpkin", "Any monster during Halloween (1/30), random events, event monsters"),
      addS("halloween_candy", "Spooky bats, trick-or-treat bags"),
      addS("pumpkin_pie", "Event shop, Haunted scarecrow, Pumpkin King"));
  })(),
  (openItem = ((a) =>
    function (e, t = 1) {
      if ("trick_bag" !== e) return a(e, t);
      if ((t = Math.min(t, have(e))) <= 0) return;
      remove(e, t);
      let n = 0;
      for (let a = 0; a < t; a++) {
        n += randInt(200, 1500);
        const a = pickWeighted([
          ["candy", 30],
          ["pie", 15],
          ["gem", 15],
          ["clue", 14],
          ["lamp", 8],
          ["pumpkin", 14],
          ["box", 4],
        ]);
        if (
          ("candy" === a
            ? add("halloween_candy", randInt(2, 5))
            : "pie" === a
              ? add("pumpkin_pie", randInt(1, 3))
              : "gem" === a
                ? add(
                    pickWeighted([
                      ["cut_sapphire", 40],
                      ["cut_emerald", 30],
                      ["cut_ruby", 20],
                      ["cut_diamond", 10],
                    ]),
                    randInt(1, 2),
                  )
                : "clue" === a
                  ? add(
                      pickWeighted([
                        ["clue_easy", 45],
                        ["clue_medium", 35],
                        ["clue_hard", 20],
                      ]),
                      1,
                    )
                  : "lamp" === a
                    ? add("xp_lamp", 1)
                    : "pumpkin" === a
                      ? add("pumpkin", randInt(2, 6))
                      : add("mystery_box", 1),
          rnd() < (1 / 150) * M.luck)
        ) {
          const a = pickWeighted([
            ["witch_hat", 3],
            ["ghostly_robe", 3],
            ["jack_lantern", 2],
            ["bat_cape", 1],
            ["pumpkin_head", 1],
          ]);
          (add(a, 1), logItem(a, 1));
        }
      }
      gainCoins(n);
    })(openItem)),
  (viewSeason = function () {
    const a = activeSeason();
    if (!a)
      return (
        subHead("Events") +
        '<div class="panel">No seasonal event is running right now. Halloween runs 15 Oct – 7 Nov and Christmas runs through December.</div>\n    <div class="panel muted small">Seasonal tokens and event cosmetics are kept when you ascend.</div>'
      );
    const e = ITEMS[a.token].name.toLowerCase() + "s",
      t = have(a.token),
      n = MONSTERS.filter((e) => e.season === a.id),
      btn = (a, e, n, o = "Buy") => `<button class="btn ${t < n ? "poor" : ""}" data-act="${a}" data-id="${e}">${o} · ${n}</button>`;
    return (
      subHead(`${a.icon} ${a.name} event`) +
      `<div class="panel glow"><p>You have <b class="y">${fmt(t)}</b> ${e}. Earn them from any monster (1/30), the ${a.icon} spirits that wander by, and the event monsters below.</p>\n      <p class="muted small">${cap1(e)} and everything from this page are <b>kept when you ascend</b>.</p></div>\n    ${
        n.length
          ? `<div class="panel"><h3>👻 Event monsters</h3>${n
              .map(
                (a) =>
                  `<div class="upg"><div class="upg-icon"><span class="emo">${a.icon}</span></div><div class="upg-main"><b>${a.name}</b><small>Level ${a.lvl}${a.boss ? " boss" : ""} · ${a.drops
                    .filter((a) => a[1] < 1 && !a[0].startsWith("pet:"))
                    .slice(0, 4)
                    .map((a) => ITEMS[a[0]].name)
                    .join(
                      ", ",
                    )}</small></div>\n      <button class="btn small" data-act="moninfo" data-id="${a.id}">📋</button><button class="btn" data-act="mon-go" data-id="${a.id}">Fight</button></div>`,
              )
              .join("")}</div>`
          : ""
      }\n    <div class="panel"><h3>✨ Boosts <small class="muted">· 30 minutes</small></h3>${SEASON_BOOSTS.map((a) => `<div class="upg"><div class="upg-icon">${a.icon}</div><div class="upg-main"><b>${a.name}</b><small>${a.desc}${sbOn(a.id) ? ` · <span class="y">active ${fmtTime((S.sboost[a.id] - now()) / 1e3)}</span>` : ""}</small></div>${btn("sboost", a.id, a.cost, sbOn(a.id) ? "Extend" : "Buy")}</div>`).join("")}</div>\n    <div class="panel"><h3>🎁 Goodies</h3>${SEASON_GOODS.map(([a, e, t, n]) => `<div class="upg"><div class="upg-icon">${itemIcon(a)}</div><div class="upg-main"><b>${t}</b><small>${n} · own ${fmt(have(a))}</small></div>${btn("sgood", a, e)}</div>`).join("")}</div>\n    <div class="panel"><h3>👗 Cosmetics</h3><p class="muted small">Wear them with “Use as look” to show them over your real gear.</p><div class="list">${a.shop.map(([a, t]) => `<div class="upg ${have(a) || Object.values(S.cosmetic).includes(a) ? "got" : ""}"><div class="upg-icon">${itemIcon(a)}</div><div class="upg-main"><b>${ITEMS[a].name}</b><small>${t} ${e} · own ${fmt(have(a))}</small></div>\n      ${btn("season-buy", a, t)}</div>`).join("")}</div></div>`
    );
  }),
  (function () {
    const P = (a, e) => ITEMS[a] && { id: a, price: Math.round(ITEMS[a].value * e) },
      push = (a, e) => {
        SHOP[a] ||= [];
        const t = new Set(SHOP[a].map((a) => a.id));
        (e.filter(Boolean).forEach((e) => {
          t.has(e.id) || SHOP[a].push(e);
        }),
          SHOP[a].sort((a, e) => a.price - e.price));
      };
    (push("tools", [
      P("rock_hammer", 3),
      P("earmuffs", 3),
      P("nose_peg", 3),
      P("facemask", 3),
      P("primal_hatchet", 6),
      P("primal_pickaxe", 6),
      P("primal_harpoon", 6),
      P("primal_mattock", 6),
    ]),
      push("gear", [
        ...["ancientmetal", "volcanic"].flatMap((a) =>
          ["dagger", "scimitar", "full_helm", "kiteshield", "platelegs", "platebody"].map((e) => P(a + "_" + e, 4)),
        ),
        P("volcanic_boots", 4),
        P("amulet_of_power", 4),
        P("amulet_of_renown", 4),
        P("ring_of_wealth", 4),
        P("warrior_ring", 4),
        P("mirror_shield", 4),
        P("spirit_shield", 4),
      ]),
      (SHOP.ranged = []),
      push("ranged", [
        P("shortbow", 3),
        P("longbow", 3),
        ...["oak", "willow", "maple", "mapleleaf", "magic"].flatMap((a) => [P(a + "_shortbow", 4), P(a + "_longbow", 4)]),
        P("volcanic_crossbow", 4),
        ...["iron", "steel", "bluesteel", "ancientmetal", "volcanic"].map((a) => P(a + "_arrow", 4)),
        ...["steel", "bluesteel", "ancientmetal", "volcanic"].map((a) => P(a + "_bolts", 4)),
        P("leather_coif", 3),
        P("leather_body", 3),
        P("leather_chaps", 3),
        P("leather_vambraces", 3),
        ...["green", "blue", "red", "black"].flatMap((a) => ["vambraces", "chaps", "body"].map((e) => P(`${a}_dhide_${e}`, 5))),
        P("amulet_of_accuracy", 4),
      ]),
      (SHOP.magic = []),
      push("magic", [
        P("wizard_hat", 3),
        P("wizard_robe", 3),
        P("wizard_skirt", 3),
        P("staff_of_fire", 3),
        P("battlestaff", 3),
        P("fire_battlestaff", 4),
        P("mystic_fire_staff", 4),
        ...["hat", "robe_top", "robe_bottom", "gloves", "boots"].map((a) => P("mystic_" + a, 4)),
        P("amulet_of_magic", 4),
      ]),
      SHOP_CATS3.splice(2, 0, ["ranged", "🏹 Ranged"], ["magic", "🔮 Magic"]));
  })(),
  Object.assign(VIEWS, { academy: viewAcademy, combat: viewCombat, bank: viewBank, clue: viewClue, season: viewSeason }),
  HUB_VIEWS.push("academy"),
  (viewMenu = ((a) =>
    function () {
      const e = acadTotals();
      return a().replace(
        '<button class="hub-tile" data-act="hub" data-id="character">',
        `<button class="hub-tile" data-act="hub" data-id="academy"><span class="ht-icon">🎓</span><b>Combat academy</b><small>${e.xp ? fmt(3600 * e.xp) + " XP/h" : "Auto-train combat"}</small></button><button class="hub-tile" data-act="hub" data-id="character">`,
      );
    })(viewMenu)),
  (VIEWS.menu = viewMenu),
  ["pumpkin_head", "witch_hat", "jack_lantern", "bat_cape", "ghostly_robe", "trick_bag", "halloween_candy", "pumpkin_pie"].forEach((a) => {
    a in ITEM_ORDER || (ITEM_ORDER[a] = Object.keys(ITEM_ORDER).length);
  }),
  (viewSig = ((a) =>
    function () {
      return "academy" === UI.view
        ? JSON.stringify(S.academy) + ACAD_SKILLS.map((a) => LV[a]).join()
        : "season" === UI.view
          ? a() + JSON.stringify(S.sboost || {}) + have(activeSeason()?.token)
          : "bank" === UI.view
            ? a() + !!S.settings.bankGroup
            : a();
    })(viewSig)),
  document.addEventListener(
    "click",
    (a) => {
      if (a.target.closest("[data-nav]")) return;
      const e = a.target.closest("[data-act]");
      if (!e) return;
      const t = e.dataset,
        n = t.id;
      let o = !0,
        s = !0;
      switch (t.act) {
        case "open":
          openWithLoot(n, +t.q);
          break;
        case "lootinfo":
          (lootInfo(n), (s = !1));
          break;
        case "clueswap":
          clueSwap();
          break;
        case "cluedrop":
          (openModal(
            `<h2>🗑️ Destroy clue?</h2><p>Your current ${S.clues.active ? CLUE_TIERS[S.clues.active.tier].name.toLowerCase() : ""} clue will be thrown away. You can then read a new one.</p><button class="btn big danger" data-act="cluedrop-yes">Destroy it</button><button class="btn" data-act="close">Keep it</button>`,
          ),
            (s = !1));
          break;
        case "cluedrop-yes":
          ((S.clues.active = null), closeModal(), toast("📜 You tear up the clue scroll."));
          break;
        case "bankgroup":
          S.settings.bankGroup = !S.settings.bankGroup;
          break;
        case "acad-hire":
          acadHire(n, "max" === t.k ? "max" : +t.k);
          break;
        case "acad-toggle":
          ((S.academy.on = !1 === S.academy.on), (acadPoor = !1));
          break;
        case "acad-grounds": {
          const a = S.academy.grounds || 0,
            e = acadGroundsCost(a);
          if (a >= 10) break;
          if (S.coins < e) {
            toast("You don't have enough coins.", "warn");
            break;
          }
          ((S.coins -= e), (S.academy.grounds = a + 1), toast(`🏟️ Training grounds upgraded to level ${a + 1}!`, "rare"), SFX.play("ach"));
          break;
        }
        case "sboost":
          buySeasonBoost(n);
          break;
        case "sgood":
          buySeasonGood(n);
          break;
        default:
          o = !1;
      }
      o && (a.stopImmediatePropagation(), s && ((UI.force = !0), render(), liveUpdate()));
    },
    !0,
  ));
//# sourceURL=ext5.js
