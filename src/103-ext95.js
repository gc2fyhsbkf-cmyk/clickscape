"use strict";
const PET_EVO_XP = 36e4,
  petEvoGrown = (e) => (S.petxp?.[e] || 0) - (S.lifetime.evoAt?.[e] || 0),
  petEvoReady = (e) => !!S.pets?.[e] && evoOf(e) < 2 && petLvl(e) >= 10 && (0 === evoOf(e) || petEvoGrown(e) >= 36e4),
  petEvoNote = (e) =>
    evoOf(e) >= 2
      ? "Fully evolved."
      : petLvl(e) < 10
        ? `Evolves at level 10 (now ${petLvl(e)}).`
        : `Next evolution: ${Math.floor(100 * Math.min(1, petEvoGrown(e) / 36e4))}% grown (another ~${fmtTime(Math.max(0, 36e4 - petEvoGrown(e)) / 3 / PET_XP_RATE)} while busy).`;
function petXpMigrate() {
  if (S?.lifetime && !S.lifetime.petxpV2) {
    for (const e in S.petxp || {}) S.petxp[e] = S.petxp[e] / 15;
    ((S.lifetime.petxpV2 = 1), S.lifetime.evoAt && delete S.lifetime.evoAt, recalc());
  }
}
((evolve = function (e) {
  if (!petEvoReady(e)) return toast(`🐾 ${PETS[e]?.name || "This pet"}: ${petEvoNote(e)}`, "warn");
  const t = evoOf(e),
    n = evoCost(e);
  if (S.coins < n) return toast(`🐾 Evolving costs 🪙${fmt(n)}.`, "warn");
  ((S.coins -= n),
    ((S.lifetime.evo ||= {})[e] = t + 1),
    ((S.lifetime.evoAt ||= {})[e] = S.petxp?.[e] || 0),
    recalc(),
    "function" == typeof fanLegend &&
      fanLegend({
        kind: "🐾 EVOLUTION 🐾",
        icon: `<span class="emo evo${t + 1}">${PETS[e].icon}</span>`,
        name: evoName(e),
        sub: `Level bonus ×${EVO[t + 1].k}: up to +${fmt(15 * EVO[t + 1].k)}% at level 10`,
        cls: "pet",
      }),
    (UI.force = !0),
    render());
}),
  (load = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      try {
        petXpMigrate();
      } catch (e) {}
      return t;
    })(load)));
try {
  petXpMigrate();
} catch (e) {}
usedFor = ((e) =>
  function (t) {
    const n = e(t),
      o = ITEMS[t];
    if ("gadget" === o?.kind) {
      const e = GADGETS.find((e) => gid(e) === t);
      e &&
        n.unshift({
          t: `Active boost: ${e.desc}`,
          s: `Works while you have any; one is used up every minute (stock up to ${GADGET_CAP / 60}h)`,
        });
    }
    return n;
  })(usedFor);
for (const e of GADGETS) {
  const t = ITEMS[gid(e)];
  t && (t.desc = `${e.desc} while you have any. One is used up every minute; you can stock up to ${GADGET_CAP / 60} hours.`);
}
(syncGadgetCost(),
  (viewAscension = ((e) =>
    function () {
      let t = e();
      try {
        totalLevel() >= ascReqTotal() &&
          "function" == typeof tributeOk &&
          !tributeOk() &&
          (t = t.replace(
            /(<button class="btn big[^"]*" data-act="ascend">)/,
            '<div class="trib-warn">⚠️ Level reached, but the <b>tribute</b> isn\'t complete yet: see the Ascension tribute below.</div>$1',
          ));
      } catch (e) {}
      return t;
    })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".trib-warn{margin:6px 0;padding:8px 10px;border-radius:8px;background:rgba(232,160,48,.15);border:1px solid rgba(232,160,48,.5);font-size:.82rem}"),
    document.head.appendChild(e));
}
UI.force = !0;
try {
  render();
} catch (e) {}
let TAP_T = 0,
  TAP_PEND = null;
(document.addEventListener(
  "pointerdown",
  (e) => {
    e.target.closest("[data-tap]") && (TAP_T = Date.now());
  },
  !0,
),
  (render = ((e) =>
    function () {
      if (("skill" !== UI.view && "combat" !== UI.view) || !(Date.now() - TAP_T < 1200) || UI.navForce)
        return ((UI.navForce = !1), e.apply(this, arguments));
      TAP_PEND ||
        (TAP_PEND = setTimeout(() => {
          ((TAP_PEND = null), render());
        }, 1250));
    })(render)),
  (go = ((e) =>
    function (t, n) {
      return ((UI.navForce = !0), e(t, n));
    })(go)));
const lvlNow = (e) => (BOOST_KEY[e] ? boosted(e) : LV[e]),
  lvlGrid = (e) => {
    let t = lvlNow(e);
    try {
      CB_STAR.includes(e) && (t -= cbBonus(rankOf(e)));
    } catch (e) {}
    return Math.max(LV[e], t);
  };
((viewSkills = ((e) =>
  function () {
    return e().replace(
      /<span class="sc-lvl"><span data-lvl="([a-z_]+)">\d+<\/span><span class="slash">\/<\/span><span>\d+<\/span><\/span>/g,
      (e, t) =>
        `<span class="sc-lvl"><span data-blvl="${t}" class="${lvlGrid(t) > LV[t] ? "cb-green" : ""}">${lvlGrid(t)}</span><span class="slash">/</span><span data-lvl="${t}">${LV[t]}</span></span>`,
    );
  })(viewSkills)),
  (VIEWS.skills = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkills)),
  (liveUpdate = ((e) =>
    function () {
      (e(),
        document.querySelectorAll("[data-blvl]").forEach((e) => {
          const t = e.dataset.blvl,
            n = String(lvlGrid(t));
          (e.textContent !== n && (e.textContent = n), e.classList.toggle("cb-green", lvlGrid(t) > LV[t]));
        }));
    })(liveUpdate)));
//# sourceURL=ext95.js
