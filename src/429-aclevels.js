"use strict";
// v14.97 Unlock levels at every ascension (Daniel, 27 Dec): one rule for every non-combat skill.
// At AC r, the skill's tiers are its AC0 content plus one block per star (1..r) that adds content.
// The newest block's first unlock lands on 80; everything older spreads evenly below it, keeping its
// order and its place between its neighbours. At AC0 nothing moves (identity).
// Each block's anchor is its median base level; a recipe keeps its offset from it (squeezed to fit its gap).
const ACL_D = 34; // virtual gap between tiers (AC0: Ferrous 46 -> Gold 80)
const ACL_B = {}; // skill -> { star: { A, Sp } }
const aclSkip = (a) => !a || (a.star && !/^f_/.test(a.id || "")) || /^(hx|tc)_/.test(a.id || ""); // f_ = Dark Magic burns (flagged star, but they are its ladder)
function aclActs(sk) {
  return (SKILL_STATIONS[sk] || []).flatMap((st) => STATION_ACTIONS[st] || []).filter((a) => !aclSkip(a) && null != a._s && null != a._L);
}
function aclBlocks(sk) {
  if (ACL_B[sk]) return ACL_B[sk];
  const by = {};
  const put = (s, L) => s > 0 && L < LOCK && (by[s] ||= []).push(L);
  for (const a of aclActs(sk)) put(a._s, a._L);
  if ("farming" === sk) try { for (const c of CROPS) null != c._s && null != c._L && put(c._s, c._L); } catch (e) {}
  const out = {};
  for (const s in by) {
    const v = by[s].sort((x, y) => x - y),
      A = v[Math.floor((v.length - 1) / 2)];
    out[s] = { A, up: Math.max(0, v[v.length - 1] - A), dn: Math.max(0, A - v[0]) };
  }
  return (ACL_B[sk] = out);
}
// base level L0 of content from star s, seen at AC r
function aclMap(sk, L0, s, r) {
  if (!(r > 0) || CAP99.includes(sk)) return L0;
  const B = aclBlocks(sk),
    stars = Object.keys(B)
      .map(Number)
      .filter((x) => x <= r)
      .sort((x, y) => x - y),
    m = stars.length;
  if (!m) return L0;
  let V;
  if (!(s > 0)) V = Math.min(99, L0);
  else {
    const j = stars.indexOf(s) + 1,
      b = B[s];
    if (!j || !b) return L0;
    const o = L0 - b.A;
    if (j === m) {
      const kd = ((ACL_D / 2 - 2) * 79) / (80 + ACL_D * m - 1); // below 80: at most half a gap, so it stays above the tier before
      return Math.max(1, Math.min(99, Math.round(80 + o * (o >= 0 ? Math.min(1, 19 / Math.max(1, b.up)) : Math.min(1, kd / Math.max(1, b.dn))))));
    }
    const h = ACL_D / 2 - 2;
    V = 80 + ACL_D * j + o * Math.min(1, h / Math.max(1, o >= 0 ? b.up : b.dn));
  }
  const k = 79 / (80 + ACL_D * m - 1);
  return Math.max(1, Math.min(99, Math.round(1 + (V - 1) * k)));
}
function aclLvlOf(a, sk) {
  const r = rankOf(sk);
  if (r < (a._s || 0)) return LOCK;
  const f = !(a._s > 0) && "undefined" != typeof FRZ_A ? FRZ_A[a.id]?.[2] : null; // AC0 content: its frozen level is the base
  return aclMap(sk, null != f && f < LOCK ? f : a._L, a._s || 0, r);
}
function aclInstall(a, sk) {
  const d = Object.getOwnPropertyDescriptor(a, "lvl");
  if (d?.get?._acl) return;
  // another system may lock a recipe by setting its level to LOCK: that wins (star locks are handled here)
  let held = d ? (d.get ? d.get.call(a) : d.value) : a._L;
  const g = () => (held === LOCK && rankOf(sk) >= (a._s || 0) ? LOCK : aclLvlOf(a, sk));
  g._acl = 1;
  try {
    Object.defineProperty(a, "lvl", { get: g, set(v) { "number" == typeof v && (held = v); }, configurable: !0, enumerable: !0 });
  } catch (e) {}
}
function aclApply() {
  if (!S?.xp) return;
  for (const sk of SKILL_ORDER) {
    if (CAP99.includes(sk)) continue;
    for (const a of aclActs(sk)) aclInstall(a, sk);
    if ("farming" === sk) try { for (const c of CROPS) null != c._s && null != c._L && aclInstall(c, sk); } catch (e) {}
    try {
      const e = aclActs(sk).filter((a) => !a._lock && a.lvl <= MAX_LVL[sk]);
      SK_CEIL[sk] = e.length ? Math.max(...e.map((a) => a.lvl)) : 0;
    } catch (e) {}
  }
  // tool and gear requirements of the current star's tier follow the same rule (older tiers already need 1)
  for (const id in ITEMS) {
    const it = ITEMS[id];
    if (!it._req || !it.req || "object" != typeof it.req) continue;
    const s = itemStar(it);
    for (const [sk, base] of Object.entries(it._req)) {
      if ("number" != typeof base || !SKILLS[sk] || CAP99.includes(sk)) continue;
      const r = rankOf(sk);
      if (r > 0 && r === s && it.req[sk] !== LOCK) it.req[sk] = aclMap(sk, lvlOfE(sk, base), s, r);
    }
  }
}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      aclApply();
    } catch (e) {
      console.warn("aclApply", e);
    }
    return r;
  })(applyStars);
