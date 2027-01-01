"use strict";
// v14.74: perpetual goals follow a concrete progression. Every candidate gets a priority = its tier + how far behind it is,
// so the board shows what is most behind first (a house left at 3 workers while the rest are at 7, a skill 30 levels under
// the others, a tool shed your level already allows), and a tier never hides something that has fallen far behind.
const G2_BASE = { equip: 5, shed: 4, house: 3.6, level: 3.2, feat: 2.6, make: 2, kill: 1.3, gather: 1, vreq: 1.1 },
  G2_LAG = { house: 1.5, shed: 1.5, level: 1.5, feat: 0.4, equip: 1.5 }; // priority per step behind (a feature level is a small step)
const g2Skilling = () => SKILL_ORDER.filter((k) => !PACE_CB.has(k) && SKILLS[k] && SKILL_STATIONS[k]?.length);
function g2Median() {
  const a = g2Skilling()
    .map((k) => LV[k] || 1)
    .sort((x, y) => x - y);
  return a.length ? a[Math.floor(a.length / 2)] : 1;
}
const g2HouseSk = (h) => [...new Set(h[3].map((st) => STATIONS[st]?.skill).filter(Boolean))],
  g2HouseAvg = (h) => {
    const s = g2HouseSk(h);
    return s.reduce((t, k) => t + (LV[k] || 1), 0) / Math.max(1, s.length);
  };
// can the next level of this house be built with your Carpentry today?
function g2HouseOk(n) {
  try {
    const need = hxNeeds(n);
    return n <= HX_MAX && hxStar(n) <= rankOf("construction") && (need.plankLv || 1) <= (LV.construction || 1);
  } catch (e) {
    return !1;
  }
}
// v14.80: which items a recipe can make at your level, built once a draw (eqMakeable walks every recipe each call: far too slow here)
var G2_MK = null,
  G2_MKT = 0;
function g2Makeable() {
  if (G2_MK && Date.now() - G2_MKT < 10000) return G2_MK;
  const m = new Set();
  (G2_MK = m), (G2_MKT = Date.now());
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || !a.out || !(a.lvl < 9999)) continue;
    if ((LV[STATIONS[a.st]?.skill] || 1) < a.lvl) continue;
    for (const id in a.out) m.add(id);
  }
  return m;
}
function g2Extra() {
  const MK = g2Makeable();
  const P = [],
    med = g2Median();
  // houses: behind the best house while their skills are about as high, or never built while their skills are past 15
  try {
    const top = Math.max(...HX_HOUSES.map((h) => hxLvl(h[0])));
    const topAvg = Math.max(...HX_HOUSES.filter((h) => hxLvl(h[0]) === top).map(g2HouseAvg));
    for (const h of HX_HOUSES) {
      const L = hxLvl(h[0]),
        avg = g2HouseAvg(h),
        n = L + 1;
      if (!g2HouseOk(n)) continue;
      let lag = 0;
      L < top && avg >= topAvg - 15 && (lag = top - L);
      0 === L && avg >= 15 && (lag = Math.max(lag, 1 + avg / 30));
      lag > 0 && P.push({ k: "house", id: h[0], n: n, lag: lag });
    }
  } catch (e) {}
  // tool sheds: every tier your level allows
  try {
    for (const [sk] of AC_SHEDS) {
      const cur = acShed(sk) ?? -1,
        T = AC_TIERS[sk] || [];
      let due = 0;
      for (let i = cur + 1; i < T.length; i++) {
        const r = (T[i]._req || T[i].req || {})[sk] || 1;
        // v14.80: only a tier whose tool you have or can make today (a shed needs 40 of them)
        if (r <= (LV[sk] || 1) && !(T[i]._star > rankOf(sk)) && (have(T[i].id) || MK.has(T[i].id))) due++;
        else break;
      }
      due && P.push({ k: "shed", id: sk, n: cur + 1, lag: due });
    }
  } catch (e) {}
  // your own tool: behind the best you can make or own (first the bronze rings: your tool under your crew's)
  try {
    for (const slot of Object.keys(TOOL_LADDER)) {
      const sk = eqSkOf(slot);
      if (!sk) continue;
      const cur = S.equip?.[slot];
      let b = null;
      for (const t of TOOL_LADDER[slot] || []) t && reqOk(t.req) && (have(t.id) || MK.has(t.id)) && (!b || toolRank(t.id) > toolRank(b)) && (b = t.id);
      if (!b || (cur && toolRank(cur) >= toolRank(b))) continue;
      let crew = 0;
      try {
        crew = ITEMS[uxCrewTool(sk)]?.tier || 0;
      } catch (e) {}
      const mine = cur ? ITEMS[cur]?.tier || 0 : -1,
        lag = (cur ? toolRank(b) - toolRank(cur) : 2) + (crew > mine ? 1 : 0);
      P.push({ k: "equip", id: b, sk: sk, slot: slot, lag: lag, urgent: !cur });
    }
  } catch (e) {}
  // skills well under the rest
  for (const sk of g2Skilling()) {
    const L = LV[sk] || 1;
    if (L >= 99 || med - L < 10) continue;
    P.push({ k: "level", id: sk, sk: sk, n: Math.min(99, 5 * (Math.floor(L / 5) + 1)), lag: (med - L) / 10 });
  }
  // features: levels your skill already allows
  try {
    for (const [id, , , sk] of FH_DEF) {
      const k = fhLvl(id),
        allowed = FH_LV.filter((x) => (LV[sk] || 1) >= x).length;
      k < Math.min(5, allowed) && fhPlan()[id]?.[k] && P.push({ k: "feat", id: id, sk: sk, n: k + 1, lag: Math.min(5, allowed) - k });
    }
  } catch (e) {}
  // village requests: one waiting that you can already fill teaches the board
  try {
    const v = vrS();
    v.list.some((r) => vrReady(r)) && P.push({ k: "vreq", id: "vreq", n: v.done + 1, lag: 0.5 });
  } catch (e) {}
  return P;
}
const g2Key = (c) => c.k + ":" + c.id + ":" + (c.n || "");
function g2Score(c) {
  return (G2_BASE["gather" === c.k && c.proc ? "make" : c.k] ?? 1) + (G2_LAG[c.k] ?? 1) * (c.lag || 0) + (c.urgent ? 3 : 0);
}
chDraw = function () {
  const X = CHX(),
    seen = X.seen || {},
    onBoard = X.list.map((c) => [c.k, c.sk || c.id]);
  let pool = [];
  try {
    pool = chPool().filter((c) => !["shed", "level", "equip"].includes(c.k)); // sheds, levels and tools come from g2Extra now
  } catch (e) {}
  for (const c of g2Extra()) pool.push(c);
  pool = pool.filter((c) => !seen[g2Key(c)] && !X.list.some((x) => g2Key(x) === g2Key(c)));
  if (!pool.length) return null;
  let best = null,
    bs = -1e9;
  for (const c of pool) {
    let s = g2Score(c);
    onBoard.some((h) => h[0] === c.k) && (s -= 4); // mix kinds on the board
    onBoard.some((h) => h[1] === (c.sk || c.id)) && (s -= 2); // and skills
    s > bs && ((bs = s), (best = c));
  }
  return best;
};
// new goal kinds
chProg = ((o) =>
  function (c) {
    if ("house" === c?.k) return [hxLvl(c.id) >= c.n ? 1 : 0, 1];
    if ("feat" === c?.k) return [fhLvl(c.id) >= c.n ? 1 : 0, 1];
    if ("vreq" === c?.k) return [Math.min(1, (vrS().done || 0) - (c.base ?? (c.base = vrS().done || 0))), 1];
    return o.apply(this, arguments);
  })(chProg);
