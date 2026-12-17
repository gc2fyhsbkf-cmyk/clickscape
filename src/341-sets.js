const ST_LADDER = ["bronze", "iron", "gold", "steel", "bluesteel", "ancientmetal", "volcanic", "dusksteel", "dragon", "primal"],
  ST_PARTS = ["head", "body", "legs", "hands", "feet"],
  ST_PIECE = {
    melee: { head: "_full_helm", body: "_platebody", legs: "_platelegs", hands: "_gauntlets", feet: "_sabatons" },
    ranged: { head: "_r_coif", body: "_r_body", legs: "_r_chaps", hands: "_r_vambs", feet: "_r_boots" },
    magic: { head: "_m_hat", body: "_m_robe", legs: "_m_skirt", hands: "_m_gloves", feet: "_m_boots" },
  },
  ST_NAME = { melee: "Plate Set", ranged: "Archer's Set", magic: "Mage's Set" },
  ST_STATION = { melee: "anvil", ranged: "craft", magic: "craft" },
  ST_FAM = [
    ["melee", "weapon", (m) => `${m}_scimitar`],
    ["melee", "shield", (m) => `${m}_kiteshield`],
    ["ranged", "weapon", (m) => `rm_${m}_rbow`],
    ["ranged", "shield", (m) => `rm_${m}_armguard`],
    ["magic", "weapon", (m) => `rm_${m}_mstaff`],
    ["magic", "shield", (m) => `rm_${m}_tome`],
  ],
  ST_MAX = 5,
  ST_BASE = 0.8,
  ST_TOP = 0.95,
  ST_SKIP = new Set(["value", "tier", "spd", "mult", "_star", "lvl", "quality", "ammoCap", "rmTier"]),
  stPid = (st, m, p) => ("melee" === st ? "" : "rm_") + m + ST_PIECE[st][p],
  stBar = (m) => (ITEMS[`${m}_bar`] ? `${m}_bar` : null),
  ST_RC = new Map(),
  stRecipe = (id) => {
    let a = ST_RC.get(id);
    return (
      (a && ACTIONS[a.id] === a) ||
        ((a = Object.values(ACTIONS).find((x) => x?.out?.[id] && x.st && !/^bind_|^work_/.test(x.id))), a && ST_RC.set(id, a)),
      a
    );
  },
  stStats = (L) => {
    const o = {};
    for (const it of L) for (const [k, v] of Object.entries(it)) "number" != typeof v || ST_SKIP.has(k) || (o[k] = (o[k] || 0) + v);
    return o;
  },
  stMix = (a, b, f) => {
    const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
      o[k] = Math.round(10 * ((a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * f)) / 10;
    return o;
  },
  stScale = (a, f) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, Math.round(v * f * 10) / 10])),
  stReq = (L) => {
    const r = {};
    for (const it of L) for (const [k, v] of Object.entries(it._req || it.req || {})) v < 9999 && (r[k] = Math.max(r[k] || 0, v));
    return r;
  };
function stStage(base, next, k) {
  const a = stScale(base, 0.8),
    b = next ? stScale(next, 0.76) : stScale(base, 1);
  return stMix(a, b, k / 5);
}
const stLv = (a) => (a && null != a._L && a._L < 9999 ? a._L : a?.lvl),
  stGate = (a, L) => {
    const s = a._s || 0;
    if (!s) return L;
    let r = 0;
    try {
      r = rankOf(STATIONS[a.st]?.skill) || 0;
    } catch (e) {}
    return r >= s ? L : 9999;
  },
  stAct = (tpl, o) => {
    const A = { ...tpl, ...o };
    (Object.defineProperty(A, "lvl", { get: () => stGate(A, o.lvl), set() {}, configurable: !0 }),
      Object.defineProperty(A, "_L", { get: () => o.lvl, set() {}, configurable: !0 }),
      (A._finXp = A.xp),
      (ACTIONS[A.id] = A));
    const L = STATION_ACTIONS[A.st];
    return (L && !L.includes(A) && L.push(A), A);
  },
  SETS = {},
  WORKS = {};
for (const st in ST_PIECE)
  for (const m of ST_LADDER) {
    const ids = ST_PARTS.map((p) => stPid(st, m, p)).filter((id) => ITEMS[id]),
      body = stRecipe(stPid(st, m, "body"));
    if (!body) continue;
    const L = stLv(body);
    for (const id of ids) {
      const a = stRecipe(id);
      if (!a) continue;
      const bar = stBar(m);
      (bar && a.inp[bar] > 1 && (a.inp = { ...a.inp, [bar]: Math.max(1, Math.round(0.75 * a.inp[bar])) }),
        Object.defineProperty(a, "lvl", { get: () => stGate(a, L), set() {}, configurable: !0 }),
        Object.defineProperty(a, "_L", { get: () => L, set() {}, configurable: !0 }));
    }
  }