try {
  frzApply = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        aclApply();
      } catch (e) {}
      return r;
    })(frzApply);
} catch (e) {}

// v14.97 save step: the star scales changed, so a skill already past AC0 keeps its level and progress.
const ACL_OLD_STAR = {"mining":[0.857143,1.27673,3.12031,5.08382,8.15342,8.92993,9.7804,10.8358,11.991,11.42,12.5077,11.9121,11.4671,10.921,10.401,9.90575,9.43405,8.98481,8.55696],"smithing":[0.857143,1.37407,2.35248,3.61078,6.16292,8.0861,9.16956,13.7827,15.0953,14.3765,15.8448,27.4924,35.7044,47.6059,64.77,87.388,117.497,158.527,213.146],"darkmagic":[0.857143,1.23056,2.02163,3.00047,5.04267,6.61883,7.46142,11.2088,12.2763,11.6918,12.8863,22.3584,29.0369,38.7158,52.6746,71.0689,95.5548,128.923,173.342],"fishing":[0.857143,1.2651,3.02518,4.67666,7.49707,8.21107,9.09942,10.0339,10.9895,10.4662,11.463,10.9171,10.3973,9.90215,9.43062,8.98155,8.55385,8.14653,7.7586],"farming":[0.857143,1.22592,2.01401,2.98866,5.02099,6.58812,7.43244,11.1568,12.2194,11.6375,12.8286,22.2546,28.9021,38.5362,52.4302,70.7391,95.1114,128.325,172.538],"cooking":[0.857143,1.22923,2.01946,3.00084,5.05056,6.62467,7.55005,11.3365,12.4162,11.9065,13.1464,22.814,29.6285,39.5047,53.7479,72.5171,97.5019,131.55,176.874],"woodcutting":[0.857143,1.26186,3.02176,4.6847,7.50761,8.22262,9.00573,9.86342,10.8028,10.2884,11.2682,10.7316,10.2206,9.73391,9.27039,8.82894,8.40852,8.00811,7.62677],"fletching":[0.857143,1.23742,2.04668,3.04894,5.24313,6.87577,7.77009,11.6627,12.7734,12.2395,13.5081,23.4409,30.4427,40.5903,55.2249,74.5097,100.181,135.165,181.735],"crafting":[0.857143,1.24907,2.07066,3.07337,5.18828,6.80759,7.68549,11.5285,12.6265,12.1027,13.338,23.1443,30.0576,40.0768,54.5262,73.5671,98.9138,133.455,179.435],"construction":[0.857143,1.24543,2.04773,3.09248,5.24145,6.87429,7.76301,11.6415,13.0336,12.4129,13.8374,23.9941,31.1611,41.5482,56.5281,76.2681,103.588,139.761,187.914],"spellcraft":[0.857143,1.23274,2.05089,3.1459,5.4556,7.15533,8.07992,12.1174,13.2714,12.6395,14.2524,24.7158,32.0984,42.7979,58.2286,78.5624,105.63,142.517,191.619],"thieving":[0.857143,1.15667,1.90025,2.80941,4.68253,6.09819,6.99522,10.3271,11.3107,10.7721,11.9171,20.5997,26.7528,35.6704,48.5312,65.4786,88.0385,118.782,159.707],"brewing":[0.857143,1.2275,2.01661,2.99198,5.02824,6.5997,7.44248,11.1764,12.2409,11.658,12.8492,22.2938,28.9529,38.6039,52.5224,70.8635,95.2786,128.551,172.841],"hunter":[0.857143,1.23532,2.02945,3.05699,5.19283,6.81091,7.82947,11.9545,13.093,12.4695,13.7426,23.8457,30.9684,41.2912,56.1785,75.7964,101.911,137.499,184.873]};
(() => {
  try {
    if (!S?.xp || S.xpfix97) return;
    for (const sk in ACL_OLD_STAR) {
      const r = rankOf(sk);
      if (!(r > 0) || null == S.xp[sk]) continue;
      const o = ACL_OLD_STAR[sk][Math.min(r, ACL_OLD_STAR[sk].length - 1)],
        n = XPD_STAR[sk][Math.min(r, XPD_STAR[sk].length - 1)];
      o > 0 && n > 0 && (S.xp[sk] = Math.round(S.xp[sk] * (n / o)));
    }
    S.xpfix97 = 1;
    try { xfTables(!0); refreshLevels(); } catch (e) {}
  } catch (e) {
    console.warn("xpfix97", e);
  }
})();

