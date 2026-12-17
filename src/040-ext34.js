"use strict";
const JOURNEY = [
    [
      "w10",
      "👷 Hire 10 workers at one station",
      "Workers keep a station running on its own, even while you are away.",
      () => Object.values(S.workers).some((e) => e >= 10),
    ],
    [
      "tl250",
      "📈 Reach total level 250",
      "Every skill counts toward your total level, which is what ascending needs.",
      () => totalLevel() >= 250,
    ],
    [
      "farm",
      "🌱 Harvest a crop",
      "Plant seeds in your patches on the Farming page; herbs feed Herbalism.",
      () => (S.lifetime.harvests || 0) >= 1 || LV.farming >= 5,
    ],
    [
      "asc1",
      "🌀 Ascend for the first time",
      "Reach the total level target and pay the tribute on the Ascension page. You restart stronger, with sigils.",
      () => lifeAsc() >= 1,
    ],
    [
      "perk",
      "✨ Buy an essence perk",
      "Ascending gives essence: spend it on permanent perks in the Ascension page’s Perks tab.",
      () => Object.values(S.asc.perks || {}).some((e) => e > 0),
      () => lifeAsc() >= 1,
    ],
    [
      "omen",
      "🔮 Run with an omen",
      "After ascending you can pick an omen: it bends the run and gives bonus sigils.",
      () => !!S.omen,
      () => lifeAsc() >= 1,
    ],
    [
      "ge",
      "🐪 Send a caravan",
      "Load the chest, pick a town: short trips pay the usual price, long trips pay more for what that town wants.",
      () => (S.lifetime.caravans || 0) > 0,
      () => lifeAsc() >= 1,
    ],
    [
      "acad",
      "🎓 Hire a combat trainer",
      "The Combat academy trains combat skills in the background for a wage.",
      () => Object.values(S.academy?.t || {}).some((e) => e > 0),
      () => lifeAsc() >= 1,
    ],
    [
      "land",
      "🌾 Buy a farmland",
      "Farmlands grow crops non-stop with hired hands: the easy way to get lots of herbs.",
      () => (S.farmlands || []).length > 0,
      () => lifeAsc() >= 1,
    ],
    [
      "exp",
      "🧭 Send an expedition",
      "Expeditions (Menu) bring back loot for your tier after a real-time trip.",
      () => (S.lifetime.exped || 0) > 0 || (S.exped || []).some(Boolean),
      () => lifeAsc() >= 1,
    ],
    [
      "shrine",
      "⚙️ Build a contraption",
      "Salvaged components build permanent contraptions at the Workshop.",
      () => Object.keys(S.museum || {}).length > 0,
      () => LV.archaeology >= 10,
    ],
    [
      "asc3",
      "🌀 Ascend 3 times",
      "Each ascension raises your level caps and gives more sigils.",
      () => lifeAsc() >= 3,
      () => lifeAsc() >= 1,
    ],
    [
      "chal",
      "🏁 Complete a challenge",
      "Pick a challenge on the Run tab for your next ascension: finish it for a permanent reward.",
      () => Object.values(S.lifetime.chal || {}).some((e) => e > 0),
      () => lifeAsc() >= 2,
    ],
    [
      "set",
      "🛡️ Wear a full metal set",
      "Helm, body, legs and shield of one metal give a set bonus.",
      () => !!M.setBonus,
      () => lifeAsc() >= 1,
    ],
    [
      "td",
      "✴️ Discover what lies beyond",
      "Gather enough sigils and a deeper reset reveals itself…",
      () => tcount() >= 1,
      () => transRevealed(),
    ],
  ],
  jReward = () => Math.round(2e3 * Math.pow(3, Math.min(10, lifeAsc())));
function journeyPanel() {
  const e = (S.lifetime.journey ||= {});
  if (!S.lifetime.tut?.done && !lifeAsc() && !tcount()) return "";
  JOURNEY.forEach(([t, s, , n]) => {
    if (!e[t] && n()) {
      e[t] = 1;
      const n = jReward();
      (gainCoins(n), OFF || toast(`🧭 Journey: ${s} · +🪙${fmt(n)}`, "pet", 6e3));
    }
  });
  const t = JOURNEY.filter(([t, , , , s]) => !e[t] && (!s || s())).slice(0, 3);
  if (!t.length || S.settings?.hideJourney) return "";
  return `<div class="panel journey"><div class="row-between"><h3>🧭 Your journey <small class="muted">${JOURNEY.filter(([t]) => e[t]).length}/${JOURNEY.length}</small></h3><button class="btn small" data-act="j-hide">Hide</button></div>\n    ${t.map(([, e, t]) => `<div class="trib"><b>${e}</b><br><small class="muted">${t}</small></div>`).join("")}<small class="muted">Each step pays 🪙${fmt(jReward())}.</small></div>`;
}
((viewSkills = ((e) =>
  function () {
    const t = e();
    return journeyPanel() + t;
  })(viewSkills)),
  (VIEWS.skills = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkills)),
  (harvest = ((e) =>
    function (t) {
      const s = e(t);
      return (s && (S.lifetime.harvests = (S.lifetime.harvests || 0) + 1), s);
    })(harvest)),
  (geSell = ((e) =>
    function (t, s) {
      const n = S.coins,
        a = e(t, s);
      return (S.coins > n && (S.lifetime.geSold = (S.lifetime.geSold || 0) + 1), a);
    })(geSell)),
  (viewSettings = ((e) =>
    function () {
      return e().replace(
        '<div class="panel"><h3>💾 Save</h3>',
        `<div class="panel row-between"><div><b>🧭 Journey guide</b><br><small class="muted">Step-by-step objectives on the Skills page</small></div><button class="btn" data-act="j-toggle">${S.settings?.hideJourney ? "Show" : "Hide"}</button></div><div class="panel"><h3>💾 Save</h3>`,
      );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)));
