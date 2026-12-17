"use strict";
const RUN_UNLOCKS = [
    [1, "perks", "✨ Essence perks, the Trading Post and the Combat academy"],
    [2, "omens", "🔮 Omens: pick a world event for each run"],
    [3, "chal1", "🏁 Challenges: Frugal, Glass Cannon, Minimalist"],
    [4, "chal2", "🏁 Challenges: Ironman, Pacifist, Warrior's Path"],
    [5, "relics", "🔮 Relics: powerful run bonuses as your total level climbs"],
    [6, "chal3", "🏁 Challenges: Lone Wolf, Hourglass, Purist"],
    [7, "trial", "🏁 The weekly trial"],
    [8, "chal4", "🏁 Challenges: Hardcore, Speedrun"],
  ],
  CHAL_AT = {
    frugal: 3,
    glass: 3,
    minimal: 3,
    ironman: 4,
    pacifist: 4,
    warrior: 4,
    lonewolf: 6,
    hourglass: 6,
    purist: 6,
    hardcore: 8,
    speedrun: 8,
  },
  runAt = (n) => (RUN_UNLOCKS.find((e) => e[1] === n) || [0])[0],
  RUN_TD = 3,
  runOpen = (n) => "perks" === n || tcount() >= 3 || apoCount() > 0,
  chalOpen = (n) => tcount() >= 3 || apoCount() > 0,
  nextRunUnlock = () => null,
  runLockNote = (n, e, l) =>
    `<div class="panel ${n}"><div class="small muted">🔒 ${l} unlock${l.endsWith("s") ? "" : "s"} at ascension ${runAt(e)} <small>(you have ${lifeAsc()})</small></div></div>`;
function runLockFix() {
  (S.nextChal && !chalOpen(S.nextChal) && (S.nextChal = null),
    !runOpen("relics") && S.relic?.picks && (S.relic.picks = {}),
    runOpen("omens") || ((S.omenOffer = null), (S.omen = null)));
}
function boot81() {
  (boot80(), runLockFix(), (UI.force = !0), render());
}
((relicPanel = ((n) =>
  function () {
    return runOpen("relics") ? n() : runLockNote("relics", "relics", "Relics");
  })(relicPanel)),
  (rollOmen = ((n) =>
    function () {
      (n(), runOpen("omens") || ((S.omen = null), (S.omenOffer = null)));
    })(rollOmen)),
  (trialPanel = ((n) =>
    function () {
      return runOpen("trial") ? n() : "";
    })(trialPanel)),
  (chalPanel = ((n) =>
    function () {
      if (!CHALLENGES.some((n) => chalOpen(n.id))) return runLockNote("chal-lock", "chal1", "Challenges");
      let e = n();
      for (const n of CHALLENGES)
        chalOpen(n.id) ||
          (e = e.replace(
            new RegExp(`<button class="btn small[^"]*" data-act="chal-pick" data-id="${n.id}">[^<]*</button>`),
            `<span class="small muted">🔒 Ascension ${CHAL_AT[n.id] || 3}</span>`,
          ));
      return e;
    })(chalPanel)),
  document.addEventListener(
    "click",
    (n) => {
      const e = n.target.closest('[data-act="chal-pick"]');
      e &&
        !chalOpen(e.dataset.id) &&
        (n.stopImmediatePropagation(), toast(`🔒 That challenge unlocks at ascension ${CHAL_AT[e.dataset.id]}.`, "warn"));
    },
    !0,
  ),
  (viewAscension = ((n) =>
    function () {
      const e = n(),
        l = nextRunUnlock();
      return l
        ? e.replace(
            '<div class="ctabs asc-tabs">',
            `<div class="panel small unlock-next">🔓 <b>Next ascension unlock</b> (ascension ${l[0]}): ${l[2]}</div><div class="ctabs asc-tabs">`,
          )
        : e;
    })(viewAscension)),
  (VIEWS.ascension = ((n) =>
    function () {
      return rebrand(n());
    })(viewAscension)),
  (ascend = ((n) =>
    function () {
      const e = lifeAsc(),
        l = n.apply(this, arguments),
        a = lifeAsc();
      if (a > e && !tcount() && !apoCount()) {
        runLockFix();
        const n = RUN_UNLOCKS.filter((n) => n[0] > e && n[0] <= a);
        n.length && !OFF && setTimeout(() => toast(`🔓 Unlocked: ${n.map((n) => n[2]).join(" · ")}`, "pet", 8e3), 2500);
      }
      return l;
    })(ascend)));
//# sourceURL=ext81.js
