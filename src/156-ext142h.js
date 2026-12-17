"use strict";
const TONICS = ["ascended", "exalted", "divine", "eternal", "godforged", "starmetal", "voidsteel", "primordial"];
TONICS.forEach((t, e) => {
  const o = ITEMS[`${t}_elixir`];
  o &&
    ((o.tonic = Math.round(100 * (0.06 + 0.02 * e)) / 100),
    (o.open = !0),
    (o.desc = `Skilling tonic: every station works ${Math.round(100 * o.tonic)}% faster for an hour.`));
});
const tonicNow = () => SIMNOW || Date.now(),
  tonicOn = () => (S?.tonic && S.tonic.until > tonicNow() ? S.tonic.pct : 0);
((openItem = ((t) =>
  function (e, o = 1) {
    const r = ITEMS[e];
    if (!r?.tonic) return t.apply(this, arguments);
    if (!have(e)) return;
    remove(e, 1);
    const a = tonicOn();
    ((S.tonic = { pct: Math.max(a, r.tonic), until: tonicNow() + 36e5, name: r.name }),
      recalc(),
      toast(`🧪 ${r.name}: every station works ${Math.round(100 * S.tonic.pct)}% faster for the next hour.`, "rare", 5e3),
      (UI.force = !0));
  })(openItem)),
  (openItemModal = ((t) =>
    function (e) {
      const o = t.apply(this, arguments);
      try {
        ITEMS[e]?.tonic &&
          document.querySelectorAll('#modal [data-act="open"]').forEach((t) => {
            ((t.textContent = "🧪 Drink tonic"), (t.dataset.q = "1"));
          });
      } catch (t) {}
      return o;
    })(openItemModal)),
  (recalc4 = ((t) =>
    function () {
      t.apply(this, arguments);
      const e = tonicOn();
      if (e && M?.rate)
        for (const t of STATION_ORDER) (void 0 !== M.rate[t] && (M.rate[t] *= 1 + e), void 0 !== M.tap?.[t] && (M.tap[t] *= 1 + e));
    })(recalc4)));
let TONIC_WAS = 0;
((tickCore = ((t) =>
  function (e) {
    t(e);
    const o = tonicOn();
    if (o !== TONIC_WAS) {
      const t = TONIC_WAS;
      TONIC_WAS = o;
      try {
        recalc();
      } catch (t) {}
      !t || o || OFF || toast("🧪 Your skilling tonic has worn off.", "", 4e3);
    }
  })(tickCore)),
  (VIEWS.skills = ((t) =>
    function () {
      const e = t(),
        o = tonicOn();
      if (!o) return e;
      const r = Math.ceil((S.tonic.until - tonicNow()) / 6e4);
      return `<div class="panel small">🧪 <b>${S.tonic.name || "Tonic"}</b>: stations +${Math.round(100 * o)}% · ${r} min left</div>` + e;
    })(VIEWS.skills)));
const FA_O = "#120d08",
  faSvg = (t) => `<svg viewBox="0 0 32 32" class="ico" aria-hidden="true">${t}</svg>`,
  bushelSvg = (t) =>
    faSvg(
      '<path d="M16 29 L13 18 M16 29 L16 16 M16 29 L19 18" stroke="#5a3a1e" stroke-width="1.6"/>' +
        [
          [-7, 0],
          [7, 0],
          [-4, -4],
          [4, -4],
          [0, -7],
          [0, -1],
        ]
          .map(
            ([e, o]) =>
              `<path d="M${16 + e} ${14 + o} q-5 -6 0 -10 q5 4 0 10 Z" transform="rotate(${3 * e} ${16 + e} ${14 + o})" fill="${t}" stroke="${FA_O}" stroke-width="1"/>`,
          )
          .join("") +
        '<path d="M12 20 L20 20" stroke="#e8c050" stroke-width="2.2"/><circle cx="22" cy="7" r="1.4" fill="#fff" opacity=".9"/><circle cx="9" cy="10" r="1" fill="#fff" opacity=".8"/>',
    ),
  seedSvg = (t) =>
    faSvg(
      `<path d="M9 13 Q8 28 16 28 Q24 28 23 13 Z" fill="#c8a06a" stroke="${FA_O}" stroke-width="1.4"/><path d="M8 13 L24 13 L22 9 L10 9 Z" fill="#a8804a" stroke="${FA_O}" stroke-width="1.2"/><path d="M11 9 Q16 5 21 9" fill="none" stroke="#5a3a1e" stroke-width="1.4"/><path d="M16 25 L16 18 M16 21 q-4 -1 -4 -5 q4 0 4 5 M16 20 q4 -1 4 -5 q-4 0 -4 5" stroke="${FA_O}" stroke-width=".8" fill="${t}"/>`,
    ),
  basketSvg = () =>
    faSvg(
      `<path d="M5 16 L27 16 L24 28 L8 28 Z" fill="#b88a4a" stroke="${FA_O}" stroke-width="1.4"/><path d="M7 20 L25 20 M8 24 L24 24 M11 16 L12 28 M16 16 L16 28 M21 16 L20 28" stroke="#7a5428" stroke-width=".9"/><path d="M8 16 Q16 4 24 16" fill="none" stroke="#7a5428" stroke-width="1.8"/><circle cx="12" cy="13" r="4" fill="#5ab83a" stroke="${FA_O}" stroke-width="1"/><circle cx="19" cy="13" r="3.4" fill="#e84a3a" stroke="${FA_O}" stroke-width="1"/><path d="M22 15 L28 7 L25 15 Z" fill="#f08a2a" stroke="${FA_O}" stroke-width="1"/><path d="M27 7 l2 -2 M27 8 l2 0" stroke="#3a8a2a" stroke-width="1"/>`,
    );
