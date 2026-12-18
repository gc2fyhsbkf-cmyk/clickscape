const JW_G = [
    ["emerald", "emerald", "cut_emerald", "Emerald", 5, 0, "#2ab85a", "silver_ring"],
    ["sapphire", "sapphire", "cut_sapphire", "Sapphire", 20, 0, "#2a4ad8", "silver_ring"],
    ["ruby", "ruby", "cut_ruby", "Ruby", 40, 0, "#d82a3a", "gold_ring"],
    ["diamond", "diamond", "cut_diamond", "Diamond", 60, 0, "#dff0ff", "gold_ring"],
    ["bloodstone", "bloodstone", "cut_bloodstone", "Bloodstone", 80, 0, "#8a1020", "gold_ring"],
    ["sunstone", "sunstone", "cut_sunstone", "Sunstone", 0, 10, "#f09030", "goldsteel_ring"],
    ["shadowgem", "shadowgem", "cut_shadowgem", "Shadow Gem", 0, 14, "#4a3070", "goldsteel_ring"],
  ],
  JW_C = [
    [1, 2, 3],
    [2, 3, 4],
    [3, 4, 6],
    [4, 6, 8],
    [6, 8, 11],
    [8, 11, 14],
    [11, 14, 18],
  ],
  JW_K = [
    [0.5, 1, 1.5],
    [1, 1.5, 2],
    [1.5, 2, 3],
    [2, 3, 4],
    [3, 4, 5],
    [4, 5, 6.5],
    [5, 6.5, 8],
  ],
  JW_GR = ["Faint", "Clear", "Bright"],
  JW_GRP = [0.7, 0.25, 0.05],
  JW_STY = [
    ["m", "melee", "Melee", "atk", "str", "Melee damage"],
    ["r", "ranged", "Archery", "ratk", "rstr", "Archery power"],
    ["g", "magic", "Spellcasting", "matk", "mdmg", "Spell power"],
  ],
  JW_SK = [
    ["wc_dbl", "woodcutting", "dbl", "chance of double logs"],
    ["wc_spd", "woodcutting", "spd", "faster woodcutting"],
    ["mi_dbl", "mining", "dbl", "chance of double ore"],
    ["mi_spd", "mining", "spd", "faster mining"],
    ["fi_dbl", "fishing", "dbl", "chance of double fish"],
    ["fi_spd", "fishing", "spd", "faster fishing"],
    ["tr_dbl", "hunter", "dbl", "chance of a double catch"],
    ["fa_dbl", "farming", "dbl", "chance of double crops"],
    ["sm_dbl", "smithing", "dbl", "chance of a double ingot", /_bar$/],
    ["sm_coal", "smithing", "save", "chance to save coal", /^coal$/],
    ["co_burn", "cooking", "burn", "lower burn chance"],
    ["co_dbl", "cooking", "dbl", "chance of double cooked food"],
    ["br_herb", "brewing", "save", "chance to save ingredients"],
    ["br_dbl", "brewing", "dbl", "chance of a double potion"],
    ["cr_save", "crafting", "save", "chance to save materials"],
    ["fl_dbl", "fletching", "dbl", "chance of double fletching"],
    ["cn_dbl", "construction", "dbl", "chance of double planks"],
    ["sp_dbl", "spellcraft", "dbl", "chance of double scrolls"],
    ["pr_bone", "prayer", "save", "chance to save bones"],
    ["th_dbl", "thieving", "dbl", "chance of double loot"],
    ["dm_dbl", "darkmagic", "dbl", "chance of double output"],
  ],
  JW_SKBY = Object.fromEntries(JW_SK.map((x) => [x[0], x])),
  JW_CAFF = [];
for (const s of JW_STY) for (const a of ["acc", "dmg", "def", "pray"]) JW_CAFF.push(s[0] + "_" + a);
const JW_BANDS = [
    ["silver_ring", "Silver Band", "silver_bar", 5, 0, "#c8ccd4"],
    ["gold_ring", "Gold Band", "gold_bar", 40, 0, "#e8c040"],
    ["goldsteel_ring", "Gold Steel Band", "primal_bar", 0, 10, "#d9b13b"],
  ],
  JW_BOX = [
    [10, "plank", "Wooden", 0, 30],
    [30, "ash_plank", "Ash", 0, 60],
    [50, "elm_plank", "Elm", 0, 100],
    [70, "cedar_plank", "Cedar", 0, 150],
    [90, "redwood_plank", "Redwood", 0, 220],
    [0, "starwood_plank", "Mystical", 10, 1e9],
  ],
  jwScroll = (t) => `ench_scroll_${t + 1}`,
  jwGemId = (t, a, g) => `jg_${JW_G[t][0]}_${a}_${g}`,
  jwRingId = (t, a, g) => `jr_${JW_G[t][0]}_${a}_${g}`,
  jwParse = (id) => {
    const m = /^j([gr])_([a-z]+)_([a-z]+_[a-z]+)_(\d)$/.exec(id || "");
    if (!m) return null;
    const t = JW_G.findIndex((x) => x[0] === m[2]);
    return t < 0 ? null : { ring: "r" === m[1], t: t, a: m[3], g: +m[4] };
  },
  jwSkOf = (st) => STATIONS[st]?.skill,
  JW_SPELL = "spellcraft",
  JW_CRAFT = "crafting",
  JW_FLETCH = "fletching";
let JW_CTX = { L: 1, s: 0 },
  JW_LAST = {};
const jwRank = (sk) => {
    try {
      return rankOf(sk) || 0;
    } catch (e) {
      return 0;
    }
  },
  jwTierOk = (sk, t) => {
    const g = JW_G[t];
    return g[5] ? jwRank(sk) >= g[5] : (LV[sk] || 1) >= g[4];
  },
  jwTierReq = (t) => (JW_G[t][5] ? `★${JW_G[t][5]}` : `level ${JW_G[t][4]}`);