// v14.98 Proficiency starts over when a skill ascends (Daniel, 28 Dec), so every AC run climbs like AC0 did.
function aclProfSkill(k) {
  try {
    const a = profKeyAct(k);
    return a ? STATIONS[a.st]?.skill : null;
  } catch (e) {
    return null;
  }
}
function aclProfWipe(sk) {
  if (!S.prof) return 0;
  let n = 0;
  for (const k of Object.keys(S.prof)) aclProfSkill(k) === sk && (delete S.prof[k], n++);
  try {
    for (const k in PROF_CARRYC) delete PROF_CARRYC[k];
  } catch (e) {}
  return n;
}
skAscend = ((o) =>
  function (sk) {
    const r0 = rankOf(sk),
      r = o.apply(this, arguments);
    try {
      rankOf(sk) > r0 && aclProfWipe(sk) && ((UI.force = !0), recalc());
    } catch (e) {}
    return r;
  })(skAscend);
// one-time: skills already past AC0 drop the proficiency they brought over from the old rules
setTimeout(() => {
  try {
    if (!S?.xp || S.profwipe98) return;
    for (const sk of SKILL_ORDER) rankOf(sk) > 0 && aclProfWipe(sk);
    S.profwipe98 = 1;
    recalc();
  } catch (e) {
    console.warn("profwipe98", e);
  }
}, 3000);
// each AC gains proficiency 10% faster (on top of the catch-up and Research Notes)
profCarry = ((o) =>
  function (a) {
    const r = o.apply(this, arguments);
    try {
      return r * (1 + 0.1 * Math.min(18, rankOf(STATIONS[a?.st]?.skill) || 0));
    } catch (e) {
      return r;
    }
  })(profCarry);
