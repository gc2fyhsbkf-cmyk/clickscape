const TH_STALLS = [
    ["metal", "Metals stall", "⚒️", ["furnace", "anvil"], (id) => !/^gt_|_dfward$|^hx_/.test(id)],
    ["pelt", "Pelt stall", "🦊", ["hunt"], () => !0],
    ["produce", "Produce stall", "🍞", ["fish", "range"], (id) => !/burnt/.test(id)],
    ["magic", "Magic stall", "🔮", ["runealtar", "fire"], () => !0],
    ["farm", "Farmer's stall", "🌾", ["pasture", "field", "#seeds"], (id) => /seed/.test(id) || !/herb/.test(id)],
    ["lumber", "Lumber stall", "🪵", ["forest", "sawmill", "fletch"], (id) => /(_logs|_plank|^arrow_shaft|_arrow)$/.test(id)],
    ["potion", "Pharmacist", "⚗️", ["herb", "#herbs"], () => !0],
  ],
  TH_BOX = {
    farm: [56.09, 22.44, 10.15, 17.7],
    magic: [36.5, 22.77, 10.43, 19.17],
    produce: [76.94, 32.69, 12.97, 16.91],
    pelt: [16.77, 32.24, 10.99, 19.84],
    potion: [9.86, 46.34, 14.09, 25.82],
    lumber: [66.94, 49.15, 16.07, 29.76],
    metal: [27.06, 57.61, 18.04, 32.58],
  },
  TH_OLD = (STATION_ACTIONS.thieve || []).filter((a) => a && a.thieve && !a.retired);
for (const a of TH_OLD) a._thOld = 1;
for (const [k, name, emo] of TH_STALLS)
  act3({
    id: `th_${k}`,
    st: "thieve",
    name: name,
    lvl: 1,
    xp: 1,
    hp: 3,
    icon: emo,
    out: {},
    thieve: { loot: [] },
    thStall: k,
    _s: 0,
    _s0: 0,
    _L: 1,
    _E: 1,
  });
const thStallActs = () => TH_STALLS.map(([k]) => ACTIONS[`th_${k}`]),
  thHide = (fn) =>
    function () {
      const xs = thStallActs(),
        was = xs.map((a) => a.retired);
      xs.forEach((a) => (a.retired = !0));
      try {
        return fn.apply(this, arguments);
      } finally {
        xs.forEach((a, i) => (a.retired = was[i]));
      }
    };
for (const fn of ["spBuild", "ladBuild", "fillBuild", "xpcBuild", "spCalib", "tdLayout"])
  if ("function" == typeof globalThis[fn])
    try {
      eval(`${fn} = thHide(${fn})`);
    } catch (e) {}