function jwAffix(t, a, g) {
  if (JW_SKBY[a]) {
    const v = JW_K[t][g];
    return { skill: 1, v: v, label: `${v}% ${JW_SKBY[a][3]}`, short: `${v}% ${JW_SKBY[a][3]}` };
  }
  const S0 = JW_STY.find((s) => s[0] === a[0]),
    k = a.slice(2);
  let f,
    lab,
    v = JW_C[t][g];
  return (
    "acc" === k
      ? ((f = S0[3]), (lab = `${S0[2]} accuracy +${v}`))
      : "dmg" === k
        ? ((f = S0[4]), (lab = `${S0[5]} +${v}`))
        : "def" === k
          ? ((f = "def"), (lab = `Defence +${v}, ${S0[2]}`))
          : ((f = "hpb"), (v *= 3), (lab = `Health +${v}, ${S0[2]}`)),
    { style: S0[1], f: f, v: v, label: lab, short: lab.replace(/, \w+$/, "") }
  );
}
{
  const ord = (base, d) => {
      try {
        ITEM_ORDER[base] = d;
      } catch (e) {}
    },
    o0 = (() => {
      try {
        return ITEM_ORDER.cut_sapphire || 5e3;
      } catch (e) {
        return 5e3;
      }
    })(),
    vals = [
      [20, 40],
      [60, 120],
      [200, 400],
      [800, 1600],
      [4e3, 8e3],
      [6e4, 12e4],
      [3e5, 6e5],
    ];
  JW_G.forEach(([k, un, cut, nm, , , tint], t) => {
    const U = ITEMS[un] || (ITEMS[un] = { id: un, cat: "gem", kind: "gem" });
    Object.assign(U, {
      name: `Uncut ${nm}`,
      value: vals[t][0],
      cat: "gem",
      kind: U.kind || "gem",
      tint: tint,
      rare: t >= 5,
      desc: `Cut it at the crafting table (Crafting ${jwTierReq(t)}).`,
    });
    const C = ITEMS[cut] || (ITEMS[cut] = { id: cut, cat: "gem", kind: "gem", cut: !0 });
    (Object.assign(C, {
      name: nm,
      value: vals[t][1],
      cat: "gem",
      tint: tint,
      cut: !0,
      desc: `A cut ${nm}. Enchant it at the rune altar with a ${nm} Enchanting Scroll.`,
    }),
      "cut_sunstone" === cut && (C.kind = ITEMS.cut_bloodstone?.kind || "gem"),
      ord(un, o0 + 2 * t),
      ord(cut, o0 + 2 * t + 1));
    const sc = jwScroll(t),
      S1 = ITEMS.scroll_light_1 || {};
    ((ITEMS[sc] = {
      id: sc,
      name: `${nm} Enchanting Scroll`,
      value: vals[t][1],
      cat: "craft",
      kind: S1.kind || "scroll",
      emoji: S1.emoji,
      tint: tint,
      desc: `Used with a cut ${nm} to enchant it at the rune altar.`,
    }),
      ord(sc, o0 + 20 + t));
    for (const a of [...JW_CAFF, ...JW_SK.map((x) => x[0])])
      for (let g = 0; g < 3; g++) {
        const A = jwAffix(t, a, g),
          gid = jwGemId(t, a, g),
          rid = jwRingId(t, a, g);
        ITEMS[gid] = {
          id: gid,
          name: `${JW_GR[g]} ${nm} (${A.label})`,
          value: Math.round(vals[t][1] * (2 + 2 * g)),
          cat: "gem",
          kind: "gem",
          tint: tint,
          jw: { t: t, a: a, g: g },
          jwGlow: g,
          desc: `An enchanted ${nm}. Set it into a ${ITEMS[JW_G[t][7]]?.name || "band"} at the crafting table (Crafting › Jewellery › Create rings).`,
        };
        const R = {
          id: rid,
          name: `${JW_GR[g]} ${nm} Ring (${A.label})`,
          value: Math.round(vals[t][1] * (3 + 3 * g)),
          cat: "gear",
          slot: "ring",
          kind: "ring",
          tint: tint,
          atk: 0,
          str: 0,
          def: 0,
          req: null,
          rare: 2 === g,
          jw: { t: t, a: a, g: g },
          desc: A.skill
            ? `Skill ring: ${A.label}. Wear up to 2 skill rings (Jewellery box).`
            : `Combat ring for your ${"ranged" === A.style ? "Archery" : "magic" === A.style ? "Spellcasting" : "Melee"} loadout: ${A.short}.`,
        };
        (A.skill ? (R.skillRing = a) : ((R.ringStyle = A.style), (R[A.f] = A.v)),
          (ITEMS[rid] = R),
          ord(gid, o0 + 40 + 0.01 * t),
          ord(rid, o0 + 50 + 0.01 * t));
      }
  });
  for (const [id, nm, , , , tint] of JW_BANDS) {
    const B = ITEMS[id] || (ITEMS[id] = { id: id });
    for (const k of ["slot", "atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "prayer", "req"]) delete B[k];
    (Object.assign(B, {
      name: nm,
      cat: "bar",
      kind: "ring",
      tint: tint,
      value: B.value || 30,
      desc: "A plain band. Set an enchanted gem into it (Crafting › Jewellery › Create rings).",
    }),
      ord(id, o0 + 30 + JW_BANDS.findIndex((b) => b[0] === id)));
  }
  JW_BOX.forEach(([, , nm, , cap], k) => {
    const id = `jbox_${k + 1}`;
    ITEMS[id] = {
      id: id,
      name: `${nm} Jewellery Box`,
      value: 100 * (k + 1) ** 3,
      cat: "misc",
      kind: "chest",
      emoji: "💍",
      tint: "#8a5a32",
      desc: `Keeps ${cap > 1e8 ? "all your" : cap} rings, gems, bands and scrolls out of your bank. Open it from the Bank or the crafting table.`,
    };
  });
  const tok = (id, nm, v) => (ITEMS[id] = { id: id, name: nm, value: v, cat: "gem", kind: "gem", tint: "#9ad", untradeable: !1 });
  for (let c = 1; c <= 7; c++) tok(`__gem_c${c}`, "Gem", vals[c - 1][0]);
  (tok("__gem_ctx", "Gem", 200), tok("__jw_ring", "Stolen ring", 6e3));
}
const JW_OLDRING = new Set();
{
  const kill = (a) => {
    ((a.retired = !0), (a._lock = !0), (a._s = 99), (a.lvl = 9999));
    const L = STATION_ACTIONS[a.st];
    if (L) {
      const i = L.indexOf(a);
      i >= 0 && L.splice(i, 1);
    }
  };
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired) continue;
    const outs = Object.keys(a.out || {}),
      jew = outs.some((id) => ["ring", "neck"].includes(ITEMS[id]?.slot) || /^(silver|gold)_(ring|necklace)$/.test(id)),
      cut = /^cr_(cut|wheel)_/.test(a.id);
    if ((jew || cut) && ["craft", "runealtar", "anvil", "fletch", "herb"].includes(a.st)) {
      for (const id of outs) "ring" !== ITEMS[id]?.slot || /^(silver|gold)_ring$/.test(id) || JW_OLDRING.add(id);
      kill(a);
    }
  }
  const ref = (st, L, s) => {
      const pool = (STATION_ACTIONS[st] || []).filter(
        (a) => a && !a.retired && a.xp > 0 && (a._s || 0) === s && !a.thieve && !/^jw_/.test(a.id),
      );
      let near = pool.filter((a) => Math.abs((a._L ?? a.lvl) - L) <= 6);
      near.length < 2 &&
        (near = pool
          .slice()
          .sort((x, y) => Math.abs((x._L ?? x.lvl) - L) - Math.abs((y._L ?? y.lvl) - L))
          .slice(0, 5));
      const med = (k) => {
        const v = near
          .map((a) => a[k])
          .filter((x) => x > 0)
          .sort((x, y) => x - y);
        return v.length ? v[v.length >> 1] : 10;
      };
      return { xp: Math.round(10 * med("xp")) / 10, hp: Math.max(3, Math.round(med("hp"))) };
    },
    starL = (s) => {
      const v = Object.values(ACTIONS)
        .filter((a) => a && !a.retired && (a._s || 0) === s && a._L > 0)
        .map((a) => a._L)
        .sort((x, y) => x - y);
      return v.length ? v[0] : 100;
    };
  var JW_SUN_L = starL(10),
    JW_SHD_L = starL(14),
    jwMk = (o) => {
      const s = o._s || 0,
        L = s ? o._L || (s >= 14 ? JW_SHD_L : JW_SUN_L) : o.lvl,
        R0 = ref(o.st, s ? 95 : L, 0),
        R = s ? { xp: Math.round(R0.xp * (s >= 14 ? 10 : 5)), hp: 2 * R0.hp } : R0,
        A = { xp: R.xp, hp: R.hp, icon: Object.keys(o.out)[0], ...o, _s0: s };
      (delete A._s, delete A.lvl, (A._finXp = A._xpS = A._xpSet = A.xpOld = A.xp), (A._finHp = A.hpOld = A.hp));
      const sk = jwSkOf(o.st);
      (Object.defineProperty(A, "_lock", { get: () => !!s && jwRank(sk) < s, set() {}, configurable: !0 }),
        Object.defineProperty(A, "lvl", { get: () => (s && jwRank(sk) < s ? 9999 : L), set() {}, configurable: !0 }));
      for (const k of ["_L", "_E"]) Object.defineProperty(A, k, { get: () => L, set() {}, configurable: !0 });
      (Object.defineProperty(A, "_s", { get: () => s, set() {}, configurable: !0 }), (ACTIONS[A.id] = A));
      const LS = (STATION_ACTIONS[o.st] ||= []);
      return (LS.includes(A) || LS.push(A), LS.sort((x, y) => (x.lvl || 0) - (y.lvl || 0)), A);
    };
  JW_G.forEach(([k, un, cut, nm, L, s], t) => {
    jwMk({ id: `jw_cut_${k}`, st: "craft", name: `Cut ${nm}`, lvl: L || 1, _s: s, inp: { [un]: 1 }, out: { [cut]: 1 }, icon: cut });
    const sc = jwScroll(t),
      inp = { spirit_essence: t + 1 };
    (t >= 2 && ITEMS.ink && (inp.ink = 1),
      jwMk({
        id: `jw_scroll_${k}`,
        st: "runealtar",
        name: `${nm} Enchanting Scroll`,
        lvl: L || 1,
        _s: s,
        inp: inp,
        out: { [sc]: 1 },
        icon: sc,
      }));
  });
  for (const [id, nm, bar, L, s] of JW_BANDS)
    ITEMS[bar] && jwMk({ id: `jw_band_${id}`, st: "craft", name: nm, lvl: L || 1, _s: s, inp: { [bar]: 1 }, out: { [id]: 1 }, icon: id });
  JW_BOX.forEach(([L, pl, nm, s], k) => {
    if (!ITEMS[pl]) return;
    const inp = { [pl]: 4 + 2 * k };
    (k && (inp[`jbox_${k}`] = 10),
      jwMk({
        id: `jw_box_${k + 1}`,
        st: "fletch",
        name: `${nm} Jewellery Box`,
        lvl: L || 1,
        _s: s,
        inp: inp,
        out: { [`jbox_${k + 1}`]: 1 },
        icon: `jbox_${k + 1}`,
      }));
  });
}
const jwXp = (pre, t) => ACTIONS[`${pre}_${JW_G[t][0]}`]?.xp || 10,
  JW_RAW = new Set([
    "sapphire",
    "emerald",
    "ruby",
    "diamond",
    "bloodstone",
    "shadowgem",
    "sunstone",
    "cut_sapphire",
    "cut_emerald",
    "cut_ruby",
    "cut_diamond",
    "cut_bloodstone",
    "cut_shadowgem",
  ]);
