"use strict";
const REGIONS = [
    { id: "farm", icon: "🌾", name: "Meadowlands", desc: "Farm animals and goblins. Everyone starts here.", band: [1, 12] },
    { id: "wood", icon: "🌲", name: "Darkwood", desc: "Skeletons, guards and the first giants.", band: [13, 35], from: "farm" },
    { id: "hills", icon: "⛰️", name: "Giants' Foothills", desc: "Ogres, cyclopes, ice wolves and trolls.", band: [36, 75], from: "wood" },
    {
      id: "badlands",
      icon: "☠️",
      name: "Wilderness",
      desc: "Revenants and the wilderness bosses. Wilderness weapons hit harder here.",
      area: "badlands",
      from: "hills",
    },
    { id: "waste", icon: "🔥", name: "Demon Wastes", desc: "Demons, fire giants and the first dragons.", band: [76, 105], from: "hills" },
    {
      id: "gwd",
      icon: "⚔️",
      name: "God Wars",
      desc: "The gods' armies. Their kill count opens the generals' chambers.",
      area: "gwd",
      from: "waste",
    },
    {
      id: "peaks",
      icon: "🐉",
      name: "Dragon Peaks",
      desc: "Chromatic and metal dragons, demons and golems.",
      band: [106, 240],
      from: "waste",
    },
    {
      id: "lairs",
      icon: "⚒️",
      name: "Metal Lairs",
      desc: "Steel to rune dragons, and the classic bosses.",
      band: [241, 420],
      from: "peaks",
    },
    { id: "deep", icon: "🌑", name: "The Deep", desc: "The strongest bosses of the old world.", band: [421, 99999], from: "lairs" },
    { id: "beyond", icon: "🌠", name: "Beyond", desc: "Starborn creatures past the edge of the map.", area: "beyond", from: "lairs" },
    {
      id: "rift",
      icon: "🌌",
      name: "The Rift",
      desc: "Only the ascended may enter. Each tier needs more ascensions.",
      area: "rift",
      asc: 1,
    },
    { id: "event", icon: "🎉", name: "Event", desc: "Seasonal monsters, here for a limited time.", area: "event", event: !0 },
  ],
  REG_BY_ID = Object.fromEntries(REGIONS.map((s) => [s.id, s])),
  GATE_KILLS = 10;
function regionOf(s) {
  if (!s || s.raid || s.crypt) return null;
  if ("bosshunter" === s.area || (s.sl && "bosses" === s.area)) return "bosshunter";
  if ("echo" === s.area) return "echo";
  if (s.season) return "event";
  const e = REGIONS.find((e) => e.area === s.area);
  if (e) return e.id;
  if ("overworld" === s.area || "bosses" === s.area) {
    const e = REGIONS.find((e) => e.band && s.lvl >= e.band[0] && s.lvl <= e.band[1]);
    return e ? e.id : "deep";
  }
  return null;
}
const REG_CACHE = {},
  regMons = (s) => {
    const e = (REG_CACHE[s] ||= MONSTERS.filter((e) => regionOf(e) === s).sort((s, e) => s.lvl - e.lvl));
    return "event" === s ? e.filter((s) => s.season === activeSeason()?.id) : e;
  },
  CHAMP = {},
  champion = (s) =>
    s in CHAMP
      ? CHAMP[s]
      : (CHAMP[s] =
          regMons(s)
            .filter((s) => !s.boss)
            .pop() || null),
  lifeKills = (s) => Math.max(S.lifetime?.mk?.[s] || 0, S.kills?.[s] || 0);
