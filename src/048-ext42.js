"use strict";
const SPEC_NAMES = [
    "Bram",
    "Elsa",
    "Tobin",
    "Mira",
    "Hask",
    "Wren",
    "Odo",
    "Fen",
    "Ilsa",
    "Corin",
    "Maud",
    "Pip",
    "Rook",
    "Tamsin",
    "Garrick",
    "Nell",
    "Osric",
    "Dara",
    "Bryn",
    "Ivo",
    "Juno",
    "Ketter",
    "Lark",
    "Agnes",
    "Bertil",
    "Cass",
    "Dunstan",
    "Edda",
    "Fitch",
    "Greta",
    "Hob",
    "Isolde",
    "Jory",
    "Kit",
    "Leofric",
    "Mab",
    "Ned",
    "Orla",
    "Percival",
    "Quill",
    "Rosamund",
    "Silas",
    "Thea",
    "Ulf",
    "Vesna",
    "Wat",
    "Yara",
    "Zeb",
  ],
  TRAITS = {
    swift: { icon: "⚡", name: "Swift", w: 5, desc: (e) => `+${fmt(100 * e)}% speed at this station`, val: (e) => 0.1 + 0.02 * e },
    mentor: { icon: "📘", name: "Mentor", w: 4, desc: (e) => `+${fmt(100 * e)}% XP in this skill`, val: (e) => 0.05 + 0.015 * e },
    handson: { icon: "👆", name: "Hands-on", w: 3, desc: (e) => `+${fmt(100 * e)}% tap power at this station`, val: (e) => 0.2 + 0.04 * e },
    inspiring: {
      icon: "📣",
      name: "Inspiring",
      w: 3,
      desc: (e) => `+${fmtD(100 * e)}% speed per worker here (up to +30%)`,
      val: (e) => 0.003 + 5e-4 * e,
    },
    lucky: { icon: "🍀", name: "Lucky", w: 2, desc: (e) => `+${fmtD(100 * e)}% rare drops everywhere`, val: (e) => 0.02 + 0.005 * e },
    haggler: { icon: "🪙", name: "Haggler", w: 2, desc: (e) => `+${fmtD(100 * e)}% sell prices`, val: (e) => 0.02 + 0.005 * e },
    nightowl: { icon: "🦉", name: "Night owl", w: 1, desc: (e) => `+${fmtD(e)}h offline limit`, val: (e) => 0.25 + 0.05 * e },
  },
  SPEC_MAX = 3,
  specs = (e) => ((S.lifetime.spec ||= {})[e] ||= []),
  specLvl = (e) => Math.min(10, 1 + Math.floor(Math.sqrt((e.xp || 0) / 1200))),
  specVal = (e) => TRAITS[e.tr].val(specLvl(e)) * (e.fore ? 1.5 : 1),
  specActive = (e) => (S.workers?.[e] || 0) > 0,
  specTitle = (e) => `${e.n} the ${TRAITS[e.tr].name}`;
