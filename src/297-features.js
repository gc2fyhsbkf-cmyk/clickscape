const FH_LV = [1, 15, 30, 43, 60],
  FH_NEXT = [15, 30, 43, 60, 75],
  FH_MAX = 39, // v14.72: 5 levels in the first realm, then 2 per star (★1 to ★17)
  FH_STEP = 0.04,
  FH_SHARE = [0.5, 0.25, 0.12, 0.08, 0.05],
  FH_DEF = [
    ["alembic", "⚗️", "Alembic Stand", "darkmagic", "woodcutting", { sts: ["forest"] }],
    ["flux", "🫕", "Flux Cauldron", "smithing", "darkmagic", { alch: 1 }],
    ["rails", "🛤️", "Mine Cart Rails", "mining", "smithing", { sts: ["furnace"] }],
    ["esscart", "🛒", "Essence Cart", "spellcraft", "mining", { sts: ["mine"] }],
    ["lectern", "📖", "Scripture Lectern", "prayer", "spellcraft", { sts: ["runealtar"], re: /^scroll_/ }],
    ["soil", "🌱", "Blessed Soil", "farming", "prayer", { bones: 1, re: /bones|ashes/ }],
    ["flaxloft", "🧺", "Flax Loft", "crafting", "farming", { sts: ["field", "pasture"], no: /seed|feather|mherb/ }],
    ["cloak", "🧥", "Cloak Rack", "thieving", "crafting", { sts: ["craft"] }],
    ["ledger", "📒", "Fence's Ledger", "brewing", "thieving", { theft: 1 }],
    ["varnish", "🪣", "Varnish Store", "construction", "brewing", { sts: ["herb"], re: /^(lac_|oil_|pot_)/, no: /_g\d/ }],
    ["bench", "🪚", "Fletcher's Bench", "fletching", "construction", { sts: ["sawmill"], re: /plank$/ }],
    ["handles", "🪓", "Handle Rack", "woodcutting", "fletching", { sts: ["fletch"], no: /^arrow_shaft$/ }],
    ["lure", "🪝", "Lure Box", "fishing", "hunter", { sts: ["hunt"] }],
    ["barrel", "🛢️", "Fish Barrel", "cooking", "fishing", { sts: ["fish"] }],
    ["bait", "🍖", "Bait Station", "hunter", "cooking", { sts: ["range"], no: /burnt/ }],
  ],
  FH = () => (S.feat ||= { lv: {}, theft: [0, 0, 0, 0, 0] }),
  fhLvl = (id) => FH().lv[id] || 0,
  fhALvl = (a) => a._L ?? a.lvl ?? 1,
  fhNice = (n) => {
    if (n <= 10) return Math.max(1, Math.ceil(n));
    const p = Math.pow(10, Math.floor(Math.log10(n)) - 1);
    return 5 * Math.ceil(n / (5 * p)) * p;
  },
  fhBandXp = (sk, k) => {
    const T = xfTableFor(sk, 0); // v14.72: always the first-realm table, so costs never move with your star
    return (T[FH_NEXT[k]] || 0) - (T[FH_LV[k]] || 0);
  },
  fhOk = (a) => a && !a.retired && !a._lock && !((a._s || 0) > 0),
  fhStar = (k) => (k < 5 ? 0 : 1 + ((k - 5) >> 1)), // which star a level belongs to
  fhGateLv = (k) => (k < 5 ? 0 : (k - 5) & 1 ? 60 : 30), // star levels open at that star's Lv 30 and Lv 60
  fhPct = (n) => 4 * Math.min(n, 5) + 2 * Math.max(0, n - 5), // +4% per first-realm level, +2% per star level
  fhOpen = (id, k) => {
    if (k < 5) return !0;
    const sk = FH_DEF.find((x) => x[0] === id)?.[3];
    return rankOf(sk) >= fhStar(k) && (LV[sk] || 1) >= fhGateLv(k);
  },
  fhGateTxt = (id, k) => {
    const sk = FH_DEF.find((x) => x[0] === id)?.[3];
    return `Needs ${SKILLS[sk]?.name} ★${fhStar(k)} Lv ${fhGateLv(k)}`;
  };
