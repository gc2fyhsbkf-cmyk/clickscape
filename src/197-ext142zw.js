"use strict";
const AUTO_UNLOCK = { equip: 1, hire: 2, focus: 2, ascend: 3, trans: 5 },
  autoOpen = (t) => tcount() >= AUTO_UNLOCK[t],
  AU = () => (S.auto2 ||= { equip: !0, ascend: !0, trans: !1, focus: {} }),
  focusSlots = () => (autoOpen("focus") ? Math.min(SKILL_ORDER.length, tcount() - AUTO_UNLOCK.focus + 2) : 0);
function autoEquip() {
  let t = 0;
  const s = toast;
  toast = () => {};
  try {
    const s = JSON.stringify(S.equip);
    equipBest();
    for (const t of ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0])]) {
      const s = ITEMS[S.equip[t]],
        a = Object.keys(S.bank)
          .filter((s) => ITEMS[s]?.slot === t && have(s) && reqOk(ITEMS[s].req))
          .sort((t, s) => (ITEMS[s].mult || 0) - (ITEMS[t].mult || 0))[0];
      a && (ITEMS[a].mult || 0) > (s?.mult || 0) && equip(a);
    }
    const a = S.equip;
    t = Object.keys(a).filter((t) => JSON.parse(s)[t] !== a[t]).length;
  } catch (t) {
  } finally {
    toast = s;
  }
  t && !OFF && toast(`⚙️ Auto-equip: ${t} better piece${t > 1 ? "s" : ""} on.`, "", 2500);
}
function focusBest(t, s) {
  const a = STATIONS[t]?.skill,
    e = rankOf(a),
    o = Object.values(ACTIONS).filter(
      (s) =>
        s &&
        s.st === t &&
        !s.retired &&
        !s._lock &&
        !s.star &&
        "number" == typeof s.lvl &&
        s.lvl <= LV[a] &&
        (s._s ?? 0) <= e &&
        s.hp > 0 &&
        canMakeOne(s),
    );
  if (!o.length) return null;
  if ("star" === s)
    try {
      const s = skCost(a)
          .items.filter(([t, s]) => have(t) < s)
          .map(([t]) => t),
        e = o.filter((t) => t.out && s.some((s) => t.out[s])).sort((t, s) => s.xp / s.hp - t.xp / t.hp)[0];
      if (e) return e;
    } catch (t) {}
  return o.sort((t, s) => s.xp / s.hp - t.xp / t.hp)[0];
}
function autoFocus() {
  const t = AU().focus;
  let s = 0;
  for (const a of Object.keys(t).slice(0, focusSlots()))
    for (const e of SKILL_STATIONS[a] || []) {
      const o = focusBest(e, t[a]);
      o && S.target[e] !== o.id && ((S.target[e] = o.id), (S.prog[e] = 0), s++);
    }
  s && (recalc(), (UI.force = !0));
}
function autoAscend() {
  const t = [];
  for (const s of SKILL_ORDER)
    try {
      skReady(s) && costOk(skCost(s)) && skAscend(s, !0) && t.push(SKILLS[s].name);
    } catch (t) {}
  t.length && !OFF && toast(`🌀 Auto-ascend: ${t.join(", ")}`, "rare", 4e3);
}
function autoTrans() {
  try {
    shardGain() > 0 && S.coins >= transCost() && transcend2(!0);
  } catch (t) {}
}
OBS.push({
  id: "hiredesk",
  icon: "🧑‍💼",
  name: "Hiring desks",
  max: 7,
  cost: [50, 80, 120, 170, 230, 300, 380],
  desc: (t) => `Auto-hire can look after ${Math.min(SKILL_ORDER.length, 2 + 3 * t)} skills`,
});
const hireSlots = () => (autoOpen("hire") ? Math.min(SKILL_ORDER.length, 2 + 3 * csLvl("hiredesk")) : 0),
  AH = () => (AU().hire ||= { on: !0, list: [] });
