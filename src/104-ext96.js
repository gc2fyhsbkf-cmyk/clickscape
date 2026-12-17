"use strict";
const shuffle = (e) => {
    for (let s = e.length - 1; s > 0; s--) {
      const t = Math.floor(Math.random() * (s + 1));
      [e[s], e[t]] = [e[t], e[s]];
    }
    return e;
  },
  AP = (e) => ASC_PERKS.find((s) => s.id === e),
  apLvl = (e) => S.asc?.perks?.[e] || 0,
  AP_PRIO = [
    "veteran",
    "lucid",
    "industry",
    "loyal",
    "headstart",
    "insight",
    "toolkit",
    "memory",
    "tireless",
    "warlord",
    "fortune",
    "armoury",
    "slayerkeep",
  ],
  AUTO_KEEP = [
    ["toolkit", 1, "⛏️ From now on your worn tools come with you"],
    ["armoury", 2, "🛡️ From now on your worn armour & weapons come with you"],
    ["insight", 3, "⭐ From now on station tap & worker upgrades are kept"],
  ],
  autoKeepOn = ([e, s]) => tcount() > 0 || ("function" == typeof apoCount && apoCount() > 0) || lifeAsc() >= s;
function grantAutoKeep() {
  if (S?.asc) {
    S.asc.perks ||= {};
    for (const e of AUTO_KEEP) autoKeepOn(e) && (S.asc.perks[e[0]] = AP(e[0])?.max || 1);
  }
}
const isAutoKeep = (e) => AUTO_KEEP.some((s) => s[0] === e);
function rollAscOffer() {
  const e = shuffle(ASC_PERKS.filter((e) => apLvl(e.id) < e.max && !isAutoKeep(e.id)));
  ((S.ascOffer = e.slice(0, "function" == typeof runOpen && runOpen("reroll2") ? 4 : 3).map((e) => e.id)),
    S.ascOffer.length || ((S.ascOffer = null), (S.ascPicks = 0)));
}
function pickAsc(e) {
  if (!S.ascOffer?.includes(e)) return;
  const s = AP(e);
  s &&
    (((S.asc.perks ||= {})[e] = apLvl(e) + 1),
    (S.ascPicks = Math.max(0, (S.ascPicks || 1) - 1)),
    (S.ascOffer = null),
    S.ascPicks > 0 && rollAscOffer(),
    refreshLevels(),
    recalc(),
    OFF || (toast(`${s.icon} <b>${s.name}</b> → level ${apLvl(e)}: ${s.desc(apLvl(e))}`, "pet", 4500), SFX.play("ach")));
}
function autoPickAsc() {
  const e = OFF;
  OFF = !0;
  try {
    let e = 0;
    for (; S.ascOffer?.length && e++ < 30;) {
      const e = S.ascOffer;
      pickAsc(AP_PRIO.find((s) => e.includes(s)) || e[0]);
    }
  } finally {
    OFF = e;
  }
}
const TP = (e) => TRANS_PERKS.find((s) => s.id === e),
  TD_PRIO = [
    "p:supply",
    "p:autoasc",
    "p:haste",
    "p:wisdom",
    "p:foreman",
    "p:pantheon",
    "e:scholar",
    "e:harvest",
    "e:legion",
    "p:engine",
    "p:caps",
    "e:swift",
    "p:runes",
    "e:artisan",
    "p:quartermaster",
    "p:memory",
  ],
  tdLabel = (e) => {
    const [s, t] = e.split(":");
    if ("e" === s) {
      const e = EDICT_BY[t];
      return { icon: e.icon, name: e.name, desc: e.desc, tag: "Edict" };
    }
    const a = TP(t),
      n = tperk(t);
    return { icon: a.icon, name: `${a.name} ${n + 1}/${a.max}`, desc: a.desc(n + 1), tag: "Pantheon" };
  };