let FH_PLAN = null;
function fhPlan() {
  if (FH_PLAN) return FH_PLAN;
  FH_PLAN = {};
  for (const [id, , , , sup, how] of FH_DEF) {
    const tiers = [];
    for (let k = 0; k < 5; k++) {
      const need = FH_SHARE[k] * fhBandXp(sup, k);
      let t = null;
      if (how.alch) {
        t = { kind: "alch", item: "alch_essence", lvl: FH_LV[k], xpEach: 0 };
        try {
          const s = "bronze_bar";
          t.xpEach = alXpItem(s) / Math.max(0.01, alVal(s) * alEff());
        } catch (e) {
          t.xpEach = 1;
        }
      } else if (how.theft) {
        const c = (STATION_ACTIONS.thieve || []).filter((a) => fhOk(a) && fhALvl(a) <= FH_LV[k]).sort((a, b) => fhALvl(b) - fhALvl(a))[0];
        t = { kind: "theft", item: null, lvl: c ? fhALvl(c) : 1, xpEach: c?.xp || 1, aid: c?.id, st: "thieve" };
      } else {
        const cands = [],
          sts = how.bones ? ["altar"] : how.sts;
        for (const st of sts)
          for (const a of STATION_ACTIONS[st] || []) {
            if (!fhOk(a) || fhALvl(a) > FH_LV[k]) continue;
            let item, per;
            if (how.bones) {
              const ks = Object.keys(a.inp || {});
              if (1 !== ks.length || Object.keys(a.out || {}).length) continue;
              ((item = ks[0]), (per = a.xp / a.inp[item]));
            } else if (a.spot) ((item = a.spot[0][0]), (per = a.xp));
            else {
              const o = Object.entries(a.out || {});
              if (1 !== o.length) continue;
              ((item = o[0][0]), (per = a.xp / o[0][1]));
            }
            const it = ITEMS[item];
            it &&
              !it.slot &&
              "tool" !== it.cat &&
              "gear" !== it.cat &&
              ((how.re && !how.re.test(item)) ||
                (how.no && how.no.test(item)) ||
                (per > 0 && cands.push({ item: item, lvl: fhALvl(a), xpEach: per, aid: a.id, st: st })));
          }
        cands.sort((a, b) => b.lvl - a.lvl || b.xpEach - a.xpEach);
        const used = new Set(tiers.map((x) => x?.item)),
          c = cands.find((x) => !used.has(x.item)) || cands[0];
        c && (t = { kind: how.bones ? "bones" : "item", ...c });
      }
      (t && (t.qty = fhNice(need / Math.max(0.01, t.xpEach))), tiers.push(t));
    }
    // star levels: the first-realm top item (level 5's) and the best item up to Lv 75, in fixed growing amounts
    const t4 = tiers[4];
    let t75 = null;
    if (t4 && "item" === t4.kind) {
      for (const st of how.sts || [])
        for (const a of STATION_ACTIONS[st] || []) {
          if (!fhOk(a) || fhALvl(a) > 75 || fhALvl(a) <= t4.lvl) continue;
          let item, per;
          if (a.spot) ((item = a.spot[0][0]), (per = a.xp));
          else {
            const o = Object.entries(a.out || {});
            if (1 !== o.length) continue;
            ((item = o[0][0]), (per = a.xp / o[0][1]));
          }
          const it = ITEMS[item];
          if (!it || it.slot || "tool" === it.cat || "gear" === it.cat || (how.re && !how.re.test(item)) || (how.no && how.no.test(item)) || item === t4.item) continue;
          (!t75 || fhALvl(a) > t75.lvl) && (t75 = { kind: "item", item: item, lvl: fhALvl(a), xpEach: per, aid: a.id, st: st });
        }
    }
    for (let k = 5; k < FH_MAX; k++) {
      const j = fhStar(k),
        h = (k - 5) & 1,
        b = h && t75 ? t75 : t4;
      if (!t4 || !b) {
        tiers.push(null);
        continue;
      }
      const base = h && t75 ? fhNice((t4.qty * t4.xpEach) / Math.max(0.01, t75.xpEach)) : t4.qty;
      tiers.push({ ...b, qty: fhNice(base * (1 + j)) }); // ★1: 2x level 5's amount, ★2: 3x ... ★17: 18x
    }
    FH_PLAN[id] = tiers;
  }
  return FH_PLAN;
}
const fhHave = (t, k) => ("alch" === t.kind ? Math.floor(S.alch?.pts || 0) : "theft" === t.kind ? FH().theft[Math.min(k, 4)] || 0 : have(t.item)),
  fhLabel = (t) =>
    "alch" === t.kind ? "Dark Animus" : "theft" === t.kind ? `Thefts (Thieving Lv ${t.lvl}+)` : ITEMS[t.item]?.name || t.item,
  fhIcon = (t) =>
    "theft" === t.kind ? '<span class="emo">🫳</span>' : "alch" === t.kind ? '<span class="emo">🟣</span>' : itemIcon(t.item);
