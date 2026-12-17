"use strict";
const CLOG_PREV = new Set();
function clogRebuild() {
  const uniq = (e) => [...new Set(e)].filter((e) => (e.startsWith("pet:") ? PETS[e.slice(4)] : ITEMS[e])),
    e = new Set(["farm", "seed", "bar", "ore", "gem", "food", "fish", "log", "herb", "bone", "volcanic"]),
    keep = (t) => {
      if (String(t).startsWith("pet:")) return !0;
      const o = ITEMS[t];
      return !(!o || o.noted || o.open || e.has(o.cat) || /^(clue|solver)_/.test(t));
    },
    rareOf = (e) =>
      (e.drops || [])
        .filter((e) => !e._gl && (e[1] <= 0.02 || String(e[0]).startsWith("pet:")))
        .map((e) => e[0])
        .filter(keep);
  for (const e of CLOG) {
    if (/^m_/.test(e.id)) {
      const t = MONSTER_BY_ID[e.id.slice(2)];
      t && (e.items = uniq(rareOf(t)));
    }
    ("slayerboss" === e.id && ((e.name = "Lair bosses"), (e.cat = "Bosses")), "Slayer" === e.cat && (e.cat = "Bosses"));
  }
  for (let e = CLOG.length - 1; e >= 0; e--) (["bosshunter", "world"].includes(CLOG[e].id) || /^rg_/.test(CLOG[e].id)) && CLOG.splice(e, 1);
  for (const e of REGIONS) {
    if (e.event) continue;
    const t = uniq(MONSTERS.filter((t) => !t.boss && regionOf(t) === e.id).flatMap(rareOf));
    t.length && CLOG.push({ id: "rg_" + e.id, name: e.name, icon: e.icon, cat: "Regions", items: t });
  }
  for (let e = CLOG.length - 1; e >= 0; e--) CLOG[e].items?.length || CLOG.splice(e, 1);
  CLOG_ITEMS.clear();
  for (const e of CLOG) for (const t of e.items) CLOG_ITEMS.add(t);
}
const clogDone = (e) => e.items.length && e.items.every((e) => S.clog?.[e]),
  clogBoss = (e) => /^m_/.test(e.id) && MONSTER_BY_ID[e.id.slice(2)];
function clogReward(e) {
  const t = e.items.length;
  return { elite: Math.max(1, Math.ceil(t / 4)), master: t >= 10 ? 1 : 0, foe: !!clogBoss(e) };
}
const clogRewardText = (e) => {
  const t = clogReward(e);
  return `${t.elite} elite map${t.elite > 1 ? "s" : ""}${t.master ? " + 1 master map" : ""}${t.foe ? " · 🎯 Known foe" : ""}`;
};
function knownFoe(e) {
  return !!S?.lifetime?.clogRw?.["m_" + e];
}
function clogPay(e) {
  if (!S?.lifetime || !S.clog) return;
  const t = (S.lifetime.clogRw ||= {}),
    o = [];
  for (const e of CLOG) {
    if (t[e.id] || !clogDone(e)) continue;
    t[e.id] = 1;
    const s = clogReward(e);
    (add("clue_elite", s.elite), s.master && add("clue_master", s.master), o.push(e));
  }
  !o.length || OFF || e
    ? o.length && OFF && OFFLOG.push(`📕 ${o.length} collection log page${o.length > 1 ? "s" : ""} paid out in treasure maps.`)
    : toast(
        1 === o.length
          ? `📕 ${o[0].name} page complete: ${clogRewardText(o[0])} added to your bank.`
          : `📕 ${o.length} collection log pages paid out: ${o.reduce((e, t) => e + clogReward(t).elite, 0)} elite and ${o.reduce((e, t) => e + clogReward(t).master, 0)} master maps.`,
        "pet",
        7e3,
      );
}
((gearBoot = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      (clogRebuild(), recalc(), clogPay());
    } catch (e) {
      console.warn("clog", e);
    }
    return t;
  })(gearBoot)),
  (logItem = ((e) =>
    function (t) {
      const o = e.apply(this, arguments);
      try {
        CLOG_ITEMS.has("function" == typeof remapId ? remapId(t) : t) && clogPay();
      } catch (e) {}
      return o;
    })(logItem)),
  (viewClog = ((e) =>
    function () {
      let t = e.apply(this, arguments);
      t = t.replace(
        "Each completed page permanently gives +1% XP and +1% damage.",
        "Each finished page pays a chest of treasure maps once (shown on the page) and gives +1% XP and +1% damage for good. A finished boss page makes it a 🎯 Known foe: a second more to dodge its big hit and +50% Boss Hunter XP from it.",
      );
      const o = S.lifetime.clogRw || {};
      return (
        (t = t.replace(/(data-act="clogpage" data-id="([^"]+)">[\s\S]*?<small>)([^<]*)(<\/small>)/g, (e, t, s, n, a) => {
          const l = CLOG.find((e) => e.id === s);
          return l ? `${t}${n} · ${o[s] ? "✅ " : "🎁 "}${clogRewardText(l)}${a}` : e;
        })),
        t
      );
    })(viewClog)),
  (VIEWS.clog = () => rebrand(viewClog())));
//# sourceURL=ext142zz.js
