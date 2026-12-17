{
  const NEW = [
    ["fishm", "Fishmonger", "🐟", ["fish", "range"], (id) => !/burnt/.test(id)],
    ["rope", "Ropewalk", "🪢", ["craft", "sawmill"], (id) => /rope|cloth|linen|wool|leather|_plank$|hide|bolt|thread/.test(id)],
    ["spice", "Spice trader", "🌶️", ["herb", "#herbs", "#seeds"], () => !0],
    [
      "smug",
      "Smuggler's crates",
      "📦",
      ["furnace", "anvil", "runealtar", "herb", "craft"],
      (id) => !/^gt_|_dfward$|^hx_/.test(id) && (ITEMS[id]?.value || 0) >= 20,
    ],
    [
      "jewel",
      "Jeweller",
      "💍",
      ["craft", "runealtar"],
      (id) => /ring|amulet|necklace|bracelet|gem|sapphire|emerald|ruby|diamond|pendant|tiara/.test(id),
    ],
    ["goldsm", "Goldsmith", "🪙", ["furnace", "anvil"], (id) => !/^gt_|_dfward$|^hx_/.test(id) && !/^bronze_|^rm_bronze_/.test(id)],
    ["apoth", "Apothecary", "⚗️", ["herb", "fire"], () => !0],
    ["noble", "Noble's purse", "👛", [], () => !1],
  ];
  for (const s of NEW) TH_STALLS.some((x) => x[0] === s[0]) || TH_STALLS.push(s);
  const UNL = {
      produce: 1,
      farm: 6,
      lumber: 12,
      pelt: 20,
      metal: 28,
      fishm: 30,
      potion: 36,
      rope: 42,
      spice: 48,
      smug: 56,
      jewel: 60,
      magic: 66,
      goldsm: 72,
      apoth: 78,
      noble: 84,
    },
    MKT = {
      square: {
        name: "Market Square",
        lvl: 1,
        min: 0,
        max: 62,
        bg: "art/f/thieve/bg.webp",
        stalls: { pelt: "A", produce: "D", farm: "E", metal: "F", lumber: "G2" },
      },
      harbour: {
        name: "Harbour",
        lvl: 30,
        min: 35,
        max: 84,
        bg: "art/f/thieve/bg_harbour.webp",
        stalls: { rope: "A", fishm: "D", potion: "E", smug: "F", spice: "G" },
      },
      rich: {
        name: "Rich Quarter",
        lvl: 60,
        min: 63,
        max: 99,
        bg: "art/f/thieve/bg_rich.webp",
        stalls: { jewel: "A", magic: "D", goldsm: "E", noble: "F", apoth: "G" },
      },
    };
  for (const M2 of Object.values(MKT)) ((M2.plot = M2.stalls), (M2.stalls = Object.keys(M2.plot)));
  const PLOT = { A: [23, 50, 15], D: [83, 53, 15], E: [17.5, 75, 18], F: [34, 96, 21], G: [63, 93, 19], G2: [57, 88, 18] },
    SZ = {
      produce: [440, 287],
      farm: [440, 384],
      lumber: [440, 408],
      pelt: [440, 398],
      metal: [440, 398],
      potion: [440, 403],
      magic: [440, 405],
      fishm: [440, 410],
      rope: [440, 414],
      spice: [440, 420],
      smug: [440, 381],
      jewel: [412, 440],
      goldsm: [401, 440],
      apoth: [401, 440],
      noble: [400, 440],
    };
  for (const M2 of Object.values(MKT))
    for (const k of M2.stalls) {
      const [cx, by, w0] = PLOT[M2.plot[k]],
        [iw, ih] = SZ[k],
        w = w0 * ("produce" === k ? 1.15 : ih > iw ? 0.85 : 1),
        h = w * (ih / iw) * 2;
      TH_BOX[k] = [+(cx - w / 2).toFixed(2), +(by - h).toFixed(2), +w.toFixed(2), +h.toFixed(2)];
    }
  const mktOf = (k) => Object.keys(MKT).find((m) => MKT[m].stalls.includes((k || "").replace(/^n_/, ""))) || "square";
  Object.assign(TH_WEALTH, { fishm: 1.3, rope: 1.2, spice: 1.6, smug: 2.2, jewel: 3, goldsm: 3.5, apoth: 2.5, noble: 7 });
  for (const [k, name, emo] of NEW)
    ACTIONS[`th_${k}`] ||
      act3({
        id: `th_${k}`,
        st: "thieve",
        name: name,
        lvl: UNL[k],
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
  const NIGHT = {
      square: { lvl: 40, L: { produce: 40, farm: 43, lumber: 46, pelt: 50, metal: 54 } },
      harbour: { lvl: 70, L: { fishm: 70, potion: 72, rope: 75, spice: 78, smug: 81 } },
      rich: { lvl: 90, L: { jewel: 90, magic: 92, goldsm: 94, apoth: 96, noble: 98 } },
    },
    isN = (k) => /^n_/.test(k || ""),
    dayK = (k) => (k || "").replace(/^n_/, "");
  for (const N of Object.values(NIGHT))
    for (const [k, L] of Object.entries(N.L)) {
      const d = TH_STALLS.find((x) => x[0] === k);
      if (!d) continue;
      const nk = "n_" + k;
      (TH_STALLS.some((x) => x[0] === nk) || TH_STALLS.push([nk, d[1], d[2], d[3], d[4]]),
        (UNL[nk] = L),
        (TH_WEALTH[nk] = 1.5 * (TH_WEALTH[k] || 1)),
        (TH_BOX[nk] = TH_BOX[k]),
        ACTIONS[`th_${nk}`] ||
          act3({
            id: `th_${nk}`,
            st: "thieve",
            name: `${d[1]} (night)`,
            lvl: L,
            xp: 1,
            hp: 3,
            icon: d[2],
            out: {},
            thieve: { loot: [] },
            thStall: nk,
            _s: 0,
            _s0: 0,
            _L: 1,
            _E: 1,
          }));
    }
  for (const [k] of TH_STALLS) ROOM_FILT["s_" + k] = (a) => a?.thStall === k;
  const POOL2 = {};
  function thTierAt(L) {
    let rk = 0;
    try {
      rk = rankOf("thieving");
    } catch (e) {}
    let best = null;
    for (const a of TH_OLD) {
      const s = a._s0 ?? a._s ?? 0;
      if (a.retired || profIsVar(a) || s > rk || !(a.lvl <= L) || a.lvl >= 9999) continue;
      const bs = best ? (best._s0 ?? best._s ?? 0) : -1;
      (!best || s > bs || (s === bs && a.lvl > best.lvl)) && (best = a);
    }
    return best;
  }
  ((thPool = ((o) =>
    function (k) {
      if (POOL2[k]) return POOL2[k];
      const all = o.apply(this, arguments).filter((e) => !/^set_|_w\d$/.test(e.id) && !ITEMS[e.id]?.set && !ITEMS[e.id]?.ltAny),
        M0 = MKT[mktOf(k)];
      if (!POOL2._lk) {
        POOL2._lk = {};
        for (const a of Object.values(ACTIONS)) {
          const st = Math.max(a?._s0 ?? 0, a?._s ?? 0);
          if (a?._lock && !(st < 1)) for (const id of Object.keys(a.out || {})) POOL2._lk[id] = Math.min(POOL2._lk[id] ?? 99, st);
        }
      }
      const sh = /^n_/.test(k) ? 15 : 0,
        z = all.filter((e) => 0 === e.s).map((e) => e.L),
        M2_min = Math.min(M0.min + sh, z.length > 4 ? z[z.length - 4] : 0),
        M2_max = Math.min(99, M0.max + sh),
        out = all
          .filter((e) => e.L >= M2_min && e.L <= M2_max)
          .map((e) => ({ ...e, s: Math.max(e.s, POOL2._lk[e.id] ?? 0) }))
          .sort((x, y) => x.s - y.s || x.L - y.L),
        base = {};
      for (const e of out) (base[e.s] ||= []).push(e.L);
      for (const e of out) {
        const b = base[e.s][Math.min(1, base[e.s].length - 1)];
        e.need = Math.max(0, Math.ceil((e.L - b) / 2));
      }
      return (POOL2[k] = out);
    })(thPool)),
    (thSync = ((o) =>
      function () {
        const r = o.apply(this, arguments);
        for (const [k] of TH_STALLS) {
          const a = ACTIONS[`th_${k}`];
          if (!a) continue;
          const L = UNL[k] || 1;
          Object.defineProperty(a, "lvl", { get: () => L, set() {}, configurable: !0 });
          const T = thTierAt(L);
          T && ((a.hp = T.hp), (a.xp = T.xp));
        }
        const t = ACTIONS[S?.target?.thieve],
          lv = LV.thieving || 1;
        if (t?.thStall && lv < (UNL[t.thStall] || 1)) {
          const k =
            Object.keys(UNL)
              .filter((x) => UNL[x] <= lv && !/noble/.test(x) && !/^n_/.test(x))
              .pop() || "produce";
          S.target.thieve = "th_" + k;
        }
        return r;
      })(thSync)),
    (thieveYield = ((o) =>
      function (st, t, n) {
        const r = o.apply(this, arguments);
        try {
          if (/noble$/.test(t?.thStall || "")) {
            const ok = Math.max(0, n - (LAST_FAIL || 0)),
              hits = rollCount(ok, 0.35);
            if (hits > 0) {
              const c = Math.round(hits * thCofferAvg(t) * (0.5 + Math.random()));
              c > 0 && (gainCoins(c), (LAST_LOOT = "🪙" + fmt(c)));
            }
          }
        } catch (e) {}
        return r;
      })(thieveYield)));
  const curMkt = () => {
      const m = UI.thMkt || mktOf(ACTIONS[S?.target?.thieve]?.thStall || "metal");
      return MKT[m] && (LV.thieving || 1) >= MKT[m].lvl ? m : "square";
    },
    nightOpen = (m) => (LV.thieving || 1) >= NIGHT[m].lvl,
    curNight = () => {
      const m = curMkt();
      return !!nightOpen(m) && (UI.thNight ?? isN(ACTIONS[S?.target?.thieve]?.thStall));
    },
    shown = () => {
      const m = curMkt();
      return curNight() ? MKT[m].stalls.map((k) => "n_" + k) : MKT[m].stalls;
    },
    R0 = ROOMS.thieving,
    spotsOf = () =>
      shown().map((k) => {
        const [, name, emo] = TH_STALLS.find((x) => x[0] === k),
          b = TH_BOX[k];
        return [
          "thieve",
          +(b[0] + b[2] / 2).toFixed(1),
          +(b[1] + 0.72 * b[3]).toFixed(1),
          `${emo} ${name}${(LV.thieving || 1) < UNL[k] ? ` · Lv ${UNL[k]}` : ""}`,
          0,
          "s_" + k,
        ];
      });
  (Object.defineProperty(R0, "bg", { get: () => MKT[curMkt()].bg, configurable: !0 }),
    Object.defineProperty(R0, "spots", { get: spotsOf, configurable: !0 }));
  const GD = { t0: 0, next: Date.now() + 9e3, dir: 1, rolled: !1, tapped: 0 },
    GD_MS = 6e3,
    GD_Y = 100,
    GD_H = 27,
    GD_W = (0.775 * GD_H) / 2,
    gdX = (now) => {
      const x = Math.min(1, (now - GD.t0) / GD_MS) * (100 + GD_W) - GD_W;
      return GD.dir > 0 ? x : 100 - GD_W - x;
    },
    gdT = () => {
      const t = ACTIONS[S?.target?.thieve];
      return isN(t?.thStall) ? t : null;
    },
    gdExp = (k) => {
      const b = TH_BOX[k];
      return Math.max(0.3, 1 - Math.abs(b[1] + b[3] - GD_Y) / 40);
    };
  function gdDanger(now = Date.now()) {
    const t = gdT();
    if (!t || !GD.t0) return !1;
    const b = TH_BOX[t.thStall];
    return Math.abs(gdX(now) + GD_W / 2 - (b[0] + b[2] / 2)) < 19;
  }
  const BRIBE_MAX = 5,
    BRIBE_COST = [5e4, 25e4, 1e6, 4e6, 15e6],
    bribe = () => Math.min(BRIBE_MAX, S?.thBribe || 0),
    heatPer = (t) => {
      const C = thChances(t);
      if (!C.length) return 0.3;
      let w = 0,
        v = 0;
      return (
        C.forEach((e, i) => {
          const p = e.pick * e.per;
          ((w += p), (v += p * (C.length > 1 ? i / (C.length - 1) : 0)));
        }),
        (0.15 + 0.35 * (w ? v / w : 0)) * (1 - 0.1 * bribe())
      );
    },
    catchP = (t) => Math.min(0.95, (0.05 + (S.thHeat || 0) / 100) * gdExp(t.thStall) * (1 - 0.08 * bribe())),
    fineOf = (t) => Math.round(2 * thCofferAvg(t) * (1 - 0.15 * bribe()));
  let TH_TAP = !1;
  ((globalThis.__thGD = GD),
    setInterval(() => {
      try {
        if (!S) return;
        const now = Date.now(),
          t = gdT(),
          dt = 0.25;
        if (((S.thHeat = Math.max(0, (S.thHeat || 0) - (0.2 + 0.004 * (S.thHeat || 0)) * dt)), !t))
          return ((GD.t0 = 0), void (GD.next = Math.max(GD.next, now + 6e3)));
        if (!GD.t0 && now >= GD.next) {
          ((GD.t0 = now), (GD.dir = Math.random() < 0.5 ? 1 : -1), (GD.rolled = !1), (UI.thBell = now));
          try {
            SFX.play("clue");
          } catch (e) {}
          UI.force = !0;
        }
        GD.t0 && now - GD.t0 > GD_MS && ((GD.t0 = 0), (GD.next = now + 3e4 + 1e4 * Math.random()), (UI.force = !0));
        const st = document.querySelector(".th-night .rm-stage");
        if (st) {
          (st.classList.toggle("th-lit", gdDanger(now)), st.classList.toggle("th-bellon", now - (UI.thBell || 0) < 1600));
          const hb = st.querySelector(".th-heat i");
          hb && (hb.style.width = Math.min(100, S.thHeat || 0).toFixed(1) + "%");
        }
      } catch (e) {}
    }, 250),
    (R0.layers = (st, cur) => {
      const night = curNight(),
        out = shown()
          .map((k) => [k, TH_BOX[k]])
          .map(([k, b]) => ({
            f: [`art/f/thieve/stall_${dayK(k)}.webp`],
            box: b,
            cls: "th-stall" + ((LV.thieving || 1) < UNL[k] ? " th-locked" : ""),
          })),
        k = cur?.thStall;
      if (k && shown().includes(k)) {
        const b = TH_BOX[k],
          h = 0.72 * b[3],
          w = (h * (739 / 560)) / 2;
        out.push({ f: ["art/f/thieve/thief1p.webp", "art/f/thieve/thief2c.webp"], box: [b[0] - 0.7 * w, b[1] + b[3] - h, w, h] });
      }
      return (
        night &&
          GD.t0 &&
          gdT() &&
          shown().includes(gdT().thStall) &&
          out.push({ f: ["art/f/thieve/watch1.webp", "art/f/thieve/watch2.webp"], box: [0, GD_Y - GD_H, GD_W, GD_H], cls: "th-gd" }),
        out.sort((x, y) => x.box[1] + x.box[3] - (y.box[1] + y.box[3]))
      );
    }),
    (fieldHTML = ((o) =>
      function (st) {
        let h = o.apply(this, arguments);
        if ("thieve" !== st) return h;
        const m = curMkt(),
          night = curNight(),
          tabs =
            Object.entries(MKT)
              .map(([id, M2]) => {
                const lock = (LV.thieving || 1) < M2.lvl;
                return `<button class="chip th-mk ${id === m ? "on" : ""}" data-act="th-mkt" data-id="${id}" ${lock ? "disabled" : ""}>${"square" === id ? "Square" : M2.name}${lock ? ` 🔒${M2.lvl}` : ""}</button>`;
              })
              .join("") +
            `<button class="chip th-mk th-nt ${night ? "on" : ""}" data-act="th-night" ${nightOpen(m) ? "" : "disabled"} title="Night market">${nightOpen(m) ? (night ? "🌙 Night" : "☀️ Day") : `Night 🔒${NIGHT[m].lvl}`}</button>`;
        return (
          (h = h.replace(
            '<div class="f-main">',
            `<div class="f-main th-m-${m} ${night ? "th-night" : ""}"><div class="th-mkts">${tabs}</div>`,
          )),
          night &&
            ((h = h.replace(
              /(<div class="rm-stage"[^>]*?style="background-image:url\(([^)]*)\)">)/,
              `$1<span class="th-nbg" style="background-image:url($2)"></span><span class="th-heat" title="Heat: the chance the night watch catches you"><b>🔥</b><span><i style="width:${Math.min(100, S.thHeat || 0).toFixed(1)}%"></i></span></span><span class="th-bell">🔔 The night watch!</span>`,
            )),
            (h = h.replace(
              'class="rm-lay th-gd" style="',
              `class="rm-lay th-gd ${GD.dir < 0 ? "th-gdl" : ""}" style="animation-delay:${-(Date.now() - GD.t0)}ms;`,
            ))),
          h
        );
      })(fieldHTML)),
    (roomList = ((o) =>
      function (st) {
        if ("thieve" !== st) return o.apply(this, arguments);
        const k = (UI.roomF || "").replace(/^s_/, ""),
          L = UNL[k],
          open = (LV.thieving || 1) >= L;
        if (k && L && open) {
          let h = o.apply(this, arguments).replace("Steals at your best tier's speed and XP.", "Higher-level stalls pay more XP.");
          return (
            "noble" === dayK(k) &&
              (h = h
                .replace(
                  /<p class="small muted">[^<]*?Higher-level stalls[^]*?<\/p>/,
                  `<p class="small muted">No goods here: just fat purses. About a third of steals lift one, for about 🪙${fmt(Math.round(thCofferAvg(ACTIONS["th_" + k])))} each.</p>`,
                )
                .replace('<p class="muted small">Nothing you can lift here yet.</p>', "")),
            isN(k) &&
              (h = h
                .replace("</h2>", ' <small class="th-ntag">🌙 night</small></h2>')
                .replace(
                  /(<div class="th-list">)/,
                  `<div class="th-nhelp"><b>🔔 The night watch</b> walks past every 30-40 seconds. While his lantern is on your stall, your thieves lie low. Your <b>first tap</b> while it's on you is a <b>daring steal</b>: 2 of the best goods here, or you're caught (5 s stun, 🪙${fmt(fineOf(ACTIONS["th_" + k]))} fine).<br>Chance of being caught now: <b>${Math.round(100 * catchP(ACTIONS["th_" + k]))}%</b> (rises with 🔥 heat from what you lift, and with how close this stall is to his path). Heat cools on its own. The Den's Bribe office lowers all of it.</div>$1`,
                )),
            h
          );
        }
        if (!k || !L) return o.apply(this, arguments);
        const [, name, emo] = TH_STALLS.find((x) => x[0] === k),
          peek = thPool(k)
            .filter((e) => 0 === e.s)
            .slice(-6)
            .reverse()
            .map((e) => `<div class="th-row locked">${itemIcon(e.id)}<span>${ITEMS[e.id].name}</span></div>`)
            .join("");
        return `<h2>${emo} ${name}${isN(k) ? ' <small class="th-ntag">🌙 night</small>' : ""}</h2><p class="th-lockmsg">🔒 Unlocks at Thieving ${L}</p>\n  <p class="small muted">${"noble" === dayK(k) ? "No goods here: just fat purses. Every steal has a good chance of coins." : `${MKT[mktOf(k)].name}${isN(k) ? " at night" : ""}. Goods on sale:`}</p>${peek ? `<div class="th-list">${peek}</div>` : ""}`;
      })(roomList)),
    (tapStation = ((o) =>
      function (st, x, y) {
        if ("thieve" !== st) return o.apply(this, arguments);
        const t = gdT();
        if (!t) return o.apply(this, arguments);
        const now = Date.now();
        if (now < (UI.thStun || 0)) floater(x, y, "Lying low…", "bad");
        else {
          if (gdDanger(now) && !GD.rolled) {
            if (((GD.rolled = !0), Math.random() < catchP(t))) {
              const f = Math.min(S.coins || 0, fineOf(t));
              ((S.coins -= f), (S.thHeat = 0), (UI.thStun = now + 5e3), floater(x, y, "Caught by the watch!", "bad"));
              try {
                SFX.play("hurt");
              } catch (e) {}
              return (
                toast(`🔔 The night watch caught you! Fined 🪙${fmt(f)}. You lie low for 5 seconds.`, "warn", 4e3),
                void (UI.force = !0)
              );
            }
            const C = thChances(t),
              e = C[C.length - 1];
            e && (add(e.id, 2), (LAST_LOOT = ITEMS[e.id].name), floater(x, y, `Daring steal! +2 ${ITEMS[e.id].name}`, "good"));
            const c = Math.round(thCofferAvg(t));
            c > 0 && gainCoins(c);
            try {
              (gainXP("thieving", 2 * t.xp), SFX.play("rare"));
            } catch (er) {}
            return ((S.thHeat = Math.min(100, (S.thHeat || 0) + 15 * (1 - 0.1 * bribe()))), void (UI.force = !0));
          }
          TH_TAP = !0;
          try {
            return o.apply(this, arguments);
          } finally {
            TH_TAP = !1;
          }
        }
      })(tapStation)),
    (thieveYield = ((o) =>
      function (st, t, n, s) {
        if (!isN(t?.thStall)) return o.apply(this, arguments);
        const now = Date.now();
        if (!OFF && (now < (UI.thStun || 0) || (!TH_TAP && gdDanger(now)))) return 0;
        OFF && n > 0 && (n = Math.max(1, Math.round(0.95 * n)));
        const r = o.call(this, st, t, n, s);
        return (TH_TAP && !OFF && n > 0 && (S.thHeat = Math.min(100, (S.thHeat || 0) + n * heatPer(t))), r);
      })(thieveYield)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="th-mkt"],[data-act="th-night"],[data-act="th-bribe"]');
        if (b) {
          if ((e.stopImmediatePropagation(), "th-mkt" === b.dataset.act)) UI.thMkt = b.dataset.id;
          else if ("th-night" === b.dataset.act) UI.thNight = !curNight();
          else {
            const n = bribe(),
              c = BRIBE_COST[n];
            if (n >= BRIBE_MAX || (S.coins || 0) < c) return;
            ((S.coins -= c),
              (S.thBribe = n + 1),
              toast(`🤝 Bribe office level ${n + 1}: the watch looks the other way a little more.`, "rare"));
            try {
              SFX.play("coin");
            } catch (er) {}
          }
          ((UI.force = !0), render());
        }
      },
      !0,
    ),
    (VIEWS.village = ((o) =>
      function () {
        let h = o.apply(this, arguments);
        try {
          const n = bribe(),
            c = BRIBE_COST[n],
            m = n || 1,
            row = `<div class="ac-row" data-sk="bribe" style="grid-area: 4 / 2;"><div class="ac-h"><b>🤝 Bribe office</b> <small>${n >= BRIBE_MAX ? "max" : `level ${n}`}</small><small class="ac-eff">${`${n ? "" : "level 1: "}heat −${10 * m}%, caught −${8 * m}%, fines −${15 * m}%`}</small></div>${n < BRIBE_MAX ? `<div class="hx-needs"><small class="muted">Night thieving: the watch looks the other way.</small><button class="btn small" data-act="th-bribe" ${(S.coins || 0) >= c ? "" : "disabled"}>🪙 ${fmt(c)}</button></div>` : ""}</div>`;
          h = h.replace(/(id="hx-den"[\s\S]*?)(<div class="ac-row" data-sk="thieving")/, `$1${row}$2`);
        } catch (e) {}
        return h;
      })(VIEWS.village)),
    (() => {
      const s = document.createElement("style");
      ((s.textContent = `.th-mkts{display:flex;gap:5px;margin:0 0 6px;flex-wrap:nowrap}.th-mk{flex:1 1 auto;white-space:nowrap;font-size:.78rem;padding:5px 8px;min-width:0}.th-mk.on{background:var(--gold,#c9a24a);color:#1a1206}.th-mk[disabled]{opacity:.5}\n.rm-lay.th-stall::before{content:'';position:absolute;left:4%;right:4%;bottom:-4%;height:12%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent)}.rm-lay.th-stall>img{position:relative}.rm-lay.th-locked{filter:grayscale(1) brightness(.5);opacity:.85}.th-lockmsg{font-weight:700;color:#ffd86a}\n.th-nt{flex:0 0 auto!important}.th-ntag{font-size:.6em;color:#9fc4ff;font-family:inherit}\n.th-nbg{position:absolute;inset:0;background-size:cover;background-position:center;filter:hue-rotate(170deg) saturate(.75) brightness(.62);box-shadow:inset 0 0 90px 36px rgba(4,8,36,.75);pointer-events:none}\n.th-night .rm-lay.th-stall img,.th-night .rm-lay:not(.th-gd) img{filter:hue-rotate(170deg) saturate(.75) brightness(.62)}\n.rm-lay.th-gd{animation:thGdR 6s linear forwards;z-index:2}.rm-lay.th-gdl{animation-name:thGdL;transform:scaleX(-1)}\n.rm-lay.th-gd img{filter:brightness(.8) saturate(.85) drop-shadow(0 2px 3px rgba(0,0,0,.5))!important}\n.rm-lay.th-gd .rw1{animation:rw1 .6s steps(1) infinite!important}.rm-lay.th-gd .rw2{animation:rw2 .6s steps(1) infinite!important}\n.rm-lay.th-gd::after{content:'';position:absolute;z-index:3;left:62%;top:38%;width:70%;height:55%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,120,.6),rgba(255,180,80,.2) 55%,transparent);pointer-events:none}\n@keyframes thGdR{from{left:-${GD_W.toFixed(1)}%}to{left:100%}}@keyframes thGdL{from{left:100%}to{left:-${GD_W.toFixed(1)}%}}\n.th-heat{position:absolute;left:2%;top:4%;z-index:6;display:flex;align-items:center;gap:4px;padding:2px 6px;border-radius:10px;background:rgba(10,12,24,.75);border:1px solid rgba(255,150,80,.5)}\n.th-heat>span{display:block;width:70px;height:7px;border-radius:4px;background:rgba(255,255,255,.15);overflow:hidden}.th-heat i{display:block;height:100%;background:linear-gradient(90deg,#ffb347,#ff4a2a);transition:width .25s}\n.th-bell{position:absolute;left:50%;top:4%;transform:translateX(-50%);z-index:6;padding:3px 10px;border-radius:10px;background:rgba(40,20,10,.85);color:#ffd86a;font-weight:700;font-size:.8rem;opacity:0;transition:opacity .3s;pointer-events:none}\n.th-bellon .th-bell{opacity:1}.th-lit .rm-spot.on .fn-lab{box-shadow:0 0 0 2px #ff5a3a,0 0 14px #ff8a3a;animation:thLit .5s ease-in-out infinite alternate}@keyframes thLit{to{box-shadow:0 0 0 2px #ffd86a,0 0 22px #ffb03a}}\n.th-nhelp{font-size:.8rem;line-height:1.35;padding:6px 8px;margin:6px 0;border-radius:8px;background:rgba(20,30,70,.45);border:1px solid rgba(120,160,255,.3)}\n@media (min-width:1000px) and (orientation:landscape){.fview:has(.th-mkts) .fbar{margin-top:8px!important}.sfield.room:not(.painted){height:auto!important}.sfield.room:not(.painted) .rm-stage{position:relative}}`),
        document.head.appendChild(s));
    })());
  try {
    thSync();
  } catch (e) {}
  setTimeout(() => {
    try {
      for (const o of [TH_POOL, TH_SRC, POOL2]) for (const k of Object.keys(o)) delete o[k];
      (thSync(), (UI.force = !0));
    } catch (e) {}
  }, 60);
}
//# sourceURL=thieve2.js
