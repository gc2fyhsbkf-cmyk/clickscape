"use strict";
const isSig = (e) => {
    const t = ITEMS[e];
    return !(!t?.slot || t.cosmetic) && (DROP_ONLY.has(e) || "dragon" === famOf(e)?.metal);
  },
  CURVE = {};
function curveOf(e) {
  if (CURVE[e]) return CURVE[e];
  const t = [];
  for (const n of MT_ORDER) {
    if ("dragon" === n) continue;
    const r = ITEMS[`${n}_${e[0]}`],
      o = r?.[e[1]];
    o > 0 && t.push([MT_LV[n], o]);
  }
  return (CURVE[e] = t);
}
function curveAt(e, t) {
  if (!e.length) return 1;
  if (t <= e[0][0]) return e[0][1];
  for (let n = 1; n < e.length; n++)
    if (t <= e[n][0]) {
      const [r, o] = e[n - 1],
        [l, s] = e[n];
      return o + ((s - o) * (t - r)) / (l - r);
    }
  const [n, r] = e[e.length - 2] || e[0],
    [o, l] = e[e.length - 1];
  return l * Math.pow(l / Math.max(1e-9, r), (t - o) / Math.max(1, o - n));
}
const sigBaseLv = (e) => famOf(e.id)?.lv ?? Math.max(1, ...Object.values(e.req || {}).filter((e) => "number" == typeof e));
function tierItem(e, t, n) {
  if (!t || !n) return e;
  const r = `${e}__t${t}`;
  if (ITEMS[r]) return r;
  const o = ITEMS[e];
  if (!o) return e;
  const l = sigBaseLv(o),
    a = curveOf(
      "tool" === o.cat
        ? ["rod" === o.slot ? "harpoon" : "mattock" === o.slot ? "mattock" : o.slot, "mult"]
        : "weapon" === o.slot
          ? ["scimitar", "atk"]
          : ["platebody", "def"],
    ),
    i = Math.max(1, curveAt(a, l + n) / Math.max(1e-9, curveAt(a, l))),
    c = JSON.parse(JSON.stringify(o));
  ((c.id = r), (c.name = `${o.name} ✴️${t}`), (c.tierOf = e), (c.tierV = t));
  for (const e of ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "mult"])
    "number" == typeof c[e] && c[e] > 0 && (c[e] = +(c[e] * i).toFixed("mult" === e ? 2 : 0));
  if (c.req) for (const e in c.req) "number" == typeof c.req[e] && (c.req[e] = Math.min(1999, c.req[e] + n));
  return (
    (c.value = Math.round((o.value || 1) * i * i)),
    (c.desc = `${o.desc ? o.desc + " " : ""}Tier-forged ✴️${t}: stats ×${i.toFixed(2)}.`),
    (ITEMS[r] = c),
    DROP_ONLY.add(r),
    r
  );
}
const tierBase = (e) => {
  const t = /^(.*)__t(\d+)(__q\d)?$/.exec(e);
  return t ? [t[1], +t[2]] : null;
};
function preTier(e) {
  if (!e) return;
  const t = /"([a-z0-9_]+?)__t(\d+)/g;
  let n;
  for (; (n = t.exec(e));)
    if (ITEMS[n[1]]) {
      const e = +n[2];
      tierItem(n[1], e, tierAdd(e));
    }
}
((load = ((e) =>
  function () {
    try {
      preTier(localStorage.getItem(SAVE_KEY));
    } catch (e) {}
    return e.apply(this, arguments);
  })(load)),
  (giveKit = function () {
    return ((S.kitGear = []), { items: {}, coins: 0 });
  }),
  RUN_UNLOCKS.push(
    [9, "reroll2", "🎲 A second free boon reroll every ascension"],
    [10, "tdmile", "✴️ Transcendence: reset everything for an edict and higher level caps"],
  ),
  (rollBoons = ((e) =>
    function () {
      (e(), runOpen("reroll2") && (S.boonReroll = 2));
    })(rollBoons)),
  (LADDERS.herb = {}));
try {
  for (const e of CROPS)
    if (e.herb && !e.livestock) {
      const t = e.cropItem || e.id;
      ITEMS[t] && null != e.lvl && (LADDERS.herb[t] = e.lvl);
    }
} catch (e) {}
LADDER_ORDER.herb = Object.keys(LADDERS.herb).sort((e, t) => LADDERS.herb[e] - LADDERS.herb[t]);
const herbFor = (e) => {
  let t = null;
  for (const n of LADDER_ORDER.herb) LADDERS.herb[n] <= e && (t = n);
  return t || LADDER_ORDER.herb[0];
};
(!(function () {
  for (const e of MONSTERS) {
    if (NO_TOUCH(e) || !e.d0?.length || e.lvl < 5) continue;
    if (e.d0.some((e) => null != LADDERS.herb[e[0]])) continue;
    const t = herbFor(Math.min(110, Math.max(1, 0.6 * e.lvl)));
    t &&
      (e.d0.push([t, e.boss ? 1 / 6 : 1 / 14, e.boss ? 2 : 1, e.boss ? 4 : 2]),
      (SOURCES[t] ||= []).length < 12 && SOURCES[t].push(`${e.name} (1/${e.boss ? 6 : 14})`),
      (e.tierV = -1));
  }
})(),
  (SALV.find((e) => "sv_fibre" === e.id).take = (e) => "log" === e.cat || "flax" === e.id),
  (SALV.find((e) => "sv_fibre" === e.id).what = "spare logs and flax"));