function jwCap(L, s) {
  let t = 1;
  for (let i = 0; i < 5; i++) JW_G[i][4] <= L + 10 && (t = i + 1);
  return (s >= 1 && (t = Math.max(t, 5)), s >= 10 && (t = 6), s >= 14 && (t = 7), t);
}
const jwMonCap = (m) => {
  const L = m?.lvl || 1;
  return L >= 1200 ? 7 : L >= 400 ? 6 : jwCap(Math.min(L, 99), 0);
};
function jwRoll(cap) {
  const r = rnd();
  let t = r < 0.7 ? cap : r < 0.95 ? cap - 1 : cap - 2;
  return JW_G[Math.max(1, t) - 1][1];
}
function jwScan() {
  const fix = (arr, cap, coins) => {
    if (Array.isArray(arr))
      for (let i = arr.length - 1; i >= 0; i--) {
        const e = arr[i];
        Array.isArray(e) &&
          "string" == typeof e[0] &&
          (JW_RAW.has(e[0])
            ? (e[0] = cap ? `__gem_c${cap}` : "__gem_ctx")
            : "neck" === ITEMS[e[0]]?.slot &&
              (coins && (coins.v += ((ITEMS[e[0]].value || 0) * Math.min(1, e[1]) * ((e[2] || 1) + (e[3] || e[2] || 1))) / 2),
              arr.splice(i, 1)));
      }
  };
  for (const m of MONSTERS || []) {
    if (!m) continue;
    const cap = jwMonCap(m),
      c = { v: 0 };
    for (const k of Object.keys(m)) Array.isArray(m[k]) && m[k].length && "object" == typeof m[k][0] && fix(m[k], cap, c);
    if (c.v > 0 && Array.isArray(m.coins) && !m._jwC) {
      m._jwC = 1;
      const ev = Math.round(c.v);
      m.coins = [m.coins[0] + ev, m.coins[1] + ev];
    }
  }
  for (const a of Object.values(ACTIONS)) a?.thieve?.loot && fix(a.thieve.loot, 0);
  try {
    Array.isArray(GEM_TABLE) && ((GEM_TABLE.length = 0), GEM_TABLE.push(["__gem_ctx", 1]));
  } catch (e) {}
  try {
    for (const k in BONUS_DROPS) {
      const T = BONUS_DROPS[k]?.table;
      if (T && T.some((e) => JW_RAW.has(e[0]))) {
        const w = T.filter((e) => JW_RAW.has(e[0])).reduce((s, e) => s + e[1], 0);
        for (let i = T.length - 1; i >= 0; i--) JW_RAW.has(T[i][0]) && T.splice(i, 1);
        T.push(["__gem_ctx", w]);
      }
    }
  } catch (e) {}
}
function jwResolve(id, n) {
  const out = {};
  if (n <= 0) return out;
  if ("__jw_ring" === id) {
    for (let i = 0; i < Math.min(n, 50); i++) {
      const r = jwRandRing(jwCap(JW_CTX.L, JW_CTX.s));
      out[r] = (out[r] || 0) + 1;
    }
    return out;
  }
  const cap = "__gem_ctx" === id ? jwCap(JW_CTX.L, JW_CTX.s) : +id.slice(7) || 1,
    k = Math.min(n, 200);
  for (let i = 0; i < k; i++) {
    const g = jwRoll(cap);
    out[g] = (out[g] || 0) + 1;
  }
  if (n > 200) for (const g in out) out[g] = Math.round((out[g] * n) / 200);
  return out;
}
function jwRandRing(cap) {
  const t = Math.max(0, Math.min(6, cap - 1 - (rnd() < 0.3 ? 1 : 0))),
    a = rnd() < 0.5 ? JW_SK[Math.floor(rnd() * JW_SK.length)][0] : JW_CAFF[Math.floor(rnd() * JW_CAFF.length)];
  return jwRingId(t, a, jwGrade());
}
function jwGrade() {
  const r = rnd();
  return r < JW_GRP[0] ? 0 : r < JW_GRP[0] + JW_GRP[1] ? 1 : 2;
}
(jwScan(), setTimeout(jwScan, 400));
const jwTok = (id) => "string" == typeof id && (id.startsWith("__gem_") || "__jw_ring" === id);
((add = ((o) =>
  function (id, n = 1) {
    if (jwTok(id)) {
      const r = jwResolve(id, n);
      for (const g in r) (o.call(this, g, r[g]), (JW_LAST[id] = g));
      return;
    }
    return o.apply(this, arguments);
  })(add)),
  (rareGet = ((o) =>
    function (id, n, src) {
      if (jwTok(id)) {
        const r = jwResolve(id, n);
        let x;
        for (const g in r) x = o.call(this, g, r[g], src);
        return x;
      }
      return o.apply(this, arguments);
    })(rareGet)));