for (const st in ST_PIECE)
  ST_LADDER.forEach((m, i) => {
    const ids = ST_PARTS.map((p) => stPid(st, m, p)).filter((id) => ITEMS[id]);
    if (!ids.includes(stPid(st, m, "body"))) return;
    const recs = ids.map(stRecipe);
    if (recs.some((a) => !a)) return;
    const its = ids.map((id) => ITEMS[id]),
      base = stStats(its),
      bodyIt = ITEMS[stPid(st, m, "body")],
      nm = ST_LADDER[i + 1],
      nIds = nm && ST_PARTS.map((p) => stPid(st, nm, p)).filter((id) => ITEMS[id]),
      next = nIds?.length ? stStats(nIds.map((id) => ITEMS[id])) : null,
      bar = stBar(m),
      C0 = recs.reduce((s, a) => s + (a.inp[bar] || 0), 0),
      xp0 = recs.reduce((s, a) => s + (a.xp || 0), 0),
      L = stLv(recs.find((a) => a.out[stPid(st, m, "body")])),
      metal = (bodyIt.name || "").split(" ")[0];
    let prev = null,
      spent = C0;
    for (let k = 0; k <= 5; k++) {
      const id = `set_${st}_${m}${k ? `_w${k}` : ""}`;
      ITEMS[id] = {
        id: id,
        name: `${metal} ${ST_NAME[st]}${k ? ` +${k}` : ""}`,
        cat: "gear",
        slot: "body",
        kind: bodyIt.kind,
        tint: bodyIt.tint,
        setStyle: st,
        setMetal: m,
        work: k,
        tier: bodyIt.tier,
        value: Math.round(its.reduce((s, x) => s + (x.value || 0), 0) * (1 + 0.5 * k)),
        req: stReq(its),
        _req: stReq(its),
        ...stStage(base, next, k),
        desc: `A bound ${metal} set: helm, body, legs, gloves and boots in one.${k < 5 ? ` Work it at the ${"melee" === st ? "anvil" : "crafting table"} to raise it to +${k + 1}.` : " Fully worked."}`,
      };
      try {
        ITEM_ORDER[id] = (ITEM_ORDER[stPid(st, m, "body")] || 0) + k / 100;
      } catch (e) {}
      SETS[id] = { style: st, metal: m, k: k, base: `set_${st}_${m}` };
      const tpl = recs.find((a) => a.out[stPid(st, m, "body")]);
      if (0 === k)
        stAct(tpl, {
          id: `bind_${st}_${m}`,
          name: `Bind ${metal} ${ST_NAME[st]}`,
          st: ST_STATION[st],
          lvl: L,
          inp: Object.fromEntries(ids.map((x) => [x, 1])),
          out: { [id]: 1 },
          xp: xp0,
          icon: id,
        });
      else if (bar) {
        const n = spent;
        ((spent += n),
          stAct(tpl, {
            id: `work_${id}`,
            name: `Work ${metal} ${ST_NAME[st]} to +${k}`,
            st: ST_STATION[st],
            lvl: L,
            inp: { [prev]: 1, [bar]: n },
            out: { [id]: 1 },
            xp: Math.round((xp0 / Math.max(1, C0)) * n),
            icon: id,
          }));
      }
      prev = id;
    }
  });
for (const [st, slot, f] of ST_FAM)
  ST_LADDER.forEach((m, i) => {
    const id = f(m),
      it = ITEMS[id],
      a = stRecipe(id);
    if (!it || !a) return;
    const bar = stBar(m);
    if (!bar) return;
    const nIt = ST_LADDER[i + 1] && ITEMS[f(ST_LADDER[i + 1])],
      base = stStats([it]),
      next = nIt ? stStats([nIt]) : null;
    Object.assign(it, stStage(base, next, 0));
    let prev = id,
      spent = a.inp[bar] || 1;
    for (let k = 1; k <= 5; k++) {
      const wid = `${id}_w${k}`;
      ITEMS[wid] = {
        ...it,
        id: wid,
        name: `${it.name} +${k}`,
        work: k,
        workBase: id,
        value: Math.round((it.value || 1) * (1 + 0.5 * k)),
        ...stStage(base, next, k),
      };
      try {
        ITEM_ORDER[wid] = (ITEM_ORDER[id] || 0) + k / 100;
      } catch (e) {}
      WORKS[wid] = { base: id, k: k };
      const n = spent;
      ((spent += n),
        stAct(a, {
          id: `work_${wid}`,
          name: `Work ${it.name} to +${k}`,
          st: a.st,
          lvl: stLv(a),
          inp: { [prev]: 1, [bar]: n },
          out: { [wid]: 1 },
          xp: Math.round(((a.xp || 0) / Math.max(1, a.inp[bar] || 1)) * n),
          icon: wid,
        }),
        (prev = wid));
    }
  });