function thRep() {
  let rk = 0;
  try {
    rk = rankOf("thieving");
  } catch (e) {}
  const lv = LV.thieving || 1;
  let best = null;
  for (const a of TH_OLD) {
    const s = a._s0 ?? a._s ?? 0;
    a.retired ||
      profIsVar(a) ||
      s > rk ||
      !(a.lvl <= lv) ||
      a.lvl >= 9999 ||
      ((!best || s > (best._s0 ?? best._s ?? 0) || (s === (best._s0 ?? best._s ?? 0) && a.lvl > best.lvl)) && (best = a));
  }
  return best || ACTIONS.t_man || TH_OLD[0];
}
function thSync() {
  const R = thRep();
  if (R) {
    for (const a of thStallActs()) {
      ((a.lvl = R.lvl),
        (a.hp = R.hp),
        (a.xp = R.xp),
        (a._s = R._s),
        (a._s0 = R._s0),
        (a._L = R._L),
        (a._k = R._k),
        (a.thieve.coins = null),
        (a.thieve.clue = R.thieve.clue),
        (a._rep = R.id),
        (a.retired = !1),
        (a._lock = !1));
      try {
        const C = thChances(a);
        a.icon = C.length ? C[C.length - 1].id : thPool(a.thStall)[0]?.id || a.icon;
      } catch (e) {}
    }
    S?.target && ACTIONS[S.target.thieve]?._thOld && (S.target.thieve = "th_metal");
  }
}
const TH_SRC = {};
function thSrc() {
  if (!TH_SRC._done) {
    for (const a of Object.values(ACTIONS)) {
      if (!a || a.retired || a.star || a.crate || a.hx || profIsVar(a) || !(a.hp > 0) || a.thStall || a._thOld) continue;
      const s = Math.max(a._s0 ?? 0, a._s ?? 0),
        L = Math.min(99, a._L ?? (a.lvl < 9999 ? a.lvl : 99));
      for (const id of Object.keys(a.out || {})) {
        const c = TH_SRC[id];
        (!c || s < c[0] || (s === c[0] && L < c[1])) && (TH_SRC[id] = [s, L, a.st, a.hp / Math.max(1, a.out[id])]);
      }
      if (("field" === a.st || "pasture" === a.st) && a.inp)
        for (const id of Object.keys(a.inp)) /seed/.test(id) && !TH_SRC[id] && (TH_SRC[id] = [s, L, "#seeds", a.hp]);
    }
    for (let pass = 0; pass < 3; pass++)
      for (const a of Object.values(ACTIONS)) {
        if (!a || a.retired || a.star || a.crate || a.hx || profIsVar(a) || !(a.hp > 0) || a.thStall || a._thOld || !a.inp) continue;
        const si = Math.max(0, ...Object.keys(a.inp).map((i) => TH_SRC[i]?.[0] ?? 0));
        for (const id of Object.keys(a.out || {})) {
          const c = TH_SRC[id];
          c && si > c[0] && ((c[0] = si), (c[1] = 99));
        }
      }
    TH_SRC._done = 1;
  }
}
const TH_POOL = {};
function thPool(k) {
  if (TH_POOL[k]) return TH_POOL[k];
  thSrc();
  const [, , , sts, ok] = TH_STALLS.find((x) => x[0] === k),
    out = [];
  for (const id in TH_SRC) {
    if ("_done" === id || !ITEMS[id] || !(ITEMS[id].value > 0) || ITEMS[id].untradeable) continue;
    const [s, L, st, hp] = TH_SRC[id],
      isHerb = "field" === st && /herb/.test(id) && !/seed/.test(id);
    (sts.includes(st) || (sts.includes("#herbs") && isHerb) || (sts.includes("#seeds") && "#seeds" === st)) &&
      ok(id) &&
      out.push({ id: id, s: s, L: L, hp: hp });
  }
  out.sort((x, y) => x.s - y.s || x.L - y.L);
  const base = {};
  for (const e of out) (base[e.s] ||= []).push(e.L);
  for (const e of out) {
    const b = base[e.s][Math.min(1, base[e.s].length - 1)];
    e.need = Math.max(0, Math.ceil((e.L - b) / 2));
  }
  return (TH_POOL[k] = out);
}
const thOpen = (k, P, rk) => thPool(k).filter((e) => e.s <= rk && e.need <= P);
function thBudget(R) {
  let v = 0;
  for (const [id, p, lo, hi] of R?.thieve?.loot || []) {
    const per = "gemtable" === id ? 60 : "seedtable" === id ? 8 : ((ITEMS[id]?.value || 0) * ((lo || 1) + (hi || lo || 1))) / 2;
    v += Math.min(1, p) * per;
  }
  return Math.max(4, v) * (M.luck || 1);
}
function thChances(a) {
  let rk = 0;
  try {
    rk = rankOf("thieving");
  } catch (e) {}
  const list = thOpen(a.thStall, profLvl(a), rk);
  if (!list.length) return [];
  const w = list.map((e) => Math.pow(2, e.s) * (1 + e.L / 40)),
    W = w.reduce((x, y) => x + y, 0),
    rh = a.hp || 1;
  return list.map((e, i) => ({ ...e, pick: w[i] / W, per: Math.min(1, (TH_MAKE * rh) / (e.hp || rh)) }));
}
const TH_SACK = { farm: [3, 6] },
  TH_MAKE = 0.25,
  TH_COFFER = { chance: 0.1, mult: 5 },
  TH_WEALTH = { farm: 0.6, lumber: 0.7, pelt: 0.8, produce: 0.8, potion: 1, magic: 1.2, metal: 1.5 };