function rollTdOffer() {
  const e = shuffle(EDICTS.filter((e) => !edictOn(e.id)).map((e) => "e:" + e.id)),
    s = shuffle(TRANS_PERKS.filter((e) => tperk(e.id) < e.max).map((e) => "p:" + e.id)),
    t = [];
  e.length && t.push(e.shift());
  const a = shuffle(e.concat(s));
  for (; t.length < 3 && a.length;) t.push(a.shift());
  ((S.tdOffer = t.length ? shuffle(t) : null), S.tdOffer || (S.tdPicks = 0));
}
function pickTd(e) {
  if (!S.tdOffer?.includes(e)) return;
  const [s, t] = e.split(":"),
    a = tdLabel(e);
  if ("e" === s) edicts().push(t);
  else {
    const e = (S.trans ||= { count: 0, shards: 0, perks: {} });
    e.perks[t] = (e.perks[t] || 0) + 1;
  }
  ((S.tdPicks = Math.max(0, (S.tdPicks || 1) - 1)),
    (S.tdOffer = null),
    S.tdPicks > 0 && rollTdOffer(),
    applyCaps(),
    refreshLevels(),
    recalc(),
    OFF || (toast(`${a.icon} <b>${a.name}</b>: ${a.desc}`, "pet", 5e3), SFX.play("ach")));
}
function autoPickTd() {
  const e = OFF;
  OFF = !0;
  try {
    let e = 0;
    for (; S.tdOffer?.length && e++ < 30;) {
      const e = S.tdOffer;
      pickTd(TD_PRIO.find((s) => e.includes(s)) || e[0]);
    }
  } finally {
    OFF = e;
  }
}
function resetsMigrate() {
  if (!S?.asc || S.lifetime?.resetsV2) return;
  const e = S.asc.essence || 0,
    s = S.trans?.shards || 0,
    t = Math.min(10, Math.floor(e / 15)),
    a = Math.min(5, Math.floor(s / 3));
  (t && ((S.ascPicks = (S.ascPicks || 0) + t), S.ascOffer || rollAscOffer()),
    a && ((S.tdPicks = (S.tdPicks || 0) + a), S.tdOffer || rollTdOffer()),
    S.edictOffer?.length && ((S.edictOffer = null), (S.tdPicks = (S.tdPicks || 0) + 1), S.tdOffer || rollTdOffer()),
    (S.asc.essence = 0),
    S.trans && (S.trans.shards = 0),
    (S.boonOffer = null),
    ((S.lifetime ||= {}).resetsV2 = 1));
}
((rollBoons = function () {
  S.boonOffer = null;
}),
  (rollEdicts = function () {
    ((S.edictOffer = null), (S.tdPicks = (S.tdPicks || 0) + 1), rollTdOffer());
  }),
  (autoPickEdict = function () {
    S.tdOffer?.length && autoPickTd();
  }),
  (ascend = ((e) =>
    function () {
      const s = S,
        t = S.asc?.count || 0,
        a = S.ascOffer,
        n = S.ascPicks || 0,
        c = S.tdOffer,
        o = S.tdPicks || 0,
        r = e.apply(this, arguments);
      return (
        S !== s &&
          (S.asc?.count || 0) > t &&
          (grantAutoKeep(),
          (S.ascOffer = a),
          (S.ascPicks = n + 1),
          (S.tdOffer = c),
          (S.tdPicks = o),
          (S.boonOffer = null),
          S.ascOffer || rollAscOffer(),
          OFF || S.trans?.perks?.autoasc
            ? autoPickAsc()
            : setTimeout(() => toast("🌟 Choose an ascension perk: see the Ascension page.", "rare", 5e3), 1500)),
        r
      );
    })(ascend)),
  (transcend2 = ((e) =>
    function (s) {
      const t = tcount(),
        a = S.tdOffer,
        n = S.tdPicks || 0;
      (e(s),
        tcount() > t &&
          ((S.ascOffer = null),
          (S.ascPicks = 0),
          grantAutoKeep(),
          a?.length && (S.tdPicks = (S.tdPicks || 0) + n),
          S.tdOffer || rollTdOffer(),
          s || OFF
            ? autoPickTd()
            : (closeModal(),
              openModal(
                `<div class="item-modal"><h2>✴️ Transcendence ${fmt(tcount())}!</h2><p>Everything returns to dust… except you. Level caps are now <b class="y">+${capBonus()}</b>.</p><p>Choose your reward on the Ascension page: <b>one big buff</b> that makes the next Transcendence come quicker.</p><button class="btn big" data-nav="ascension">Choose my reward</button></div>`,
              ))));
    })(transcend2)),
  (load = ((e) =>
    function () {
      const s = e.apply(this, arguments);
      try {
        (resetsMigrate(), grantAutoKeep(), S.ascOffer?.some(isAutoKeep) && rollAscOffer());
      } catch (e) {
        console.warn(e);
      }
      return s;
    })(load)));
