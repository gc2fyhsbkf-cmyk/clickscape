const CREW = { smithing: ["anvil", "furnace"], construction: ["sawmill", "stonecut"], farming: ["pasture", "field"] },
  CREW_SHARE = 0.8,
  CREW_NAME = { smithing: "Smith", construction: "Carpenter", farming: "Farmhand" };
for (const [sk, sts] of Object.entries(CREW)) for (const st of sts) STATIONS[st] && (STATIONS[st].worker = CREW_NAME[sk]);
const CREW_PRI = {},
  CREW_SEC = {};
for (const [sk, [p, s]] of Object.entries(CREW)) ((CREW_PRI[s] = p), (CREW_PRI[p] = p), (CREW_SEC[p] = s));
const crewPri = (st) => CREW_PRI[st] || st,
  crewOf = (st) => S?.workers?.[crewPri(st)] || 0;
function crewMigrate() {
  if (!S?.workers || S.crewV1) return;
  let refund = 0;
  for (const [p, s] of Object.values(CREW)) {
    const a = S.workers[p] || 0,
      b = S.workers[s] || 0,
      keep = Math.max(a, b),
      drop = Math.min(a, b);
    if (drop > 0) {
      const was = S.workers[a >= b ? s : p];
      S.workers[a >= b ? s : p] = 0;
      try {
        refund += hireCost(a >= b ? s : p, drop);
      } catch (e) {}
      S.workers[a >= b ? s : p] = was;
    }
    ((S.workers[p] = keep), (S.workers[s] = 0));
  }
  ((S.crewV1 = 1),
    refund > 0 &&
      ((S.coins = (S.coins || 0) + refund),
      setTimeout(() => {
        try {
          toast(
            `👷 Smithing, Carpentry and Farming now share one crew per skill. Refunded 🪙${fmt(refund)} for the doubled-up workers.`,
            "pet",
            9e3,
          );
        } catch (e) {}
      }, 1500)));
}
let CREW_DEPTH = 0;
((recalc = ((o) =>
  function () {
    if (CREW_DEPTH > 0) return o.apply(this, arguments);
    CREW_DEPTH++;
    const tmp = [];
    try {
      for (const [p, s] of Object.values(CREW)) (tmp.push([s, S.workers?.[s] || 0]), S.workers && (S.workers[s] = S.workers[p] || 0));
    } catch (e) {}
    let r;
    try {
      r = o.apply(this, arguments);
    } finally {
      CREW_DEPTH--;
      for (const [s, v] of tmp) S.workers[s] = v;
      try {
        for (const [p, s] of Object.values(CREW))
          (null != M.rate[p] && (M.rate[p] *= CREW_SHARE), null != M.rate[s] && (M.rate[s] *= CREW_SHARE));
      } catch (e) {}
    }
    return r;
  })(recalc)),
  (hire = ((o) =>
    function (st, n) {
      return o.call(this, crewPri(st), n);
    })(hire)));
const CREW_MARKUP = 1.15;
for (const [p] of Object.values(CREW))
  STATIONS[p] && !STATIONS[p]._crewUp && ((STATIONS[p].wbase = Math.round(STATIONS[p].wbase * CREW_MARKUP)), (STATIONS[p]._crewUp = 1));
try {
  for (const u of UPGRADES) u.ws?.sk && "stations" === u.eff?.type && (u.eff.sts = [...(SKILL_STATIONS[u.ws.sk] || u.eff.sts)]);
} catch (e) {}
const crewHideRun = (fn) =>
  function () {
    const secs = Object.values(CREW).map(([, s]) => s),
      so = STATION_ORDER.slice(),
      ss = {};
    for (const s of secs) {
      const i = STATION_ORDER.indexOf(s);
      i >= 0 && STATION_ORDER.splice(i, 1);
    }
    for (const [sk, [, s]] of Object.entries(CREW)) ((ss[sk] = SKILL_STATIONS[sk]), (SKILL_STATIONS[sk] = ss[sk].filter((x) => x !== s)));
    try {
      return fn.apply(this, arguments);
    } finally {
      (STATION_ORDER.splice(0, STATION_ORDER.length, ...so), Object.assign(SKILL_STATIONS, ss));
    }
  };
for (const fn of ["bulkHire", "automationTick", "autoHire"])
  if ("function" == typeof globalThis[fn])
    try {
      eval(`${fn} = crewHideRun(${fn})`);
    } catch (e) {}
VIEWS.skill = ((o) =>
  function () {
    const st = UI.curStation,
      sec = CREW_SEC[crewPri(st)],
      pri = crewPri(st);
    if (!sec || !S?.workers) return o.apply(this, arguments);
    const was = S.workers[sec],
      wb = STATIONS[sec].wbase;
    let h;
    ((S.workers[sec] = S.workers[pri] || 0), (STATIONS[sec].wbase = STATIONS[pri].wbase));
    try {
      h = o.apply(this, arguments);
    } finally {
      ((S.workers[sec] = was), (STATIONS[sec].wbase = wb));
    }
    try {
      STATIONS[pri].skill;
      const a = STATIONS[pri].name,
        b = STATIONS[sec].name,
        tA = ACTIONS[S.target?.[pri]],
        tB = ACTIONS[S.target?.[sec]],
        line = `<span class="crew-chip" title="${crewOf(pri)} workers run the ${a}${tA ? ` (${fName(tA)})` : ""} and the ${b}${tB ? ` (${fName(tB)})` : ""} at the same time, each at ${Math.round(100 * CREW_SHARE)}% strength.">👷 <b>${crewOf(pri)}</b> · both stations · ${Math.round(100 * CREW_SHARE)}% each</span>`;
      ((h = h.replace(/(<div class="rm-stage"[^>]*>)/, `$1${line}`)),
        (h = h
          .replace(new RegExp(`data-act="hire" data-st="${sec}"`, "g"), `data-act="hire" data-st="${pri}"`)
          .replace(new RegExp(`data-hire="${sec}:`, "g"), `data-hire="${pri}:`)));
    } catch (e) {}
    return h;
  })(VIEWS.skill);
try {
  ROOMS.smithing.layers = () => [
    { f: ["art/f/smith/smithA1.webp", "art/f/smith/smithA2.webp"], box: [56.54, 29.54, 28.69, 64.04] },
    { f: ["art/f/smith/smithF1.webp", "art/f/smith/smithF2.webp"], box: [32.69, 23.34, 25.14, 54.45], dl: -500 },
  ];
} catch (e) {}
try {
  crewMigrate();
} catch (e) {}
setTimeout(() => {
  try {
    (crewMigrate(), recalc(), (UI.force = !0));
  } catch (e) {}
}, 0);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".crew-chip{position:absolute;left:8px;top:8px;z-index:6;pointer-events:auto;background:rgba(12,14,20,.85);border:1px solid #c89a3a;border-radius:999px;padding:2px 10px;font-size:.72rem;color:#f4e6c8;white-space:nowrap}.crew-chip b{color:#ffd86a}.crew-note{margin:0 0 8px;padding:6px 10px;font-size:.85rem;line-height:1.35;white-space:normal;overflow-wrap:anywhere;max-width:100%;box-sizing:border-box;width:auto!important;min-width:0}@media (max-width:600px){.crew-note{font-size:.75rem;max-width:calc(100vw - 20px)!important}}.crew-note b{color:#ffd86a}"),
    document.head.appendChild(s));
}
//# sourceURL=crew.js