function regOpen(s) {
  const e = REG_BY_ID[s];
  if (!e) return !0;
  const a = (S.lifetime.regions ||= {});
  if (a[s]) return !0;
  let n = !1;
  if (e.event) n = !0;
  else if (e.asc) n = lifeAsc() >= e.asc || tcount() > 0 || apoCount() > 0;
  else if (e.from) {
    const s = champion(e.from);
    n = !s || (regOpen(e.from) && lifeKills(s.id) >= 10);
  } else n = !0;
  return (n && !e.event && (a[s] = 1), n);
}
function gateText(s) {
  const e = REG_BY_ID[s];
  if (e.asc) return `Ascend ${e.asc} time${e.asc > 1 ? "s" : ""}`;
  const a = REG_BY_ID[e.from],
    n = champion(e.from);
  return regOpen(e.from) ? `Kill 10 × ${n.name} in ${a.name} (${Math.min(10, lifeKills(n.id))}/10)` : `Unlock ${a.name} first`;
}
function grandfatherRegions() {
  const s = (S.lifetime.regions ||= {});
  if (s._v) return;
  s._v = 1;
  const e = lifeAsc() > 0 || tcount() > 0 || apoCount() > 0;
  for (const a of REGIONS) (e || regMons(a.id).some((s) => (S.kills?.[s.id] || 0) > 0)) && (s[a.id] = 1);
  s.farm = 1;
  let a = !0;
  for (; a;) {
    a = !1;
    for (const e of REGIONS) s[e.id] && e.from && !s[e.from] && ((s[e.from] = 1), (a = !0));
  }
}
const clueMonId = () => {
  const s = S.clues?.active?.steps?.[S.clues.active.idx];
  return s?.mon;
};
((canFight = ((s) =>
  function (e) {
    const a = regionOf(e);
    return a && REG_BY_ID[a] && !regOpen(a) && !onTask(e) && clueMonId() !== e.id
      ? `🗺️ ${REG_BY_ID[a].name} is locked: ${gateText(a)}`
      : s(e);
  })(canFight)),
  (killMonster = ((s) =>
    function (e) {
      const a = s.apply(this, arguments);
      if (e && S.lifetime) {
        const s = (S.lifetime.mk ||= {});
        if (((s[e.id] = (s[e.id] || 0) + 1), 10 === s[e.id]))
          for (const s of REGIONS)
            if (s.from && champion(s.from)?.id === e.id && !S.lifetime.regions?.[s.id] && regOpen(s.id)) {
              const e = `🗺️ New region unlocked: ${s.icon} ${s.name}!`;
              OFF ? OFFLOG.push(e) : toast(e, "pet", 6e3);
            }
      }
      return a;
    })(killMonster)));
