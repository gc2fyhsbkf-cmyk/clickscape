function sgSplit(o, st) {
  const sts = (SKILL_STATIONS[STATIONS[st]?.skill] || []).filter((x) => STATIONS[x] && ACTIONS[S.target?.[x]]);
  if (sts.length < 2 || !FIELD[st]?.room) return null;
  const sec = sts.map((x) => {
      const t = document.createElement("template");
      t.innerHTML = o.call(this, x);
      const ids = [];
      for (const e of t.content.querySelector(".fr-list")?.children || []) {
        if (e.classList.contains("fr-sub")) break;
        e.dataset?.id && ITEMS[e.dataset.id] && ids.push(e.dataset.id);
      }
      const a = ACTIONS[S.target[x]],
        flow =
          {
            furnace: "ores → bars",
            anvil: "bars → items",
            sawmill: "logs → planks",
            stonecut: "stone → slabs",
            field: "seeds → crops",
            pasture: "animals → produce",
          }[x] || "";
      return `<div class="fr-sec ${x === st ? "on" : ""}"><h4>${STATIONS[x].name}${flow ? ` <small>(${flow})</small>` : ""}</h4><div class="fr-grid">${sgSmart(
        x,
        ids,
      )
        .slice(0, 12)
        .map(
          (id) =>
            `<button class="fr-tile ${a.out?.[id] ? "cur" : ""}" data-act="item" data-id="${id}" title="${ITEMS[id].name}">${SG_WHY[id] ? `<em class="fr-why">${SG_WHY[id][0]}</em>` : ""}${itemIcon(id)}<b data-count="${id}" data-stk="${q}" class="${have(id) >= q ? `stk ${qtyClass(have(id))}` : ""}">${stkTxt(have(id))}</b></button>`,
        )
        .join("")}</div></div>`;
    }),
    LG = {
      "🔧": "a tool for you to wear",
      "🧰": "for a tool shed (your crew's tools)",
      "🛡️": "finishes your set",
      "🌀": "needed to ascend",
    },
    marks = [...new Set(Object.values(SG_WHY).map((w) => w[0]))].filter((m) => sec.some((h) => h.includes(m))),
    legend = marks.length
      ? `<div class="fr-legend">${marks.map((m) => `<span><em class="fr-why">${m}</em> ${LG[m] || ""}</span>`).join("")}</div>`
      : "";
  return `<div class="fres panel fr-g fr-split">${sec.join("")}${legend}</div>`;
}
fieldStock = ((o) =>
  function (st) {
    try {
      const sp = sgSplit(o, st);
      if (sp) return sp;
    } catch (e) {}
    const h = o.apply(this, arguments);
    try {
      const t = document.createElement("template");
      t.innerHTML = h;
      const box = t.content.querySelector(".fres"),
        list = box?.querySelector(".fr-list");
      if (!list) return h;
      const title = box.querySelector("h3")?.innerHTML || "💰 Resources",
        prod = [],
        mat = [];
      let into = prod;
      for (const e of list.children) {
        if (e.classList.contains("fr-sub")) {
          into = mat;
          continue;
        }
        const id = e.dataset?.id;
        id && ITEMS[id] && into.push(id);
      }
      prod.splice(0, prod.length, ...sgSmart(st, prod));
      const tile = (id) =>
          `<button class="fr-tile ${sgCur(st, id) ? "cur" : ""}" data-act="item" data-id="${id}" title="${ITEMS[id].name}${SG_WHY[id] ? " · " + SG_WHY[id][1] : ""}">${SG_WHY[id] ? `<em class="fr-why">${SG_WHY[id][0]}</em>` : ""}${itemIcon(id)}<b data-count="${id}" data-stk="${q}" class="${have(id) >= q ? `stk ${qtyClass(have(id))}` : ""}">${stkTxt(have(id))}</b></button>`,
        grid = (ids) => `<div class="fr-grid">${ids.map(tile).join("") || '<small class="muted">Nothing yet</small>'}</div>`,
        tab = mat.length && "mat" === UI.frTab ? "mat" : "prod",
        tabs = mat.length
          ? `<div class="fr-tabs"><button class="${"prod" === tab ? "on" : ""}" data-act="fr-tab" data-id="prod">${title.replace(/^💰\s*/, "📦 ")}</button><button class="${"mat" === tab ? "on" : ""}" data-act="fr-tab" data-id="mat">⛏️ Materials</button></div>`
          : `<h3>${title}</h3>`,
        marks = [...new Set(prod.map((id) => SG_WHY[id]?.[0]).filter(Boolean))],
        LG = {
          "🔧": "a tool for you to wear",
          "🧰": "for a tool shed (your crew's tools)",
          "🛡️": "finishes your set",
          "🌀": "needed to ascend",
        };
      return `<div class="fres panel fr-g" data-tab="${tab}">${tabs}${marks.length ? `<div class="fr-legend">${marks.map((m) => `<span><em class="fr-why">${m}</em> ${LG[m] || ""}</span>`).join("")}</div>` : ""}<div class="fr-pane" data-pane="prod">${grid(prod)}</div>${mat.length ? `<div class="fr-pane" data-pane="mat">${grid(mat)}</div>` : ""}</div>`;
    } catch (e) {
      return h;
    }
  })(fieldStock);
