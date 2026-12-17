"use strict";
const SCROLLS = [
  [1, "Gust", 2, "gust", { spirit_essence: 1 }, 10, "#cfe8f4"],
  [13, "Ember", 8, "ember", { spirit_essence: 1, ashes: 1 }, 10, "#e8803a"],
  [35, "Firebolt", 12, "firebolt", { spirit_essence: 2, coal: 1 }, 8, "#e85a1a"],
  [59, "Flame Burst", 16, "flameburst", { spirit_essence: 2, mapleleaf_logs: 1 }, 6, "#d83a1a"],
  [75, "Inferno Wave", 20, "infernowave", { spirit_essence: 3, magic_logs: 1 }, 5, "#c81a1a"],
  [95, "Pyroclasm", 24, "pyroclasm", { spirit_essence: 4, elder_logs: 1 }, 5, "#a8101a"],
  [120, "Starfall", 32, "starfall", { spirit_essence: 5, rift_essence: 1 }, 5, "#c8a8ff"],
  [150, "Void Bolt", 42, "voidbolt", { spirit_essence: 6, ascended_logs: 1 }, 5, "#6a3ad8"],
  [185, "Nova", 56, "nova", { spirit_essence: 8, divine_logs: 1 }, 5, "#ffd84a"],
  [230, "Cataclysm", 75, "cataclysm", { spirit_essence: 10, eternal_logs: 1 }, 5, "#ff4a8a"],
];
((SPELLS.length = 0),
  SCROLLS.forEach(([e, s, t]) => SPELLS.push([e, s, t])),
  Object.assign(STATIONS.runealtar, { name: "Scribe's desk", verb: "Inscribe", worker: "Scribe", wicon: "✍️" }),
  (STATION_ACTIONS.runealtar = STATION_ACTIONS.runealtar.filter((e) => !/^rc_/.test(e.id) || "rc_riftguard" === e.id)));
for (const e of Object.keys(ACTIONS)) /^rc_/.test(e) && "rc_riftguard" !== e && delete ACTIONS[e];
(SCROLLS.forEach(([e, s, , t, r, a, c], o) => {
  const l = "scroll_" + t;
  (item(l, `Scroll of ${s}`, Math.max(2, Math.round((e * e) / 20)), { cat: "ammo", kind: "scroll", tint: c, scroll: s, spellLvl: e }),
    Object.keys(r).every((e) => ITEMS[e]) &&
      A7({
        id: "gl_" + t,
        st: "runealtar",
        name: `Scroll of ${s} ×${a}`,
        lvl: e,
        xp: 6 + 1.6 * e,
        hp: 2 + Math.floor(e / 25),
        inp: r,
        out: { [l]: a },
        icon: l,
      }),
    (SOURCES[l] ||= []).push(
      `Glyphcraft ${e}: ${Object.entries(r)
        .map(([e, s]) => `${s} ${ITEMS[e]?.name.toLowerCase()}`)
        .join(" + ")} → ${a} scrolls`,
    ));
}),
  STATION_ACTIONS.runealtar.sort((e, s) => e.lvl - s.lvl),
  ACTIONS.rc_riftguard && (ACTIONS.rc_riftguard.out = { scroll_ember: 3, scroll_firebolt: 1 }),
  CRATES.riftguard_pouch &&
    (CRATES.riftguard_pouch.loot = [
      ["coins", 300, 3e3],
      ["scroll_firebolt", 10, 30],
      ["scroll_flameburst", 5, 15],
      ["scroll_infernowave", 2, 8],
      ["spirit_essence", 50, 150],
    ]));
const RUNE_TO_SCROLL = {
    air: "gust",
    mind: "gust",
    water: "gust",
    earth: "gust",
    fire: "ember",
    body: "ember",
    cosmic: "firebolt",
    chaos: "firebolt",
    astral: "firebolt",
    nature: "firebolt",
    law: "flameburst",
    death: "flameburst",
    blood: "infernowave",
    soul: "infernowave",
    wrath: "pyroclasm",
  },
  runeSwap = (e) => {
    const s = /^(\w+)_glyphstone$/.exec(e);
    return s && ITEMS[e]?.volcanic ? "scroll_" + (RUNE_TO_SCROLL[s[1]] || "starfall") : null;
  },
  third = (e) => ("number" == typeof e && e >= 1 ? Math.max(1, Math.round(e / 3)) : e);
