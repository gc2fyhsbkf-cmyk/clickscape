"use strict";
// v14.68 · removals (BIBLE §2), A Bright Idea, Research Notes

// ---------- removed screens: Contracts (faction reputation) and the House rooms screen ----------
const V68_CUT = ["contracts", "house"];
try {
  for (const g of MORE_GROUPS) Array.isArray(g?.[1]) && (g[1] = g[1].filter((v) => !V68_CUT.includes(v)));
  for (let i = HUB_VIEWS.length - 1; i >= 0; i--) V68_CUT.includes(HUB_VIEWS[i]) && HUB_VIEWS.splice(i, 1);
  for (let i = UP_TABS.length - 1; i >= 0; i--) "house" === UP_TABS[i][0] && UP_TABS.splice(i, 1);
} catch (e) {}
// the pelt "Bedroom" beds only ever gave XP, which is gone: hide their panel (camp beds for the Training camp stay)
try {
  bedPanel = () => "";
} catch (e) {}

// ---------- A Bright Idea (wheel): +10% taps and crew for 20 minutes ----------
const BRIGHT_MS = 12e5;
try {
  const r = GW_TABLE.find((x) => "surge" === x[0]);
  r && (r[2] = "A Bright Idea (+10% taps and crew, 20 min)");
} catch (e) {}
gwGive = ((o) =>
  function (x) {
    if ("surge" === x?.[0]) {
      S.surge = Math.max(S.surge || 0, Date.now()) + BRIGHT_MS;
      return "💡 A Bright Idea! Your taps and your crews work 10% faster for 20 minutes.";
    }
    return o.apply(this, arguments);
  })(gwGive);
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (S?.surge > Date.now() && M) {
        for (const k of Object.keys(M.tap || {})) M.tap[k] *= 1.1;
        for (const k of Object.keys(M.rate || {})) M.rate[k] *= 1.1;
      }
    } catch (e) {}
    return r;
  })(recalc);

// ---------- Research Notes: double proficiency gain in one skill for 30 minutes ----------
const RN_MS = 18e5;
item("research_notes", "Research Notes", 500, {
  cat: "misc",
  desc: "Notes from a fellow worker. Read them to choose a skill: for 30 minutes, everything you do in it gains proficiency twice as fast.",
});
ITEMS.research_notes.blurb = ITEMS.research_notes.desc;
ITEM_ART.research_notes = { v: 1, as: "ink" }; // placeholder until the art pack (BIBLE §3b)
const rnOn = (sk) => (S.rnotes?.[sk] || 0) > Date.now();
profCarry = ((o) =>
  function (a) {
    const r = o.apply(this, arguments);
    try {
      const sk = STATIONS[a?.st]?.skill;
      if (sk && rnOn(sk)) return 2 * r;
    } catch (e) {}
    return r;
  })(profCarry);
function rnPick() {
  const L = SKILL_ORDER.filter((s) => !COMBAT_SKILLS.includes(s) && "bosshunter" !== s);
  openModal(
    `<div class="item-modal"><h2>📓 Research Notes</h2><p class="muted small">Pick a skill. For 30 minutes, everything you do in it gains proficiency twice as fast.</p><div class="rn-grid">${L.map(
      (s) =>
        `<button class="rn-sk" data-act="rn-use" data-id="${s}"><i class="gi gi-sk-${s}"></i><small>${SKILLS[s].name}${rnOn(s) ? ` · ${Math.ceil((S.rnotes[s] - Date.now()) / 6e4)}m left` : ""}</small></button>`,
    ).join("")}</div></div>`,
  );
}
openItem = ((o) =>
  function (id) {
    if ("research_notes" === id) return have(id) ? rnPick() : void 0;
    return o.apply(this, arguments);
  })(openItem);
ipExtraUses = ((o) =>
  function (id) {
    const R = o.apply(this, arguments);
    "research_notes" === id && R.unshift(ipRow("📓", "Read it: double proficiency gain", "Pick a skill · 30 minutes", 'data-act="rn-open"'));
    return R;
  })(ipExtraUses);
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="rn-use"],[data-act="rn-open"]');
    if (!b) return;
    e.stopImmediatePropagation();
    if ("rn-open" === b.dataset.act) return have("research_notes") ? rnPick() : toast("You have no Research Notes.", "warn");
    const sk = b.dataset.id;
    if (!have("research_notes")) return;
    remove("research_notes", 1);
    (S.rnotes ||= {})[sk] = Math.max(S.rnotes[sk] || 0, Date.now()) + RN_MS;
    closeModal();
    toast(`📓 ${SKILLS[sk].name}: proficiency gain doubled for 30 minutes.`, "rare", 3500);
    UI.force = !0;
    render();
  },
  !0,
);
// sources: the prize wheel, and daily / weekly objectives
try {
  const i = GW_TABLE.findIndex((x) => "nada" === x[0]);
  GW_TABLE.splice(i < 0 ? GW_TABLE.length - 1 : i, 0, ["rnotes", '<span class="emo">📓</span>', "Research Notes", 30]);
} catch (e) {}
gwGive = ((o) =>
  function (x) {
    if ("rnotes" === x?.[0]) return (add("research_notes", 1), "📓 Research Notes: read them to double proficiency gain in a skill for 30 minutes.");
    return o.apply(this, arguments);
  })(gwGive);
claimChallenge = ((o) =>
  function (e, t) {
    const n = S.ch?.[e]?.[t],
      was = n && n.done && !n.claimed;
    const r = o.apply(this, arguments);
    try {
      if (was && ("weekly" === e || Math.random() < 0.2)) (add("research_notes", 1), toast("📓 Bonus: Research Notes", "rare", 3e3));
    } catch (x) {}
    return r;
  })(claimChallenge);
SOURCES.research_notes = ["Prize wheel", "Daily objectives (1 in 5)", "Weekly objectives"];
{
  const s = document.createElement("style");
  s.textContent = `.rn-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.rn-sk{font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border-radius:10px;background:rgba(0,0,0,.25);border:1px solid rgba(255,220,150,.2);cursor:pointer}.rn-sk small{font-size:.68rem}`;
  document.head.appendChild(s);
}
//# sourceURL=v68.js