const lvlCol = (s) => {
  const e = s.lvl - combatLevel();
  return e > 10 ? "red" : e > 0 ? "orange" : e > -10 ? "yellow" : "green";
};
function monRow(s, e) {
  const a = canFight(s),
    n = onTask(s),
    t = S.combat.mon === s.id,
    o = lifeKills(s.id),
    i = monReqs(s).filter((s) => !/^Combat /.test(s) || a),
    r = a ? String(a).replace(/^🗺️ /, "") : "";
  return `<button class="act-row mrow ${t ? "on" : ""} ${a ? "locked" : ""}" data-act="mon-pick" data-id="${s.id}">\n    <span class="ar-icon emo-big" style="${monFilter(s)}">${s.icon}</span>\n    <span class="ar-main"><b>${s.name}${s.boss ? " 👑" : ""}${n ? ' <span class="pill">TASK</span>' : ""}${e ? ' <span class="pill champ">CHAMPION</span>' : ""}</b>\n      <small><span class="cb-${lvlCol(s)}">Lv ${fmt(s.lvl)}</span> · ${fmt(s.hp)} HP${o ? ` · ${fmt(o)} kills` : ""}${t && S.combat.fighting ? ' · <span class="y">fighting</span>' : ""}</small>\n      ${a ? `<small class="reqs bad">🔒 ${r}</small>` : i.length ? `<small class="reqs">${i.join(" · ")}</small>` : ""}</span>\n    <span class="info-btn" data-act="moninfo" data-id="${s.id}">📋</span></button>`;
}
function bossTile(s) {
  const e = canFight(s),
    a = lifeKills(s.id);
  return `<button class="boss-tile ${e ? "locked" : ""} ${S.combat.mon === s.id ? "on" : ""}" data-act="moninfo" data-id="${s.id}">\n    <span class="bt-icon" style="${monFilter(s)}">${s.icon}</span><b>${s.name}</b><small><span class="cb-${lvlCol(s)}">Lv ${fmt(s.lvl)}</span>${a ? ` · ${fmt(a)} KC` : ""}</small>${e ? '<span class="bt-lock">🔒</span>' : ""}</button>`;
}
function regionsGrid() {
  const s = regionOf(curMon());
  return `<div class="reg-grid">${REGIONS.filter((s) => !s.event || regMons("event").length)
    .map((e) => {
      const a = regMons(e.id),
        n = regOpen(e.id),
        t = a.filter((s) => s.boss).length,
        o = a.length - t,
        i = a[0]?.lvl || 0,
        r = a[a.length - 1]?.lvl || 0;
      return `<button class="reg-card ${n ? "" : "locked"} ${s === e.id ? "here" : ""}" data-act="reg-open" data-id="${e.id}">\n      <span class="rc-icon">${e.icon}</span><b>${e.name}</b><small>Lv ${fmt(i)}–${fmt(r)}</small>\n      <small class="rc-st">${n ? `${o ? `${o} monster${o > 1 ? "s" : ""}` : ""}${o && t ? " · " : ""}${t ? `${t} boss${t > 1 ? "es" : ""}` : ""}` : "🔒 " + gateText(e.id)}</small>\n      ${s === e.id ? '<span class="rc-here">⚔️ here</span>' : ""}</button>`;
    })
    .join("")}</div>`;
}
function regionPage(s) {
  const e = REG_BY_ID[s],
    a = regMons(s),
    n = regOpen(s),
    t = a.filter((s) => !s.boss),
    o = a.filter((s) => s.boss),
    i = champion(s),
    r = REGIONS.filter((e) => e.from === s);
  let l = "";
  ("gwd" === s &&
    (l = `<div class="panel small"><b>Kill count</b> <small class="muted">· kill a god's soldiers to build it; entering a general's chamber costs ${GWD_KC}</small><div class="kc-grid">${Object.entries(
      GODS,
    )
      .map(([s, e]) => `<div class="kc"><span class="dot" style="background:${GOD_TINT[s]}"></span>${e}<b>${fmt(S.kc[s] || 0)}</b></div>`)
      .join("")}</div></div>`),
    "rift" === s &&
      (l = `<div class="panel small muted">Rift monsters drop rift essence, celestial bones, master clues and celestial cores. You have ascended ${lifeAsc()} time${1 === lifeAsc() ? "" : "s"}.</div>`));
  const c =
    i && r.length
      ? `<div class="panel small gate">🏆 <b>Champion: ${i.name}</b> · beat it 10 times to open ${r.map((s) => `${s.icon} ${s.name}`).join(" and ")} <b class="y">(${Math.min(10, lifeKills(i.id))}/10)</b>${r.every((s) => regOpen(s.id)) ? " ✔" : ""}</div>`
      : "";
  return `<div class="panel reg-head"><button class="btn small" data-act="reg-back">‹ Regions</button><div><b>${e.icon} ${e.name}</b><small>${e.desc}</small></div></div>\n    ${n ? "" : `<div class="panel small warnbox">🔒 Locked: ${gateText(s)}</div>`}${c}${l}\n    ${t.length ? `<div class="list">${t.map((s) => monRow(s, i && s.id === i.id && r.length)).join("")}</div>` : ""}\n    ${o.length ? `<h3 class="sec-h">👑 Bosses</h3><div class="list">${o.map((s) => monRow(s)).join("")}</div>` : ""}`;
}
function bossesPage() {
  return (
    '<div class="panel small muted">Every boss in one place. Tap one for its drops and the Fight button. Bosses open with their region.</div>' +
    [...REGIONS.map((s) => [s.icon + " " + s.name, s.id]), ["💀 Slayer", "bosshunter"], ["✴️ Echoes", "echo"]]
      .map(([s, e]) => {
        if ("echo" === e && !tcount() && !apoCount()) return "";
        const a = MONSTERS.filter((s) => s.boss && !s.raid && regionOf(s) === e && ("event" !== e || s.season === activeSeason()?.id)).sort(
          (s, e) => s.lvl - e.lvl,
        );
        return a.length
          ? `<h3 class="sec-h">${s}${REG_BY_ID[e] && !regOpen(e) ? ' <small class="muted">🔒</small>' : ""}</h3><div class="boss-grid">${a.map(bossTile).join("")}</div>`
          : "";
      })
      .join("")
  );
}
const ACTS = [],
  actProg = (s, e) => {
    const a = curMon();
    return S.combat.fighting && a.raid === s ? `room ${a.order + 1}/${e.length}` : "";
  };