const SG_WHY = {};
function sgSmart(st, ids) {
  const sk = STATIONS[st]?.skill,
    L = LV[sk] || 1,
    acts = (STATION_ACTIONS[st] || []).filter(
      (a) => a && !a.retired && !a.hx && !("function" == typeof profIsVar && profIsVar(a)) && (a.lvl || 1) <= L && a.lvl < 9999,
    ),
    made = new Set();
  for (const a of acts) for (const o of Object.keys(a.out || {})) ITEMS[o] && made.add(o);
  const cats = { tool: [], shed: [], set: [], asc: [] },
    why = {},
    put = (c, id, w) => {
      ITEMS[id] && made.has(id) && !why[id] && ((why[id] = w), cats[c].push(id));
    },
    curOut = Object.keys(ACTIONS[S.target?.[st]]?.out || {}).filter((o) => ITEMS[o]);
  try {
    const skOf = {};
    for (const x of Object.values(STATIONS)) x.tool && !skOf[x.tool] && (skOf[x.tool] = x.skill);
    const cand = [];
    for (const slot of Object.keys(TOOL_LADDER)) {
      const cur = S.equip?.[slot],
        cr = cur && ITEMS[cur] ? toolRank(cur) : -1,
        sk2 = skOf[slot];
      let best = null;
      for (const t of TOOL_LADDER[slot] || [])
        t && made.has(t.id) && toolRank(t.id) > cr && reqOk(t.req) && (!best || toolRank(t.id) > toolRank(best)) && (best = t.id);
      if (!best || have(best)) continue;
      const rq = Math.max(1, ...Object.values(ITEMS[best].req || {}).filter((v) => "number" == typeof v && v < 9999));
      cand.push([best, (cur ? 0 : 1e3) + ((LV[sk2] || 1) - rq), cur]);
    }
    cand.sort((x, y) => y[1] - x[1]);
    for (const [best, , cur] of cand)
      put("tool", best, [
        "🔧",
        cur && ITEMS[cur]
          ? `a better tool to wear than your ${ITEMS[cur].name}`
          : `you have no ${SKILLS[skOf[ITEMS[best].slot]]?.name || ""} tool: wear this`,
      ]);
  } catch (e) {}
  try {
    for (const [ssk] of AC_SHEDS) {
      const n = (acShed(ssk) ?? -1) + 1,
        T = AC_TIERS[ssk]?.[n];
      if (!T) continue;
      const need = acNeeds({ acK: "shed", acSk: ssk, acN: n })?.inp?.[T.id] || 0;
      have(T.id) < need && put("shed", T.id, ["🧰", `${fmt(have(T.id))}/${fmt(need)} for the ${SKILLS[ssk]?.name || ssk} tool shed`]);
    }
  } catch (e) {}
  try {
    const cur = curOut[0],
      ci = ITEMS[cur];
    if (ci?.slot && !ci.tool) {
      const metal = (ci.name || "").split(" ")[0],
        fam = (id) =>
          /^rm_.*_r_|_rbow$|armguard/.test(id) ? "r" : /^rm_.*_m_|_mstaff$|_tome/.test(id) ? "m" : /ward/.test(id) ? "w" : "x";
      for (const id of made) {
        const it = ITEMS[id];
        id === cur ||
          !it.slot ||
          it.tool ||
          fam(id) !== fam(cur) ||
          (it.name || "").split(" ")[0] !== metal ||
          have(id) ||
          Object.values(S.equip || {}).includes(id) ||
          put("set", id, ["🛡️", `completes your ${metal} set`]);
      }
    }
  } catch (e) {}
  try {
    for (const k of SKILL_ORDER)
      if (!((LV[k] || 1) < (MAX_LVL[k] || 99) - 10))
        for (const [id, q] of skCost(k)?.items || [])
          have(id) < q && put("asc", id, ["🌀", `${fmt(have(id))}/${fmt(q)} to ascend ${SKILLS[k].name}`]);
  } catch (e) {}
  const r = [...curOut],
    seen = new Set(r),
    order = ["shed", "set", "asc"];
  for (const id of cats.tool) seen.has(id) || (seen.add(id), r.push(id));
  for (let i = 0; order.some((c) => cats[c][i]); i++)
    for (const c of order) {
      const id = cats[c][i];
      id && !seen.has(id) && (seen.add(id), r.push(id));
    }
  for (const id of ids) !seen.has(id) && have(id) > 0 && (seen.add(id), r.push(id));
  for (const id of ids) seen.has(id) || (seen.add(id), r.push(id));
  for (const id of Object.keys(SG_WHY)) made.has(id) && delete SG_WHY[id];
  return (Object.assign(SG_WHY, why), r);
}
function sgCur(st, id) {
  const a = ACTIONS[S.target?.[st]];
  return !!a && !!a.out?.[id];
}
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="fr-tab"]');
    if (!b) return;
    (e.stopImmediatePropagation(), (UI.frTab = b.dataset.id));
    const box = b.closest(".fres");
    box && ((box.dataset.tab = UI.frTab), box.querySelectorAll('[data-act="fr-tab"]').forEach((x) => x.classList.toggle("on", x === b)));
  },
  !0,
);
const sgReqHTML = (a) => {
  const ins = Object.entries(a?.inp || {});
  return ins.length
    ? `<div class="fb-req"><small>Needs</small>${ins.map(([id, q]) => `<span class="fq ${have(id) >= q ? "" : "short"}" data-req="${id}" data-q="${q}" title="${ITEMS[id]?.name || id}">${itemIcon(id)}<b data-count="${id}" data-stk="${q}" class="${have(id) >= q ? `stk ${qtyClass(have(id))}` : ""}">${stkTxt(have(id))}</b><i>/${fmt(q)}</i></span>`).join("")}</div>`
    : "";
};
((VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const a = ACTIONS[S.target?.[UI.curStation]],
        r = a && sgReqHTML(a);
      if (r) {
        const t = document.createElement("template");
        t.innerHTML = h;
        const st = t.content.querySelector(".fbar .fb-stats");
        st && (st.insertAdjacentHTML("beforeend", r), (h = t.innerHTML));
      }
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  setInterval(() => {
    try {
      document.querySelectorAll(".fq[data-req]").forEach((e) => e.classList.toggle("short", have(e.dataset.req) < +e.dataset.q));
    } catch (e) {}
  }, 1e3),
  (fieldHTML = ((o) =>
    function (st) {
      let h = o.apply(this, arguments);
      const F = FIELD[st];
      if (!F?.room) return h;
      try {
        const done = new Set();
        for (const [sst] of ROOMS[F.room].spots) {
          if (done.has(sst)) continue;
          done.add(sst);
          const a = ACTIONS[S.target?.[sst]],
            ins = Object.entries(a?.inp || {}).slice(0, 3);
          if (!ins.length) continue;
          const chips = `<span class="rm-ins">${ins.map(([id, q]) => `<span class="${have(id) >= q ? "" : "short"}">${itemIcon(id)}${q > 1 ? `<i>${q}</i>` : ""}</span>`).join("")}</span>`;
          h = h.replace(new RegExp(`(data-act="room-pick" data-st="${sst}"[^>]*>[\\s\\S]*?<span class="rm-st">)`), (m) =>
            m.replace('<span class="rm-st">', chips + '<span class="rm-st">'),
          );
        }
      } catch (e) {}
      return h;
    })(fieldHTML)));
{
  const s = document.createElement("style");
  ((s.textContent =
    '\n.fr-g .fr-tabs{display:flex;gap:4px;margin:0 0 6px}\n.fr-g .fr-tabs button{flex:1;min-width:0;padding:5px 6px;border-radius:8px 8px 0 0;border:1px solid rgba(255,210,120,.3);background:rgba(20,16,10,.6);color:#f4e6c8;font:700 .78rem Georgia,serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fr-g .fr-tabs button.on{background:linear-gradient(#ffd86a,#e8a020);color:#2a1a04;border-color:#7a5010}\n.fr-g .fr-pane{display:none;min-height:0;overflow:auto}\n.fr-g[data-tab="prod"] [data-pane="prod"],.fr-g[data-tab="mat"] [data-pane="mat"]{display:block}\n.fr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:5px}\n.fr-tile{position:relative;aspect-ratio:1;padding:4px;border-radius:8px;border:1px solid rgba(232,192,96,.22);background:rgba(0,0,0,.28);cursor:pointer;display:grid;place-items:center}\n.fr-tile.cur{border-color:#ffd86a;box-shadow:0 0 0 1px #ffd86a inset}\n.fr-tile .ico,.fr-tile svg,.fr-tile img{width:78%!important;height:78%!important}\n.fr-why{position:absolute;left:2px;top:1px;font-style:normal;font-size:.7rem;line-height:1;filter:drop-shadow(0 0 2px #000)}\n.fr-tile b{position:absolute;right:3px;bottom:1px;font-size:.72rem;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}\n.fr-split{display:flex;flex-direction:column;gap:8px;overflow:auto}.fr-sec h4{margin:0 0 4px;font:700 .85rem Georgia,serif;color:#ffd86a}.fr-sec h4 small{color:var(--muted);font:400 .7rem sans-serif}.fr-sec:not(.on) .fr-grid{opacity:.92}\n.fb-req{display:flex;align-items:center;gap:6px;flex-wrap:wrap;grid-column:1/-1;flex-basis:100%}\n.fb-req>small{color:var(--muted);font-size:.7rem}\n.fq{display:inline-flex;align-items:center;gap:2px;padding:2px 6px;border-radius:7px;background:rgba(0,0,0,.3);border:1px solid rgba(232,192,96,.22);font-size:.78rem}\n.fq .ico,.fq svg{width:20px!important;height:20px!important}\n.fq b{color:#ffd86a}.fq i{font-style:normal;color:var(--muted)}\n.fq.short{border-color:#c84040}.fq.short b{color:#ff6a6a}\n.rm-ins{display:flex;gap:2px;justify-content:center}\n.rm-ins>span{position:relative;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.45);border:1px solid rgba(232,192,96,.35)}\n.rm-ins>span.short{border-color:#e04848}\n.rm-ins .ico,.rm-ins svg{width:15px!important;height:15px!important}\n.rm-ins i{position:absolute;right:-4px;bottom:-4px;font:700 .55rem sans-serif;font-style:normal;color:#fff;text-shadow:0 0 2px #000}'),
    document.head.appendChild(s));
}
//# sourceURL=stockgrid.js