try {
  (resetsMigrate(), grantAutoKeep(), S.ascOffer?.some(isAutoKeep) && rollAscOffer());
} catch (e) {}
function ascOfferPanel() {
  return S.ascOffer?.length
    ? `<div class="panel glow boon-offer"><h3>🌟 Choose an ascension perk <small class="muted">· ${S.ascPicks > 1 ? `${S.ascPicks} picks waiting · ` : ""}kept through ascensions</small></h3><div class="boon-cards">${S.ascOffer
        .map((e) => {
          const s = AP(e),
            t = apLvl(e);
          return `<button class="boon-card" data-act="ap-pick" data-id="${e}"><span class="bc-icon">${s.icon}</span><b>${s.name}</b><small class="muted">level ${t} → ${t + 1} of ${s.max}</small><small>${s.desc(t + 1)}</small></button>`;
        })
        .join("")}</div></div>`
    : "";
}
function tdOfferPanel() {
  return S.tdOffer?.length
    ? `<div class="panel glow edict-offer"><h3>✴️ Choose your Transcendence reward <small class="muted">· ${S.tdPicks > 1 ? `${S.tdPicks} picks waiting · ` : ""}permanent</small></h3><div class="boon-cards">${S.tdOffer
        .map((e) => {
          const s = tdLabel(e);
          return `<button class="boon-card edict" data-act="td-pick" data-id="${e}"><span class="bc-icon">${s.icon}</span><b>${s.name}</b><small class="muted">${s.tag}</small><small>${s.desc}</small></button>`;
        })
        .join("")}</div></div>`
    : "";
}
function pantheonPanel() {
  const e = TRANS_PERKS.filter((e) => tperk(e.id) > 0);
  return e.length
    ? `<div class="panel small"><h3>🏛️ Your Pantheon perks</h3><div class="list">${e.map((e) => `<div class="upg got"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name} ${tperk(e.id)}/${e.max}</b><small>${e.desc(tperk(e.id))}</small></div></div>`).join("")}</div></div>`
    : "";
}
const picked = () => Object.values(S.asc?.perks || {}).reduce((e, s) => e + s, 0);
((VIEWS.ascension = ((e) =>
  function () {
    let s = e();
    s = s
      .replace(
        /✨ Essence perks <small class="muted">· permanent<\/small>/,
        '✨ Your ascension perks <small class="muted">· you pick one each ascension · reset when you Transcend</small>',
      )
      .replace(/<button class="btn[^"]*" data-act="perk" data-id="[a-z_]+">[^<]*<\/button>/g, "")
      .replace(
        /(<b>(?:Heirloom tools|Heirloom armoury|Ancestral insight) \d+\/\d+)<\/b>/g,
        '$1 <small class="muted">· automatic</small></b>',
      )
      .replace(/(data-id="perks">✨ Perks <small>)[^<]*(<\/small>)/, `$1${picked()} picked$2`)
      .replace(/<div>Essence to spend<\/div><b>[^<]*<\/b>/, "")
      .replace(/ (&amp;|&) \+?[\d,.]+[KMBT]?<\/b> essence/g, "</b>")
      .replace(/ & \+([\d,.]+[KMBT]?) essence/g, "")
      .replace(/sigils &amp; essence|sigils & essence/g, "sigils");
    const t = tdOfferPanel() + ascOfferPanel();
    if (t) {
      const e = s.indexOf('<div class="panel', s.indexOf("</div>", s.indexOf("skill-head")));
      s = e > 0 ? s.slice(0, e) + t + s.slice(e) : t + s;
    }
    return s;
  })(VIEWS.ascension)),
  (VIEWS.transcend = ((e) =>
    function () {
      let s = e();
      return (
        (s = s
          .replace(/<div class="panel"><h3>✴️ The Pantheon[\s\S]*?<\/div>\s*(?=<div class="panel[^"]*"><h3>|$)/, pantheonPanel())
          .replace(/<div>Divine shards<\/div><b[^>]*>[^<]*<\/b>/, "")
          .replace("sigils, essence,", "sigils, ascension perks,")
          .replace(/Transcend for [\d,.KMBT]+ shards…/, "Transcend…")
          .replace(
            /<p class="small muted">Each ascension past the requirement adds \+20% shards\.<\/p>/,
            '<p class="small muted">Each Transcendence lets you choose one big, permanent reward.</p>',
          )),
        tdOfferPanel() + s
      );
    })(VIEWS.transcend)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest('[data-act="ap-pick"],[data-act="td-pick"]');
      s &&
        (e.stopImmediatePropagation(),
        "ap-pick" === s.dataset.act ? pickAsc(s.dataset.id) : pickTd(s.dataset.id),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return ["ascension", "transcend", "home"].includes(UI.view)
        ? e() + "|ap" + (S.ascOffer || []).join() + (S.tdOffer || []).join() + picked()
        : e();
    })(viewSig)),
  (VIEWS.home = ((e) =>
    function () {
      let s = e();
      if (!((S.ascOffer?.length ? 1 : 0) + (S.tdOffer?.length ? 1 : 0))) return s;
      const a = `<div class="panel glow row-between"><div>${S.tdOffer?.length ? "✴️ <b>Choose your Transcendence reward</b>" : "🌟 <b>Choose an ascension perk</b>"}<br><small class="muted">${S.tdOffer?.length ? "One big, permanent buff" : "A small buff that makes the next ascension easier"}</small></div><button class="btn" data-nav="ascension">Choose</button></div>`,
        n = s.indexOf('<h3 class="home-sec">');
      return n > 0
        ? s.slice(0, n) +
            '<h3 class="home-sec">Ready for you</h3>' +
            a +
            s.slice(n).replace(/<h3 class="home-sec">Ready for you[^<]*(<span[^>]*>[^<]*<\/span>)?<\/h3>/, "")
        : s + a;
    })(VIEWS.home)),
  (navAlerts = ((e) =>
    function () {
      const s = e() || {};
      return ((S?.ascOffer?.length || S?.tdOffer?.length) && (s.home = !0), s);
    })(navAlerts)));
