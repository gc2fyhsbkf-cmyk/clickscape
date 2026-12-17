const uxMetal = (id) => (ITEMS[id]?.name || "").split(" ")[0],
  uxCrewTool = (sk) => {
    try {
      if (!AC_SLOT?.[sk] || null == acShed(sk)) return null;
      const a = acShedTool(sk)?.id,
        k = S.shedKeep?.[sk];
      return k && ITEMS[k] && (!a || wpToolMult(k) > wpToolMult(a)) ? k : a || null;
    } catch (e) {
      return null;
    }
  },
  uxMyTool = (sk) => {
    const slot = (UI.curStation && STATIONS[UI.curStation]?.skill === sk && STATIONS[UI.curStation]?.tool) || AC_SLOT?.[sk];
    return (slot && S.equip?.[slot]) || null;
  };
VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const sk = UI.skill;
      if (!AC_SLOT?.[sk] || !h.includes("cb-chips")) return h;
      const t = document.createElement("div");
      t.innerHTML = h;
      const crew = uxCrewTool(sk),
        mine = uxMyTool(sk),
        shed = AC_SHEDS.find((x) => x[0] === sk)?.[3] || "tool shed";
      let cm = crew ? wpToolMult(crew) : 1,
        mm = mine && ITEMS[mine] ? wpToolMult(mine) : 1,
        gx = "";
      try {
        const st = UI.curStation && STATIONS[UI.curStation]?.skill === sk ? UI.curStation : null,
          g = st && ttFor(st);
        if (g) {
          0;   // v14.56: the chips show the tool's own multiplier; the resource-tier factor stays in the tooltip only
          const tn = (TOOL_LADDER[AC_SLOT[sk]] || []).find((t) => t && "basic_rod" !== t.id && toolRank(t.id) === g.tier);
          gx = ` · this resource is ${tn ? uxMetal(tn.id) : "tier " + g.tier}-tier: you ×${fmtD(g.you)}, crew ×${fmtD(g.crew)}`;
        }
      } catch (e) {}
      const w = t.querySelector(".pc-wtool");
      w &&
        (w.classList.toggle("cb-red", !crew),
        (w.title = crew
          ? `Crew tool: ${ITEMS[crew].name} from the ${shed} · workers ×${fmtD(cm)}${gx}`
          : `Crew tool: none. Build a ${shed} in the Village to give your workers tools`),
        (w.innerHTML =
          '<b class="ux-who">Crew</b>' +
          (crew ? itemIcon(crew) + `<small>${uxMetal(crew)} ×${fmtD(cm)}</small>` : "<small>no tool ×1</small>")));
      const y = t.querySelector('[data-act="sk-drawer"][data-id="tool"]');
      return (
        y &&
          ((y.title =
            mine && ITEMS[mine] ? `Your tool: ${ITEMS[mine].name} · your taps ×${fmtD(mm)}${gx}` : "Your tool: none · tap to equip one"),
          (y.innerHTML =
            '<b class="ux-who">You</b>' +
            (mine && ITEMS[mine] ? itemIcon(mine) + `<small>${uxMetal(mine)} ×${fmtD(mm)}</small>` : "<small>none</small>")),
          w && y.previousElementSibling !== w && w.after(y)),
        t.innerHTML
      );
    } catch (e) {
      return h;
    }
  })(VIEWS.skill);
const SC_TAGS = [
  (sk) => {
    const idle = [];
    for (const st of SKILL_STATIONS[sk] || []) {
      if (!(S.workers?.[st] > 0)) continue;
      const a = ACTIONS[S.target?.[st]];
      let ok = !!a && !a.retired;
      try {
        ok && Object.keys(a.inp || {}).length && "function" == typeof canMakeOne && (ok = canMakeOne(a));
      } catch (e) {}
      ok || idle.push(STATIONS[st].name);
    }
    return idle.length
      ? `<span class="sc-tag sc-idle" title="Idle: ${idle.join(", ")} ${idle.length > 1 ? "have" : "has"} workers but nothing to make (out of materials)">⚠️</span>`
      : "";
  },
  (sk) => {
    // v14.57: the better of your tool and the crew's, inside a ring in the other one's tier colour
    const crew = uxCrewTool(sk), mine0 = uxMyTool(sk), mine = mine0 && ITEMS[mine0] ? mine0 : null;
    if (!crew && !mine) return "";
    const tr = (id) => (id ? ITEMS[id].tier || 0 : -1), hi = tr(mine) >= tr(crew) ? mine : crew, lo = hi === mine ? crew : mine;
    const ring = String(lo ? ITEMS[lo].tier || 0 : ITEMS[hi].tier || 0).replace(".", "_");
    const tip = `You: ${mine ? ITEMS[mine].name : "no tool"} · Crew: ${crew ? ITEMS[crew].name : "no tool shed tool"}`;
    return `<span class="sc-tag sc-crew t${ring}" title="${tip}">${itemIcon(hi)}</span>`;
  },
];
VIEWS.skills = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      return h.replace(
        /<button class="skill-cell([^"]*)" data-act="skill" data-id="([a-z_]+)">([\s\S]*?)<span class="sc-name">([^<]*)<\/span>/g,
        (m, c, sk, mid, name) => {
          try {
            (LV[sk] || 1) >= (MAX_LVL[sk] || 99) &&
              ("undefined" == typeof PACE_CB || !PACE_CB.has(sk)) &&
              (mid = mid.replace(
                /(<span class="sc-icon">[\s\S]*?)(<\/span>)/,
                '$1<span class="sc-asc" title="At the level cap: this skill can ascend (bring its tribute)">🌀</span>$2',
              ));
          } catch (e) {}
          const tags = SC_TAGS.map((f) => {
            try {
              return f(sk) || "";
            } catch (e) {
              return "";
            }
          }).join("");
          return `<button class="skill-cell${c}" data-act="skill" data-id="${sk}">${mid}<span class="sc-foot"><span class="sc-name">${name}</span>${tags ? `<span class="sc-tags">${tags}</span>` : ""}</span>`;
        },
      );
    } catch (e) {
      return h;
    }
  })(VIEWS.skills);
