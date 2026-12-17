"use strict";
const HOME_ALERT = /ready|Hand in|Collect|Choose|Proclaim|to claim|in progress|has landed/i;
function homeRank() {
  const e = tcount(),
    t = lifeAsc(),
    a = totalLevel();
  return e
    ? ["Transcendent", `Transcendence ${e}`]
    : t
      ? ["Ascendant", `Ascension ${S.asc.count}`]
      : [
          a < 100 ? "Novice adventurer" : a < 250 ? "Apprentice" : a < 500 ? "Journeyman" : a < 900 ? "Veteran" : "Hero of the realm",
          "First journey",
        ];
}
function homeSky() {
  const e = new Date().getHours();
  return e >= 6 && e < 17
    ? { k: "day", top: "#5aa0d8", bot: "#bfe0f0", far: "#7a9ab0", mid: "#4f7a5a", near: "#3a5e3a", orb: "#ffe9a0" }
    : e >= 17 && e < 20
      ? { k: "dusk", top: "#3a2a5a", bot: "#f0905a", far: "#6a4a6a", mid: "#4a3a4a", near: "#2e2632", orb: "#ffb060" }
      : e >= 5 && e < 6
        ? { k: "dusk", top: "#2a3a6a", bot: "#f0b08a", far: "#5a5a7a", mid: "#3a4a4a", near: "#28302e", orb: "#ffd0a0" }
        : { k: "night", top: "#0a0f24", bot: "#2a3060", far: "#262c4a", mid: "#1c2236", near: "#141826", orb: "#f0f0ff" };
}
function homeScene() {
  const e = homeSky(),
    t = "night" === e.k;
  let a = "";
  if ("day" !== e.k)
    for (let e = 0; e < 26; e++) {
      a += `<circle cx="${(97 * e) % 400}" cy="${(53 * e) % 90}" r="${(e % 3) * 0.4 + 0.5}" fill="#fff" opacity="${t ? 0.4 + (e % 4) * 0.15 : 0.25}"/>`;
    }
  const n = t
      ? `<circle cx="318" cy="38" r="15" fill="${e.orb}"/><circle cx="324" cy="33" r="13" fill="${e.top}" opacity=".9"/>`
      : `<circle cx="318" cy="${"day" === e.k ? 40 : 96}" r="${"day" === e.k ? 18 : 24}" fill="${e.orb}" opacity=".95"/>`,
    o = t ? "#ffd27a" : "#2a2018";
  return `<svg class="hs-bg" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e.top}"/><stop offset="1" stop-color="${e.bot}"/></linearGradient></defs>\n  <rect width="400" height="210" fill="url(#hsky)"/>${a}${n}\n  <path d="M0 132 L40 92 L70 112 L112 70 L150 108 L190 84 L232 118 L270 78 L312 110 L350 88 L400 120 L400 210 L0 210Z" fill="${e.far}"/>\n  <g fill="${e.mid}"><path d="M0 150 Q80 128 160 146 T320 140 T400 146 V210 H0Z"/>\n  <rect x="246" y="96" width="62" height="52"/><rect x="238" y="80" width="16" height="68"/><rect x="300" y="80" width="16" height="68"/><rect x="266" y="72" width="22" height="30"/>\n  <path d="M236 80 l10 -14 l10 14Z M298 80 l10 -14 l10 14Z M264 72 l13 -18 l13 18Z"/>\n  <rect x="236" y="76" width="4" height="5"/><rect x="244" y="76" width="4" height="5"/><rect x="250" y="76" width="4" height="5"/></g>\n  <g fill="${o}"><rect x="243" y="94" width="5" height="7" rx="2"/><rect x="306" y="94" width="5" height="7" rx="2"/><rect x="274" y="84" width="5" height="7" rx="2"/><path d="M270 148 v-14 a7 7 0 0 1 14 0 v14Z" opacity=".8"/></g>\n  <path d="M0 176 Q100 158 200 170 T400 168 V210 H0Z" fill="${e.near}"/>\n  <g fill="${e.near}"><path d="M28 172 l14 -40 l14 40Z"/><path d="M46 174 l11 -30 l11 30Z"/><path d="M360 170 l13 -36 l13 36Z"/><path d="M382 172 l9 -24 l9 24Z"/></g>\n  <path d="M130 210 Q170 186 210 182 Q250 180 270 150" stroke="${t ? "#3a3a4a" : "#9a8460"}" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/>\n  </svg>`;
}
function homeHero() {
  const [e, t] = homeRank(),
    a = totalLevel(),
    n = ascReqTotal(),
    o = Math.min(100, Math.round((a / Math.max(1, n)) * 100)),
    i = a >= n,
    s = [
      ["⭐", "Total", a],
      ["⚔️", "Combat", combatLevel()],
    ];
  (S.asc.count && s.push(["🌀", "Ascension", S.asc.count]), tcount() && s.push(["✴️", "Transcend", tcount()]));
  const r =
    (l = new Date().getHours()) < 5
      ? "Burning the midnight oil"
      : l < 12
        ? "Good morning"
        : l < 17
          ? "Good afternoon"
          : l < 22
            ? "Good evening"
            : "A quiet night";
  var l;
  return `<section class="home-hero"><div class="hh-scene">${homeScene()}\n    <div class="hh-char">${heroSVG()}</div>\n    <div class="hh-text"><small class="hh-greet">${r},</small><h1 class="hh-rank">${e}</h1><small class="hh-sub">${t}</small></div></div>\n    <div class="hh-plate"><div class="hh-chips">${s.map(([e, t, a]) => `<span class="hh-chip"><i>${e}</i><b>${a}</b><small>${t}</small></span>`).join("")}</div>\n    <div class="hh-asc ${i ? "ready" : ""}" data-nav="ascension"><div class="hh-asc-top"><span>🌀 ${i ? "<b>Ready to ascend!</b>" : "Next ascension"}</span><span><b>${fmt(a)}</b> / ${fmt(n)} total level</span></div><div class="hh-bar"><i style="width:${o}%"></i></div></div></div>\n  </section>`;
}
const homeSec = (e, t) => (t ? `<h3 class="home-sec">${e}</h3>${t}` : "");
((VIEWS.home = function () {
  const { home: e } = splitSkills(),
    t = [],
    a = [],
    n = [];
  for (const o of e)
    /class="panel[^"]*meals/.test(o)
      ? /start once/.test(o) || n.push(o)
      : /Your workforce/.test(o)
        ? n.push(o)
        : /journey|Getting started/i.test(o)
          ? a.push(o)
          : /ev-banner|Beginner boost/i.test(o)
            ? a.unshift(o)
            : (HOME_ALERT.test(o.replace(/<[^>]+>/g, " ")) || /glow/.test(o) ? t : a).push(o);
  const o = MONSTER_BY_ID[S.combat?.mon],
    i = UI.skill && SKILLS[UI.skill],
    s = [
      i ? ["skill", UI.skill, SKILLS[UI.skill].icon, i.name, "Carry on"] : ["nav", "skills", "📜", "Skills", "Train & hire"],
      ["nav", "combat", "⚔️", "Combat", o ? o.name : "Fight"],
      ["nav", "bank", "💰", "Bank", "Your items"],
      ["hub", "character", "🧍", "Character", "Gear & looks"],
      ["hub", "house", "🏠", "House", "Rooms & well"],
      ["nav", "menu", "☰", "More", "Everything else"],
    ]
      .map(
        ([e, t, a, n, o]) =>
          `<button class="hq-tile" ${"nav" === e ? `data-nav="${t}"` : `data-act="${e}" data-id="${t}"`}><span>${a}</span><b>${n}</b><small>${esc(o)}</small></button>`,
      )
      .join("");
  return (
    homeHero() +
    homeSec(`Ready for you <span class="hs-count">${t.length}</span>`, t.join("")) +
    homeSec("Goals & events", a.join("")) +
    homeSec("Your realm", n.join("")) +
    homeSec("Jump back in", `<div class="home-quick2">${s}</div>`)
  );
}),
  (viewSig = ((e) =>
    function () {
      return "home" === UI.view ? e() + "|" + new Date().getHours() + "|" + (UI.skill || "") + JSON.stringify(S.equip) : e();
    })(viewSig)));
