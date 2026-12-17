"use strict";
((VIEWS.bank = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      if (h.includes('data-act="sell-outclassed"')) return h;
      const e = outclassed();
      if (!e.length) return h;
      const a = e.reduce((t, x) => t + sellPrice(x) * have(x), 0),
        panel = `<div class="panel row-between small"><div>🧹 <b>${e.length} outclassed gear item${e.length > 1 ? "s" : ""}</b><br><small class="muted">You own something better for that slot and style · about 🪙${fmt(a)}</small></div><button class="btn small" data-act="sell-outclassed">Review</button></div>`,
        i = h.indexOf('<div class="bank-grid"');
      h = i >= 0 ? h.slice(0, i) + panel + h.slice(i) : h + panel;
    } catch (err) {}
    return h;
  })(VIEWS.bank)),
  addEventListener(
    "click",
    (e) => {
      try {
        if (!tutOn()) return;
        if (!e.target.closest?.('#nav [data-nav="skills"], #navc [data-nav="skills"]')) return;
        setTimeout(() => {
          "skill" === UI.view && ((UI.view = "skills"), (UI.force = !0), render());
        }, 0);
      } catch (err) {}
    },
    !0,
  ));
const FB_SK_IC = (sk) => SKILLS[sk]?.icon || "";
function tfSwap() {
  const p = ACTIONS.a_bronze_pickaxe,
    h = ACTIONS.a_bronze_hatchet;
  (p && 4 !== p.lvl && p.lvl < LOCK && ((p.lvl = 4), (p._L = 4)), h && 11 !== h.lvl && h.lvl < LOCK && ((h.lvl = 11), (h._L = 11)));
}
((VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const sk = UI.skill;
      if (!sk || !LV[sk]) return h;
      h = h.replace(
        /(<div class="fb-info"><h2>)([^<]*)(<\/h2>)/,
        (m, a, b, c) =>
          `${a}${b} <span class="fb-you" title="Your ${SKILLS[sk]?.name || sk} level">${FB_SK_IC(sk)} Lv ${LV[sk]}</span>${c}`,
      );
    } catch (err) {}
    return h;
  })(VIEWS.skill)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        tfSwap();
      } catch (e) {}
      return r;
    })(recalc)),
  (newState = ((o) =>
    function () {
      const n = o.apply(this, arguments);
      try {
        n.coins = 0;
      } catch (e) {}
      return n;
    })(newState)));
const TF_BASIC = {
    chicken: [
      ["bones", 1, 1, 1],
      ["raw_chicken", 1, 1, 1],
      ["feather", 1, 3, 8],
      ["clue_easy", 0.01, 1, 1],
      ["solver_easy", 1 / 400, 1, 1],
    ],
    cow: [
      ["bones", 1, 1, 1],
      ["raw_beef", 1, 1, 1],
      ["cowhide", 1, 1, 1],
      ["bronze_full_helm", 1 / 96, 1, 1],
      ["clue_easy", 0.01, 1, 1],
      ["solver_easy", 1 / 400, 1, 1],
    ],
    goose: [
      ["bones", 1, 1, 1],
      ["raw_chicken", 1, 1, 1],
      ["feather", 1, 5, 12],
      ["bronze_arrow", 1 / 16, 5, 15],
      ["clue_easy", 0.01, 1, 1],
      ["solver_easy", 1 / 400, 1, 1],
    ],
  },
  TF_LEGACY = /^staff_of_(fire|air|water|earth)$/;
function tfDrops() {
  for (const [id, tab] of Object.entries(TF_BASIC)) {
    const m = MONSTER_BY_ID[id];
    if (!m) continue;
    const t = tab.filter(([i]) => ITEMS[i]);
    JSON.stringify(m.drops) !== JSON.stringify(t) && (m.drops = t.map((x) => [...x]));
  }
  for (const m of MONSTERS) m?.drops?.some((d) => TF_LEGACY.test(d[0])) && (m.drops = m.drops.filter((d) => !TF_LEGACY.test(d[0])));
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      tfDrops();
    } catch (e) {}
    return r;
  })(recalc)),
  setTimeout(() => {
    try {
      (tfDrops(), tfSwap());
    } catch (e) {}
  }, 0));