function deRune(e, s = new Set(), t = 9) {
  if (e && "object" == typeof e && !s.has(e))
    if ((s.add(e), Array.isArray(e))) {
      if ("string" == typeof e[0] && runeSwap(e[0])) {
        e[0] = runeSwap(e[0]);
        for (let s = 1; s < Math.min(e.length, t + 1); s++) e[s] = third(e[s]);
        return;
      }
      e.forEach((e) => deRune(e, s, t));
    } else
      for (const t of Object.keys(e)) {
        const r = runeSwap(t);
        r && "number" == typeof e[t] ? ((e[r] = (e[r] || 0) + third(e[t])), delete e[t]) : deRune(e[t], s);
      }
}
([MONSTERS, CRATES, DROP_BANDS, TOA_COMMON, TOB_COMMON, IMP_LOOT].forEach((e) => deRune(e)),
  deRune(RDT, void 0, 2),
  deRune(TRIBUTE_POOL, void 0, 1));
for (let e = GE_ITEMS.length - 1; e >= 0; e--) runeSwap(GE_ITEMS[e]) && (GE_SET.delete(GE_ITEMS[e]), GE_ITEMS.splice(e, 1));
RELICS.forEach?.((e) =>
  (Array.isArray(e) ? e : [e]).forEach((e) => {
    e?.desc && "string" == typeof e.desc && (e.desc = e.desc.replace("runes & essence", "sigils & essence"));
  }),
);
for (const e of Object.values(ACTIONS)) (deRune(e.out), deRune(e.inp), deRune(e.bonus));
for (const e of Object.keys(ITEMS)) ITEMS[e].volcanic && "craft" === ITEMS[e].cat && (ITEMS[e].hidden = !0);
((SHOP.supplies = SHOP.supplies.filter((e) => !/_glyphstone$/.test(e.id))),
  SHOP.supplies.push({ id: "scroll_gust", price: 20 }, { id: "scroll_ember", price: 60 }),
  KITS.forEach((e, s) => {
    e.items[["scroll_gust", "scroll_ember", "scroll_firebolt", "scroll_flameburst", "scroll_infernowave"][s] || "scroll_gust"] = 150;
  }));
const standardMagic = () => {
  const e = ITEMS[S.equip.weapon];
  return "magic" === wclass() && (!e?.cast || "spell" === e.cast);
};
spellFor = function () {
  let e = null,
    s = SPELLS[0];
  for (const t of SPELLS) LV.magic >= t[0] && ((s = t), have(scrollId(t[1])) && (e = t));
  return e || s;
};
const scrollId = (e) => "scroll_" + (SCROLLS.find((s) => s[1] === e)?.[3] || "gust");
((spellRunes = function () {
  return null;
}),
  (canFight = ((e) =>
    function (s) {
      return standardMagic() && !SPELLS.some((e) => LV.magic >= e[0] && have(scrollId(e[1])))
        ? "You need spell scrolls: inscribe them with Glyphcraft (or buy Gust/Ember scrolls)"
        : e(s);
    })(canFight)));
