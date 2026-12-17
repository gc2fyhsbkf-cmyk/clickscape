"use strict";
const USED_AT = {};
produce = ((t) =>
  function (n, s) {
    const e = t.apply(this, arguments);
    if (e > 0) {
      const t = ACTIONS[S.target?.[n]];
      if (t?.inp) {
        const s = (USED_AT[n] ||= {}),
          e = Date.now();
        for (const n in t.inp) s[n] = e;
      }
    }
    return e;
  })(produce);
const usingNow = (t, n) => Date.now() - (USED_AT[t]?.[n] || 0) < 2e4;
function qUpgrade(t) {
  const n = ITEMS[t];
  if (!n?.slot || n.cosmetic) return !0;
  if (have(t) > 1) return !1;
  const s = n.mult ? null : ocStyle(n),
    score = (t) => (n.mult ? ITEMS[t]?.mult || 0 : ocScore(t, s)),
    e = score(t),
    a = [S.equip?.[n.slot], ...Object.keys(S.bank || {}).filter((s) => s !== t && have(s) > 0 && ITEMS[s]?.slot === n.slot)].filter(
      Boolean,
    );
  for (const t of a) {
    const a = ITEMS[t];
    if (a && !a.cosmetic && (n.mult || ocStyle(a) === s) && score(t) >= e - 0.01) return !1;
  }
  return !0;
}
((consumersOf = function (t) {
  const n = stOut(t);
  return STATION_ORDER.filter(
    (s) =>
      s !== t &&
      STATIONS[s]?.skill !== STATIONS[t]?.skill &&
      !S.paused?.[s] &&
      Object.keys(ACTIONS[S.target?.[s]]?.inp || {}).some((t) => n.has(t) && usingNow(s, t)),
  );
}),
  (pauseRow = ((t) =>
    function (n) {
      const s = t.apply(this, arguments);
      if (!s) return s;
      const e = stOut(n),
        a = consumersOf(n),
        i = [...new Set(a.flatMap((t) => Object.keys(ACTIONS[S.target?.[t]]?.inp || {}).filter((n) => e.has(n) && usingNow(t, n))))];
      return i.length
        ? s.replace(
            /Stations using your [^<]*:/,
            `Stations using your ${i
              .slice(0, 3)
              .map((t) => ITEMS[t]?.name.toLowerCase())
              .join(", ")}:`,
          )
        : s.replace(/Stations using your [^<]*:/, "Paused stations that use this:");
    })(pauseRow)),
  (viewSig = ((t) =>
    function () {
      if ("skill" !== UI.view) return t();
      const n = SKILL_STATIONS[UI.skill] || [];
      return t() + "|use" + n.map((t) => consumersOf(t).join(",")).join(";");
    })(viewSig)));
let QT_ALERT = !1;
qtTop = ((t) =>
  function () {
    return QT_ALERT ? -1 : t.apply(this, arguments);
  })(qtTop);
const qAlertOk = (...t) => {
  for (const n of t) {
    const t = qtFromText(n);
    if (t) return qUpgrade(t);
  }
  return !0;
};
((fanLegend = ((t) =>
  function (n) {
    if (!n || !/LEGENDARY|MASTERWORK/.test(n.kind || "") || qAlertOk(n.name)) {
      QT_ALERT = !0;
      try {
        return t.apply(this, arguments);
      } finally {
        QT_ALERT = !1;
      }
    }
  })(fanLegend)),
  (fanBanner = ((t) =>
    function (n, s, e) {
      if (!/craft!|drop!/.test(s || "") || qAlertOk(e)) {
        QT_ALERT = !0;
        try {
          return t.apply(this, arguments);
        } finally {
          QT_ALERT = !1;
        }
      }
    })(fanBanner)),
  (spPanel =
    (spPanel,
    function (t) {
      const n = STAR_LADDER[t],
        s = rankOf(t);
      if (!n || s < 1) return "";
      const e = ["", " II", " III", " IV", " V"],
        a = {},
        i = n.map((n, s) => ({ p: n, i: s, n: spName(t, n[0]) + (e[(a[n[0]] = (a[n[0]] || 0) + 1) - 1] || "") })).filter((t) => t.i <= s);
      return `<div class="panel sp-panel"><div class="sp-head"><b>★ ${SKILLS[t].name} star perks</b><small>${Math.min(s, n.length)}/${n.length}</small></div><div class="sp-list">${i.map(({ p: n, i: e, n: a }) => (e < s ? `<div class="sp-row got"><span class="sp-star">★${e + 1}</span><span class="sp-txt"><b>${a}</b><small>${spLabel(t, n)}</small></span><span class="sp-tick">✔</span></div>` : `<div class="sp-row next"><span class="sp-star">★${e + 1}</span><span class="sp-txt"><b>${a}</b><small>Unlocks when you ascend to ★${e + 1}</small></span><span class="sp-next">next</span></div>`)).join("")}</div></div>`;
    })));
try {
  ((UI.force = !0), render());
} catch (t) {}
((fanLegend = ((t) =>
  function (n) {
    if (n && /MASTERWORK/.test(n.kind || "")) {
      const t = /stats ×([\d.]+)/i.exec(n.sub || "");
      return fanBanner(
        n.icon,
        `Masterwork ${/CRAFT|REFORGE/.test(n.kind) ? "craft" : "drop"}!`,
        `${n.name}${t ? ` · stats ×${t[1]}` : ""}`,
      );
    }
    return t.apply(this, arguments);
  })(fanLegend)),
  (qItem = ((t) =>
    function (n, s) {
      const e = !ITEMS[`${n}__q${s}`] || !have(`${n}__q${s}`),
        a = t.apply(this, arguments);
      try {
        const t = "undefined" != typeof IN_DROP && IN_DROP,
          n = "undefined" != typeof PROV_ST && PROV_ST;
        1 === s &&
          e &&
          !OFF &&
          (t || n) &&
          setTimeout(() => {
            have(a) && fanBanner(itemIcon(a), n ? "Fine craft!" : "Fine drop!", `${ITEMS[a].name} · stats ×${QUAL[1].k}`);
          }, 450);
      } catch (t) {}
      return a;
    })(qItem)));
//# sourceURL=ext127.js