itemIcon = ((t) =>
  function (e) {
    const o = /^mherb_(\d)$/.exec(e || ""),
      r = /^mherb_seed_(\d)$/.exec(e || "");
    return o
      ? bushelSvg(ITEMS[e]?.tint || "#5ab83a")
      : r
        ? seedSvg(ITEMS[e]?.tint || "#5ab83a")
        : "veg_seed" === e
          ? seedSvg("#e8a040")
          : "veg_basket" === e
            ? basketSvg()
            : t.apply(this, arguments);
  })(itemIcon);
try {
  for (const t in _iconCache) /^(mherb|veg_)/.test(t) && delete _iconCache[t];
} catch (t) {}
const SWEEP = [
  [/\b[Pp]rayer potions? \((?:Herblore|Herbalism) \d+\)/g, "Spirit tonics (Herbalism)"],
  [/\b[Ss]uper restores?\b/g, "Spirit tonic"],
  [/\bprayer potions\b/g, "Spirit tonics"],
  [/\bPrayer potions\b/g, "Spirit tonics"],
  [/\b(?:Super )?[Aa]ttack potions?\b|\b(?:Super )?[Ss]trength potions?\b/g, "Might draught"],
  [/\b(?:Super )?[Dd]efence potions?\b/g, "Guard draught"],
  [/\b[Rr]anging potions?\b/g, "Aim draught"],
  [/\b[Mm]agic potions?\b/g, "Focus draught"],
  [/\b(?:Saradomin|Holy|Celestial) [Bb]rews?\b/g, "Mending brew"],
  [/\b[Aa]ntifire(?: potions?)?\b/g, "Ward salve"],
  [/\bSuper [Cc]ombat [Pp]otions?\b/g, "Battle draught"],
  [/\b(?:Divine )?Overloads?\b/g, "Battle draught"],
  [
    /\b(?:Sage Leaf|Rosemary|Mint|Lavender|Yarrow|Fennel Leaf|Chamomile|Valerian|Mandrake|Wolfsbane|Belladonna|Ginseng)( seeds?)?\b/g,
    (t, e) => (e ? "Magic herb" + e : "Magic herbs"),
  ],
  [/\bGust\/Ember scrolls\b/g, "Basic scrolls"],
  [/\bScroll of (Gust|Ember|Firebolt|Flame Burst|Inferno Wave|Pyroclasm)\b/g, "spell scrolls"],
  [/\b(Short|Long)bows\b/g, "Bows"],
  [/\b(Short|Long)bow\b/g, "Bow"],
];
rebrand = ((t) =>
  function (e) {
    if ("string" != typeof (e = t(e))) return e;
    for (const [t, o] of SWEEP) e = e.replace(t, o);
    return e;
  })(rebrand);
try {
  for (const t of QUESTS) for (const e of ["desc", "txt", "reward"]) "string" == typeof t[e] && (t[e] = rebrand(t[e]));
  for (const t of DIARIES) t.tiers.forEach((t) => t.tasks.forEach((t) => (t[0] = rebrand(t[0]))));
  for (const t in SOURCES) Array.isArray(SOURCES[t]) && (SOURCES[t] = SOURCES[t].map(rebrand));
} catch (t) {}
//# sourceURL=ext142h.js
