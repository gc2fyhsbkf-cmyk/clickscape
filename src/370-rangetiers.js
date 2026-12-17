{
  const SRC = "volcanic",
    RT = [
      ["dusksteel", 6],
      ["primal", 10],
    ],
    STATK = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "prayer"],
    srcIds = Object.keys(ITEMS).filter((id) => /^rm_volcanic_/.test(id) || /^set_(ranged|magic)_volcanic(_w\d)?$/.test(id)),
    sw = (id, m) => id.replace(/volcanic/, m);
  for (const [m, star] of RT) {
    const f = (ITEMS[`${m}_scimitar`]?.atk || 1) / (ITEMS[`${SRC}_scimitar`]?.atk || 1),
      nm = (ITEMS[`${m}_platebody`]?.name || m).replace(/ Platebody$/, ""),
      tint = ITEMS[`${m}_platebody`]?.tint,
      tierShift = ({ dusksteel: 7, primal: 9 }[m] || 7) - 6,
      made = new Set();
    for (const id of srcIds) {
      const nid = sw(id, m);
      if (ITEMS[nid]) {
        made.add(nid);
        continue;
      }
      const it = ITEMS[id],
        N = { ...it, id: nid, name: (it.name || "").replace(/Volcanic/g, nm), value: Math.round((it.value || 1) * f * 1.5), _star: star };
      (tint && (N.tint = tint), null != it.tier && (N.tier = it.tier + tierShift), null != it.rmTier && (N.rmTier = it.rmTier + tierShift));
      for (const k of STATK) "number" == typeof it[k] && (N[k] = Math.round(it[k] * f * 10) / 10);
      (it.workBase && (N.workBase = sw(it.workBase, m)), it.setMetal && (N.setMetal = m));
      const R = it._req || it.req;
      (R && "object" == typeof R && ((N._req = { ...R }), (N.req = { ...R })),
        N.desc && (N.desc = N.desc.replace(/Volcanic/g, nm)),
        (ITEMS[nid] = N),
        made.add(nid));
      try {
        ITEM_ORDER[nid] = (ITEM_ORDER[id] || 0) + 0.3 * (RT.findIndex((x) => x[0] === m) + 1);
      } catch (e) {}
      try {
        SETS[id] && (SETS[nid] = { ...SETS[id], metal: m, base: sw(SETS[id].base, m) });
      } catch (e) {}
      try {
        WORKS[id] && (WORKS[nid] = { ...WORKS[id], base: sw(WORKS[id].base, m) });
      } catch (e) {}
    }
    const rx = (ACTIONS[`a_${m}_platebody`]?.xp || 1) / (ACTIONS[`a_${SRC}_platebody`]?.xp || 1),
      rh = (ACTIONS[`a_${m}_platebody`]?.hp || 1) / (ACTIONS[`a_${SRC}_platebody`]?.hp || 1),
      mapK = (k) => (/^rm_volcanic_|^set_(ranged|magic)_volcanic|^volcanic_bar$/.test(k) ? sw(k, m) : k);
    for (const a of Object.values(ACTIONS)) {
      if (!a || a.retired || !a.out || !Object.keys(a.out).some((k) => srcIds.includes(k))) continue;
      const nid = sw(a.id, m);
      if (ACTIONS[nid]) continue;
      const L = a._L < 9999 ? a._L : 99,
        A = {
          ...a,
          id: nid,
          name: (a.name || "").replace(/Volcanic/g, nm),
          inp: Object.fromEntries(Object.entries(a.inp || {}).map(([k, v]) => [mapK(k), v])),
          out: Object.fromEntries(Object.entries(a.out).map(([k, v]) => [mapK(k), v])),
          icon: mapK(a.icon || ""),
          xp: Math.round((a.xp || 1) * rx),
          hp: Math.max(1, Math.round((a.hp || 1) * rh)),
          _s0: star,
          _E: L,
        };
      for (const k of ["_finXp", "_xpS", "_xpSet", "xpOld"]) A[k] = A.xp;
      for (const k of ["_finHp", "hpOld"]) A[k] = A.hp;
      for (const k of ["variantOf"]) delete A[k];
      const sk = STATIONS[a.st]?.skill;
      (Object.defineProperty(A, "_s", { get: () => star, set() {}, configurable: !0 }),
        Object.defineProperty(A, "_L", { get: () => L, set() {}, configurable: !0 }),
        Object.defineProperty(A, "lvl", {
          get: () => {
            let r = 0;
            try {
              r = rankOf(sk) || 0;
            } catch (e) {}
            return r >= star ? L : 9999;
          },
          set() {},
          configurable: !0,
        }),
        Object.defineProperty(A, "_lock", {
          get: () => {
            let r = 0;
            try {
              r = rankOf(sk) || 0;
            } catch (e) {}
            return r < star;
          },
          set() {},
          configurable: !0,
        }),
        (ACTIONS[nid] = A));
      const LS = (STATION_ACTIONS[a.st] ||= []);
      LS.includes(A) || LS.push(A);
    }
  }
  try {
    applyStars();
  } catch (e) {}
}
//# sourceURL=rangetiers.js