function rollSpec(e) {
  const t = Object.values(TRAITS).reduce((e, t) => e + t.w, 0);
  let s = Math.random() * t,
    n = "swift";
  for (const [e, t] of Object.entries(TRAITS))
    if ((s -= t.w) <= 0) {
      n = e;
      break;
    }
  const a = new Set(
      Object.values(S.lifetime.spec || {})
        .flat()
        .map((e) => e.n),
    ),
    i = SPEC_NAMES.filter((e) => !a.has(e));
  return { n: (i.length ? i : SPEC_NAMES)[Math.floor(Math.random() * (i.length || SPEC_NAMES.length))], tr: n, xp: 0, fore: !1, st: e };
}
function specSum(e) {
  let t = 0;
  for (const s in S.lifetime?.spec || {}) if (specActive(s)) for (const n of S.lifetime.spec[s]) n.tr === e && (t += specVal(n));
  return t;
}
((hire = ((e) =>
  function (t, s) {
    const n = S.workers[t] || 0,
      a = e(t, s);
    S.workers[t];
    return a;
  })(hire)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), S?.lifetime?.spec)) {
        for (const e in S.lifetime.spec) {
          if (!specActive(e) || void 0 === M.rate[e]) continue;
          const t = M.rate[e];
          for (const t of S.lifetime.spec[e]) {
            const s = specVal(t);
            "swift" === t.tr
              ? (M.rate[e] *= 1 + s)
              : "handson" === t.tr && void 0 !== M.tap?.[e]
                ? (M.tap[e] *= 1 + s)
                : "inspiring" === t.tr && (M.rate[e] *= 1 + Math.min(0.3, s * (S.workers[e] || 0)));
          }
          t > 0 && (M.rate[e] = Math.min(M.rate[e], 1.6 * t));
        }
        ((M.luck *= 1 + Math.min(0.3, specSum("lucky"))), (M.sell *= 1 + Math.min(0.2, specSum("haggler"))));
      }
    })(recalc4)),
  (gainXP = ((e) =>
    function (t, s) {
      const n = S?.lifetime?.spec;
      if (n) {
        let e = 0;
        for (const s in n) if (STATIONS[s]?.skill === t && specActive(s)) for (const t of n[s]) "mentor" === t.tr && (e += specVal(t));
        void e; // v14.68: no XP multipliers
      }
      return e(t, s);
    })(gainXP)),
  (offlineHours = ((e) =>
    function () {
      return Math.min(OFF_MAX, e() + Math.min(4, specSum("nightowl")));
    })(offlineHours)),
  (offlineParts = ((e) =>
    function () {
      const t = e(),
        s = Math.min(4, specSum("nightowl"));
      return (s && t.push(["🦉 Night owls", +s.toFixed(2)]), t);
    })(offlineParts)));