try {
  const e = RUN_UNLOCKS.find((e) => "perks" === e[1]);
  e && (e[2] = "🌟 Ascension perks (pick one each ascension), the Trading Post and the Combat academy");
} catch (e) {}
try {
  for (const [e, s, t] of AUTO_KEEP) {
    const e = RUN_UNLOCKS.find((e) => e[0] === s);
    e && !e[2].includes(t) && (e[2] += " · " + t);
  }
  const e = RUN_UNLOCKS.find((e) => "reroll2" === e[1]);
  e && (e[2] = "🎲 Ascension perk offers show 4 cards instead of 3");
} catch (e) {}
UI.force = !0;
try {
  render();
} catch (e) {}
function carryRows() {
  const e = vault(),
    s = lifeAsc(),
    row = (e, s, t, a) =>
      `<div class="carry-row ${e ? "ok" : "no"}"><span>${e ? "✅" : "🔒"}</span><span>${s} ${t}${a ? ` <small class="muted">${a}</small>` : ""}</span></div>`;
  return (
    row(!0, "🐾", "Pets, collection log, achievements, house & cosmetics") +
    row(perk("toolkit") > 0, "⛏️", "Your worn tools", perk("toolkit") ? "" : `· from your ${s + 2 > 2 ? "next" : "2nd"} ascension on`) +
    row(perk("armoury") > 0, "🛡️", "Your worn armour & weapons", perk("armoury") ? "" : "· from your 3rd ascension on") +
    row(perk("insight") > 0, "⭐", "Station tap & worker upgrades", perk("insight") ? "" : "· from your 4th ascension on") +
    row(
      vaultOpen(),
      "🔐",
      vaultOpen() ? `Vault: ${e.items.length}/${vaultSlots()} items` : "The Vault",
      vaultOpen() ? "· put spare gear in it to keep it" : "· unlocks with your 1st ascension",
    ) +
    '<div class="carry-row lost"><span>❌</span><span>Everything else: bank, coins, levels, workers & unworn gear</span></div>'
  );
}
const carryPanel = () =>
  `<div class="carry"><b>What comes with you</b>${carryRows()}${vaultOpen() ? '<button class="btn small" data-act="vault-open">🔐 Open the Vault</button>' : ""}</div>`;