(ACTS.push({
  k: "crypt",
  grp: "Minigames",
  icon: "⚱️",
  name: "Barrows",
  line: "Beat six brothers in a row, then open their chest.",
  first: "crypt_ysolde",
  btn: ["crypt-run"],
  clears: () => S.crypt.chests || 0,
  prog: () => {
    const s = curMon();
    return S.combat.fighting && s.crypt
      ? `${S.crypt.killed.length}/6 brothers`
      : S.crypt.killed.length
        ? `${S.crypt.killed.length}/6 brothers beaten`
        : "";
  },
  uniques: () => BARROWS.flatMap((s) => s.pieces.map((s) => s[0])),
  info: "Each chest: coins, bolts, sometimes a hard clue, and a 1 in 12 chance of a Barrows piece. A full set of one brother gives his famous effect.",
}),
  ACTS.push({
    k: "pc",
    grp: "Minigames",
    icon: "🛡️",
    name: "Pest Control",
    line: "Destroy four portals. Each win gives 12 points for Void armour.",
    first: PC_RUN[0],
    btn: ["pc-start"],
    raid: "pc",
    list: PC_RUN,
    clears: () => S.pc?.games || 0,
    extra: () => `${fmt(S.pc?.pts || 0)} points`,
    shop: "pc",
    info: "Full Void (top, robe, gloves and a helm) gives +10% accuracy and damage for that helm's style (ranged +12.5%). Elite Void adds +5% more.",
  }),
  Object.entries(RUNS).forEach(([s, e]) =>
    ACTS.push({
      k: s,
      grp: "Minigames",
      icon: e.icon,
      name: e.name,
      line: e.desc.split(". ")[0] + ".",
      first: e.list[0],
      btn: ["run-start", s],
      raid: s,
      list: e.list,
      clears: () => S.raids?.[s] || 0,
      need: e.need ? () => (e.need() ? "" : e.needTxt) : null,
      shop: "ba" === s ? "ba" : null,
      extra: "ba" === s ? () => `${fmt(S.ba || 0)} honour` : null,
      uniques: () =>
        "caves" === s
          ? ["molten_cape"]
          : "inferno" === s
            ? ["hellsgate_cape"]
            : s.includes("gauntlet")
              ? GAUNT_LOOT.map((s) => s[0])
              : "ba" === s
                ? BA_SHOP.map((s) => s[0])
                : [],
      info: e.desc,
    }),
  ),
  ACTS.push({
    k: "chambers",
    grp: "Raids",
    icon: "🏛️",
    name: "Chambers of Xeric",
    line: "Four rooms, then the Great Olm. 1 in 9 chance of a purple each clear.",
    first: RAID_COX[0],
    btn: ["raid-start"],
    raid: "chambers",
    list: RAID_COX,
    clears: () => S.raids?.chambers || 0,
    uniques: () => COX_UNIQUES.map((s) => s[0]),
    info: "Prayer scrolls (unlock Rigour and Augury), Dragon hunter crossbow, Twisted buckler, Dinh's bulwark, Ancestral robes, Dragon claws, Elder maul, Kodai wand or the Twisted bow. Raids loop while you keep fighting.",
  }),
  ACTS.push({
    k: "bloodhall",
    grp: "Raids",
    icon: "🩸",
    name: "Theatre of Blood",
    line: "Six rooms ending with Verzik Vitur. 1 in 9 purple chance.",
    first: RAID_TOB[0],
    btn: ["bloodhall-start"],
    raid: "bloodhall",
    list: RAID_TOB,
    clears: () => S.raids?.bloodhall || 0,
    uniques: () => TOB_UNIQUES.map((s) => s[0]),
    info: "Avernic defender hilt, Ghrazi rapier, Sanguinesti staff (heals you), Justiciar armour or the Scythe of vitur (hits up to 3 times).",
  }),
  ACTS.push({
    k: "sunvault",
    grp: "Raids",
    icon: "⚱️",
    name: "Tombs of Amascut",
    line: "Five bosses. Raise the raid level for tougher fights and better odds.",
    first: RAID_TOA[0],
    btn: ["sunvault-start"],
    raid: "sunvault",
    list: RAID_TOA,
    clears: () => S.raids?.sunvault || 0,
    extra: () => `raid level ${S.raids?.toaLvl || 0}`,
    uniques: () => TOA_UNIQUES.map((s) => s[0]),
    sunvault: !0,
    info: "Lightbearer, Osmumten's fang, Elidinis' ward, Masori armour or Tumeken's shadow.",
  }),
  Object.entries(ECHO_RAIDS).forEach(([s, e]) =>
    ACTS.push({
      k: s,
      grp: "Echoes",
      icon: "✴️",
      name: "Echo " + e[3],
      line: "2.5× HP, 1 in 3 purple chance and 25–60 echo shards per clear.",
      first: e[4][0],
      btn: ["eraid", s],
      raid: s,
      list: e[4],
      clears: () => S.raids?.[s] || 0,
      uniques: () => [...e[2].map((s) => s[0]), ...ECHO_SKINS.map((s) => s[0])],
      echo: !0,
      info: "Echo versions of the raid. Rare Echo weapon skins (1 in 40). Trade echo shards for divine shards for the Pantheon.",
    }),
  ));