try {
  logItem = ((o) =>
    function (id, n) {
      return (jwTok(id) && (id = JW_LAST[id] || JW_G[0][1]), o.call(this, id, n));
    })(logItem);
} catch (e) {}
const jwSkillAff = (sk) => {
  const out = [];
  for (const id of S?.jw?.sk || []) {
    const P = jwParse(id);
    if (!P) continue;
    const D = JW_SKBY[P.a];
    D && D[1] === sk && out.push([D, JW_K[P.t][P.g] / 100]);
  }
  return out;
};
((doYield = ((o) =>
  function (st, a) {
    const prev = JW_CTX;
    JW_CTX = { L: a?._L ?? a?.lvl ?? 1, s: a?._s || 0 };
    try {
      const aff = jwSkillAff(jwSkOf(st)).filter(([D]) => "dbl" === D[2] || "save" === D[2]);
      if (!aff.length) return o.apply(this, arguments);
      const before = { ...S.bank },
        r = o.apply(this, arguments);
      for (const [D, p] of aff) {
        const flt = D[4];
        if ("dbl" === D[2])
          for (const id in S.bank) {
            const d = (S.bank[id] || 0) - (before[id] || 0);
            if (d > 0 && !jwTok(id) && (!flt || flt.test(id))) {
              const x = rollCount(d, p);
              x && add(id, x);
            }
          }
        else
          for (const id in before) {
            const d = (before[id] || 0) - (S.bank[id] || 0);
            if (d > 0 && (!flt || flt.test(id))) {
              const x = rollCount(d, p);
              x && add(id, x);
            }
          }
      }
      return r;
    } finally {
      JW_CTX = prev;
    }
  })(doYield)),
  (burnChance = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      let p = 0;
      for (const [D, v] of jwSkillAff("cooking")) "burn" === D[2] && (p += v);
      return Math.max(0, r - p);
    })(burnChance)));
try {
  KIT_SLOTS.includes("ring") || KIT_SLOTS.push("ring");
} catch (e) {}
try {
  const i = GEAR_SLOTS.indexOf("neck");
  i >= 0 && GEAR_SLOTS.splice(i, 1);
} catch (e) {}
const jwS = () => {
    const j = (S.jw ||= {});
    return ((j.sk ||= [null, null]), j);
  },
  JW_STYNM = { melee: "Melee", ranged: "Archery", magic: "Spellcasting" };