function thTierCoins() {
  let rk = 0;
  try {
    rk = rankOf("thieving");
  } catch (e) {}
  const lv = LV.thieving || 1;
  let best = null;
  for (const a of TH_OLD) {
    const s = a._s0 ?? a._s ?? 0;
    !a.thieve?.coins ||
      profIsVar(a) ||
      s > rk ||
      !(a.lvl <= lv) ||
      a.lvl >= 9999 ||
      ((!best || s > (best._s0 ?? best._s ?? 0) || (s === (best._s0 ?? best._s ?? 0) && a.lvl > best.lvl)) && (best = a));
  }
  const c = best?.thieve.coins || [2, 9];
  return (c[0] + c[1]) / 2;
}
const thCofferAvg = (a) => TH_COFFER.mult * thTierCoins() * (TH_WEALTH[a.thStall] || 1);
((thieveYield = ((o) =>
  function (st, t, n, s) {
    if ((t?._thOld && (thSync(), (t = ACTIONS[S.target.thieve] || ACTIONS.th_metal)), !t?.thStall)) return o.apply(this, arguments);
    thSync();
    const r = o.call(this, st, t, n, s);
    try {
      const ok = Math.max(0, n - (LAST_FAIL || 0));
      if (!ok) return r;
      const C = thChances(t);
      if (!C.length) return r;
      const yld = profPerks(profLvl(t)).yld,
        rogue = M.rogue >= 5 ? 2 : 1 + 0.15 * (M.rogue || 0),
        tries = Math.min(ok, 400),
        scale = ok / tries,
        got = {};
      for (let i = 0; i < tries; i++) {
        let x = Math.random(),
          e = C[C.length - 1];
        for (const c of C)
          if ((x -= c.pick) <= 0) {
            e = c;
            break;
          }
        const sack = TH_SACK[t.thStall],
          q = Math.random() < e.per ? (sack ? sack[0] + Math.floor(Math.random() * (sack[1] - sack[0] + 1)) : 1) : 0;
        q > 0 && (got[e.id] = (got[e.id] || 0) + q * (1 + Math.floor(yld) + (Math.random() < yld % 1 ? 1 : 0)));
      }
      for (const id in got) {
        const q = Math.max(1, Math.round(got[id] * scale * rogue));
        (add(id, q), (LAST_LOOT = ITEMS[id].name));
      }
      const hits = rollCount(ok, TH_COFFER.chance);
      if (hits > 0) {
        const c = Math.round(hits * thCofferAvg(t) * (0.5 + Math.random()) * rogue);
        c > 0 && (gainCoins(c), (LAST_LOOT = "🪙" + fmt(c)));
      }
    } catch (e) {
      console.warn("thieve", e);
    }
    return r;
  })(thieveYield)),
  (recalc = ((o) =>
    function () {
      try {
        thSync();
      } catch (e) {}
      const r = o.apply(this, arguments);
      try {
        thSync();
      } catch (e) {}
      return r;
    })(recalc)),
  (ROOMS.thieving = {
    bg: "art/f/thieve/bg.webp",
    desc: "Lift goods from the market stalls. Practice a stall to pinch bigger things.",
    spots: TH_STALLS.map(([k, name, emo]) => {
      const b = TH_BOX[k];
      return ["thieve", +(b[0] + b[2] / 2).toFixed(1), +(b[1] + 0.72 * b[3]).toFixed(1), `${emo} ${name}`, 0, "s_" + k];
    }),
    layers: (st, cur) => {
      const out = Object.entries(TH_BOX)
          .sort((x, y) => x[1][1] + x[1][3] - (y[1][1] + y[1][3]))
          .map(([k, b]) => ({ f: [`art/f/thieve/stall_${k}.webp`], box: b })),
        k = cur?.thStall;
      if (k) {
        const b = TH_BOX[k],
          h = 0.72 * b[3],
          w = (h * (739 / 560)) / 2;
        out.push({ f: ["art/f/thieve/thief1p.webp", "art/f/thieve/thief2c.webp"], box: [b[0] - 0.7 * w, b[1] + b[3] - h, w, h] });
      }
      return out;
    },
  }));