const actLock = (s) => {
    const e = MONSTER_BY_ID[s.first];
    return (s.need && s.need()) || (e ? canFight(e) : "") || "";
  },
  actBusy = (s) => {
    const e = curMon();
    return S.combat.fighting && ("crypt" === s.k ? !!e.crypt : e.raid === (s.raid || s.k));
  };
function actCard(s) {
  const e = actLock(s),
    a = actBusy(s),
    n = s.prog ? s.prog() : s.list ? actProg(s.raid || s.k, s.list) : "",
    t = [`${fmt(s.clears())} clear${1 === s.clears() ? "" : "s"}`, s.extra?.(), n && `<span class="y">${n}</span>`]
      .filter(Boolean)
      .join(" · ");
  return `<div class="act-card ${e && !a ? "locked" : ""} ${a ? "busy" : ""}"><div class="ac-head"><span class="ac-icon">${s.icon}</span><div><b>${s.name}</b><small>${s.line}</small></div></div>\n    <div class="ac-meta">${e && !a ? `🔒 ${String(e).replace(/^🗺️ /, "")}` : t}</div>\n    <div class="ac-btns"><button class="btn ${e && !a ? "poor" : ""}" data-act="${s.btn[0]}" ${s.btn[1] ? `data-id="${s.btn[1]}"` : ""} data-actstart="1">${a ? "⚔️ In progress" : "▶ Start"}</button>\n      <button class="btn small" data-act="act-info" data-id="${s.k}">ℹ️ Rewards${s.shop ? " & shop" : ""}</button></div></div>`;
}
function actsPage() {
  return (
    '<div class="panel small muted">Activities run on their own once started: you move from room to room automatically, and raids repeat while you keep fighting.</div>' +
    ["Minigames", "Raids", "Echoes"]
      .map((s) => {
        const e = ACTS.filter((e) => e.grp === s && ((s) => "Echoes" !== s.grp || tcount() > 0 || apoCount() > 0)(e));
        return e.length
          ? `<h3 class="sec-h">${"Minigames" === s ? "🎲" : "Raids" === s ? "🏛️" : "✴️"} ${s}</h3><div class="act-list">${e.map(actCard).join("")}</div>`
          : "";
      })
      .join("")
  );
}
function openActInfo(s) {
  const e = ACTS.find((e) => e.k === s);
  if (!e) return;
  const a = (e.uniques?.() || []).filter((s) => ITEMS[s]);
  let n = "";
  ("pc" === e.shop &&
    (n = `<h3>Void Knight rewards <small class="muted">· ${fmt(S.pc?.pts || 0)} points</small></h3><div class="list">${VOID_SET.map(([s, e, , , a]) => `<div class="upg"><div class="upg-icon">${itemIcon(s)}</div><div class="upg-main"><b>${e}</b><small>${a} points</small></div><button class="btn small ${(S.pc?.pts || 0) >= a ? "" : "poor"}" data-act="pc-buy" data-id="${s}">Buy</button></div>`).join("")}</div>`),
    "ba" === e.shop &&
      (n = `<h3>Honour rewards <small class="muted">· ${fmt(S.ba || 0)} points</small></h3><div class="list">${BA_SHOP.map(([s, e]) => `<div class="upg"><div class="upg-icon">${itemIcon(s)}</div><div class="upg-main"><b>${ITEMS[s].name}</b><small>${e} honour</small></div><button class="btn small ${(S.ba || 0) >= e ? "" : "poor"}" data-act="ba-buy" data-id="${s}">Buy</button></div>`).join("")}</div>`));
  const t = S.raids?.toaLvl || 0,
    o = e.sunvault
      ? `<h3>Raid level <b class="y">${t}</b></h3><p class="small">Monsters ×${fmtD(1 + t / 250)} HP · purple chance 1 in ${Math.round(10 / (1 + t / 150))}</p><div class="chips">${[0, 100, 200, 300, 400, 500].map((s) => `<button class="chip ${t === s ? "on" : ""}" data-act="sunvault-lvl" data-id="${s}">${s}</button>`).join("")}</div>`
      : "",
    i = e.echo
      ? `<p class="small">Echo shards: <b class="y">${fmt(have("echo_shard"))}</b> <button class="btn small ${have("echo_shard") >= ECHO_PER_SHARD ? "" : "poor"}" data-act="echo-trade">Trade ${ECHO_PER_SHARD} → 1 divine shard</button></p>`
      : "",
    r = e.list
      ? `<div class="chips">${e.list
          .map(
            (s) =>
              `<span class="chip">${MONSTER_BY_ID[s].icon} ${MONSTER_BY_ID[s].name
                .replace(/^(The |Echo )/, "")
                .split(" ")
                .slice(0, 2)
                .join(" ")}</span>`,
          )
          .join("")}</div>`
      : "";
  openModal(
    `<div class="item-modal act-info" data-actinfo="${s}"><h2>${e.icon} ${e.name}</h2><p class="small">${e.info}</p>${r}\n    ${a.length ? `<h3>Rare rewards</h3><div class="mini-grid">${a.map((s) => `<div class="mini ${S.clog?.[s] ? "" : "used"}" data-act="info" data-id="${s}">${itemIcon(s)}<span>${S.clog?.[s] ? "✔" : ""}</span></div>`).join("")}</div><p class="tiny muted">✔ = in your collection log</p>` : ""}\n    ${o}${i}${n}<button class="btn big" data-act="close">Close</button></div>`,
  );
}
function slayerPage() {
  const s = S.bosshunter,
    e = MONSTERS.filter((s) => "bosshunter" === regionOf(s)).sort((s, e) => (s.sl || 0) - (e.sl || 0) || s.lvl - e.lvl),
    a = s.mon && s.left > 0 ? MONSTER_BY_ID[s.mon] : null;
  return `<div class="panel"><h3>Slayer masters <small class="muted">· ${fmt(s.points)} points · streak ${s.streak}</small></h3>\n      ${a ? `<p class="small">Current task: <b>${fmt(s.left)} × ${a.name}</b> <button class="btn small" data-act="fighttask">Go</button></p>` : '<p class="small muted">No task. Tap a master to get one: task kills give Slayer XP, and tasks can send you anywhere, even to regions you haven\'t unlocked.</p>'}\n      <div class="masters">${SLAYER_MASTERS.map(
    (e) => {
      const a = combatLevel() < e.cb || LV.bosshunter < e.sl;
      return `<button class="master ${a ? "locked" : ""} ${s.master === e.id ? "on" : ""}" data-act="master" data-id="${e.id}"><span>${e.icon}</span><b>${e.name}</b><small>${a ? `🔒 Combat ${e.cb}${e.sl > 1 ? " · Slayer " + e.sl : ""}` : `${e.pts} pts / task`}</small></button>`;
    },
  ).join(
    "",
  )}</div>\n      <button class="btn" data-act="slshop">💀 Slayer shop</button></div>\n    <h3 class="sec-h">Slayer monsters <small class="muted">· need a Slayer level</small></h3><div class="list">${e
    .filter((s) => !s.boss)
    .map((s) => monRow(s))
    .join("")}</div>\n    <h3 class="sec-h">👑 Slayer bosses</h3><div class="list">${e
    .filter((s) => s.boss)
    .map((s) => monRow(s))
    .join("")}</div>`;
}
const CB_SECS = [
  ["regions", "🗺️", "Regions"],
  ["bosses", "👑", "Bosses"],
  ["acts", "🏟️", "Activities"],
  ["bosshunter", "💀", "Slayer"],
];
function monstersBody() {
  const s = UI.cbSec || "regions";
  return (
    `<div class="seg4">${CB_SECS.map(([e, a, n]) => `<button class="${s === e ? "on" : ""}" data-act="cb-sec" data-id="${e}"><span>${a}</span>${n}</button>`).join("")}</div>` +
    ("bosses" === s
      ? bossesPage()
      : "acts" === s
        ? actsPage()
        : "bosshunter" === s
          ? slayerPage()
          : UI.region
            ? regionPage(UI.region)
            : regionsGrid())
  );
}
((viewCombat = ((s) =>
  function () {
    let e = s();
    const a = regionOf(curMon()),
      n = a && REG_BY_ID[a] ? REG_BY_ID[a].name : "bosshunter" === a ? "Slayer" : curMon().raid ? "Activity" : "Monsters";
    if (((e = e.replace(/(data-id="monsters">👹 Monsters <small>)[^<]*/, `$1${n}`)), "monsters" !== UI.ctab)) return e;
    const t = e.indexOf('<div class="ctabs">');
    if (t < 0) return e;
    const o = e.indexOf("</div>", t) + 6,
      i = e.indexOf('<div class="panel"><h3>Loot</h3>', o);
    return i < 0 ? e.slice(0, o) + monstersBody() : e.slice(0, o) + monstersBody() + e.slice(i);
  })(viewCombat)),
  (VIEWS.combat = ((s) =>
    function () {
      return rebrand(s());
    })(viewCombat)),
  (viewSig = ((s) =>
    function () {
      return "combat" !== UI.view || "monsters" !== UI.ctab
        ? s()
        : s() +
            "|" +
            (UI.cbSec || "") +
            (UI.region || "") +
            S.combat.mon +
            S.combat.fighting +
            (S.combat.fighting ? (curMon().order ?? "") : "") +
            JSON.stringify(S.lifetime.regions || {});
    })(viewSig)));