try {
  for (const k in _iconCache) delete _iconCache[k];
} catch (e) {}
try {
  rollQ = () => 0;
} catch (e) {}
const stStyleOf = (id) => {
    const it = ITEMS[id];
    if (!it) return null;
    if (SETS[id]) return SETS[id].style;
    try {
      return dtStyle(it);
    } catch (e) {
      return null;
    }
  },
  stIsPiece = (it) =>
    it && ["head", "body", "legs", "hands", "feet"].includes(it.slot) && !SETS[it.id] && !it.cosmetic && !it.outfit && !it.ltAny,
  ST_SNAME = { melee: "melee", ranged: "ranged", magic: "magic" };
function stMigrate() {
  if (S && !S.setsMig) {
    S.setsMig = 1;
    try {
      const qb = (id) => String(id).split("__q")[0];
      for (const id of Object.keys(S.bank || {}))
        if (id.includes("__q")) {
          const n = S.bank[id];
          (delete S.bank[id], ITEMS[qb(id)] && add(qb(id), n));
        }
      for (const s in S.equip) S.equip[s] && String(S.equip[s]).includes("__q") && (S.equip[s] = qb(S.equip[s]));
      const wore = S.equip.body;
      for (const p of ST_PARTS) {
        const id = S.equip[p];
        id && stIsPiece(ITEMS[id]) && (add(id, 1), (S.equip[p] = null));
      }
      let made = [],
        wearSet = null;
      for (const st in ST_PIECE)
        for (const m of ST_LADDER) {
          const sid = `set_${st}_${m}`;
          if (!ITEMS[sid]) continue;
          const ids = Object.keys(ACTIONS[`bind_${st}_${m}`]?.inp || {});
          let n = Math.min(...ids.map((x) => have(x)));
          if (n > 0) {
            for (const x of ids) remove(x, n);
            (add(sid, n), made.push(`${n} × ${ITEMS[sid].name}`), ids.includes(wore) && (wearSet = sid));
          }
        }
      if (wearSet) {
        const w = S.equip.weapon;
        (w && stStyleOf(w) !== SETS[wearSet].style) || equip(wearSet);
      }
      (made.length &&
        setTimeout(() => {
          try {
            toast(`🛡️ Armour now goes on as bound sets. Your complete sets were bound for free: ${made.join(", ")}.`, "rare", 9e3);
          } catch (e) {}
        }, 3500),
        recalc());
    } catch (e) {
      console.warn("sets migrate", e);
    }
  }
}
((equip = ((o) =>
  function (t) {
    const it = ITEMS[t];
    if (!it) return o.apply(this, arguments);
    if (stIsPiece(it))
      return toast(
        `Armour is worn as a whole set now: make all 5 pieces, then bind them in the Improve tab${/^rm_/.test(t) ? " at the crafting table" : " at the anvil"}.`,
        "warn",
      );
    if (SETS[t]) {
      const w = S.equip.weapon,
        s2 = S.equip.shield;
      for (const x of [w, s2])
        if (x && stStyleOf(x) !== SETS[t].style)
          return toast(
            `That is a ${SETS[t].style} set; your ${ITEMS[x].name} is ${stStyleOf(x)}. Swap your weapon and shield first.`,
            "warn",
          );
    }
    if (("weapon" === it.slot || "shield" === it.slot) && SETS[S.equip.body]) {
      const s = SETS[S.equip.body].style,
        w = stStyleOf(t);
      if (w && w !== s) {
        if ("function" == typeof kitPut && kitPut(w, t)) {
          toast(`${itemIcon(t)}<span>${it.name} put in your ${{ melee: "Melee", ranged: "Ranged", magic: "Magic" }[w]} set</span>`);
          try {
            recalc();
          } catch (e) {}
          return ((UI.force = !0), void render());
        }
        return toast(`You are wearing a ${s} set; the ${it.name} is a ${w} item.`, "warn");
      }
    }
    const r = o.apply(this, arguments);
    if (SETS[t] && S.equip.body === t) {
      for (const p of ["head", "legs", "hands", "feet"]) S.equip[p] && (add(S.equip[p], 1), (S.equip[p] = null));
      recalc();
    }
    return r;
  })(equip)),
  setTimeout(stMigrate, 1500),
  (itemIcon = ((o) =>
    function (id) {
      if ("string" == typeof id) {
        const S2 = SETS[id],
          W = WORKS[id];
        if (S2 || W) {
          const k = S2 ? S2.k : W.k,
            h = o.call(this, S2 ? stPid(S2.style, S2.metal, "body") : W.base);
          return k ? `<span class="wkb wk${k}">${h}</span>` : h;
        }
      }
      return o.apply(this, arguments);
    })(itemIcon)));