function autoHire() {
  const t = AH();
  if (!t.on) return;
  let s = 0;
  const a = toast,
    e = SFX.play;
  ((toast = () => {}), (SFX.play = () => {}));
  try {
    for (const a of t.list.slice(0, hireSlots())) {
      const t = (SKILL_STATIONS[a.sk] || []).filter((t) => STATIONS[t]);
      let e = 0;
      for (; e++ < 25;) {
        const e = t.filter((t) => (S.workers[t] || 0) < workerCap(t)).sort((t, s) => (S.workers[t] || 0) - (S.workers[s] || 0))[0];
        if (!e) break;
        const o = hireCost(e, 1);
        if (!(S.coins >= (a.x || 4) * o)) break;
        const n = S.workers[e] || 0;
        if ((hire(e, 1), (S.workers[e] || 0) <= n)) break;
        s++;
      }
    }
  } catch (t) {
  } finally {
    ((toast = a), (SFX.play = e));
  }
  s && !OFF && toast(`👷 Auto-hire: ${s} worker${s > 1 ? "s" : ""} hired.`, "", 2500);
}
let AUTO_T = 0;
function hireRows() {
  if (!autoOpen("hire")) return "";
  const t = AH(),
    s = hireSlots(),
    a = t.list.slice(0, s);
  return `<div class="au-focus">${a.map((t, s) => `<div class="au-f"><span>${s + 1}. ${SKILLS[t.sk].icon} ${SKILLS[t.sk].name}</span><small>at</small><input class="ah-x" type="number" min="1" step="0.1" value="${t.x}" data-act="ah-x" data-sk="${t.sk}">×<button class="btn small" data-act="ah-up" data-i="${s}" ${s ? "" : "disabled"}>▲</button><button class="btn small" data-act="ah-rm" data-i="${s}">✕</button></div>`).join("")}${a.length < s ? '<button class="au-f empty" data-act="ah-add">＋ Add a skill</button>' : ""}</div>`;
}
function autoPanel() {
  const t = AU(),
    s = tcount(),
    row = (t, s, a, e, o) => {
      const n = autoOpen(t);
      return `<div class="upg ${n ? "got" : ""}"><div class="upg-icon"><span class="emo">${s}</span></div><div class="upg-main"><b>${a}</b><small>${e}</small></div>${n ? (null == o ? "" : `<button class="chip ${o ? "on" : ""}" data-act="au-tog" data-id="${t}">${o ? "On" : "Off"}</button>`) : `<span class="muted small">🔒 TD${AUTO_UNLOCK[t]}</span>`}</div>`;
    },
    a = t.focus,
    e = focusSlots(),
    o = Object.keys(a).slice(0, e),
    n = autoOpen("focus")
      ? `<div class="au-focus">${Array.from({ length: e }, (t, s) => {
          const e = o[s];
          return e
            ? `<div class="au-f"><span>${SKILLS[e].icon} ${SKILLS[e].name}</span><button class="chip" data-act="au-mode" data-id="${e}">${"star" === a[e] ? "🌀 Next star" : "✨ Best XP"}</button><button class="btn small" data-act="au-rm" data-id="${e}">✕</button></div>`
            : '<button class="au-f empty" data-act="au-add">＋ Choose a skill</button>';
        }).join("")}</div>`
      : "";
  return `<div class="panel au-panel"><h3>⚙️ Automation <small class="muted">· opens with Transcendence (you're TD${s})</small></h3><div class="list">\n    ${row("equip", "⚙️", "Auto-equip", "Every half minute: the best gear for the style you're using, and the best tool in every slot.", t.equip)}\n    ${row("hire", "👷", `Auto-hire <small class="muted">${hireSlots() ? `${Math.min(AH().list.length, hireSlots())}/${hireSlots()} skills` : ""}</small>`, "Top of the list first: a skill hires whenever your coins are at least N× its next worker's price. More skills: Hiring desks (Star Observatory).", autoOpen("hire") ? AH().on : null)}\n    ${hireRows()}\n    ${row("focus", "🎯", `Auto-focus <small class="muted">${e ? `${o.length}/${e} skills` : ""}</small>`, "Chosen skills always work their best job: the most XP, or what your next ascension still needs. 2 skills at TD2, +1 each Transcendence.", null)}\n    ${n}\n    ${row("ascend", "🌀", "Auto-ascend", "A skill at its level cap ascends as soon as you have what it costs.", t.ascend)}\n    ${row("trans", "✴️", "Auto-Transcend", "Transcends as soon as you can. A big reset: off until you switch it on.", t.trans)}\n  </div></div>`;
}
((tickCore = ((t) =>
  function (s) {
    const a = t.apply(this, arguments);
    try {
      if (((AUTO_T += s || 0), AUTO_T >= 10)) {
        AUTO_T = 0;
        const t = AU();
        (autoOpen("hire") && autoHire(),
          autoOpen("focus") && autoFocus(),
          autoOpen("ascend") && t.ascend && autoAscend(),
          autoOpen("equip") && t.equip && (t._eqT = (t._eqT || 0) + 1) % 3 == 0 && autoEquip(),
          autoOpen("trans") && t.trans && autoTrans());
      }
    } catch (t) {}
    return a;
  })(tickCore)),
  (VIEWS.upgrades = ((t) =>
    function () {
      const s = t();
      try {
        return autoPanel() + s;
      } catch (t) {
        return s;
      }
    })(VIEWS.upgrades)),
  document.addEventListener(
    "click",
    (t) => {
      const s = t.target.closest('[data-act^="au-"],[data-act^="ah-"]');
      if (!s || "ah-x" === s.dataset.act) return;
      t.stopImmediatePropagation();
      const a = AU(),
        e = s.dataset.act,
        o = s.dataset.id;
      if (
        ("au-tog" === e &&
          autoOpen(o) &&
          "hire" !== o &&
          ((a[o] = !a[o]),
          "trans" === o && a.trans && toast("✴️ Auto-Transcend is on: you will transcend as soon as you can.", "warn", 5e3)),
        "au-mode" === e && (a.focus[o] = "star" === a.focus[o] ? "xp" : "star"),
        "au-rm" === e && delete a.focus[o],
        "au-add" !== e)
      )
        if ("ah-add" !== e) {
          if (
            ("ah-pick" === e && (AH().list.length < hireSlots() && AH().list.push({ sk: o, x: 4 }), closeModal()),
            "ah-rm" === e && AH().list.splice(+s.dataset.i, 1),
            "ah-up" === e)
          ) {
            const t = AH().list,
              a = +s.dataset.i;
            a > 0 && ([t[a - 1], t[a]] = [t[a], t[a - 1]]);
          }
          if ("au-tog" === e && "hire" === o && autoOpen("hire")) return ((AH().on = !AH().on), (UI.force = !0), void render());
          ("au-pick" === e && (Object.keys(a.focus).length < focusSlots() && (a.focus[o] = "xp"), closeModal(), autoFocus()),
            (UI.force = !0),
            render());
        } else {
          const t = SKILL_ORDER.filter((t) => !AH().list.some((s) => s.sk === t) && (SKILL_STATIONS[t] || []).length);
          openModal(
            `<div class="item-modal"><h2>👷 Auto-hire a skill</h2><div class="chips wrap">${t.map((t) => `<button class="chip" data-act="ah-pick" data-id="${t}">${SKILLS[t].icon} ${SKILLS[t].name}</button>`).join("")}</div></div>`,
          );
        }
      else {
        const t = SKILL_ORDER.filter((t) => !a.focus[t] && (SKILL_STATIONS[t] || []).length && !COMBAT_SKILLS.includes(t));
        openModal(
          `<div class="item-modal"><h2>🎯 Auto-focus a skill</h2><div class="chips wrap">${t.map((t) => `<button class="chip" data-act="au-pick" data-id="${t}">${SKILLS[t].icon} ${SKILLS[t].name}</button>`).join("")}</div></div>`,
        );
      }
    },
    !0,
  ),
  document.addEventListener(
    "change",
    (t) => {
      const s = t.target.closest('[data-act="ah-x"]');
      if (!s) return;
      const a = parseFloat(s.value),
        e = AH().list.find((t) => t.sk === s.dataset.sk);
      e && a >= 1 ? (e.x = Math.round(100 * a) / 100) : e && (s.value = e.x);
    },
    !0,
  ),
  (transcend2 = ((t) =>
    function () {
      const s = S.auto2,
        a = t.apply(this, arguments);
      try {
        s && (S.auto2 = s);
      } catch (t) {}
      return a;
    })(transcend2)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.au-focus{display:flex;flex-direction:column;gap:5px;margin:0 0 6px 44px}.au-f{display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.2);border:1px solid var(--edge,#5a4a30);color:inherit}\n.au-f span{flex:1}.au-f.empty{border-style:dashed;justify-content:center}.ah-x{width:54px;padding:3px 4px;border-radius:6px;border:1px solid var(--edge,#5a4a30);background:rgba(0,0,0,.3);color:inherit;text-align:right}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zw.js