const MORE_GROUPS = [
    ["🗺️ Adventures", ["season", "expeditions", "quests", "diaries", "clue", "worldboss", "academy"]],
    ["💰 Work & trade", ["contracts", "commissions"]],
    ["🌀 Progression", ["ascension", "transcend", "apotheosis", "house", "character", "costume"]],
    ["🏆 Goals & collections", ["challenges", "achievements", "clog", "collections", "bestiary", "pets"]],
    ["📊 Stats & history", ["stats", "records", "tracker", "msglog"]],
    ["⚙️ Settings & help", ["settings", "help"]],
  ],
  MORE_NAMES = [
    [/academy/i, "academy"],
    [/trading post|grand exchange/i, "ge"],
    [/transcend/i, "transcend"],
    [/apotheosis/i, "apotheosis"],
    [/expedition/i, "expeditions"],
  ];
function regroupMore(e) {
  const t = document.createElement("template");
  t.innerHTML = e;
  const a = {},
    n = [],
    o = [],
    keyOf = (e) => e.dataset.id || e.dataset.nav || (MORE_NAMES.find(([t]) => t.test(e.textContent)) || [])[1] || "";
  for (const e of [...t.content.querySelectorAll(".hub-tile")]) {
    const t = keyOf(e);
    (a[t] ||= []).push(e.outerHTML);
  }
  for (const e of [...t.content.children]) {
    if (e.classList.contains("hub") || e.querySelector("h2")?.textContent.includes("More")) continue;
    const t = e.matches(".row-between") && e.querySelector("button[data-nav],button[data-act]");
    if (!t) {
      o.push(e.outerHTML);
      continue;
    }
    const n = t.dataset.nav || t.dataset.id || "";
    if ("msglog" === n || a[n]) continue;
    const i = (e.querySelector("b")?.textContent || "").trim(),
      s = i.match(/^(\S+)\s+(.*)$/) || [0, "•", i],
      r = e.querySelector("small")?.innerHTML || "",
      l = t.dataset.nav ? `data-nav="${n}"` : `data-act="${t.dataset.act}" data-id="${n}"`;
    (a[n] ||= []).push(`<button class="hub-tile" ${l}><span class="ht-icon">${s[1]}</span><b>${s[2]}</b><small>${r}</small></button>`);
  }
  const i = new Set();
  let s =
    '<div class="panel more-head"><h2>☰ More</h2><small class="muted">Everything beyond skills and combat.</small></div>' + o.join("");
  for (const [e, t] of MORE_GROUPS) {
    const n = t.flatMap((e) => (i.add(e), a[e] || []));
    n.length && (s += `<h3 class="home-sec">${e}</h3><div class="hub">${n.join("")}</div>`);
  }
  for (const e in a) i.has(e) || n.push(...a[e]);
  return (n.length && (s += `<h3 class="home-sec">✨ Other</h3><div class="hub">${n.join("")}</div>`), `<div class="more-page">${s}</div>`);
}
VIEWS.menu = ((e) =>
  function () {
    return regroupMore(e());
  })(VIEWS.menu);