const ST_FULL = {
    bronze: [-4, 8, 3, -16, 60, 348],
    iron: [-4, 7, 5, -18, 60, 347],
    gold: [-3, 14, 9, -12, 61, 353],
    steel: [-1, 22, 15, -5, 63, 361],
    bluesteel: [-9, 16, 9, -11, 56, 356],
    ancientmetal: [-12, 18, 5, -8, 52, 358],
    volcanic: [-5, 5, 3, -19, 59, 345],
    dusksteel: [0, 0, 0, 0, 55, 338],
    dragon: [0, 0, 0, 0, 56, 338],
    primal: [0, 0, 0, 0, 61, 336],
  },
  ST_PAINTED = {};
((pdSVG = ((o) =>
  function (cls = "") {
    const e = S?.equip,
      sid = e?.body,
      SS = sid && SETS[sid];
    if (!SS) return o.apply(this, arguments);
    const m = SS.metal,
      F = ST_FULL[m];
    if ("melee" === SS.style && (F || ST_PAINTED[m])) {
      const sx = PD_W / 342,
        sy = PD_H / 611,
        u = pdURL(`full/melee_${m}`);
      let s = `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg">`;
      if (!F) return s + `<image href="${u}" width="${PD_W}" height="${PD_H}" onerror="artRetry(this)"/></svg>`;
      let w = {};
      const keep = e.body;
      try {
        ((e.body = null), (w = pdWorn()));
      } catch (x) {
      } finally {
        e.body = keep;
      }
      const sw = w.sword || w.sword_g || w.sword_gx,
        sh = w.shield,
        at = (n, dx, dy, f, wide) =>
          `<image href="${pdURL(n)}" x="${(dx * sx).toFixed(1)}" y="${(dy * sy).toFixed(1)}" width="${wide ? (PD_W * PD_WARD_W) / PD_ART_W : PD_W}" height="${PD_H}"${f ? ` filter="url(#pdt${f.replace("#", "")})"` : ""} onerror="artRetry(this)"/>`,
        cid = "stf" + m;
      return (
        (s += `<defs>${[...new Set([sw?.tint, sh?.tint].filter(Boolean))].map(pdFilter).join("")}<clipPath id="${cid}"><circle cx="${(F[4] * sx).toFixed(1)}" cy="${(F[5] * sy).toFixed(1)}" r="${(22 * sx).toFixed(1)}"/></clipPath></defs>`),
        (s += `<image href="${u}" width="${PD_W}" height="${PD_H}" onerror="artRetry(this)"/>`),
        sw &&
          (s += sw.tint
            ? at(`${sw.dir}/sword_r`, F[0], F[1]) + at(`${sw.dir}/sword_m`, F[0], F[1], sw.tint)
            : at(`${sw.dir}/sword_nh`, F[0], F[1])),
        sw && (s += `<image href="${u}" width="${PD_W}" height="${PD_H}" clip-path="url(#${cid})"/>`),
        sh &&
          (s += sh.file
            ? at(`${sh.dir}/${sh.file}`, F[2], F[3], "", !0)
            : sh.tint
              ? at(`${sh.dir}/shield_r`, F[2], F[3]) + at(`${sh.dir}/shield_m`, F[2], F[3], sh.tint)
              : at(`${sh.dir}/shield`, F[2], F[3])),
        s + "</svg>"
      );
    }
    if ("magic" === SS.style) {
      const sx = PD_W / 760,
        sy = PD_H / 1358;
      return `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg"><image href="${pdURL(`full/mage_${m}`)}" x="${(-134 * sx).toFixed(2)}" y="${(-3 * sy).toFixed(2)}" width="${(1024 * sx).toFixed(2)}" height="${(1536 * sy).toFixed(2)}" onerror="artRetry(this)"/></svg>`;
    }
    const keep = {};
    for (const p of ST_PARTS) {
      keep[p] = e[p];
      const id = stPid(SS.style, m, p);
      e[p] = ITEMS[id] ? id : null;
    }
    try {
      return o.apply(this, arguments);
    } finally {
      for (const p of ST_PARTS) e[p] = keep[p];
    }
  })(pdSVG)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".wkb{display:inline-flex;border-radius:7px;padding:1px;line-height:0}\n.wkb>svg,.wkb>img{width:100%;height:100%}\n.wk1{box-shadow:0 0 0 2px #3fbf4f inset,0 0 6px #3fbf4f}.wk2{box-shadow:0 0 0 2px #3f8fef inset,0 0 6px #3f8fef}.wk3{box-shadow:0 0 0 2px #a65ff0 inset,0 0 6px #a65ff0}\n.wk4{box-shadow:0 0 0 2px #e0403a inset,0 0 6px #e0403a}.wk5{box-shadow:0 0 0 2px #ff9a1f inset,0 0 8px #ff9a1f}"),
      document.head.appendChild(s));
  })());
//# sourceURL=sets.js