function fhBuild(id) {
  const k = fhLvl(id);
  if (k >= FH_MAX) return;
  if (!fhOpen(id, k)) return toast(fhGateTxt(id, k), "warn", 3e3);
  const d = FH_DEF.find((x) => x[0] === id),
    t = fhPlan()[id][k];
  if (!t) return;
  const h = fhHave(t, k);
  if (h < t.qty) return toast(`${d[1]} Still need <b>${fmt(t.qty - h)}</b> ${fhLabel(t)}.`, "warn", 3500);
  ("alch" === t.kind ? (S.alch.pts -= t.qty) : "theft" === t.kind ? (FH().theft[Math.min(k, 4)] -= t.qty) : remove(t.item, t.qty),
    "bones" === t.kind && gainXP("prayer", t.xpEach * t.qty),
    (FH().lv[id] = k + 1),
    "feat" === S.track?.k && S.track.id === id && k + 1 >= FH_MAX && (S.track = null),
    toast(`${d[1]} <b>${d[2]}</b> level ${k + 1}: ${SKILLS[d[3]].name} +${fhPct(k + 1)}% speed`, "rare", 3500));
  try {
    recalc();
  } catch (e) {}
  ((UI.force = !0), render(), trkDraw());
}
((doYield = ((o) =>
  function (st, a, n) {
    const r = o.apply(this, arguments);
    try {
      if ("thieve" === st && r > 0 && a && !OFF) {
        const F = FH(),
          L = fhALvl(a);
        for (let k = 0; k < 5; k++) L >= FH_LV[k] && (F.theft[k] = (F.theft[k] || 0) + r);
      }
    } catch (e) {}
    return r;
  })(doYield)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (!S?.feat) return r;
        for (const [id, , , sk] of FH_DEF) {
          const n = fhLvl(id);
          if (n)
            for (const st of SKILL_STATIONS[sk] || []) {
              const m = 1 + fhPct(n) / 100;
              (void 0 !== M.rate[st] && (M.rate[st] *= m), void 0 !== M.tap[st] && (M.tap[st] *= m));
            }
        }
      } catch (e) {}
      return r;
    })(recalc)));
const FH_SRC = {};
function fhSource(item) {
  if (item in FH_SRC) return FH_SRC[item];
  let best = null;
  for (const a of Object.values(ACTIONS)) {
    if (!fhOk(a) || !a.st || !STATIONS[a.st]) continue;
    (a.spot ? a.spot.map((x) => x[0]) : Object.keys(a.out || {})).includes(item) && (!best || fhALvl(a) < fhALvl(best)) && (best = a);
  }
  return (FH_SRC[item] = best ? { sk: STATIONS[best.st].skill, st: best.st, aid: best.id, lvl: fhALvl(best) } : null);
}
function fhGo(sk, st, aid) {
  try {
    (closeModal(),
      st && aid && ACTIONS[aid] && (S.target[st] = aid),
      (UI.skill = sk),
      ((UI.station ||= {})[sk] = st),
      (UI.curStation = st),
      go("skill"));
  } catch (e) {}
}
const fhSrcFor = (t) =>
    "alch" === t.kind
      ? { sk: "darkmagic", st: "fire" }
      : "theft" === t.kind
        ? { sk: "thieving", st: "thieve", aid: t.aid, lvl: t.lvl }
        : "bones" === t.kind
          ? null
          : { sk: STATIONS[t.st].skill, st: t.st, aid: t.aid, lvl: t.lvl },
  fhSrcText = (s) =>
    s && SKILLS[s.sk] && !COMBAT_SKILLS.includes(s.sk)
      ? `${SKILLS[s.sk].name}${s.lvl > 1 ? ` Lv ${s.lvl}` : ""} · ${STATIONS[s.st]?.name || ""}`
      : "drops in Combat";