let UX_SC = "";
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const sc = document.querySelector(".field-scroll");
      if (sc && sc.scrollWidth > sc.clientWidth && !sc.querySelector(".fn")) {
        const on = sc.querySelector(".rm-spot.on") || sc.querySelector(".rm-spot"),
          k = UI.skill + "|" + (UI.curStation || "");
        if (on && k !== UX_SC) {
          UX_SC = k;
          const a = on.getBoundingClientRect(),
            b = sc.getBoundingClientRect();
          a.width ? (sc.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2)) : (UX_SC = "");
        }
      }
      sc || (UX_SC = "");
    } catch (e) {}
    return r;
  })(render);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".ux-who{font-size:.62rem;text-transform:uppercase;letter-spacing:.03em;color:#ffd86a;margin-right:2px}\n.pc-wtool.cb-red .ux-who{color:#ff8a7a}\n.sc-foot{grid-column:1/-1;width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0}\n.sc-foot .sc-name{flex:1 1 auto;min-width:0;margin:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sc-tags{display:inline-flex;gap:3px;flex:none}\n.sc-idle{border-color:#e0a030;font-size:13px;line-height:18px;width:20px;height:20px;justify-content:center;align-items:center;animation:scIdle 1.6s ease-in-out infinite}\n@keyframes scIdle{50%{box-shadow:0 0 6px #e0a030}}\n.sc-icon{position:relative}.sc-asc{position:absolute;right:-12px;top:-4px;font-size:14px;filter:drop-shadow(0 0 3px #b48cff);animation:scAsc 3s linear infinite}\n@keyframes scAsc{to{transform:rotate(360deg)}}\n.sc-tag{display:inline-flex;background:#1d1710;border:1.5px solid #c98a4b;border-radius:50%;padding:1px;line-height:0}\n.sc-crew.t2{border-color:#a9b0b8}.sc-crew.t3{border-color:#f2c94c}.sc-crew.t3_5,.sc-crew.t4{border-color:#7fb3ff}.sc-crew.t5{border-color:#5fd38a}.sc-crew.t6{border-color:#ff7a3c}\n.sc-tag .ico,.sc-tag svg{width:18px!important;height:18px!important}"),
    document.head.appendChild(s));
}
((fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments);
    try {
      return h.replace(
        /<button class="fn ([^"]*\bon\b[^"]*)"([^>]*?)data-act="target" data-st="([a-z_]+)"/g,
        (m, c, mid, s) => `<button class="fn ${c}"${mid}data-act="target" data-st="${s}" data-tap="${s}"`,
      );
    } catch (e) {
      return h;
    }
  })(fieldHTML)),
  (VIEWS.skill = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const t = document.createElement("template");
        t.innerHTML = h;
        const res = t.content.querySelector(".fres"),
          bar = t.content.querySelector(".fbar");
        if (
          res &&
          bar &&
          innerWidth < innerHeight &&
          !window.NO_FRES_MOVE &&
          res.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING
        )
          return (bar.after(res), res.classList.add("fres-below"), t.innerHTML);
      } catch (e) {}
      return h;
    })(VIEWS.skill)));
{
  const s = document.createElement("style");
  ((s.textContent =
    '.fn.on[data-tap]{touch-action:manipulation;cursor:pointer}.fn.on[data-tap]::after{content:"tap";position:absolute;left:50%;top:-14px;transform:translateX(-50%);font:700 9px sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#ffe08a;text-shadow:0 0 3px #000;pointer-events:none;opacity:.85}'),
    document.head.appendChild(s));
}
{
  const s = document.createElement("style");
  ((s.textContent = ".fres.fres-below{margin-top:8px;max-height:none}"), document.head.appendChild(s));
}
(window.addEventListener(
  "click",
  (e) => {
    e.target.closest?.(".fn.on[data-tap]") && e.stopImmediatePropagation();
  },
  !0,
),
  setInterval(() => {
    try {
      if ("function" != typeof tutOn || !tutOn()) return;
      const el = tutTarget(),
        sc = el?.closest?.(".field-scroll");
      if (!sc) return;
      const a = el.getBoundingClientRect(),
        b = sc.getBoundingClientRect();
      (a.left < b.left + 8 || a.right > b.right - 8) && (sc.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2));
    } catch (e) {}
  }, 400));
//# sourceURL=uifix.js
