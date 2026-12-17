"use strict";
const NAV_SEEN = () => (S.lifetime.navSeen ||= {});
function navReasons() {
  const e = {},
    t = !freshAccount() && S.relic && RELIC_TIERS.some((e, t) => totalLevel() >= e && !S.relic.picks[t]),
    o = S.plots.some((e) => plotReady(e)) && !fhN();
  ((S.omenOffer?.length || t || o) &&
    (e.skills = [S.omenOffer?.length ? "o" : "", t ? "r" + S.relic.picks.length : "", o ? "p" : ""].join("")),
    S.bosshunter &&
      !S.bosshunter.task &&
      LV.bosshunter > 1 &&
      (e.combat = "bosshunter" + (S.lifetime.slayerDone || S.bosshunter.streak || 0)),
    (S.runChests || []).length && (e.combat = (e.combat || "") + "c" + S.runChests.length));
  const s = UPGRADES.filter((e) => !has(e.id) && upgUnlocked(e) && canAffordUpg(e)).map((e) => e.id);
  s.length && (e.upgrades = s.join());
  const n = Object.keys(CLUE_TIERS).reduce((e, t) => e + have("casket_" + t), 0);
  return (n && (e.bank = "c" + n), e);
}
((navAlerts = function () {
  const e = navReasons(),
    t = NAV_SEEN(),
    o = {},
    s = "skill" === UI.view ? "skills" : UI.view;
  for (const n in e) (n === s && (t[n] = e[n]), t[n] !== e[n] && (o[n] = !0));
  return o;
}),
  (liveExtra = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      return (
        document.querySelectorAll("#view .need").forEach((e) => {
          const t = e.querySelector("[data-count]");
          if (!t) return;
          if (void 0 === e._q) {
            const t = [...e.childNodes].find((e) => 3 === e.nodeType && /\d/.test(e.textContent));
            e._q = (t && parseInt(t.textContent.replace(/[^\d]/g, ""), 10)) || 0;
          }
          const o = have(t.dataset.count) < e._q;
          e._s !== o && ((e._s = o), e.classList.toggle("short", o));
        }),
        t
      );
    })(liveExtra)));
const TOOL_SLOTS = ["pickaxe", "hatchet", "rod", "mattock"],
  ocSafe = (e, t) => {
    const o = ITEMS[e];
    return o && have(e) > 0 && !t.has(e) && !S.locked[e] && !S.fav?.[e] && !o.cosmetic && !o.outfit && !o.perk;
  };
function boot62() {
  (boot61(), (UI.force = !0), render());
}
((outclassed = ((e) =>
  function () {
    const t = new Set(e()),
      o = new Set([
        ...Object.values(S.equip),
        ...(S.carried || []),
        ...Object.values(S.loadouts || {}).flatMap((e) => Object.values(e?.equip || {})),
      ]);
    (S.tribute?.items || []).forEach(([e]) => o.add(e));
    for (const e of Object.values(S.lifetime?.contracts || {}))
      (e?.items || []).forEach(([e, t, s]) => {
        s < t && o.add(e);
      });
    const s = [...new Set([...Object.keys(S.bank).filter((e) => have(e)), ...Object.values(S.equip).filter(Boolean)])],
      n = {};
    for (const e of s) {
      if (!ITEMS[e]?.slot) continue;
      const t = qBase(e),
        o = qTier(e);
      (n[t] ?? -1) < o && (n[t] = o);
    }
    for (const e of Object.keys(S.bank)) ITEMS[e]?.slot && ocSafe(e, o) && qTier(e) < (n[qBase(e)] ?? -1) && t.add(e);
    const c = {};
    for (const e of s) {
      const t = ITEMS[e];
      t && "tool" === t.cat && TOOL_SLOTS.includes(t.slot) && t.mult && reqOk(t.req) && (c[t.slot] = Math.max(c[t.slot] || 0, t.mult));
    }
    for (const e of Object.keys(S.bank)) {
      const s = ITEMS[e];
      s &&
        "tool" === s.cat &&
        TOOL_SLOTS.includes(s.slot) &&
        s.mult &&
        ocSafe(e, o) &&
        (s.untradeable || s.bonus || /third_age|crystal|infernal/.test(e) || (c[s.slot] && s.mult < c[s.slot] && t.add(e)));
    }
    return [...t];
  })(outclassed)),
  (ocModal = ((e) =>
    function () {
      e.apply(this, arguments);
      const t = $("#modal .oc-modal");
      if (!t) return;
      const o = [...t.querySelectorAll(".oc-row")].filter((e) => "tool" === ITEMS[e.dataset.id]?.cat);
      if (!o.length) return;
      o.forEach((e) => {
        const t = e.parentElement;
        (e.remove(),
          t && !t.children.length && ("H3" === t.previousElementSibling?.tagName && t.previousElementSibling.remove(), t.remove()));
      });
      t.querySelector(".row-btns").insertAdjacentHTML("beforebegin", '<h3>🛠️ Tools</h3><div class="oc-list oc-tools"></div>');
      const n = t.querySelector(".oc-tools");
      o.forEach((e) => n.appendChild(e));
    })(ocModal)));
//# sourceURL=ext62.js