function jwWearSkill(id) {
  const it = ITEMS[id];
  if (!it?.skillRing || !have(id)) return;
  const J = jwS(),
    same = J.sk.findIndex((x) => jwParse(x)?.a === it.skillRing);
  let i = same >= 0 ? same : null == J.sk[0] ? 0 : null == J.sk[1] ? 1 : 0;
  remove(id, 1) &&
    (J.sk[i] && add(J.sk[i], 1),
    (J.sk[i] = id),
    toast(`${itemIcon(id)}<span>Skill ring ${i + 1}: <b>${jwAffix(jwParse(id).t, it.skillRing, jwParse(id).g).label}</b></span>`),
    recalc());
}
function jwTakeSkill(i) {
  const J = jwS();
  J.sk[i] && (add(J.sk[i], 1), (J.sk[i] = null), recalc());
}
function jwMigrate() {
  if (!S || S.jwMig) return;
  S.jwMig = 1;
  let c = 0;
  const sell = (id, n) => {
    c += (ITEMS[id]?.value || 0) * n;
  };
  S.equip?.neck && (sell(S.equip.neck, 1), (S.equip.neck = null));
  const r = S.equip?.ring;
  !r ||
    (!JW_OLDRING.has(r) && ITEMS[r]?.slot) ||
    (JW_OLDRING.has(r) ? sell(r, 1) : (S.bank[r] = (S.bank[r] || 0) + 1), (S.equip.ring = null));
  for (const st in S.kit || {}) {
    const k = S.kit[st];
    k?.neck && (sell(k.neck, 1), (k.neck = null));
  }
  for (const id of Object.keys(S.bank || {}))
    ("neck" === ITEMS[id]?.slot || JW_OLDRING.has(id)) && (sell(id, S.bank[id]), delete S.bank[id]);
  try {
    bankKeysChanged = !0;
  } catch (e) {}
  c > 0 &&
    (gainCoins(c),
    setTimeout(() => {
      try {
        toast(`💍 Jewellery has changed: your necklaces and old crafted rings were sold for 🪙${fmt(c)}.`, "rare", 7e3);
      } catch (e) {}
    }, 1500));
}
((equip = ((o) =>
  function (id) {
    const it = ITEMS[id];
    if ("ring" === it?.slot && have(id)) {
      if (it.skillRing) {
        (jwWearSkill(id), (UI.force = !0));
        try {
          closeModal();
        } catch (e) {}
        return void render();
      }
      const st = it.ringStyle || kitActive();
      if (st !== kitActive()) {
        if (kitPut(st, id)) {
          (toast(`${itemIcon(id)}<span>Wearing ${it.name} in your ${JW_STYNM[st]} loadout</span>`), (UI.force = !0));
          try {
            closeModal();
          } catch (e) {}
          render();
        }
        return;
      }
      KIT_DIRECT = !0;
      try {
        return o.apply(this, arguments);
      } finally {
        KIT_DIRECT = !1;
      }
    }
    return o.apply(this, arguments);
  })(equip)),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        const it = ITEMS[id];
        if ("ring" === it?.slot) {
          const b = document.querySelector(`#modal [data-act="equip"][data-id="${id}"]`);
          b &&
            (b.textContent = it.skillRing
              ? "Wear as a skill ring"
              : it.ringStyle && it.ringStyle !== kitActive()
                ? `Wear it in your ${JW_STYNM[it.ringStyle]} loadout`
                : "Wear");
        }
      } catch (e) {}
      return r;
    })(openItemModal)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        jwMigrate();
        for (const [D, p] of [...jwSkillAff("woodcutting"), ...jwSkillAff("mining"), ...jwSkillAff("fishing")])
          if ("spd" === D[2] && M.rate) for (const st in M.rate) jwSkOf(st) === D[1] && (M.rate[st] *= 1 + p);
      } catch (e) {}
      return r;
    })(recalc)));
const jwIsJewel = (id) => {
    const it = ITEMS[id];
    return (
      !!it &&
      (it.jw ||
        (/^cut_/.test(id) && JW_G.some((g) => g[2] === id)) ||
        /^ench_scroll_/.test(id) ||
        JW_BANDS.some((b) => b[0] === id) ||
        "ring" === it.slot)
    );
  },
  jwBoxCap = () => {
    for (let k = JW_BOX.length; k >= 1; k--) if (have(`jbox_${k}`)) return JW_BOX[k - 1][4];
    return 0;
  },
  jwOwned = () =>
    Object.keys(S.bank || {})
      .filter((id) => jwIsJewel(id) && (S.bank[id] || 0) > 0)
      .sort((x, y) => (ITEM_ORDER[x] || 0) - (ITEM_ORDER[y] || 0));
VIEWS.bank = ((o) =>
  function () {
    const cap = jwBoxCap(),
      own = jwOwned(),
      hide = own.slice(0, cap),
      held = {};
    for (const id of hide) ((held[id] = S.bank[id]), delete S.bank[id]);
    try {
      bankKeysChanged = !0;
    } catch (e) {}
    let h;
    try {
      h = o.apply(this, arguments);
    } finally {
      for (const id in held) S.bank[id] = held[id];
      try {
        bankKeysChanged = !0;
      } catch (e) {}
    }
    if ("string" != typeof h) return h;
    h = h.replace(/<button class="eq-slot[^"]*"[^>]*data-slot="neck"[^>]*>[\s\S]*?<\/button>/, "");
    const J = jwS(),
      sl = (id, e) =>
        id ? `<span class="gp-s" title="${esc(ITEMS[id].name)}">${itemIcon(id)}</span>` : `<span class="gp-s empty">${e}</span>`;
    h = h.replace(
      /<div class="gp-acc">[\s\S]*?<\/div>(\s*<div class="gp-belt">)/,
      `<div class="gp-acc"><button class="jw-acc" data-act="jw-box"><small class="muted">Jewellery</small>${sl(S.equip.ring, "💍")}${sl(J.sk[0], "🛠️")}${sl(J.sk[1], "🛠️")}</button>${sl(S.equip.cape, "🧣")}</div>$1`,
    );
    const bar = `<div class="panel jw-bar"><button class="btn" data-act="jw-box">💍 Jewellery${cap ? ` box <small>${hide.length}/${cap > 1e8 ? "∞" : cap}</small>` : ` <small>(${own.length})</small>`}</button>${cap && own.length > cap ? `<small class="muted"> ${own.length - cap} more in the bank: upgrade the box at the fletching bench.</small>` : cap ? "" : '<small class="muted"> Make a Jewellery Box at the woodworking bench (Woodworking 10) to keep these out of your bank.</small>'}</div>`;
    return h.replace(/(<div class="panel">\s*<h3>Worn equipment)/, bar + "$1").replace(/^(?![\s\S]*jw-bar)/, bar);
  })(VIEWS.bank);