// v14.99 star-recipe XP and scales re-derived (Dark Magic joined): skills past AC0 keep level and progress (from v14.98 scales)
const ACL_PREV_STAR = {"mining":[0.857143,1.388068,1.999986,2.938915,4.264919,6.341885,11.163111,12.607594,14.843623,17.818235,19.665969,19.520465,19.335457,18.450437,17.906095,17.053424,16.244246,15.473008,14.736198],"smithing":[0.857143,1.411105,1.750809,2.518674,4.244683,5.417426,7.329398,7.129303,8.473541,8.187547,9.202089,12.949797,17.008934,24.495642,33.388292,45.127305,60.741124,82.047287,78.140274],"darkmagic":[0.857143,1.040152,1.274822,1.873207,3.097845,5.247002,7.908747,9.689814,14.427301,16.881956,20.525767,36.788365,49.684229,66.35644,91.980844,124.101139,166.858674,225.126783,214.40646],"fishing":[0.857143,0.908924,1.111877,2.033777,3.052949,4.424906,5.693794,5.591504,5.361453,5.11912,5.27419,5.163118,5.015561,4.822693,4.617709,4.411612,4.210152,4.015091,3.823896],"farming":[0.857143,1.34137,1.599998,2.341314,3.397045,4.643786,5.148107,5.574136,6.613598,6.400099,7.396055,10.718138,13.932201,18.588995,25.304242,34.152023,45.936902,61.999607,59.047245],"cooking":[0.857143,1.269532,1.51283,2.168168,3.12767,4.275939,5.164153,5.382656,6.414308,6.335904,7.518703,11.067762,14.482108,19.388783,26.470616,35.77919,48.164473,65.057594,61.959614],"woodcutting":[0.857143,1.261375,1.619484,2.366956,3.66793,6.566812,10.748588,12.169024,14.317606,15.875972,18.982858,18.843633,18.668915,17.813615,17.288238,16.467063,15.686117,14.940285,14.228843],"fletching":[0.857143,1.272767,1.546461,2.205707,3.475014,4.430774,5.61532,5.384141,6.392674,6.202539,6.771393,11.243033,14.815853,19.957829,27.32474,37.032114,49.914369,67.483043,64.269564],"crafting":[0.857143,1.299144,1.591387,2.518017,4.18214,4.869598,6.659308,5.982019,7.123791,7.056674,7.886479,11.922028,15.483153,20.644205,28.252434,38.118363,51.25158,69.148957,65.85615],"construction":[0.857143,1.354155,1.665086,2.387179,4.014297,6.793253,9.397938,11.801149,17.262746,20.934753,29.270029,45.535174,52.398512,82.200591,114.137121,154.009633,207.107443,279.438756,266.132148],"spellcraft":[0.857143,1.235368,1.489122,2.123571,3.508071,4.514153,5.18272,6.324247,9.22227,11.15486,15.227705,23.487159,31.772847,42.501286,56.684599,76.47922,102.964133,138.926806,132.311243],"thieving":[0.857143,1.269822,1.516797,2.20027,3.180028,4.348745,4.813885,5.216571,6.605546,7.696535,12.919944,18.317118,28.605139,50.498354,83.832035,139.475667,227.931488,378.376731,360.358791],"brewing":[0.857143,0.998572,1.108828,2.120548,3.026634,4.088118,4.680622,4.884533,5.765386,5.638815,5.499914,10.415753,14.008802,18.941186,25.924624,35.088316,47.279107,63.876196,60.834473],"hunter":[0.857143,1.019509,1.150937,2.176363,3.353285,5.320322,7.031034,8.529371,12.453525,14.536918,17.733528,31.712411,42.910726,57.324388,79.476974,107.244851,144.219367,194.888618,185.608207],"prayer":[0.857143,1.23789,2.05049,3.04683,5.12032,6.72045,7.57675,11.3809,12.4648,11.8713,13.0844,22.7017,29.4827,39.3102,53.4833,72.16,97.0218,130.902,176.003]};
(() => {
  try {
    if (!S?.xp || S.xpfix99) return;
    for (const sk in ACL_PREV_STAR) {
      const r = rankOf(sk);
      if (!(r > 0) || null == S.xp[sk] || !XPD_STAR[sk]) continue;
      const o = ACL_PREV_STAR[sk][Math.min(r, 18)], n = XPD_STAR[sk][Math.min(r, 18)];
      o > 0 && n > 0 && (S.xp[sk] = Math.round(S.xp[sk] * (n / o)));
    }
    S.xpfix99 = 1;
    try { xfTables(!0); refreshLevels(); } catch (e) {}
  } catch (e) {}
})();
