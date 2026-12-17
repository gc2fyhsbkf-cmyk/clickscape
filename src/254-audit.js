"use strict";
function auHeadstartHouses() {
  const want = 5 * ("function" == typeof csLvl ? csLvl("headstart") : 0);
  if (!want || !S?.housing) return;
  let L = 0;
  for (; L < HX_MAX && HX_CAP[L] < want;) L++;
  for (const [h] of HX_HOUSES) S.housing[h] = Math.max(S.housing[h] || 0, L);
}
workerCap = ((o) =>
  function (st) {
    const c = o.apply(this, arguments);
    return st && !REFK_BUSY && "function" == typeof hxCapOf && S?.housing ? Math.min(c, hxCapOf(st)) : c;
  })(workerCap);
for (const fn of ["transcend", "transcend2"])
  if ("function" == typeof globalThis[fn])
    try {
      const o = globalThis[fn];
      eval(
        `${fn} = function () { const r = o.apply(this, arguments); try { auHeadstartHouses(); hxSync(); for (const st of STATION_ORDER) { const c = workerCap(st); if ((S.workers?.[st] || 0) > c) S.workers[st] = c; } recalc(); } catch (e) {} return r; }`,
      );
    } catch (e) {}
{
  const P = {
    hours: [10, 15, 25, 35, 50, 65, 85, 110, 140, 175, 215],
    teams: [10, 40],
    ready: [8],
    memory: [15, 30, 50, 75],
    thrift: [40, 75, 125, 190, 250],
    headstart: [75, 150, 250],
    hiredesk: [25, 40, 60, 85, 115, 150, 190],
  };
  for (const u of OBS) P[u.id] && (u.cost = P[u.id]);
}
function auOldHouse() {
  S?.house && Object.keys(S.house).length && ((S.houseOld = { ...(S.houseOld || {}), ...S.house }), (S.house = {}));
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (auOldHouse(), recalc());
    } catch (e) {}
    return r;
  })(load);
try {
  auOldHouse();
} catch (e) {}
go = ((o) =>
  function (v, e) {
    return o.call(this, "house" === v ? "village" : v, e);
  })(go);
{
  const s = document.createElement("style");
  ((s.textContent = '[data-nav="house"]{display:none!important}'), document.head.appendChild(s));
}
const AU_WS_PLAYER = !0,
  auWsMult = (st) => UPGRADES.reduce((m, u) => (u.ws && has(u.id) && u.eff?.sts?.includes(st) ? m * (u.eff.mult || 1) : m), 1);
if (
  ((recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (AU_WS_PLAYER && M?.rate && !REFK_BUSY)
          for (const st of STATION_ORDER) {
            const w = auWsMult(st);
            w > 1 && M.rate[st] && (M.rate[st] /= w);
          }
      } catch (e) {}
      return r;
    })(recalc)),
  AU_WS_PLAYER)
)
  for (const u of UPGRADES)
    u.ws &&
      "string" == typeof u.desc &&
      (u.desc = u.desc.replace("speed (tap & workers)", "tap speed (your own taps; your crew gets theirs from Village workshops)"));
SK_LABEL.tool = () => {
  const st = UI.curStation,
    slot = STATIONS[st]?.tool,
    sk = STATIONS[st]?.skill;
  if (!slot) return "🛠️ Tool";
  const mine = S.equip?.[slot],
    theirs = "function" == typeof acShedTool ? acShedTool(sk)?.id : null,
    ic = (id) => (id && ITEMS[id] ? itemIcon(id) : "—");
  return `<span class="tl-pair" title="You: ${ITEMS[mine]?.name || "none"} · Workers: ${ITEMS[theirs]?.name || "none"}">${ic(mine)}<small>you</small>${ic(theirs)}<small>crew</small></span>`;
};
{
  const s = document.createElement("style");
  ((s.textContent =
    ".tl-pair{display:inline-flex;align-items:center;gap:3px}.tl-pair .ico{width:20px;height:20px}.tl-pair small{font-size:.62rem;color:var(--muted);margin-right:3px}"),
    document.head.appendChild(s));
}
//# sourceURL=audit.js