let scrollWarned = !1;
function scrollMigration() {
  if (!S.lifetime.scrollMig) {
    S.lifetime.scrollMig = 1;
    for (const e of Object.keys(S.bank)) {
      const s = runeSwap(e);
      s && (add(s, third(S.bank[e])), delete S.bank[e]);
    }
    if (LV.magic > 1) {
      const e = spellFor();
      (add(scrollId(e[1]), 300),
        toast(`📜 Magic now uses spell scrolls! Here are 300 × Scroll of ${e[1]} to start. Make more with Glyphcraft.`, "pet", 9e3));
    }
  }
}
function boot20() {
  (boot19(), ensureTargets(), scrollMigration(), recalc(), (UI.force = !0), render());
}
((playerAttack = ((e) =>
  function (s, t, r, a) {
    if (standardMagic() && !a) {
      const e = spellFor(),
        s = scrollId(e[1]);
      if (!have(s))
        return (
          retreat(),
          OFF || (toast("📜 You have run out of spell scrolls! Inscribe more with Glyphcraft.", "warn", 6e3), (UI.force = !0)),
          0
        );
      (remove(s, 1),
        0 !== have(s) || scrollWarned || OFF
          ? have(s) && (scrollWarned = !1)
          : ((scrollWarned = !0), toast(`📜 Last ${ITEMS[s].name} used, switching to your next best scroll.`, "warn")));
    }
    return e(s, t, r, a);
  })(playerAttack)),
  (viewCombat = ((e) =>
    function () {
      const s = e();
      if (!standardMagic() || "setup" !== (UI.ctab || "setup")) return s;
      const t = SPELLS.filter((e) => LV.magic >= e[0])
        .map((e) => {
          const s = scrollId(e[1]);
          return `<span class="chip ${spellFor()[1] === e[1] ? "on" : ""} ${have(s) ? "" : "locked"}">${itemIcon(s)} ${e[1]} <small>max ${e[2]} · ${fmt(have(s))}</small></span>`;
        })
        .join("");
      return s.replace(
        /<p class="small">🔮 Casting <b>[^<]*<\/b><\/p>/,
        `<h3>Spell scrolls <small class="muted">(1 used per cast · best one you hold is cast)</small></h3><div class="chips">${t}</div>`,
      );
    })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (geBuy = ((e) =>
    function (s, t) {
      const r = S.coins;
      (e(s, t), S.coins < r && ((S.bought ||= {})[s] = (S.bought[s] || 0) + t));
    })(geBuy)),
  (buy = ((e) =>
    function (s, t, r) {
      const a = S.coins;
      (e(s, t, r), S.coins < a && ((S.bought ||= {})[s] = (S.bought[s] || 0) + t));
    })(buy)),
  (remove = ((e) =>
    function (s, t) {
      const r = e(s, t);
      return (r && S?.bought?.[s] && (S.bought[s] = Math.min(S.bought[s], have(s))), r);
    })(remove)),
  (viewAscension = ((e) =>
    function () {
      const s = e(),
        t = UI.ascTab || "ascend",
        r = s.match(/^[\s\S]*?(?=<div class="panel)/)?.[0] || "",
        a = s.slice(r.length).split(/(?=<div class="panel)/),
        kind = (e) => (/Essence perks/.test(e) ? "perks" : /panel relics|Challenges|Weekly trial/.test(e) ? "run" : "ascend"),
        c = a.filter((e) => kind(e) === t).join(""),
        o = fmt(S.asc.essence || 0),
        l = "run" !== t && a.some((e) => "run" === kind(e) && /data-act="relic"(?![^>]*disabled)/.test(e));
      return (
        r +
        `<div class="ctabs asc-tabs"><button class="ctab ${"ascend" === t ? "on" : ""}" data-act="asc-tab" data-id="ascend">🌀 Ascend</button><button class="ctab ${"perks" === t ? "on" : ""}" data-act="asc-tab" data-id="perks">✨ Perks <small>${o} essence</small></button><button class="ctab ${"run" === t ? "on" : ""}" data-act="asc-tab" data-id="run">🔮 Run${l ? ' <b class="y">●</b>' : ""} <small>${l ? "relic to pick!" : "relics & challenges"}</small></button></div>` +
        c
      ).replace(/runes &amp; essence|runes & essence/g, "sigils & essence");
    })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)),
  (viewSig = ((e) =>
    function () {
      return "ascension" === UI.view ? e() + (UI.ascTab || "ascend") + (S.asc.essence || 0) : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const s = e.target.closest("[data-act]");
      s &&
        "asc-tab" === s.dataset.act &&
        ((UI.ascTab = s.dataset.id), e.stopImmediatePropagation(), (UI.force = !0), render(), window.scrollTo(0, 0));
    },
    !0,
  ),
  (function () {
    for (const e of Object.values(ITEMS)) e.scroll && (e.name = rebrand(e.name));
    (ach("scribe", "Scribe", "Inscribe a Scroll of Pyroclasm", "📜", (e) => e.S.clog?.scroll_pyroclasm || have("scroll_pyroclasm"), 15),
      Object.keys(ITEMS).forEach((e) => {
        e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
      }));
    for (const e of Object.keys(ITEMS)) ITEMS[e].scroll && !GE_SET.has(e) && (GE_ITEMS.push(e), GE_SET.add(e));
  })());
//# sourceURL=ext20.js
