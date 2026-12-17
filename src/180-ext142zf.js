"use strict";
{
  const isSeed = (e) => /_seed$|_sapling$|^spore_seed$/.test(e) || "seed" === ITEMS[e]?.cat,
    e = Object.values(ACTIONS)
      .filter((e) => e && !e.retired && e.thieve && /^t_seed_stall_\d$/.test(e.id))
      .sort((e, s) => (e._s ?? 0) - (s._s ?? 0)),
    s = new Set();
  for (const e of Object.values(ACTIONS))
    if (e && !e.retired) {
      for (const o of e.thieve?.loot || []) s.add(o[0]);
      for (const o of e.bonus || []) o && s.add(o[0]);
      for (const o in e.out || {}) s.add(o);
    }
  for (const e of MONSTERS) for (const o of e.drops || []) s.add(o[0]);
  let o = 0;
  const t = new Set();
  for (const n of Object.values(ACTIONS))
    if (n && !n.retired && ["field", "pasture"].includes(n.st) && !VAR_OF[n.id] && !n.variantOf)
      for (const d of Object.keys(n.inp || {})) {
        if (!ITEMS[d] || !isSeed(d)) continue;
        for (const e of [n.id, ...(VARS[n.id] || [])]) {
          const s = ACTIONS[e];
          s && ((s.bonus = (s.bonus || []).filter(Boolean)), s.bonus.some((e) => e[0] === d) || s.bonus.push([d, 0.4, 1]));
        }
        if ((t.add(d), s.has(d))) continue;
        const r = n._s ?? 0,
          a = e.find((e) => (e._s ?? 0) >= r) || e[e.length - 1];
        if (!a) continue;
        (a.thieve.loot.push([d, 0.12, 1, 1]), s.add(d), o++);
        const c = (SOURCES[d] ||= []);
        (c.includes("Seed stalls") || c.push("Seed stalls"),
          (SOURCES[d] = c.map((e) => ("Seed stalls" === e ? `Seed stalls (${a.thieve.name || a.name})` : e))));
      }
  const n = {
    green_roost_seed: /green.*dragon/,
    blue_roost_seed: /blue.*dragon/,
    red_roost_seed: /red.*dragon/,
    black_roost_seed: /black.*dragon/,
  };
  for (const [e, s] of Object.entries(n))
    if (ITEMS[e])
      for (const o of MONSTERS)
        s.test(o.id) &&
          o.drops &&
          !o.drops.some((s) => s[0] === e) &&
          (o.drops.push([e, 0.04, 1, 1]), (SOURCES[e] ||= []).push(`Drop: ${o.name}`));
  for (const e of t)
    Array.isArray((SOURCES[e] ||= [])) &&
      !SOURCES[e].includes("Harvests (40% chance to get it back)") &&
      SOURCES[e].push("Harvests (40% chance to get it back)");
  console.log("v10.78 seeds placed in stalls:", o);
}
//# sourceURL=ext142zf.js