const css91 = document.createElement("style");
((css91.textContent =
  "\n.home-hero{border-radius:14px;overflow:hidden;margin:2px 0 8px;border:2px solid #000;background:linear-gradient(#2a2119,#1a140e);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 4px 14px rgba(0,0,0,.45)}\n.hh-scene{position:relative;height:196px;overflow:hidden}\n.hh-scene .hs-bg{position:absolute;inset:0;width:100%;height:100%}\n.hh-scene::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 40%,rgba(0,0,0,0) 80%,rgba(26,20,14,.9) 100%);pointer-events:none}\n.hh-char{position:absolute;left:62%;bottom:6px;width:86px;height:128px;transform:translateX(-50%);z-index:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}\n.hh-text{position:absolute;left:14px;top:12px;right:110px;z-index:2;text-shadow:0 2px 3px #000,0 0 8px rgba(0,0,0,.6)}\n.hh-greet{display:block;color:#f3e6c8;font-size:.78rem;opacity:.9}\n.hh-rank{margin:0;font-family:Georgia,\"Times New Roman\",serif;font-weight:800;font-size:1.5rem;line-height:1.1;color:var(--yellow,#ff0);letter-spacing:.01em}\n.hh-sub{color:#f3e6c8;font-size:.72rem;opacity:.85}\n.hh-plate{padding:8px 10px 10px;border-top:1px solid rgba(255,220,150,.15)}\n.hh-chips{display:flex;gap:6px;margin-bottom:8px}\n.hh-chip{flex:1;display:flex;flex-direction:column;align-items:center;padding:4px;border-radius:9px;background:rgba(0,0,0,.35);border:1px solid rgba(255,220,150,.16)}\n.hh-chip i{font-style:normal;font-size:.8rem;line-height:1}.hh-chip b{color:var(--yellow,#ff0);font-size:1rem;line-height:1.15}.hh-chip small{color:var(--muted);font-size:.58rem;text-transform:uppercase;letter-spacing:.04em}\n.hh-asc{cursor:pointer}\n.hh-asc-top{display:flex;justify-content:space-between;font-size:.78rem;margin-bottom:5px}.hh-asc-top b{color:var(--yellow,#ff0)}\n.hh-bar{height:8px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden}.hh-bar i{display:block;height:100%;min-width:4px;border-radius:5px;background:linear-gradient(90deg,#5a3ad8,#a87aff);transition:width .6s ease}\n.more-page .hub{gap:6px}.more-page .hub-tile{display:grid;grid-template-columns:34px 1fr;grid-template-rows:auto auto;column-gap:8px;align-items:center;padding:9px 8px}\n.more-page .hub-tile .ht-icon{grid-row:1/3;font-size:24px;text-align:center}.more-page .hub-tile b{font-size:.88rem;line-height:1.15}.more-page .hub-tile small{font-size:.68rem;line-height:1.2}\n.hh-asc.ready .hh-asc-top b{color:#d8b8ff}.hh-asc.ready .hh-bar i{background:linear-gradient(90deg,#a87aff,#ffd27a)}\n.home-sec{margin:14px 2px 6px;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);display:flex;align-items:center;gap:6px}\n.home-sec::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(255,220,150,.25),transparent)}\n.hs-count{background:var(--orange,#f80);color:#000;border-radius:8px;padding:0 6px;font-size:.66rem;letter-spacing:0}\n.home-quick2{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}\n.hq-tile{font:inherit;color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;padding:10px 4px;border-radius:10px;background:var(--panel,#3a3026);border:1px solid rgba(0,0,0,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}\n.hq-tile span{font-size:24px;line-height:1.1}.hq-tile b{color:var(--orange);font-size:.85rem}.hq-tile small{color:var(--muted);font-size:.66rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.hq-tile:active{transform:translateY(1px)}\n.more-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.more-head h2{margin:0}\n"),
  document.head.appendChild(css91));
//# sourceURL=ext91.js