function trkNeeds() {
  const T = S.track;
  if (!T) return null;
  if ("feat" === T.k) {
    const d = FH_DEF.find((x) => x[0] === T.id),
      k = fhLvl(T.id);
    if (!d || k >= FH_MAX) return null;
    const t = fhPlan()[T.id][k];
    return {
      title: `${d[1]} ${d[2]} → Lv ${k + 1}`,
      rows: [{ icon: fhIcon(t), name: fhLabel(t), have: fhHave(t, k), need: t.qty, src: fhSrcFor(t) }],
    };
  }
  if ("goal" === T.k) {
    const c = (CHX().list || []).find((x) => x.k + ":" + x.id + ":" + (x.n || "") === T.id);
    if (!c) return null;
    const [a, b] = chProg(c),
      title =
        "🎯 " +
        chTitle(c)
          .replace(/<[^>]+>/g, "")
          .trim();
    if ("make" === c.k) {
      const mk = chMaker()[c.id],
        rows = [];
      if (mk)
        for (const [i, q] of Object.entries(mk.inp || {}))
          ITEMS[i] && rows.push({ icon: itemIcon(i), name: ITEMS[i].name, have: have(i), need: q, src: fhSource(i) || null });
      rows.push({
        icon: itemIcon(c.id),
        name: ITEMS[c.id].name,
        have: a,
        need: Math.max(1, b),
        src: mk ? { sk: chSkillOf(mk), st: mk.st, aid: mk.id, lvl: mk.lvl } : null,
      });
      const nx = chChain(c.id)[0];
      return {
        goal: c,
        title: title,
        rows: rows,
        next: nx ? { txt: nx.txt.replace(/<[^>]+>/g, ""), src: { sk: nx.sk, st: nx.st, aid: nx.act } } : null,
      };
    }
    if ("shed" === c.k) {
      let rows = [];
      try {
        const inp = acNeeds({ acK: "shed", acSk: c.id, acN: c.n }).inp;
        rows = Object.entries(inp).map(([i, q]) => ({
          icon: itemIcon(i),
          name: ITEMS[i]?.name || i,
          have: have(i),
          need: q,
          src: fhSource(i),
        }));
      } catch (e) {}
      const miss = rows.find((r) => r.have < r.need);
      return {
        goal: c,
        title: title,
        rows: rows,
        next: miss
          ? {
              txt: `Get ${fmt(miss.need - miss.have)} more ${miss.name} (${fhSrcText(miss.src)}), then build it in the Village`,
              src: miss.src,
            }
          : { txt: "Everything is ready: build it in the Village", src: { village: 1 } },
      };
    }
    return {
      goal: c,
      title: title,
      rows: [
        {
          icon:
            "gather" === c.k
              ? itemIcon(c.id)
              : "kill" === c.k
                ? `<span class="emo">${MONSTER_BY_ID[c.id]?.icon || "⚔️"}</span>`
                : `<span class="emo">${SKILLS[c.id]?.icon || "🎯"}</span>`,
          name:
            "gather" === c.k
              ? ITEMS[c.id].name
              : "kill" === c.k
                ? MONSTER_BY_ID[c.id]?.name
                : "level" === c.k
                  ? `${SKILLS[c.id].name} level`
                  : "",
          have: a,
          need: Math.max(1, b),
          src: { goal: c },
        },
      ],
    };
  }
  if ("house" === T.k) {
    const a = ACTIONS[T.id];
    if (!a || a.retired) return null;
    const hx = ("undefined" != typeof HX_HOUSES ? HX_HOUSES : []).find((h) => T.id.startsWith(`hx_b_${h[0]}_`));
    return {
      title: hx ? `${hx[2]} ${hx[1]} upgrade` : `🔨 ${String(a.name || "Build").replace(/<[^>]*>/g, "")}`,
      rows: Object.entries(a.inp || {}).map(([i, q]) => ({
        icon: itemIcon(i),
        name: ITEMS[i]?.name || i,
        have: have(i),
        need: q,
        src: fhSource(i),
      })),
    };
  }
  return null;
}
function trkDraw() {
  let el = document.getElementById("trk");
  const N = (() => {
    try {
      return trkNeeds();
    } catch (e) {
      return null;
    }
  })();
  if (!N || !S?.tut?.done) return (el && el.remove(), void document.body.classList.remove("has-trk"));
  el || ((el = document.createElement("div")), (el.id = "trk"), document.body.appendChild(el));
  const done = N.rows.every((r) => r.have >= r.need),
    html = `<button class="trk-main" data-act="trk-open"><b>${N.title}</b>${N.rows.map((r) => `<span class="trk-row ${r.have >= r.need ? "ok" : ""}">${r.icon}${N.goal && 1 === N.rows.length ? `<em class="trk-gn">${r.name}</em>` : ""}<i>${stk(r.have, r.need)}/${fmt(r.need)}</i></span>`).join("")}${done && !N.goal ? '<span class="trk-ready">Ready to build!</span>' : ""}${N.next && !done ? `<small class="trk-nx">➜ ${N.next.txt}</small>` : ""}</button><button class="trk-x" data-act="trk-off" aria-label="stop tracking">✕</button>`;
  (el.dataset.h !== html && ((el.innerHTML = html), (el.dataset.h = html)),
    el.classList.toggle("done", done),
    document.body.classList.add("has-trk"));
}
function trkOpen() {
  const N = trkNeeds();
  if (!N) return;
  const next = N.next
      ? `<div class="trk-next"><b>Next:</b> ${N.next.txt}${N.next.src?.st || N.next.src?.village ? ' <button class="btn small" data-act="trk-gonext">Go</button>' : ""}</div>`
      : "",
    btns = N.goal
      ? '<div class="row-between"><button class="btn ghost" data-act="trk-off">Stop tracking</button></div>'
      : `<div class="row-between"><button class="btn" data-act="trk-build">${N.rows.every((r) => r.have >= r.need) ? "🔨 Build now" : "Open in Village"}</button><button class="btn ghost" data-act="trk-off">Stop tracking</button></div>`;
  openModal(
    `<div class="item-modal"><h2>${N.title}</h2>${next}<div class="ai-list">${N.rows.map((r, i) => `<div class="ai-row fh-src">${r.icon}<span><b>${r.name}</b> <span class="${r.have >= r.need ? "cb-green" : ""}">${stk(r.have, r.need)}/${fmt(r.need)}</span><small>${r.src?.goal ? "Tap Go to head there" : r.have >= r.need ? "✅ got it" : `From: ${fhSrcText(r.src)}`}</small></span>${r.have < r.need && (r.src?.st || r.src?.goal) ? `<button class="btn small" data-act="trk-go" data-i="${i}">Go</button>` : ""}</div>`).join("")}</div>${btns}</div>`,
  );
}
function fhCard([id, icon, name, sk, sup]) {
  const k = fhLvl(id),
    mx = k >= FH_MAX,
    t = mx ? null : fhPlan()[id][k],
    tracked = "feat" === S.track?.k && S.track.id === id;
  let body = `<p class="muted small">Fully built · ${SKILLS[sk].name} +${fhPct(k)}% speed</p>`;
  if (!mx && t) {
    const h = fhHave(t, k),
      ok = h >= t.qty,
      s = fhSrcFor(t);
    body = `<div class="hx-needs"><button class="hx-need fh-need ${ok ? "ok" : ""}" data-act="fh-src" data-id="${id}">${fhIcon(t)}<b>${stk(h, t.qty)}/${fmt(t.qty)}</b><small>${fhLabel(t)} · ${fhSrcText(s)} ›</small></button></div>\n      <div class="fh-btns"><button class="btn ${ok ? "vg-ok" : "vg-no"}" data-act="fh-build" data-id="${id}">🔨 Build Lv ${k + 1}</button><button class="btn ghost ${tracked ? "on" : ""}" data-act="fh-track" data-id="${id}">${tracked ? "📍 Tracking" : "📍 Track"}</button></div>`;
  }
  !mx && !fhOpen(id, k) && (body = `<p class="muted small">🔒 ${fhGateTxt(id, k)}</p>`);
  return `<div class="fh-card" data-fh="${id}"><div class="fh-head"><span class="fh-ic">${icon}</span><div><b>${name}</b> <span class="muted">${k}/${FH_MAX}</span><small><i class="gi gi-sk-${sk}"></i> ${SKILLS[sk].name} +${fhPct(k)}%${mx ? "" : ` → +${fhPct(k + 1)}%`} speed · built with <i class="gi gi-sk-${sup}"></i> ${SKILLS[sup].name}</small></div></div>${body}</div>`;
}
function fhRow([id, icon, name, sk, sup]) {
  const k = fhLvl(id),
    mx = k >= FH_MAX,
    t = mx ? null : fhPlan()[id][k],
    tracked = "feat" === S.track?.k && S.track.id === id;
  let need = "";
  if (!mx && t) {
    const h = fhHave(t, k),
      ok = h >= t.qty,
      src = fhSrcFor(t);
    need = `<div class="hx-needs"><button class="hx-need fh-need ${ok ? "ok" : ""}" data-act="fh-src" data-id="${id}">${fhIcon(t)}<b>${stk(h, t.qty)}/${fmt(t.qty)}</b><small>${fhLabel(t)} · ${fhSrcText(src)} ›</small></button></div>\n      <div class="fh-btns"><button class="btn small ${ok ? "vg-ok" : "vg-no"}" data-act="fh-build" data-id="${id}">🔨 Build</button><button class="btn small ghost ${tracked ? "on" : ""}" data-act="fh-track" data-id="${id}">${tracked ? "📍 Tracking" : "📍 Track"}</button></div>`;
  }
  !mx && !fhOpen(id, k) && (need = `<p class="muted small">🔒 ${fhGateTxt(id, k)}</p>`);
  return `<div class="ac-row fh-row" data-fh="${id}"><div class="ac-h"><b>${icon} ${name}</b> <small>${mx ? "max" : `level ${k}/${FH_MAX}`}</small><small class="ac-eff">${SKILLS[sk].name} +${fhPct(k)}% speed${mx ? "" : ` → +${fhPct(k + 1)}%`} · built with ${SKILLS[sup].name}</small></div>${need}</div>`;
}
(setInterval(() => {
  try {
    trkDraw();
  } catch (e) {}
}, 1e3),
  (VIEWS.village = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      ((h = h.replace(
        /(<button class="btn([^"]*)" data-act="hx-go" data-id="([^"]+)">[^<]*<\/button>)/g,
        (m, b, cls, id) =>
          `<span class="fh-btns">${b}<button class="btn${/small/.test(cls) ? " small" : ""} ghost ${"house" === S.track?.k && S.track.id === id ? "on" : ""}" data-act="hx-track" data-id="${id}">${"house" === S.track?.k && S.track.id === id ? "📍 Tracking" : "📍 Track"}</button></span>`,
      )),
        (h = h.replace(/<span class="hx-need ?(ok)?">(.*?)<small>([^<]*)<\/small><\/span>/g, (m, ok, mid, nm) => {
          const id = Object.keys(ITEMS).find((i) => ITEMS[i].name === nm),
            s = id && fhSource(id);
          return `<span class="hx-need ${ok || ""}">${mid}<small>${nm}${s ? ` · ${fhSrcText(s)}` : ""}</small></span>`;
        })));
      try {
        if (!S?.tut?.done) return h;
        const placed = new Set();
        for (const [hid, , , sts] of HX_HOUSES) {
          const sks = new Set(sts.map((st) => STATIONS[st]?.skill)),
            rows = FH_DEF.filter((d) => sks.has(d[3]) && !placed.has(d[0]));
          (rows.forEach((d) => placed.add(d[0])),
            rows.length &&
              (h = h.replace(
                new RegExp(
                  `(<div class="panel hx-card" id="hx-${hid}">[\\s\\S]*?<summary>)Accessories(</summary>)([\\s\\S]*?)(</details>)`,
                ),
                (m, a, b, mid, end) => `${a}Features${b}${rows.map(fhRow).join("")}${mid}${end}`,
              )));
        }
        const left = FH_DEF.filter((d) => !placed.has(d[0]));
        left.length && (h += `<div class="panel"><h3>🧰 Features</h3>${left.map(fhRow).join("")}</div>`);
      } catch (e) {}
      h = h.replace(/<summary>Accessories<\/summary>/g, "<summary>Features</summary>");
      try {
        const T = document.createElement("template");
        T.innerHTML = h;
        for (const [hid, , , sts] of HX_HOUSES) {
          const d = T.content.querySelector(`#hx-${hid} details`);
          if (!d) continue;
          const sks = [...new Set(sts.map((st) => STATIONS[st]?.skill).filter(Boolean))],
            rows = [...d.querySelectorAll(":scope > .ac-row")],
            skOf = (r) => r.dataset.sk || FH_DEF.find((x) => x[0] === r.dataset.fh)?.[3],
            cols = sks.map((sk) => {
              const c = document.createElement("div");
              return (
                (c.className = "ac-col"),
                (c.innerHTML = `<h4><i class="gi gi-sk-${sk}"></i> ${SKILLS[sk].name}</h4>`),
                rows.filter((r) => skOf(r) === sk).forEach((r) => c.appendChild(r)),
                c
              );
            }),
            wrap = document.createElement("div");
          ((wrap.className = `ac-cols n${cols.length}`), cols.forEach((c) => wrap.appendChild(c)));
          const shared = rows.filter((r) => !sks.includes(skOf(r)));
          if ((d.querySelector("summary").after(wrap), shared.length)) {
            const sh = document.createElement("div");
            ((sh.className = "ac-shared"),
              (sh.innerHTML = "<h4>🏠 Whole house</h4>"),
              shared.forEach((r) => sh.appendChild(r)),
              wrap.after(sh));
          }
        }
        h = T.innerHTML;
      } catch (e) {}
      return h;
    })(VIEWS.village)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act^="fh-"],[data-act^="trk-"],[data-act="hx-track"]');
      if (!b) return;
      const act = b.dataset.act;
      if ((e.stopImmediatePropagation(), e.preventDefault(), "fh-build" === act)) return fhBuild(b.dataset.id);
      if ("fh-track" === act || "hx-track" === act) {
        const k = "fh-track" === act ? "feat" : "house";
        return (
          (S.track = S.track?.k === k && S.track.id === b.dataset.id ? null : { k: k, id: b.dataset.id }),
          (UI.force = !0),
          render(),
          void trkDraw()
        );
      }
      if ("fh-src" === act) {
        const d = FH_DEF.find((x) => x[0] === b.dataset.id),
          k = fhLvl(d[0]),
          t = fhPlan()[d[0]][k],
          s = fhSrcFor(t);
        return void openModal(
          `<div class="item-modal"><h2>${fhIcon(t)} ${fhLabel(t)}</h2><p>Needed: <b>${fmt(t.qty)}</b> for ${d[1]} ${d[2]} level ${k + 1}. You have <b>${fmt(fhHave(t, k))}</b>.</p>\n      <p class="muted">${"theft" === t.kind ? `Every successful theft from a target of Thieving level ${t.lvl} or higher counts.` : "alch" === t.kind ? "Essence from Alchemy circles." : "bones" === t.kind ? "Bones are offered at the build site: you get the Prayer XP when you build." : ""} From: <b>${fhSrcText(s)}</b></p>\n      <div class="row-between"><button class="btn" data-act="trk-go1" data-id="${d[0]}">Take me there</button><button class="btn ghost" data-act="fh-track" data-id="${d[0]}">📍 Track</button></div></div>`,
        );
      }
      if ("trk-go1" === act) {
        const k = fhLvl(b.dataset.id),
          s = fhSrcFor(fhPlan()[b.dataset.id][k]);
        return s?.st ? fhGo(s.sk, s.st, s.aid) : (closeModal(), go("combat"));
      }
      if ("trk-open" === act) return trkOpen();
      if ("trk-gonext" === act) {
        const n = trkNeeds()?.next;
        if (!n) return;
        return n.src?.village ? (closeModal(), void go("village")) : fhGo(n.src.sk, n.src.st, n.src.aid);
      }
      if ("trk-off" === act) return ((S.track = null), closeModal(), trkDraw(), (UI.force = !0), void render());
      if ("trk-go" === act) {
        const r = trkNeeds()?.rows[+b.dataset.i];
        if (!r) return;
        return r.src?.goal ? chGoTo(r.src.goal) : r.src?.st ? fhGo(r.src.sk, r.src.st, r.src.aid) : (closeModal(), go("combat"));
      }
      if ("trk-build" === act) {
        const T = S.track;
        if ((closeModal(), "feat" === T?.k && trkNeeds()?.rows.every((r) => r.have >= r.need))) return fhBuild(T.id);
        (go("village"),
          setTimeout(() => {
            const el = document.querySelector("feat" === T?.k ? `[data-fh="${T.id}"]` : `[data-id="${T?.id}"]`);
            el?.scrollIntoView({ block: "center" });
          }, 60));
      }
    },
    !0,
  ),
  (vgBuild = ((o) =>
    function (id) {
      const x0 = S.xp?.construction || 0,
        r = o.apply(this, arguments);
      try {
        "house" === S.track?.k && S.track.id === id && (S.xp?.construction || 0) > x0 && (S.track = null);
      } catch (e) {}
      return (trkDraw(), r);
    })(vgBuild)),
  (render = ((o) =>
    function () {
      const v = document.getElementById("view"),
        top = v ? v.scrollTop : 0,
        same = UI.view,
        open = v ? [...v.querySelectorAll("details")].map((d) => d.open) : [],
        r = o.apply(this, arguments);
      try {
        if (v && UI.view === same) {
          const ds = v.querySelectorAll("details");
          (ds.length === open.length &&
            ds.forEach((d, i) => {
              d.open !== open[i] && (d.open = open[i]);
            }),
            Math.abs(v.scrollTop - top) > 1 && (v.scrollTop = top));
          const imgs = [...v.querySelectorAll("img")].filter((i) => !i.complete);
          if (imgs.length) {
            const t0 = Date.now(),
              my = ++FH_PIN,
              hold = () => {
                my !== FH_PIN ||
                  FH_TOUCH > t0 ||
                  Date.now() - t0 > 1500 ||
                  UI.view !== same ||
                  (Math.abs(v.scrollTop - top) > 1 && (v.scrollTop = top), imgs.some((i) => !i.complete) && requestAnimationFrame(hold));
              };
            (imgs.forEach((i) => i.addEventListener("load", () => requestAnimationFrame(hold), { once: !0 })), requestAnimationFrame(hold));
          }
        }
      } catch (e) {}
      return r;
    })(render)));
