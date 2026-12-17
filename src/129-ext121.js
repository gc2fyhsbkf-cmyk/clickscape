"use strict";
const QT_ORDER = [
    "bronze",
    "iron",
    "steel",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "dusksteel",
    "dragon",
    "primal",
    "void",
    "voidforged",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ],
  QT_IDX = Object.fromEntries(QT_ORDER.map((t, e) => [t, 10 === e ? 9 : e]));
function qtMetalOf(t) {
  const e = qBase(String(t)),
    n = [...QT_ORDER].sort((t, e) => e.length - t.length).find((t) => e.startsWith(t + "_"));
  return n ? QT_IDX[n] : null;
}
function qtTop() {
  let t = 0;
  try {
    for (const e of METALS) {
      const n = QT_IDX[e.id];
      null == n || e._lock || ("number" == typeof e.lvl && e.lvl > LV.smithing) || (n > t && (t = n));
    }
  } catch (t) {}
  return t;
}
const qtOutclassed = (t) => {
  const e = qtMetalOf(t);
  return null != e && e < qtTop();
};
qOdds = ((t) =>
  function (e, n, o) {
    const r = t.apply(this, arguments);
    return qtOutclassed(e) ? r : r.map((t) => 0.7 * t);
  })(qOdds);
try {
  ((COMBAT_Q[1] = 0.12), (COMBAT_Q[2] = 0.04), (COMBAT_Q[3] = 0.01), (COMBAT_Q[4] = 0.0015));
} catch (t) {}
const qtIdByName = {};
function qtFromText(t) {
  if ("string" != typeof t) return null;
  const e = t
    .replace(/<[^>]+>/g, "")
    .split(" · ")[0]
    .trim();
  if (qtIdByName[e]) return qtIdByName[e];
  for (const t in ITEMS) if (ITEMS[t].quality && ITEMS[t].name === e) return (qtIdByName[e] = t);
  return null;
}
const qtQuiet = (...t) => {
  for (const e of t) {
    const t = qtFromText(e);
    if (t) return qtOutclassed(t);
  }
  return !1;
};
try {
  fanLegend = ((t) =>
    function (e) {
      if (!(e && /LEGENDARY|MASTERWORK/.test(e.kind || "") && qtQuiet(e.name))) return t.apply(this, arguments);
    })(fanLegend);
} catch (t) {}
try {
  fanBanner = ((t) =>
    function (e, n, o) {
      if (!/craft!|drop!/.test(n || "") || !qtQuiet(o)) return t.apply(this, arguments);
    })(fanBanner);
} catch (t) {}
function qtRelock(t) {
  const e = S.equip?.[t];
  if (!e) return 0;
  let n = 0;
  for (const o of Object.keys(S.locked || {}))
    S.locked[o] &&
      have(o) &&
      ITEMS[o]?.slot === t &&
      (S.autoLock?.[o] || String(o).includes("__q")) &&
      ocWorse(o, e) &&
      (delete S.locked[o], S.autoLock && delete S.autoLock[o], n++);
  return n;
}
((ocWorse = function (t, e) {
  const n = ITEMS[t];
  if (!n?.slot || n.cosmetic || n.outfit || n.perk) return !1;
  const o = ITEMS[e || S.equip?.[n.slot]];
  if (!o) return !1;
  if (o.id === t) return !0;
  if (n.mult || o.mult) return (n.mult || 0) <= (o.mult || 0);
  const r = ocStyle(n);
  if (ocStyle(o) !== r) return !1;
  const a = qtMetalOf(t),
    i = qtMetalOf(o.id);
  return (null != a && null != i && a < i) || ocScore(t, r) <= ocScore(o.id, r) + 0.01;
}),
  (add = ((t) =>
    function (e, n) {
      const o = !S.bank?.[e] && !(e in (S.locked || {})),
        r = t.apply(this, arguments);
      return (o && S.locked?.[e] && ((S.autoLock ||= {})[e] = 1), r);
    })(add)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="lock"]');
      e?.dataset.id && S.autoLock && delete S.autoLock[e.dataset.id];
    },
    !0,
  ),
  (equip = ((t) =>
    function (e) {
      const n = ITEMS[e]?.slot,
        o = t.apply(this, arguments);
      if (n && S.equip[n] === e) {
        const t = qtRelock(n);
        t && toast(`🔓 Unlocked ${t} older piece${t > 1 ? "s" : ""} for that slot (no better than what you're wearing now).`, "", 3500);
      }
      return o;
    })(equip)));