const jwIco = (id, n) => `<span class="jw-ico">${itemIcon(id)}${null != n ? `<b>${fmt(n)}</b>` : ""}</span>`,
  jwGrCls = (g) => ["jw-faint", "jw-clear", "jw-bright"][g] || "";
function jwEnchantHTML() {
  jwS();
  UI.jwM ||= "melee";
  const gems = JW_G.map((g, t) => ({ t: t, id: g[2], n: have(g[2]), ok: jwTierOk(JW_SPELL, t) }));
  (null != UI.jwT && gems[UI.jwT]?.ok) || (UI.jwT = (gems.find((g) => g.ok && g.n) || gems.find((g) => g.ok) || { t: 0 }).t);
  const t = UI.jwT,
    g = JW_G[t],
    sc = jwScroll(t),
    can = have(g[2]) && have(sc) && jwTierOk(JW_SPELL, t),
    last =
      UI.jwLast && ITEMS[UI.jwLast]
        ? `<div class="jw-res ${jwGrCls(jwParse(UI.jwLast)?.g)}">${jwIco(UI.jwLast)}<div><b>${ITEMS[UI.jwLast].name}</b><small>Set it into a band: Crafting › Jewellery › Create rings.</small></div></div>`
        : "",
    ex =
      "skill" === UI.jwM
        ? `1 of ${JW_SK.length} skill affixes, ${JW_K[t].join(" / ")}%`
        : `Accuracy, ${JW_STY.find((s) => s[1] === UI.jwM)[5]}, Defence or Prayer (1 in 4), ${JW_C[t].map((v) => "+" + v).join(" / ")}`;
  return `<h2>💎 Gem Enchanting</h2><p class="small muted">Put a cut gem in the slot, choose what it's for, and roll. The gem sets the tier; the affix and its grade are random: Faint 70%, Clear 25%, Bright 5%.</p>\n  <div class="jw-gems">${gems.map((x) => `<button class="jw-gem ${x.t === t ? "on" : ""} ${x.ok ? "" : "locked"}" data-act="jw-t" data-i="${x.t}" ${x.ok ? "" : "disabled"}>${jwIco(x.id, x.n)}<small>${x.ok ? JW_G[x.t][3] : "🔒 " + jwTierReq(x.t)}</small></button>`).join("")}</div>\n  <div class="chips jw-modes">${[
    ["melee", "⚔️ Melee"],
    ["ranged", "🏹 Archery"],
    ["magic", "🔮 Spellcasting"],
    ["skill", "🛠️ Skill"],
  ]
    .map(([m, l]) => `<button class="chip ${UI.jwM === m ? "on" : ""}" data-act="jw-m" data-id="${m}">${l}</button>`)
    .join(
      "",
    )}</div>\n  <div class="jw-slot">${jwIco(g[2], have(g[2]))}<b>+</b>${jwIco(sc, have(sc))}<b>→</b><span class="small">${ex}</span></div>\n  <button class="btn big ${can ? "" : "disabled"}" data-act="jw-go" ${can ? "" : "disabled"}>✨ Enchant ${g[3]}</button>\n  ${have(sc) ? "" : `<p class="small muted">Make ${ITEMS[sc].name}s at this altar.</p>`}${have(g[2]) ? "" : `<p class="small muted">Cut ${g[3]}s at the crafting table.</p>`}${last}`;
}
function jwEnchant() {
  const t = UI.jwT,
    g = JW_G[t],
    sc = jwScroll(t);
  if (!jwTierOk(JW_SPELL, t) || !have(g[2]) || !have(sc)) return;
  let a;
  if ((remove(g[2], 1), remove(sc, 1), "skill" === UI.jwM)) a = JW_SK[Math.floor(rnd() * JW_SK.length)][0];
  else {
    a = `${JW_STY.find((x) => x[1] === UI.jwM)[0]}_${["acc", "dmg", "def", "pray"][Math.floor(4 * rnd())]}`;
  }
  const gr = jwGrade(),
    id = jwGemId(t, a, gr);
  (add(id, 1), (UI.jwLast = id), gainXP(JW_SPELL, 2 * jwXp("jw_scroll", t)));
  try {
    SFX.play(2 === gr ? "rare" : "coin");
  } catch (e) {}
  2 === gr && toast(`✨ <b>Bright!</b> ${ITEMS[id].name}`, "rare");
}
function jwSetOk(id) {
  const P = jwParse(id);
  return !P || P.ring ? 0 : jwTierOk(JW_CRAFT, P.t) && have(JW_G[P.t][7]) && have(id);
}
function jwSet(id) {
  if (!jwSetOk(id)) return;
  const P = jwParse(id);
  (remove(id, 1), remove(JW_G[P.t][7], 1));
  const r = jwRingId(P.t, P.a, P.g);
  (add(r, 1),
    gainXP(JW_CRAFT, 1.5 * jwXp("jw_cut", P.t)),
    (UI.jwLast2 = r),
    toast(`${itemIcon(r)}<span>You set the gem: <b>${ITEMS[r].name}</b></span>`, 2 === P.g ? "rare" : void 0));
}
function jwBoxHTML() {
  const J = jwS();
  UI.jwTab ||= "rings";
  const own = jwOwned(),
    cap = jwBoxCap(),
    worn = KIT_STYLES.map(([st, ic]) => {
      const id = st === kitActive() ? S.equip.ring : kitOf(st).ring,
        P = jwParse(id);
      return `<div class="jw-sty">${id ? jwIco(id) : '<span class="jw-empty">💍</span>'}<b>${ic} ${JW_STYNM[st]}</b><small>${id ? (P ? jwAffix(P.t, P.a, P.g).short : ITEMS[id].name) : "No ring"}</small></div>`;
    }).join(""),
    sk = [0, 1]
      .map((i) => {
        const id = J.sk[i];
        return `<div class="jw-worn">${id ? jwIco(id) : '<span class="jw-empty">🛠️</span>'}<div><b>Skill ring ${i + 1}</b><small>${id ? jwAffix(jwParse(id).t, jwParse(id).a, jwParse(id).g).label : "Empty"}</small></div>${id ? `<button class="btn small" data-act="jw-off" data-i="${i}">Take off</button>` : ""}</div>`;
      })
      .join("");
  let body = "";
  if ("rings" === UI.jwTab) {
    const L = own.filter((id) => "ring" === ITEMS[id].slot);
    body = L.length
      ? L.map((id) => {
          const it = ITEMS[id],
            P = jwParse(id);
          return `<div class="jw-row ${P ? jwGrCls(P.g) : ""}">${jwIco(id, have(id))}<div><b>${it.name}</b><small>${it.skillRing ? "Skill ring" : it.ringStyle ? JW_STYNM[it.ringStyle] + " ring" : "Any style"}</small></div><button class="btn small" data-act="jw-wear" data-id="${id}">Wear</button></div>`;
        }).join("")
      : '<p class="small muted">No rings yet. Enchant a cut gem at the rune altar, then set it into a band here.</p>';
  } else if ("set" === UI.jwTab) {
    const L = own.filter((id) => jwParse(id) && !jwParse(id).ring);
    body = L.length
      ? L.map((id) => {
          const P = jwParse(id),
            b = JW_G[P.t][7],
            ok = jwSetOk(id),
            why = jwTierOk(JW_CRAFT, P.t)
              ? have(b)
                ? `<small>Uses 1 ${ITEMS[b].name} (you have ${have(b)})</small>`
                : `<small class="jw-why">Needs a ${ITEMS[b].name}: make one at Crafting › Jewellery</small>`
              : `<small class="jw-why">Needs Crafting ${jwTierReq(P.t)}</small>`;
          return `<div class="jw-row ${jwGrCls(P.g)}">${jwIco(id, have(id))}<div><b>${ITEMS[id].name}</b>${why}</div><button class="btn small ${ok ? "" : "disabled"}" data-act="jw-set" data-id="${id}" ${ok ? "" : "disabled"}>Create ring</button></div>`;
        }).join("")
      : '<p class="small muted">No enchanted gems. Enchant cut gems at the rune altar (Spellcraft).</p>';
  } else {
    const L = own.filter((id) => !jwParse(id) && "ring" !== ITEMS[id].slot);
    body = L.length
      ? `<div class="jw-grid">${L.map((id) => `<button class="jw-cell" data-act="jw-item" data-id="${id}" title="${esc(ITEMS[id].name)}">${jwIco(id, have(id))}<small>${ITEMS[id].name}</small></button>`).join("")}</div>`
      : '<p class="small muted">Nothing here yet.</p>';
  }
  const nCut = Object.keys(S.bank || {})
      .filter((k) => have(k) > 0 && JW_G.some((g) => g[2] === k))
      .reduce((t, k) => t + have(k), 0),
    nEn = own.filter((k) => jwParse(k) && !jwParse(k).ring).reduce((t, k) => t + have(k), 0),
    nBand = JW_G.map((g) => g[7])
      .filter((k, i, a) => a.indexOf(k) === i)
      .reduce((t, k) => t + have(k), 0),
    guide = `<div class="jw-guide"><b>How rings are made</b>\n    <div class="jw-step"><span>1</span><div><b>Cut a gem</b><small>Crafting › Jewellery, from an uncut gem. You have ${fmt(nCut)} cut.</small></div></div>\n    <div class="jw-step jw-step-go" data-act="jw-ench"><span>2</span><div><b>Enchant it</b><small>Spellcraft › Rune Altar › Gem Enchanting: rolls a random bonus. You have ${fmt(nEn)} enchanted.</small></div><i>›</i></div>\n    <div class="jw-step jw-step-go" data-act="jw-tab" data-id="set"><span>3</span><div><b>Create the ring</b><small>Enchanted gem + a band (Crafting › Jewellery). You have ${fmt(nBand)} band${1 === nBand ? "" : "s"}.</small></div><i>›</i></div></div>`;
  return (
    "set" !== UI.jwTab ||
      own.some((k) => jwParse(k) && !jwParse(k).ring) ||
      (body =
        '<p class="small muted">No enchanted gems yet. Cut a gem at Crafting › Jewellery, then enchant it at the Rune Altar.</p><button class="btn" data-act="jw-ench">Open Gem Enchanting ›</button>'),
    `<h2>💍 Jewellery${cap ? " box" : ""}</h2>${guide}<p class="small muted">${cap ? `Holding ${Math.min(own.length, cap)} of ${cap > 1e8 ? "unlimited" : cap} kinds of jewellery out of your bank.` : "Make a Jewellery Box at the woodworking bench (Woodworking 10) to keep these out of your bank."}</p>\n  <h3>Worn</h3><div class="jw-worns">${worn}</div><div class="jw-sks">${sk}</div><p class="small muted">Each combat loadout wears its own ring. Skill rings are always on.</p>\n  <div class="chips">${[
      ["rings", "Rings"],
      ["set", "Create rings"],
      ["gems", "Gems, bands & scrolls"],
    ]
      .map(([k, l]) => `<button class="chip ${UI.jwTab === k ? "on" : ""}" data-act="jw-tab" data-id="${k}">${l}</button>`)
      .join("")}</div><div class="jw-list">${body}</div>`
  );
}
const jwOpen = (w) => {
    ((UI.jwWin = w), openModal("ench" === w ? jwEnchantHTML() : jwBoxHTML()));
  },
  jwRe = () => {
    if (document.querySelector("#modal")) {
      try {
        document.querySelector("#modal .modal-body") || document.querySelector("#modal > div");
      } catch (e) {}
      jwOpen(UI.jwWin);
    }
  };