let FH_PIN = 0,
  FH_TOUCH = 0;
for (const ev of ["touchstart", "wheel", "keydown", "mousedown"])
  window.addEventListener(
    ev,
    () => {
      FH_TOUCH = Date.now();
    },
    { passive: !0, capture: !0 },
  );
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.has-trk #view{padding-bottom:90px}\n.ac-cols{display:grid;gap:10px;margin-top:6px}.ac-cols.n2{grid-template-columns:1fr 1fr}\n.ac-col{min-width:0;display:flex;flex-direction:column}.ac-col h4,.ac-shared h4{margin:4px 0 2px;font-size:.8rem;color:#ffd86a;text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid rgba(200,154,58,.35);padding-bottom:3px}\n.ac-shared{margin-top:10px}.ac-shared .ac-row{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center}.ac-shared .ac-row .ac-h{grid-column:1/-1}\n.ac-col .ac-h{flex-direction:column;align-items:flex-start;gap:0}.ac-col .ac-eff{margin-left:0!important}\n.ac-col .hx-needs{display:flex;flex-direction:column;gap:4px}.ac-col .hx-need{max-width:100%;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:4px}.ac-col .hx-need>b{flex:none}.ac-col .hx-need small{min-width:0;flex:1;overflow-wrap:break-word}.fh-need .emo{font-size:1.15rem;line-height:1}.ac-col .hx-need small{font-size:.68rem}\n.ac-col .fh-btns .btn{flex:1}\n@media(max-width:420px){.ac-cols.n2{gap:6px}.ac-col .hx-need{padding:3px 5px}}\n.fh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px}\n.fh-card{border:1px solid rgba(200,154,58,.35);border-radius:10px;padding:8px;background:rgba(14,19,29,.45);display:flex;flex-direction:column;gap:6px}\n.fh-head{display:flex;gap:8px;align-items:center}.fh-head small{display:block;color:var(--muted);font-size:.75rem}.fh-ic{font-size:1.6rem;flex:none}\n.fh-btns{display:flex;gap:6px;flex-wrap:wrap}.fh-btns .btn.on{border-color:#ffd86a;color:#ffd86a}\nbutton.hx-need.fh-need{cursor:pointer;font:inherit;color:inherit;text-align:left}\n.hx-need small{white-space:normal}\n#trk{position:fixed;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 64px);z-index:60;display:flex;gap:6px;max-width:560px;margin:0 auto}\n#trk .trk-main{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 10px;border-radius:10px;border:1px solid rgba(200,154,58,.7);background:rgba(14,19,29,.94);color:#f3e6c4;font:inherit;font-size:.8rem;text-align:left;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.5)}\n#trk .trk-main b{width:100%;font-size:.72rem;color:#ffd86a;text-transform:uppercase;letter-spacing:.03em}\n#trk .trk-row{display:inline-flex;align-items:center;gap:4px}#trk .trk-row .gi,#trk .trk-row img{width:20px;height:20px}#trk .trk-row.ok i{color:#7be07b}\n#trk .trk-nx{width:100%;color:#cfd6e6;font-size:.7rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.trk-next{margin:6px 0;padding:8px;border-radius:8px;background:rgba(255,216,106,.1);border:1px solid rgba(255,216,106,.35);font-size:.85rem}\n#trk .trk-gn{font-style:normal;margin-right:4px}#trk .trk-ready{color:#7be07b;font-weight:700}#trk.done .trk-main{border-color:#7be07b}\n#trk .trk-x{flex:none;width:34px;border-radius:10px;border:1px solid rgba(200,154,58,.5);background:rgba(14,19,29,.94);color:#f3e6c4;cursor:pointer}\n.fh-src{display:flex;align-items:center;gap:8px}.fh-src>.emo,.fh-src>span:first-child:not(:only-child){flex:none;min-width:30px}.fh-src>span{flex:1}.fh-src small{display:block}\n@media(min-width:900px){#trk{left:auto;right:16px;bottom:16px;width:380px}}"),
    document.head.appendChild(s));
}
//# sourceURL=features.js