let PROV_ST = null;
((doYield = ((t) =>
  function (e) {
    const n = PROV_ST;
    PROV_ST = e;
    try {
      return t.apply(this, arguments);
    } finally {
      PROV_ST = n;
    }
  })(doYield)),
  (add = ((t) =>
    function (e, n) {
      const o = ITEMS[e];
      if (o?.slot && !o.cosmetic && S?.lifetime && !(S.lifetime.got ||= {})[e]) {
        let t = "Other (a reward or trade)";
        try {
          "undefined" != typeof KILL_M && KILL_M
            ? (t = `Dropped by ${KILL_M.name}`)
            : PROV_ST && STATIONS[PROV_ST]
              ? (t = `Made at the ${STATIONS[PROV_ST].name}`)
              : "undefined" != typeof IN_DROP && IN_DROP && (t = "From a chest, box or bag you opened");
        } catch (t) {}
        ("undefined" != typeof OFF && OFF && (t += " (while you were away)"), (S.lifetime.got[e] = { from: t, t: Date.now() }));
      }
      return t.apply(this, arguments);
    })(add)),
  (openItemModal = ((t) =>
    function (e) {
      const n = t.apply(this, arguments);
      try {
        const t = S.lifetime.got?.[e],
          n = document.querySelector("#modal .item-modal");
        t &&
          n &&
          !n.querySelector(".prov") &&
          n
            .querySelector("h2")
            ?.insertAdjacentHTML(
              "afterend",
              `<p class="small muted prov">📍 First got: <b>${esc(t.from)}</b> · ${new Date(t.t).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>`,
            );
      } catch (t) {}
      return n;
    })(openItemModal)));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".ng-veil{position:fixed;inset:0;z-index:99999;background:rgba(10,8,5,.92);display:flex;align-items:center;justify-content:center;text-align:center;color:var(--text)}.ng-veil b{display:block;font-size:1.3rem;color:var(--orange);margin-bottom:6px}.ng-veil small{color:var(--muted)}"),
    document.head.appendChild(t));
}
((reqText = ((t) =>
  function (e) {
    const n = e && REQ_INFO.get(e);
    return n
      ? Object.entries(n.req || {})
          .filter(([t, e]) => SKILLS[t] && "number" == typeof e)
          .map(([t, e]) => `${n.star ? `★${n.star} ` : ""}${SKILLS[t].name} ${lvlOfE(t, e)}`)
          .join(", ")
      : t(e);
  })(reqText)),
  document.addEventListener(
    "click",
    (t) => {
      if (!t.target.closest('[data-act="wipe-yes"]')) return;
      (t.stopImmediatePropagation(), t.preventDefault());
      const n =
          ("function" == typeof totalLevel && totalLevel() > 150) ||
          SKILL_ORDER.some((t) => rankOf(t) > 0) ||
          ("function" == typeof tcount && tcount() > 0),
        o = document.createElement("div");
      ((o.className = "ng-veil"),
        (o.innerHTML = `<div><b>🌱 Starting a new game…</b><small id="ng-step">${n ? "Saving a backup of your old game" : "Clearing your old game"}</small><div class="ng-bar"><i id="ng-fill"></i></div></div>`),
        document.body.appendChild(o));
      const fill = (t) => {
          const e = document.getElementById("ng-fill");
          e && (e.style.width = t + "%");
        },
        step = (t) => {
          const e = document.getElementById("ng-step");
          e && (e.textContent = t);
        };
      requestAnimationFrame(() => {
        (fill(15),
          setTimeout(() => {
            if (n)
              try {
                backupNow("before starting a new game");
              } catch (t) {}
            (fill(70),
              step("Clearing your old game"),
              (SAVE_LOCK = !0),
              setTimeout(() => {
                try {
                  localStorage.removeItem(SAVE_KEY);
                } catch (t) {}
                (fill(100), step("Loading a fresh world…"), setTimeout(() => location.reload(), 120));
              }, 80));
          }, 60));
      });
    },
    !0,
  ));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".ng-bar{width:220px;height:8px;border-radius:5px;background:rgba(255,255,255,.12);margin:12px auto 0;overflow:hidden}.ng-bar i{display:block;height:100%;width:3%;background:linear-gradient(90deg,#c08a20,#ffd84a);transition:width .35s ease}"),
    document.head.appendChild(t));
}
function unwearCheck() {
  if (!S?.equip) return;
  const t = [];
  for (const e of ["head", "body", "legs", "shield", "weapon", "hands", "feet"]) {
    const n = S.equip[e],
      o = n && ITEMS[n];
    o?.req && !reqOk(o.req) && ((S.equip[e] = null), add(n, 1), t.push(o.name));
  }
  t.length &&
    (recalc(),
    setTimeout(() => toast(`🎒 Back in your bank (you need a higher star or level to wear them): ${t.join(", ")}`, "warn", 7e3), 1500));
}
load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on) || (applyStars(), unwearCheck());
    } catch (t) {}
    return e;
  })(load);
//# sourceURL=ext121.js