((VIEWS.ascension = ((e) =>
  function () {
    const s = e();
    return "ascend" !== (UI.ascTab || "ascend")
      ? s
      : s.replace(/(<div class="trib-warn">|<button class="btn big[^"]*" data-act="ascend">)/, carryPanel() + "$1");
  })(VIEWS.ascension)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest('[data-act="ascend"]');
      s &&
        !s.closest("#modal") &&
        (totalLevel() < ascReqTotal() ||
          ascendGain() < 1 ||
          (e.stopImmediatePropagation(),
          openModal(
            `<div class="item-modal"><h2>🌀 Ascend?</h2><p>You'll gain more sigils and choose an ascension perk.</p>${carryPanel()}\n    <div class="row-btns"><button class="btn big danger" data-act="ascend-yes">Yes, ascend</button><button class="btn" data-act="close">Not yet</button></div></div>`,
          )));
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".carry{margin:8px 0;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.25);border:1px solid rgba(255,220,150,.15)}.carry>b{display:block;margin-bottom:4px;color:var(--orange)}\n.carry-row{display:flex;gap:6px;font-size:.8rem;padding:2px 0}.carry-row.no{opacity:.75}.carry-row.lost{color:#e8a0a0}.carry .btn{margin-top:6px}"),
    document.head.appendChild(e));
}
const ocSameOn = () => !1 !== S.settings?.ocSame;
((outclassed = ((e) =>
  function () {
    const s = new Set(e());
    if (!ocSameOn()) return [...s];
    const t = new Set([
      ...(S.carried || []),
      ...Object.values(S.loadouts || {}).flatMap((e) => Object.values(e?.equip || {})),
      ...(S.tribute?.items || []).map(([e]) => e),
    ]);
    for (const e of Object.values(S.lifetime?.contracts || {}))
      (e?.items || []).forEach(([e, s, a]) => {
        a < s && t.add(e);
      });
    for (const e of new Set(Object.values(S.equip).filter(Boolean))) {
      const a = ITEMS[e];
      !a ||
        !have(e) ||
        t.has(e) ||
        S.locked[e] ||
        S.fav?.[e] ||
        a.cosmetic ||
        a.outfit ||
        a.perk ||
        "ammo" === a.slot ||
        ("tool" === a.cat && (a.untradeable || a.bonus || /third_age|fourth_age|crystal|infernal/.test(e))) ||
        s.add(e);
    }
    return [...s];
  })(outclassed)),
  (ocModal = ((e) =>
    function () {
      e.apply(this, arguments);
      const s = $("#modal .oc-modal");
      if (!s) return;
      const t = s.querySelector(".row-btns");
      t &&
        t.insertAdjacentHTML(
          "beforebegin",
          `<label class="oc-same"><input type="checkbox" data-act="oc-same" ${ocSameOn() ? "checked" : ""}> Also sell spare copies of gear you're wearing (same item & tier, jewellery included)</label>`,
        );
    })(ocModal)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="oc-same"]') &&
        (e.stopImmediatePropagation(),
        (S.settings ||= {}),
        (S.settings.ocSame = !ocSameOn()),
        (UI.ocSkip = {}),
        ocModal(),
        (UI.force = !0),
        render());
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".oc-same{display:flex;gap:8px;align-items:flex-start;margin:8px 0;font-size:.8rem;cursor:pointer}.oc-same input{margin-top:2px}"),
    document.head.appendChild(e));
}
//# sourceURL=ext96.js
