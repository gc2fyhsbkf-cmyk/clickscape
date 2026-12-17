"use strict";
{
  const e = new Set(["rooftop_cape", "mark_of_grace", "__ag", "trial_rooftop"]);
  for (const t of GRACEFUL) e.add(t[0]);
  for (const t of Object.keys(ACTIONS))
    ("rooftop_course" === ACTIONS[t]?.st || Object.keys(ACTIONS[t]?.out || {}).some((t) => e.has(t))) && delete ACTIONS[t];
  ((STATION_ACTIONS.rooftop_course = []), delete SKILL_STATIONS.rooftop);
  for (const t of MONSTERS) t.drops && (t.drops = t.drops.filter((t) => !e.has(t[0])));
  try {
    for (const t in SHOP) Array.isArray(SHOP[t]) && (SHOP[t] = SHOP[t].filter((t) => !e.has(t.id)));
  } catch (e) {}
  for (const t of CLOG) Array.isArray(t.items) && (t.items = t.items.filter((t) => !e.has(t) && "pet:giant_squirrel" !== t));
  for (let e = CLOG.length - 1; e >= 0; e--) CLOG[e].items?.length || CLOG.splice(e, 1);
  try {
    CLOG_ITEMS.clear();
    for (const e of CLOG) for (const t of e.items) CLOG_ITEMS.add(t);
  } catch (e) {}
  for (let e = ACHIEVEMENTS.length - 1; e >= 0; e--)
    ["graceful", "laps1000", "perfect100"].includes(ACHIEVEMENTS[e].id) && ACHIEVEMENTS.splice(e, 1);
  delete PETS.giant_squirrel;
  try {
    delete TRIAL.rooftop;
  } catch (e) {}
  for (const t of e) (delete SOURCES[t], delete ITEMS[t]);
  GRACEFUL.length = 0;
  {
    const e = MPLACES[0][1].findIndex((e) => "p_roof" === e.id);
    e >= 0 && MPLACES[0][1].splice(e, 1);
  }
  var AGI_GONE = e;
}
((gearBoot = ((e) =>
  function () {
    try {
      for (const e of AGI_GONE) delete S.bank[e];
      for (const e in S.equip) AGI_GONE.has(S.equip[e]) && (S.equip[e] = null);
      (S.target && delete S.target.rooftop_course,
        S.workers && delete S.workers.rooftop_course,
        S.pets && delete S.pets.giant_squirrel,
        S.trials && delete S.trials.rooftop);
    } catch (e) {}
    return e.apply(this, arguments);
  })(gearBoot)),
  (VIEWS.skill = ((e) =>
    function () {
      return ("rooftop" === UI.skill && (UI.skill = "mining"), e.apply(this, arguments));
    })(VIEWS.skill)),
  (VIEWS.help = ((e) =>
    function () {
      return String(e.apply(this, arguments)).replace(/[^.<>]*(Rooftop run|Swiftfoot|swiftfoot|marks of grace)[^.<>]*\.?/g, "");
    })(VIEWS.help)));
//# sourceURL=ext142zzj.js