const toTop = () => setTimeout(() => $("#view")?.scrollTo({ top: 0, behavior: "smooth" }), 30);
function boot38() {
  (boot37(), grandfatherRegions(), (UI.force = !0), render());
}
(document.addEventListener(
  "click",
  (s) => {
    const e = s.target.closest("[data-act]");
    if (!e) return;
    const a = e.dataset.act,
      n = e.dataset.id;
    if ("cb-sec" === a) return (s.stopImmediatePropagation(), (UI.cbSec = n), (UI.region = null), (UI.force = !0), void render());
    if ("reg-open" === a)
      return (
        s.stopImmediatePropagation(),
        (UI.region = n),
        (UI.force = !0),
        render(),
        void $("#view")?.querySelector(".seg4")?.scrollIntoView({ block: "start" })
      );
    if ("reg-back" === a) return (s.stopImmediatePropagation(), (UI.region = null), (UI.force = !0), void render());
    if ("mon-pick" === a) {
      s.stopImmediatePropagation();
      const e = MONSTER_BY_ID[n];
      if (!e) return;
      const a = canFight(e);
      return a
        ? void toast("🔒 " + String(a).replace(/^🗺️ /, ""), "warn")
        : (S.combat.mon !== n && (S.combat.fighting && retreat(), (S.combat.mon = n)),
          (UI.area = e.area),
          S.combat.fighting || startFight(),
          (UI.force = !0),
          render(),
          void toTop());
    }
    if ("act-info" === a) return (s.stopImmediatePropagation(), void openActInfo(n));
    if ((e.dataset.actstart && toTop(), ["pc-buy", "ba-buy", "sunvault-lvl", "echo-trade"].includes(a))) {
      const s = $("#modal [data-actinfo]")?.dataset.actinfo;
      s && setTimeout(() => openActInfo(s), 0);
    }
  },
  !0,
),
  (go = ((s) =>
    function (e, a, ...n) {
      if ("combat" === e && a?.area) {
        const s = curMon(),
          e = regionOf(s);
        e && REG_BY_ID[e]
          ? ((UI.cbSec = "regions"), (UI.region = e))
          : "bosshunter" === e
            ? (UI.cbSec = "bosshunter")
            : (s.raid || s.crypt) && (UI.cbSec = "acts");
      }
      return s(e, a, ...n);
    })(go)));
//# sourceURL=ext38.js