chTitle = ((o) =>
  function (c) {
    if ("house" === c?.k) {
      const h = HX_HOUSES.find((x) => x[0] === c.id);
      return `${h?.[2] || "🏠"} Build the ${h?.[1] || "house"} to level ${c.n} (${HX_CAP[c.n - 1] ?? "?"} → ${HX_CAP[c.n] ?? "?"} workers)`;
    }
    if ("feat" === c?.k) {
      const d = FH_DEF.find((x) => x[0] === c.id);
      return `${d?.[1] || "🧰"} Build ${d?.[2] || "a feature"} level ${c.n}`;
    }
    if ("vreq" === c?.k) return "📜 Hand in a village request";
    return o.apply(this, arguments);
  })(chTitle);
chHow = ((o) =>
  function (c) {
    if ("house" === c?.k) {
      let need = "";
      try {
        need = Object.entries(hxNeeds(c.n).inp)
          .map(([i, q]) => `${stk(have(i), q)}/${fmt(q)} ${ITEMS[i]?.name || i}`)
          .join(", ");
      } catch (e) {}
      return `<p class="small">Each house holds the workers of its stations. This one is behind your other houses while its skills are just as high, so its stations run short-handed. Build it at the Carpentry workbench, then it opens in the Village.</p>${need ? `<p class="small">Needs: ${need}</p>` : ""}`;
    }
    if ("feat" === c?.k) {
      const d = FH_DEF.find((x) => x[0] === c.id),
        t = fhPlan()[c.id]?.[c.n - 1];
      return `<p class="small">Features speed up ${SKILLS[d?.[3]]?.name || "a skill"} for good (+${fhPct(c.n)}% at level ${c.n}) and are built with ${SKILLS[d?.[4]]?.name || "another skill"}'s goods. Find it in the Village, in its house.</p>${t ? `<p class="small">Needs: ${stk(fhHave(t, c.n - 1), t.qty)}/${fmt(t.qty)} ${fhLabel(t)}</p>` : ""}`;
    }
    if ("vreq" === c?.k) return '<p class="small">A villager is asking for goods you already have. Requests pay coins, and some pay Research Notes. They are at the bottom of the Village screen.</p>';
    if ("level" === c?.k)
      return `<p class="small">${SKILLS[c.id].name} is well under your other skills. Point its crew at the best recipe you have, and build its tool shed and house up: those raise every tap and every worker.</p>`;
    return o.apply(this, arguments);
  })(chHow);
chGoTo = ((o) =>
  function (c) {
    if (["house", "feat", "vreq"].includes(c?.k)) {
      closeModal();
      return void go("village");
    }
    return o.apply(this, arguments);
  })(chGoTo);
chStale = ((o) =>
  function (c) {
    if ("house" === c?.k) return hxLvl(c.id) >= c.n;
    if ("feat" === c?.k) return fhLvl(c.id) >= c.n;
    if ("level" === c?.k) return (LV[c.id] || 1) >= c.n;
    return o.apply(this, arguments);
  })(chStale);
// re-rank the board once on load so old random goals give way to what is most behind
try {
  const X = CHX();
  !X.g2 && ((X.list = (X.list || []).filter((c) => chProg(c)[0] > 0)), (X.g2 = 1));
} catch (e) {}
//# sourceURL=goals2.js