try {
  for (const id of Object.keys(ITEMS))
    if (/^staff_of_(fire|air|water|earth)$/.test(id) && !ITEM_ART[id] && ITEM_ART.rm_bronze_mstaff) {
      ITEM_ART[id] = { ...ITEM_ART.rm_bronze_mstaff, as: ITEM_ART.rm_bronze_mstaff.as || "rm_bronze_mstaff" };
      try {
        delete _iconCache[id];
      } catch (e) {}
    }
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".fb-you{font-size:.7em;font-weight:700;color:#2a1a04;background:linear-gradient(#ffe08a,#d89a20);border-radius:6px;padding:0 5px;vertical-align:2px;margin-left:4px;white-space:nowrap}"),
    document.head.appendChild(s));
}
try {
  (recalc(), (UI.force = !0), render());
} catch (e) {}
const rtRoot = (id) => {
  const a = ACTIONS[id];
  return a && rtIsRich(a) ? profRoot(id).id : null;
};
function rtProf() {
  if (S?.prof && !S.rtProfV1) {
    for (const k of Object.keys(S.prof)) {
      const r = rtRoot(k);
      if (!r) continue;
      const a = ACTIONS[k],
        R = ACTIONS[r];
      try {
        const L = profLvlU(a, S.prof[k]),
          kr = profKey(R);
        L > profLvl(R) && (S.prof[kr] = profNeed(profRep(R), L));
      } catch (e) {}
      delete S.prof[k];
    }
    S.rtProfV1 = 1;
  }
}
((produce = ((o) =>
  function (t) {
    try {
      const id = S.target?.[t],
        r = id && rtRoot(id);
      r && ((S.target[t] = r), S.prog && (S.prog[t] = 0));
    } catch (e) {}
    return o.apply(this, arguments);
  })(produce)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        rtProf();
        for (const st in S.target || {}) {
          const x = rtRoot(S.target[st]);
          x && (S.target[st] = x);
        }
      } catch (e) {}
      return r;
    })(recalc)));
const fbPct = (sk) => {
  const L = LV[sk] || 1,
    a = xpT(sk)[L] || 0,
    b = xpT(sk)[L + 1];
  return b > a ? Math.max(0, Math.min(100, ((S.xp[sk] - a) / (b - a)) * 100)) : 100;
};
((VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const sk = UI.skill;
      sk &&
        (h = h.replace(
          /(<span class="fb-you"[^>]*>[^<]*)(<\/span>)/,
          (m, a, b) => `${a}<i class="fb-you-bar" style="width:${fbPct(sk).toFixed(1)}%"></i>${b}`,
        ));
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  (liveUpdate = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const el = document.querySelector(".fb-you-bar");
        if (el && UI.skill) {
          el.style.width = fbPct(UI.skill).toFixed(1) + "%";
          const t = el.parentNode.firstChild;
          3 === t?.nodeType && (t.textContent = t.textContent.replace(/Lv \d+/, "Lv " + LV[UI.skill]));
        }
      } catch (e) {}
      return r;
    })(liveUpdate)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".fb-you{position:relative;overflow:hidden;padding-bottom:3px!important}.fb-you-bar{position:absolute;left:0;bottom:0;height:3px;background:#2a7a1a;border-radius:0 2px 2px 0}"),
    document.head.appendChild(s));
}
const rtStar = (a) => a?._s0 ?? a?._s ?? 0,
  rtOut = (a) => new Set([...Object.keys(a?.out || {}), ...(a?.spot || []).map((x) => x[0])]);
function rtIsRich(a) {
  if (!a || (!a.variantOf && !VAR_OF?.[a.id])) return !1;
  const r = profRoot(a.id);
  if (!r || r === a) return !1;
  const ao = rtOut(a),
    ro = rtOut(r);
  for (const k of ro) if (ao.has(k)) return !0;
  return !ao.size && !ro.size;
}
let RT_LIST = null;
function rtRetire() {
  if (!RT_LIST) {
    RT_LIST = [];
    const real = [];
    for (const st in STATION_ACTIONS)
      for (const a of STATION_ACTIONS[st] || []) rtIsRich(a) ? RT_LIST.push(a) : a && (a.variantOf || VAR_OF?.[a.id]) && real.push(a);
    for (const a of real) {
      const c = a.variantOf || VAR_OF[a.id];
      (delete a.variantOf, delete VAR_OF[a.id], VARS[c] && (VARS[c] = VARS[c].filter((x) => x !== a.id)));
    }
  }
  for (const a of RT_LIST) a.retired || ((a.retired = !0), (a._rich = 1));
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      RT_LIST && rtRetire();
    } catch (e) {}
    return r;
  })(recalc)),
  setTimeout(() => {
    try {
      (rtRetire(), recalc(), (UI.force = !0));
    } catch (e) {}
  }, 0),
  (realReq = ((o) =>
    function (e, sk) {
      try {
        const acts = (SKILL_STATIONS[sk] || []).flatMap((x) => STATION_ACTIONS[x] || []).filter((x) => x && !x.retired && !rtIsRich(x));
        let n = "act" === e?.kind ? acts.find((x) => x.name === e.name && (!x.out || Object.keys(x.out)[0] === e.id)) : null;
        !n && e?.id && "other" !== e.kind && (n = acts.find((x) => x.out?.[e.id]));
        let rk = 0;
        try {
          rk = rankOf(sk);
        } catch (err) {}
        if (n && (n._s || 0) === rk && n.lvl < LOCK) return { lvl: n.lvl, star: rk };
      } catch (err) {}
      return o.apply(this, arguments);
    })(realReq)),
  (guideEntries = ((o) =>
    function (sk) {
      const r = o.apply(this, arguments);
      try {
        const live = new Set(
          (SKILL_STATIONS[sk] || [])
            .flatMap((x) => STATION_ACTIONS[x] || [])
            .filter((x) => x && !x.retired && !rtIsRich(x))
            .map((x) => x.name),
        );
        return r.filter((e) => "act" !== e.kind || live.has(e.name));
      } catch (err) {
        return r;
      }
    })(guideEntries)));
//# sourceURL=tutfix.js