(window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act^="jw-"]');
    if (!b) return;
    (e.stopImmediatePropagation(), e.preventDefault());
    const A = b.dataset.act,
      id = b.dataset.id,
      i = +b.dataset.i;
    if ("jw-box" === A) return jwOpen("box");
    if ("jw-ench" === A) return jwOpen("ench");
    if ("jw-t" === A) UI.jwT = i;
    else if ("jw-m" === A) UI.jwM = id;
    else if ("jw-go" === A) jwEnchant();
    else if ("jw-tab" === A) UI.jwTab = id;
    else if ("jw-set" === A) jwSet(id);
    else if ("jw-wear" === A) (equip(id), (UI.force = !0));
    else if ("jw-off" === A) jwTakeSkill(i);
    else if ("jw-item" === A)
      try {
        return openItemModal(id);
      } catch (er) {}
    jwRe();
    try {
      ((UI.force = !0), render());
    } catch (er) {}
  },
  !0,
),
  (roomList = ((o) =>
    function (st) {
      const h = o.apply(this, arguments);
      return "string" != typeof h
        ? h
        : "runealtar" === st
          ? '<div class="jw-entry"><button class="btn" data-act="jw-ench">💎 Gem Enchanting</button><small class="muted">Cut gem + Enchanting Scroll → enchanted gem</small></div>' +
            h
          : "craft" === st
            ? '<div class="jw-entry"><button class="btn" data-act="jw-box">💍 Jewellery: set rings</button><small class="muted">Enchanted gem + band → ring</small></div>' +
              h
            : h;
    })(roomList)),
  (thPool = ((o) =>
    function (k) {
      if ("jewel" !== k && "n_jewel" !== k) return o.apply(this, arguments);
      const night = "n_jewel" === k,
        lo = night ? 78 : 63,
        out = [];
      (JW_G.slice(0, 5).forEach((g, t) => out.push({ id: night ? g[2] : g[1], s: 0, L: lo + t * (night ? 4 : 6), hp: 4 })),
        night
          ? out.push({ id: "__jw_ring", s: 0, L: 99, hp: 6 })
          : out.push({ id: "silver_bar", s: 0, L: lo, hp: 3 }, { id: "gold_bar", s: 0, L: lo + 3, hp: 3 }),
        out.sort((x, y) => x.L - y.L));
      const b = out[Math.min(1, out.length - 1)].L;
      for (const e of out) e.need = Math.max(0, Math.ceil((e.L - b) / 2));
      return out;
    })(thPool)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.jw-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.jw-entry{display:flex;align-items:center;gap:8px;margin:0 0 8px;flex-wrap:wrap}\n.jw-ico{position:relative;display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center}.jw-ico .ico,.jw-ico img,.jw-ico svg{width:36px;height:36px}.jw-ico b{position:absolute;right:-2px;bottom:-2px;font-size:10px;background:rgba(0,0,0,.65);color:#fff;border-radius:6px;padding:0 3px}\n.jw-gems{display:grid;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));gap:4px;margin:8px 0}.jw-gem{display:flex;flex-direction:column;align-items:center;padding:4px 2px;border-radius:10px;border:1px solid var(--line,#5a4630);background:rgba(0,0,0,.15)}.jw-gem.on{outline:2px solid #e8c040}.jw-gem.locked{opacity:.45}.jw-gem small{font-size:10px;line-height:1.1;text-align:center}\n.jw-slot{display:flex;align-items:center;gap:6px;margin:8px 0;flex-wrap:wrap}.jw-res{display:flex;gap:8px;align-items:center;margin-top:10px;padding:8px;border-radius:10px;background:rgba(0,0,0,.2)}.jw-res small,.jw-row small,.jw-worn small{display:block;opacity:.8}\n.jw-worns{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.jw-sty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:6px 4px;border-radius:8px;background:rgba(0,0,0,.15)}.jw-sty small{font-size:11px;opacity:.8}.jw-sks{display:flex;flex-direction:column;gap:6px;margin-top:6px}.jw-acc{display:flex;align-items:center;gap:4px;background:none;border:0;padding:0;color:inherit;cursor:pointer}.jw-worn{display:flex;align-items:center;gap:6px;padding:4px;border-radius:8px;background:rgba(0,0,0,.15)}.jw-worn>div{flex:1;min-width:0}.jw-empty{width:40px;text-align:center;opacity:.4}\n.jw-list{display:flex;flex-direction:column;gap:4px;margin-top:6px;max-height:50vh;overflow:auto}.jw-row{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:8px;background:rgba(0,0,0,.15)}.jw-row>div{flex:1;min-width:0}\n.jw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:4px}.jw-cell{display:flex;flex-direction:column;align-items:center;padding:4px;border-radius:8px;background:rgba(0,0,0,.15)}.jw-cell small{font-size:10px;text-align:center;line-height:1.1}\n.jw-clear{box-shadow:inset 3px 0 0 #7ab8ff}.jw-bright{box-shadow:inset 3px 0 0 #ffd84a;background:rgba(255,216,74,.12)!important}"),
      document.head.appendChild(s));
  })());
try {
  const SM = globalThis.SM_TABS,
    J = SM.craft.find((x) => "jewel" === x[0]);
  (J &&
    ((J[2] = "cut_ruby"),
    (J[3] = (a) => /^jw_(cut|band)_|^gb_brooch/.test(a.id) || /^gb_brooch/.test(Object.keys(a.out || {})[0] || "")),
    (J[4] = "Cut gems and make bands. Enchant cut gems at the rune altar, then set them into bands (Jewellery: set rings).")),
    SM.fletch.some((x) => "jbox" === x[0]) ||
      SM.fletch.splice(SM.fletch.length - 1, 0, [
        "jbox",
        "Jewellery boxes",
        "jbox_1",
        (a) => /^jw_box_/.test(a.id),
        "A box keeps your rings, gems, bands and scrolls out of the bank. Bigger boxes hold more.",
        null,
      ]));
  const E = SM.runealtar.find((x) => "ench" === x[0]);
  E && ((E[2] = "ench_scroll_1"), (E[4] = "Enchanting Scrolls: one per gem tier. Use them in Gem Enchanting (button above)."));
} catch (e) {}
//# sourceURL=jewellery.js