const petLvl = (e) => Math.min(10, Math.floor(Math.sqrt((S.petxp?.[e] || 0) / 3600)));
let petT = 0;
const PET_XP_RATE = 4;
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (petT += t), petT < 10)) return;
    const s = petT;
    petT = 0;
    const n = (S.petxp ||= {});
    for (const e in S.pets) {
      const t = PETS[e]?.st,
        a = t && (M.rate?.[t] > 0 || ("combat" === t && S.combat?.fighting)),
        i = petLvl(e);
      n[e] = (n[e] || 0) + s * (a ? 3 : 1) * 4;
      const l = petLvl(e);
      l > i && !OFF && toast(`${PETS[e].icon} ${PETS[e].name} reached level ${l}!`, "pet", 5e3);
    }
  })(tickCore)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), S?.pets))
        for (const e in S.pets) {
          const t = petLvl(e),
            s = PETS[e]?.st;
          if (!t) continue;
          const n = 1 + 0.015 * t;
          s && void 0 !== M.rate[s] ? ((M.rate[s] *= n), (M.tap[s] *= n)) : "combat" === s && (M.dmg *= 1 + 0.003 * t);
        }
    })(recalc4)),
  (viewPets = ((e) =>
    function () {
      return e()
        .replace(/<div class="pet got"><span>([^<]*)<\/span><small>([^<]*)<\/small>/g, (e, t, s) => {
          const n = Object.keys(S.pets).find((e) => PETS[e]?.name === s);
          return n ? `${e}<small class="y">Lv ${petLvl(n)}/10</small>` : e;
        })
        .replace(
          '<div class="panel',
          '<div class="panel small muted">🐾 Pets level up while they\'re with you (3× faster when their station is busy). Each level adds +1.5% to their station, up to +25% total at level 10.</div><div class="panel',
        );
    })(viewPets)),
  (VIEWS.pets = ((e) =>
    function () {
      return rebrand(e());
    })(viewPets)));
const CLUE_MS = [10, 50, 100, 250, 500],
  clueMsReached = () => Object.keys(CLUE_TIERS).reduce((e, t) => e + CLUE_MS.filter((e) => (S.clues.done[t] || 0) >= e).length, 0);
function boot34() {
  (boot33(), (UI.force = !0), render());
}
((recalc4 = ((e) =>
  function () {
    (e(), S?.clues && (M.luck *= 1 + 0.02 * clueMsReached()));
  })(recalc4)),
  (finishClue = ((e) =>
    function (t) {
      const s = S.clues.done[t] || 0;
      e(t);
      const n = S.clues.done[t] || 0,
        a = CLUE_MS.find((e) => s < e && n >= e);
      a &&
        (add("casket_" + t, 2),
        add("xp_lamp", 1),
        recalc(),
        OFF ||
          setTimeout(
            () => toast(`📜 ${fmt(a)} ${t} clues! +2 reward caskets, an Chance Card and +2% rare drops forever.`, "pet", 8e3),
            600,
          ));
    })(finishClue)),
  (viewClue = ((e) =>
    function () {
      const t = Object.keys(CLUE_TIERS)
        .map((e) => {
          const t = S.clues.done[e] || 0,
            s = CLUE_MS.find((e) => t < e);
          return `<div class="trib ${s ? "" : "ok"}">${CLUE_TIERS[e].name}: <b>${fmt(t)}</b> <small class="muted">${s ? `next milestone at ${s}` : "all milestones done"}</small></div>`;
        })
        .join("");
      return (
        e() +
        `<div class="panel"><h3>🏅 Clue milestones <small class="muted">· +2% rare drops each (${clueMsReached()} reached)</small></h3>${t}</div>`
      );
    })(viewClue)),
  (VIEWS.clue = ((e) =>
    function () {
      return rebrand(e());
    })(viewClue)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const s = t.dataset.act;
      ("j-hide" !== s && "j-toggle" !== s) ||
        (e.stopImmediatePropagation(),
        (S.settings ||= {}),
        (S.settings.hideJourney = "j-hide" === s || !S.settings.hideJourney),
        "j-hide" === s && toast("🧭 Journey hidden. Turn it back on in Settings."),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return "skills" === UI.view ? e() + JSON.stringify(S.lifetime.journey || {}) : e();
    })(viewSig)));
//# sourceURL=ext34.js
