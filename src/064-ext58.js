"use strict";
const MADE = new Set();
for (const t of Object.values(ACTIONS)) for (const e in t.out || {}) MADE.add(e);
const SHOPPED = new Set();
for (const t of Object.values(SHOP)) for (const e of t) SHOPPED.add(e?.id || e?.[0]);
!(function () {
  for (const t of MONSTERS)
    for (const e of t.drops || []) {
      const n = ITEMS[e[0]];
      if (!n || "tool" !== n.cat || !n.mult || e[1] >= 1) continue;
      if (!MADE.has(e[0]) && !SHOPPED.has(e[0])) {
        e[1] /= 2;
        continue;
      }
      let o = Math.min(1 / 40, 90 / Math.max(1, n.value || 1)) * (t.boss ? 2 : 1);
      for (const e of t.drops) {
        const t = ITEMS[e[0]];
        t && "tool" !== t.cat && (t.value || 0) > (n.value || 0) && e[1] < 1 && (o = Math.max(o, Math.min(1 / 40, 1.25 * e[1])));
      }
      o > e[1] && (e[1] = o);
    }
})();
const DROP_ONLY = new Set(Object.keys(ITEMS).filter((t) => !t.includes("__q") && qCapable(t) && !MADE.has(t) && !SHOPPED.has(t))),
  isDropOnly = (t) => DROP_ONLY.has(qBase(t)),
  DROP_Q = [0, 0.06, 0.015, 0.003, 5e-4],
  DSIG = {
    melee: ["Rend", 0.12, 0.6, "strike again"],
    ranged: ["Volley", 0.15, 0.5, "loose a second shot"],
    magic: ["Surge", 0.1, 0.8, "cast again"],
  },
  sigOf = (t) => {
    const e = ITEMS[t];
    return e && "weapon" === e.slot && isDropOnly(t) ? DSIG[e.wclass || "melee"] || DSIG.melee : null;
  };
let IN_DROP = 0,
  IN_RARE = !1;
const dropCtx = (t) => {
  return (
    (e = t),
    function () {
      IN_DROP++;
      try {
        return e.apply(this, arguments);
      } finally {
        IN_DROP--;
      }
    }
  );
  var e;
};
function maybeQ(t, e) {
  if (1 !== e || !DROP_ONLY.has(t)) return t;
  const n = Math.min(2, Math.sqrt(M.luck || 1)),
    o = rollQ(DROP_Q.map((t) => t * n));
  if (!o) return t;
  const a = qItem(t, o),
    r = QUAL[o];
  return (
    OFF
      ? OFFLOG.push(`◆ ${ITEMS[a].name} dropped with ${r.n} quality!`)
      : ("undefined" != typeof CHEST_DEFER && CHEST_DEFER ? (t) => t() : (t) => setTimeout(t, 400))(() => {
          o >= 3 && "function" == typeof fanLegend
            ? fanLegend({
                kind: (o >= 4 ? "🔶 LEGENDARY" : "🟣 MASTERWORK") + " DROP",
                icon: itemIcon(a),
                name: ITEMS[a].name,
                sub: `Dropped with quality · stats ×${r.k}`,
              })
            : "function" == typeof fanBanner && fanBanner(itemIcon(a), `${r.n} drop!`, `${ITEMS[a].name} · stats ×${r.k}`);
        }),
    a
  );
}
((killMonster = dropCtx(killMonster)),
  "function" == typeof chestModal && (chestModal = dropCtx(chestModal)),
  "function" == typeof rollCasket && (rollCasket = dropCtx(rollCasket)),
  (openItem = dropCtx(openItem)),
  (rareGet = ((t) =>
    function (e, n, o) {
      if (!IN_DROP) return t.apply(this, arguments);
      IN_RARE = !0;
      try {
        return t(maybeQ(e, n), n, o);
      } finally {
        IN_RARE = !1;
      }
    })(rareGet)),
  (add = ((t) =>
    function (e, n = 1) {
      if (IN_DROP && !IN_RARE && 1 === n && DROP_ONLY.has(e)) {
        const n = maybeQ(e, 1);
        if (n !== e) {
          IN_RARE = !0;
          try {
            return t(n, 1);
          } finally {
            IN_RARE = !1;
          }
        }
      }
      return t.apply(this, arguments);
    })(add)));
let DSIG_ON = !1;
function requalify() {
  for (const t in ITEMS) {
    const e = ITEMS[t];
    if (!e.quality || !e.base || !ITEMS[e.base]) continue;
    const n = ITEMS[e.base],
      o = QUAL[e.quality];
    for (const t of Q_STATS) "number" == typeof n[t] && n[t] > 0 && (e[t] = Math.round(n[t] * o.k * 10) / 10);
  }
}
function preQuality(t) {
  if (!t) return;
  const e = /"([a-z0-9_]+?)__q([1-4])"/g;
  let n;
  for (; (n = e.exec(t));) ITEMS[n[1]] && qItem(n[1], +n[2]);
}
function recoverQuality() {}
function boot58() {
  boot57();
  try {
    (ensureQuality(), recoverQuality());
  } catch (t) {
    console.warn(t);
  }
  (requalify(), recalc(), (UI.force = !0), render());
}
((playerAttack = ((t) =>
  function (e, n = 1, o = 1, a) {
    const r = S.combat.mon;
    let l = t.apply(this, arguments);
    const i = !DSIG_ON && sigOf(S.equip.weapon);
    if (i && S.combat.mhp > 0 && S.combat.mon === r && Math.random() < i[1]) {
      DSIG_ON = !0;
      try {
        l += t(e, n * i[2], o, !0) || 0;
      } finally {
        DSIG_ON = !1;
      }
      if (!OFF)
        try {
          floaterOn("#mstage", `${i[0]}!`, "good");
        } catch (t) {}
    }
    return l;
  })(playerAttack)),
  (openItemModal = ((t) =>
    function (e) {
      if ((t.apply(this, arguments), !isDropOnly(e))) return;
      const n = $("#modal .item-modal");
      if (!n) return;
      const o = [...n.querySelectorAll("p")].find((t) => /Plain quality/.test(t.textContent));
      o && (o.textContent = "◇ Plain quality. This can't be crafted, but it can drop as Fine, Superior, Masterwork or Legendary.");
      const a = sigOf(e);
      n.insertAdjacentHTML(
        "beforeend",
        `<p class="small sig-line">🏅 <b>Drop-only</b>${a ? ` · Signature <b>${a[0]}</b>: ${Math.round(100 * a[1])}% chance to ${a[3]} for ${Math.round(100 * a[2])}% damage` : " · can drop with quality"}</p>`,
      );
    })(openItemModal)),
  [null, 1.05, 1.1, 1.15, 1.2].forEach((t, e) => {
    t && QUAL[e] && (QUAL[e].k = t);
  }),
  requalify(),
  (load = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        requalify();
      } catch (t) {}
      return e;
    })(load)),
  (openItemModal = ((t) =>
    function (e) {
      (t.apply(this, arguments),
        ITEMS[e]?.quality &&
          $("#modal .item-modal")?.insertAdjacentHTML(
            "beforeend",
            '<p class="small muted">Quality lifts an item close to the next metal tier, but never past it.</p>',
          ));
    })(openItemModal)),
  (load = ((t) =>
    function () {
      try {
        preQuality(localStorage.getItem(SAVE_KEY));
      } catch (t) {}
      return t.apply(this, arguments);
    })(load)));
//# sourceURL=ext58.js