for (const [k] of TH_STALLS) ROOM_FILT["s_" + k] = (a) => a?.thStall === k;
((ROOM_OF.thieve = "thieving"),
  (FIELD.thieve = {
    bg: ROOMS.thieving.bg,
    room: "thieving",
    ratio: 2,
    raw: 1,
    art: {},
    slots: [],
    layers: [["", () => !0]],
    actor: null,
    desc: ROOMS.thieving.desc,
    icon: "🦹",
    verb: "Steal",
    noun: "stall",
  }),
  (roomList = ((o) =>
    function (st) {
      if ("thieve" !== st) return o.apply(this, arguments);
      thSync();
      const k = (UI.roomF || "").replace(/^s_/, "") || ACTIONS[S.target?.thieve]?.thStall || "metal",
        a = ACTIONS["th_" + k],
        [, name, emo] = TH_STALLS.find((x) => x[0] === k);
      let rk = 0;
      try {
        rk = rankOf("thieving");
      } catch (e) {}
      const P = profLvl(a),
        [, f] = profProgress(a),
        M2 = profMax(a),
        open = thChances(a)
          .map(
            (e) =>
              `<div class="th-row">${itemIcon(e.id)}<span>${ITEMS[e.id].name}<small>★${e.s}</small></span><b>${(e.pick * e.per * 100).toFixed(e.pick * e.per < 0.1 ? 2 : 0)}%</b></div>`,
          )
          .join(""),
        next = thPool(k)
          .filter((e) => !(e.s <= rk && e.need <= P))
          .filter((e) => e.s <= rk + 1)
          .slice(0, 6)
          .map(
            (e) =>
              `<div class="th-row locked">${itemIcon(e.id)}<span>${ITEMS[e.id].name}</span><b>${e.s > rk ? `★${e.s}` : `P${e.need}`}</b></div>`,
          )
          .join(""),
        on = S.target?.thieve === a.id;
      return `<h2>${emo} ${name}</h2>\n  <div class="pf-box"><span class="pf-lv">Proficiency <b>${P}</b>/${M2}</span><span class="pf-bar"><i style="width:${(100 * f).toFixed(1)}%"></i></span><small class="pf-perks">Each 2 proficiency lets you lift harder-to-make goods. ${profTip(a).txt}</small></div>\n  <p class="small muted">Steals at your best tier's speed and XP. Each successful steal lifts one of these (chance shown), and 10% of the time also dips the coffer for about 🪙${fmt(Math.round(thCofferAvg(a)))}.</p>\n  <div class="th-list">${open || '<p class="muted small">Nothing you can lift here yet.</p>'}</div>\n  ${next ? `<h4>Next</h4><div class="th-list">${next}</div>` : ""}\n  <button class="btn big ${on ? "on" : ""}" ${on ? "disabled" : `data-act="room-set" data-st="thieve" data-id="${a.id}"`}>${on ? "🦹 Stealing here" : "🦹 Steal here"}</button>`;
    })(roomList)),
  (fieldStock = ((o) =>
    function (st) {
      const cur = ACTIONS[S.target?.[st]];
      if ("thieve" !== st || !cur?.thStall) return o.apply(this, arguments);
      const ids = thChances(cur)
        .map((e) => e.id)
        .reverse()
        .slice(0, 14);
      return `<div class="fres panel"><h3>💰 ${cur.name}</h3><div class="fr-list">${ids.map((id) => `<button class="fr-row" data-act="item" data-id="${id}">${itemIcon(id)}<span>${ITEMS[id].name}</span><b data-count="${id}">${fmt(have(id))}</b></button>`).join("") || '<small class="muted">Nothing yet</small>'}</div></div>`;
    })(fieldStock)));
try {
  thSync();
} catch (e) {}
setTimeout(() => {
  try {
    (thSync(), (UI.force = !0));
  } catch (e) {}
}, 0);
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.th-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px;margin:6px 0}\n.th-row{display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:6px;background:rgba(0,0,0,.25)}\n.th-row span{flex:1;font-size:.82rem}.th-row small{color:var(--muted);margin-left:4px}.th-row b{font-size:.78rem;color:#ffd86a}\n.th-row.locked{opacity:.5}.th-row.locked b{color:#9fd0ff}"),
    document.head.appendChild(s));
}
//# sourceURL=thieve.js
