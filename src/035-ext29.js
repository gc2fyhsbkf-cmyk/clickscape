"use strict";
function rollCasket(e) {
  const t = CLUE_TIERS[e];
  let n = 0;
  const a = {},
    s = randInt(t.rolls[0], t.rolls[1]);
  for (let o = 0; o < s; o++)
    if (rnd() < t.rare * M.luck) {
      const t = CLUE_UNIQUES[e][randInt(0, CLUE_UNIQUES[e].length - 1)];
      a[t] = (a[t] || 0) + 1;
    } else {
      const [t, s, o] = CLUE_COMMON[e][randInt(0, CLUE_COMMON[e].length - 1)];
      "coins" === t ? (n += randInt(s, o)) : (a[t] = (a[t] || 0) + randInt(s, o));
    }
  n && gainCoins(n);
  for (const e in a) ITEMS[e] && (add(e, a[e]), logItem(e, a[e]));
  return (track("clue", e, 1), Object.keys(a).some((t) => CLUE_UNIQUES[e].includes(t)));
}
function navAlerts() {
  const e = {},
    t = !freshAccount() && S.relic && RELIC_TIERS.some((e, t) => totalLevel() >= e && !S.relic.picks[t]),
    n = S.plots.some((e) => plotReady(e)) && !fhN();
  ((S.omenOffer?.length || t || n) && (e.skills = !0),
    S.bosshunter && !S.bosshunter.task && LV.bosshunter > 1 && (e.combat = !0),
    UPGRADES.some((e) => !has(e.id) && upgUnlocked(e) && canAffordUpg(e)) && (e.upgrades = !0));
  return (
    (Object.keys(CLUE_TIERS).some((e) => have("casket_" + e)) || Object.keys(S.bank).some((e) => ITEMS[e]?.clue)) && (e.bank = !0),
    e
  );
}
(Object.keys(CLUE_TIERS).forEach((e) => {
  const t = CLUE_TIERS[e];
  (item("casket_" + e, `Reward casket (${e})`, 1, { cat: "misc", emoji: "🧰", tint: t.tint, open: !0, untradeable: !0, casketTier: e }),
    (SOURCES["casket_" + e] ||= []).push(`Complete a ${e} clue scroll`));
}),
  (finishClue = function (e) {
    ((S.clues.active = null),
      (S.clues.done[e] = (S.clues.done[e] || 0) + 1),
      add("casket_" + e, 1),
      logItem("casket_" + e, 1),
      OFF
        ? OFFLOG.push(`📜 Completed a ${e} clue scroll: a reward casket awaits!`)
        : (SFX.play("clue"),
          closeModal(),
          openModal(
            `<div class="item-modal whoop"><h2>📜 ${CLUE_TIERS[e].name} treasure trail complete!</h2><div class="whoop-icon">${itemIcon("casket_" + e)}</div>\n    <p>You receive a <b class="y">Reward casket (${e})</b>. You have completed ${fmt(S.clues.done[e])} ${e} clue${S.clues.done[e] > 1 ? "s" : ""}.</p>\n    <button class="btn big" data-act="open" data-id="casket_${e}" data-q="1">Open it</button>${have("casket_" + e) > 1 ? `<button class="btn" data-act="open" data-id="casket_${e}" data-q="${have("casket_" + e)}">Open all ${have("casket_" + e)}</button>` : ""}<button class="btn" data-act="close">Save it for later</button></div>`,
          ),
          (UI.force = !0)));
  }),
  (openItem = ((e) =>
    function (t, n = 1) {
      const a = ITEMS[t]?.casketTier;
      if (!a) return e(t, n);
      if ((n = Math.min(n, have(t))) <= 0) return;
      remove(t, n);
      let s = !1;
      for (let e = 0; e < n; e++) s = rollCasket(a) || s;
      (OFF || SFX.play(s ? "rare" : "clue"), (UI.force = !0));
    })(openItem)));
let navT = 0;
liveUpdate = ((e) =>
  function () {
    if ((e(), Date.now() - navT < 1500)) return;
    navT = Date.now();
    const t = navAlerts();
    document.querySelectorAll("#nav [data-nav]").forEach((e) => e.classList.toggle("alert", !!t[e.dataset.nav]));
  })(liveUpdate);
const tribNeed = (e) => {
  const t = S.tribute?.items?.find(([t]) => t === e);
  return t ? t[1] : 0;
};
function boot29() {
  (boot27(), (UI.force = !0), render());
}
((sell = ((e) =>
  function (t, n) {
    const a = tribNeed(t);
    if (a) {
      const e = Math.min(a, have(t));
      if ((n = Math.min(n, have(t) - e)) <= 0) return toast(`Kept for your ascension tribute (${fmt(a)} needed).`, "warn");
    }
    return e(t, n);
  })(sell)),
  (geSell = ((e) =>
    function (t, n) {
      const a = tribNeed(t);
      return a && (n = Math.min(n, have(t) - Math.min(a, have(t)))) <= 0
        ? toast(`Kept for your ascension tribute (${fmt(a)} needed).`, "warn")
        : e(t, n);
    })(geSell)),
  (openItemModal = ((e) =>
    function (t, n) {
      e(t, n);
      const a = tribNeed(t),
        s = $("#modal");
      if (!a || !s || n) return;
      const o = s.querySelector(".item-modal p, p");
      o &&
        o.insertAdjacentHTML(
          "afterend",
          `<p class="small y">🌀 Needed for your ascension tribute: ${fmt(a)} (selling keeps these back)</p>`,
        );
    })(openItemModal)),
  (viewSkill = ((e) =>
    function () {
      const t = e(),
        n = UI.skill;
      if (!n || COMBAT_SKILLS.includes(n)) return t;
      const a = XP_TABLE[LV[n] + 1];
      if (!a || LV[n] >= MAX_LVL[n]) return t;
      const s = a - S.xp[n];
      return t.replace(
        '<div class="list">',
        `<div class="panel small muted next-lvl">⏭️ ${fmt(s)} XP to level ${LV[n] + 1}</div><div class="list">`,
      );
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)));
//# sourceURL=ext29.js
