const XPR = { star: 1.05, H: {}, curve: null, n: 0 },
  XPR_SKIP_SK = new Set(["farming", "thieving", "darkmagic"]),
  xprLv = (a) => (null != a._L && a._L < 9999 ? a._L : a.lvl) || 1;
function xprCurve() {
  // v14.57: fixed anchor points (the Woodcutting trees' XP per unit of work). Reading them live made the curve depend on
  // how far loading had got when it was first built, so star XP could differ from one launch to the next.
  const P = [[1, 3.1875], [15, 5.44], [30, 9.1167], [46, 15.15], [60, 23.0562], [75, 31.7611], [90, 42.875]];
  return (L) => {
    L = Math.max(1, Math.min(99, L));
    let i = 0;
    for (; i < P.length - 2 && L > P[i + 1][0]; ) i++;
    const [l0, v0] = P[i], [l1, v1] = P[i + 1], t = (L - l0) / (l1 - l0);
    return Math.exp(Math.log(v0) + t * (Math.log(v1) - Math.log(v0)));
  };
}
const xprIn = (a) => {
  if (!a || a.retired || !(a.hp > 0) || a.hx || a.crate || /^(hx_|bind_|work_)/.test(a.id)) return !1;
  const sk = STATIONS[a.st]?.skill;
  if (!sk || XPR_SKIP_SK.has(sk) || COMBAT_SKILLS.includes(sk)) return !1;
  try {
    if (CB_STAR.includes(sk) || PACE_CB.has(sk)) return !1;
  } catch (e) {}
  return !0;
};
function xprApply() {
  XPR.curve || (XPR.curve = xprCurve());
  const c = XPR.curve;
  if (!c) return;
  let n = 0;
  for (const a of Object.values(ACTIONS)) {
    if (!xprIn(a)) continue;
    const d = Object.getOwnPropertyDescriptor(a, "xp");
    if (d?.get?._xpr) continue;
    if (!(a.xp > 0)) continue;
    const g = function () {
      return Math.round(c(xprLv(a)) * a.hp * 10) / 10;
    };
    g._xpr = 1;
    try {
      (Object.defineProperty(a, "xp", { get: g, set() {}, configurable: !0, enumerable: !0 }), n++);
    } catch (e) {}
  }
  ((XPR.n += n), xprPaceSoon());
}
function xprH(sk, k, R, tools) {
  const T = xpT(sk);
  let h = 0;
  for (let L = 1; L < 99; L++) {
    let f = 0;
    for (const [l, s, r] of R) s <= k && l <= L && r > f && (f = r);
    if (!f) return NaN;
    let tp = 1;
    for (const t of tools) (t.s < k || (t.s === k && t.L <= L)) && (tp = Math.max(tp, t.m));
    h += (T[L + 1] - T[L]) / (f * tp);
  }
  return h;
}
function xprPace() {
  const H = {},
    by = {};
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || !(a.hp > 0) || /^(hx_|bind_|work_)/.test(a.id)) continue;
    const sk = STATIONS[a.st]?.skill;
    if (!sk) continue;
    const x = a.xp;
    x > 0 && (by[sk] ||= []).push([xprLv(a), Math.max(a._s0 || 0, a._s || 0), x / a.hp]);
  }
  for (const sk of SKILL_ORDER) {
    try {
      if (CB_STAR.includes(sk) || "bosshunter" === sk || PACE_CB.has(sk) || !(SKILL_STATIONS?.[sk] || []).length || !by[sk]) continue;
    } catch (e) {
      continue;
    }
    const tools = (AC_TIERS?.[sk] || []).map((t) => ({ m: t.mult || 1, s: (t._star ?? itemStar(t)) || 0, L: (t._req || {})[sk] || 1 }));
    // v14.67: same inputs, same curve: reuse it (this ran in full every 5 s)
    const key = JSON.stringify([by[sk], tools, xpT(sk)[50], xpT(sk)[99]]);
    if (XPR_MEMO[sk]?.k === key) {
      XPR_MEMO[sk].h && (H[sk] = XPR_MEMO[sk].h.slice());
      continue;
    }
    const h0 = xprH(sk, 0, by[sk], tools);
    if (h0 > 0) {
      H[sk] = [h0];
      for (let k = 1; k <= 18; k++) {
        const hk = xprH(sk, k, by[sk], tools);
        H[sk][k] = hk > 0 ? hk : H[sk][k - 1];
      }
    }
  }
  for (const sk of Object.keys(by)) {
    try {
      const tools = (AC_TIERS?.[sk] || []).map((t) => ({ m: t.mult || 1, s: (t._star ?? itemStar(t)) || 0, L: (t._req || {})[sk] || 1 }));
      XPR_MEMO[sk] = { k: JSON.stringify([by[sk], tools, xpT(sk)[50], xpT(sk)[99]]), h: H[sk] ? H[sk].slice() : null };
    } catch (e) {}
  }
  XPR.H = H;
}
var XPR_MEMO = {};
let XPR_T = 0;
const xprPaceSoon = () => {
    XPR_T ||
      (XPR_T = setTimeout(() => {
        XPR_T = 0;
        try {
          xprPace();
        } catch (e) {
          console.warn("xpr pace", e);
        }
      }, 400));
  },
  xprG0 = () => {
    let g = 1;
    try {
      tcount() || (g /= 0.9);
    } catch (e) {}
    return g;
  },
  xprWant = (sk, k) => {
    const H = XPR.H[sk];
    if (!H) return null;
    const hk = H[Math.min(k, H.length - 1)];
    return (xprG0() * Math.pow(XPR.star, k) * hk) / (H[0] * starMult(k));
  };
gainXP = ((o) =>
  function (sk, x) {
    try {
      const k = rankOf(sk);
      if (k > 0 && x > 0 && S?.xp && sk in S.xp) {
        const w = xprWant(sk, k),
          old = starMult(k) * kOf(sk, k);
        void (w, old);
      }
    } catch (e) {}
    return o.apply(this, [sk, x, ...[].slice.call(arguments, 2)]);
  })(gainXP);
try {
  ((paceBuild = function () {
    PACE_K = null;
  }),
    (PACE_K = null));
} catch (e) {}
try {
  sxCap = function () {
    return 0;
  };
} catch (e) {}
for (const t of [600, 1600, 3600, 9800, 12500])
  setTimeout(() => {
    try {
      ((PACE_K = null), xprApply());
    } catch (e) {
      console.warn("xpr", e);
    }
  }, t);
let XPR_A = 0;
const xprSoon = () => {
  XPR_A ||
    (XPR_A = setTimeout(() => {
      XPR_A = 0;
      try {
        xprApply();
      } catch (e) {}
    }, 300));
};
try {
  applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (xprSoon(), r);
    })(applyStars);
} catch (e) {}
try {
  sxApply = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (xprSoon(), r);
    })(sxApply);
} catch (e) {}
//# sourceURL=xprule.js
