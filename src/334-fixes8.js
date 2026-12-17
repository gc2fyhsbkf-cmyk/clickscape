{
  const map = {};
  for (const gid of GT_GOLD) {
    let m = gid.match(/^gold_(pickaxe|hatchet|harpoon)$/);
    m
      ? (map[gid] = `gold_${"harpoon" === m[1] ? "rod" : m[1]}`)
      : ((m = gid.match(/^gt_([a-z]+)_gold$/)),
        m &&
          [
            "binoculars",
            "chisel",
            "crucible",
            "hammer",
            "hatchet",
            "hoe",
            "knife",
            "lockpick",
            "needle",
            "pan",
            "pestle",
            "pickaxe",
            "rod",
            "saw",
          ].includes(m[1]) &&
          (map[gid] = `gold_${m[1]}`));
  }
  itemIcon = ((o) =>
    function (id) {
      const a = "string" == typeof id && map[id.replace(/__q\d+$/, "")];
      return a
        ? `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true"><image href="${artURL(`art/t/${a}.webp`)}" x="0" y="0" width="64" height="64" onerror="artRetry(this)"/></svg>`
        : o.apply(this, arguments);
    })(itemIcon);
  try {
    for (const k in _iconCache) delete _iconCache[k];
  } catch (e) {}
}
try {
  const i = UP_TABS.findIndex((t) => "house" === t[0]);
  i >= 0 && UP_TABS.splice(i, 1);
} catch (e) {}
function hrFlat() {
  if (!S) return;
  const H = S.hrooms || {};
  if (!S.hrRefund) {
    let c = 0;
    for (const k of Object.keys(H)) for (let n = 1; n < (H[k] || 0); n++) c += 1e3 * (n + 1);
    (c &&
      ((S.coins += c),
      setTimeout(() => {
        try {
          toast(`🏠 The house rooms are now a flat +5% XP for every skill. Refunded 🪙${fmt(c)}.`, "rare");
        } catch (e) {}
      }, 3e3)),
      (S.hrRefund = 1));
  }
  ((S.hrooms = { gather: 1, make: 1, combat: 1 }), "house" === UI.upTab && (UI.upTab = "obs"));
}
((gainXP = ((o) =>
  function () {
    return (!S || (1 === S.hrooms?.gather && 1 === S.hrooms?.make && 1 === S.hrooms?.combat) || hrFlat(), o.apply(this, arguments));
  })(gainXP)),
  (VIEWS.upgrades = ((o) =>
    function () {
      return (hrFlat(), o.apply(this, arguments));
    })(VIEWS.upgrades)));
try {
  for (const A of Object.values(ACTIONS)) {
    if (!A?.st || !/^(cr_gb_|a_gb_|cr_pt_|pt_)/.test(A.id)) continue;
    const L = STATION_ACTIONS[A.st];
    L && !L.includes(A) && L.push(A);
  }
} catch (e) {
  console.warn("gb recipes", e);
}
const KF = ["shrimp", "sardine", "trout", "salmon", "lobster", "swordfish", "monkfish", "shark", "manta_ray", "anglerfish"];
((acNeeds = ((o) =>
  function (a) {
    const r = o.apply(this, arguments);
    try {
      if (!r || !a?.hxH) return r;
      const h = a.hxH,
        inp = { ...r.inp };
      if ("shops" === a.acK) {
        const ti = acShopStar(a.acN);
        for (const [sk, , hh] of AC_SHEDS)
          if (hh === h) {
            const T = AC_TIERS[sk] || [],
              t = T[Math.min(ti, T.length - 1)];
            t?.id && (inp[t.id] = (inp[t.id] || 0) + 40);
          }
      } else if ("beds" === a.acK) inp.gb_bedroll = 50 + 2 * (a.acN - 1);
      else if ("kitchens" === a.acK) {
        const f = KF[Math.min(KF.length - 1, acRoomStar(a.acN))];
        ITEMS[f] && ((inp[f] = 200), (inp["raw_" + f] = 200));
      }
      r.inp = inp;
    } catch (e) {}
    return r;
  })(acNeeds)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.vx-chev{width:34px;height:34px;border-radius:50%;display:flex!important;align-items:center;justify-content:center;background:rgba(255,216,106,.14);border:1px solid rgba(255,216,106,.55);color:#ffd86a!important;font-size:1.1rem!important;right:-4px!important}\n.hx-card .hx-head{padding-right:40px!important;min-height:44px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=fixes8.js