const plantJob = {
  id: "sv_plant",
  name: "Shred plant matter",
  lvl: 10,
  hp: 5,
  comp: herbFor(1),
  icon: herbFor(1),
  what: "spare seeds and crops you grew or looted (never herbs or shop seeds)",
  take: (e) => (/_seed$/.test(e.id) || "seed" === e.kind || "farm" === e.cat) && null == LADDERS.herb[e.id] && !SHOPPED.has(e.id),
  herbOut: (e) => {
    const t = LADDER_ORDER.herb.filter((e) => LADDERS.herb[e] <= (LV.farming || 1)),
      n = t.length ? t : LADDER_ORDER.herb.slice(0, 1),
      r = n.map((e) => 1 + LADDERS.herb[e]),
      o = r.reduce((e, t) => e + t, 0),
      l = {};
    e = Math.max(1, Math.round(e / 3));
    const s = Math.min(e, 300),
      a = e / s;
    for (let e = 0; e < s; e++) {
      let e = Math.random() * o,
        t = 0;
      for (; (e -= r[t]) > 0 && t < n.length - 1;) t++;
      l[n[t]] = (l[n[t]] || 0) + a;
    }
    for (const e in l) add(e, Math.max(1, Math.round(l[e])));
  },
};
(SALV.push(plantJob),
  (ACTIONS.sv_plant = {
    id: "sv_plant",
    st: "dig",
    name: plantJob.name,
    lvl: plantJob.lvl,
    xp: 12,
    hp: plantJob.hp,
    out: { [plantJob.comp]: 1 },
    icon: plantJob.icon,
    salv: plantJob,
  }),
  STATION_ACTIONS.dig.splice(2, 0, ACTIONS.sv_plant));
const effLvl = (e) => Math.round(e.lvl * (e.scale || 1));
function boot85() {
  boot84();
  for (const e of MONSTERS) e.tierV = -1;
  (applyBossScale(), (UI.force = !0), render());
}
((viewCombat = ((e) =>
  function () {
    let t = e();
    return tcount()
      ? t.replace(/(data-act="mon" data-id="([a-z0-9_]+)">[\s\S]*?)level-(\d+)( <span class="mtier">✴️\d+<\/span>)?/g, (e, t, n, r, o) => {
          const l = MONSTER_BY_ID[n];
          return l?.tierV ? `${t}level-${r} → <b>${effLvl(l)}</b> <span class="mtier">✴️${l.tierV}</span>` : e;
        })
      : t;
  })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (openMonsterInfo = ((e) =>
    function (t) {
      e(t);
      const n = MONSTER_BY_ID[t];
      if (!n?.tierV) return;
      const r = document.querySelector("#modal .mon-info .mi-head p");
      r && (r.innerHTML = r.innerHTML.replace(/Level (\d+)/, (e, t) => `Level ${t} → <b>${effLvl(n)}</b> (✴️ tier ${n.tierV})`));
    })(openMonsterInfo)),
  (flushFeed = function () {
    feedFlushT = null;
    for (const e of ["lvlup", "rare"]) {
      const t = FEED_BUF[e];
      if (!t.length) continue;
      FEED_BUF[e] = [];
      const n = new Map();
      for (const e of t) {
        const t = String(e),
          r = +(/<b>([\d,]+) × /.exec(t)?.[1] || "1").replace(/,/g, ""),
          o = t.replace(/<b>[\d,]+ × /, "<b>"),
          l = n.get(o) || { html: o, n: 0, q: 0, last: t };
        (l.n++, (l.q += r), (l.last = t), n.set(o, l));
      }
      const r = [...n.values()].sort((e, t) => t.q - e.q),
        l = ((t) => ("lvlup" === e ? t.last : t.q > 1 ? t.html.replace(/<\/b>/, ` ×${fmt(t.q)}</b>`) : t.html))(r[0]),
        s = r
          .slice(1, 4)
          .map((e) => {
            const t = /<b>([^<]+)<\/b>/.exec(e.html)?.[1] || "";
            return t ? `${t}${e.q > 1 ? " ×" + fmt(e.q) : ""}` : "";
          })
          .filter(Boolean),
        a = r.length - 1 - s.length;
      toastRaw(
        s.length ? `${l} <small class="muted">· ${s.join(" · ")}${a > 0 ? ` +${a} more` : ""}</small>` : l,
        e,
        r.length > 1 || r[0].n > 1 ? 4500 : 3500,
      );
    }
  }));
//# sourceURL=ext85.js