let specT = 0;
function specPanel(e) {
  const t = specs(e),
    s = specActive(e),
    n = t
      .map((n, a) => {
        const i = TRAITS[n.tr],
          c = specLvl(n),
          r = c < 10 ? 1200 * Math.pow(c, 2) : 0,
          o = 1200 * Math.pow(c - 1, 2),
          l = c >= 10 ? 100 : Math.min(100, (100 * ((n.xp || 0) - o)) / (r - o)),
          p = c >= 10 && !n.fore && !t.some((e) => e.fore);
        return `<div class="spec ${n.fore ? "fore" : ""} ${s ? "" : "off"}"><span class="spec-icon">${i.icon}</span><div class="spec-main"><b>${n.fore ? "👑 Foreman " : ""}${specTitle(n)}</b>\n      <small>Lv ${c}/10 · ${i.desc(specVal(n))}</small><div class="bar"><i style="width:${l}%"></i></div></div>\n      <div class="spec-btns">${p ? `<button class="btn small glow" data-act="spec-pro" data-st="${e}" data-i="${a}">Promote</button>` : ""}<button class="btn small" data-act="spec-drop" data-st="${e}" data-i="${a}" title="Dismiss">✕</button></div></div>`;
      })
      .join("");
  return `<div class="panel spec-panel"><h3>⭐ Specialists <small class="muted">· ${t.length}/3 · kept forever</small></h3>\n    ${n || '<p class="small muted">Workers who put in the hours can become a <b>specialist</b> with a trait (Swift, Mentor, Lucky…): about one in 80 worker-hours for the first, rarer after. They level up while this station works.</p>'}\n    ${t.length && !s ? '<p class="small cb-red">Hire at least one worker here to put your specialists back to work.</p>' : ""}\n    ${t.length ? '<p class="tiny muted">At level 10, promote one to <b>Foreman</b> for +50% on their trait.</p>' : ""}</div>`;
}
function boot42() {
  (boot41(), recalc(), (UI.force = !0), render());
}
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (specT += t), specT < 10)) return;
    const s = specT;
    specT = 0;
    const n = S.lifetime?.spec;
    if (!n) return;
    let a = !1;
    for (const e in n)
      if (specActive(e) && M.rate?.[e] > 0)
        for (const t of n[e]) {
          const n = specLvl(t);
          if (n >= 10) continue;
          t.xp = (t.xp || 0) + s * (1 + (S.workers[e] || 0) / 20);
          const i = specLvl(t);
          if (i > n) {
            a = !0;
            const e = `⭐ ${specTitle(t)} reached level ${i}${10 === i ? ": ready to be promoted to Foreman!" : ""}`;
            OFF ? OFFLOG.push(e) : toast(e, 10 === i ? "pet" : "rare", 5e3);
          }
        }
    a && recalc();
  })(tickCore)),
  (viewSkill = ((e) =>
    function () {
      const t = e(),
        s = UI.curStation;
      if (!s || !STATIONS[s] || "sailing" === UI.skill || COMBAT_SKILLS.includes(UI.skill)) return t;
      const n = t.indexOf('<div class="panel small muted worker-note">');
      return n >= 0 ? t.slice(0, n) + specPanel(s) + t.slice(n) : t.replace('<div class="list">', specPanel(s) + '<div class="list">');
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewSig = ((e) =>
    function () {
      if ("skill" !== UI.view) return e();
      const t = S.lifetime?.spec?.[UI.curStation] || [];
      return e() + "|sp" + t.map((e) => specLvl(e) + e.tr + (e.fore ? "F" : "")).join() + specActive(UI.curStation);
    })(viewSig)),
  (viewCharacter = ((e) =>
    function () {
      const t = Object.entries(S.lifetime?.spec || {}).flatMap(([e, t]) => t.map((t) => [e, t])),
        s = e();
      return t.length
        ? s +
            `<div class="panel"><h3>⭐ Your specialists <small class="muted">· ${t.length}</small></h3>${t.map(([e, t]) => `<div class="spec small ${specActive(e) ? "" : "off"}"><span class="spec-icon">${TRAITS[t.tr].icon}</span><div class="spec-main"><b>${t.fore ? "👑 " : ""}${specTitle(t)}</b><small>${STATIONS[e]?.name} · Lv ${specLvl(t)} · ${TRAITS[t.tr].desc(specVal(t))}</small></div></div>`).join("")}</div>`
        : s;
    })(viewCharacter)),
  (VIEWS.character = ((e) =>
    function () {
      return rebrand(e());
    })(viewCharacter)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const s = t.dataset.act;
      if ("spec-pro" !== s && "spec-drop" !== s) return;
      e.stopImmediatePropagation();
      const n = specs(t.dataset.st),
        a = n[+t.dataset.i];
      if (a) {
        if ("spec-pro" === s) {
          if (specLvl(a) < 10 || n.some((e) => e.fore)) return;
          ((a.fore = !0),
            recalc(),
            "function" == typeof fanLegend &&
              fanLegend({
                kind: "👑 PROMOTED 👑",
                icon: `<span class="emo">${TRAITS[a.tr].icon}</span>`,
                name: `Foreman ${a.n}`,
                sub: `${TRAITS[a.tr].desc(specVal(a))} at the ${STATIONS[t.dataset.st].name}`,
              }));
        } else {
          if (UI.specDrop !== a.n)
            return (
              (UI.specDrop = a.n),
              setTimeout(() => {
                UI.specDrop === a.n && (UI.specDrop = null);
              }, 3e3),
              toast(`Tap ✕ again to dismiss ${specTitle(a)} for good.`, "warn", 3e3)
            );
          (n.splice(+t.dataset.i, 1), (UI.specDrop = null), recalc(), toast(`${a.n} packs up and leaves.`));
        }
        ((UI.force = !0), render());
      }
    },
    !0,
  ));
//# sourceURL=ext42.js
