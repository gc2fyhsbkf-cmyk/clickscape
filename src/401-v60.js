"use strict";
// v14.60 · byproducts (sap, fish oil, stone dust, ash), richer welcome-back, pinned recipes, Job board link

// ---------- byproducts ----------
const BY_RATE = { sap: 1 / 10, sapVar: 1 / 5, fishOil: 1 / 2, stoneDust: 1 / 3, ashDM: 1 / 2 },
  BY_VARS = ["glowing_sap", "dense_sap", "bitter_sap"];
try {
  item("sap", "Tree sap", 6, { cat: "herb", desc: "Sticky sap. Woodcutting sometimes collects it (1 in 10 logs). Brewing uses it to make Ink." });
  item("glowing_sap", "Glowing sap", 40, { cat: "herb", desc: "Warm, faintly lit sap. A rare find while woodcutting (about 1 in 150 logs). Brews Searing Pitch for fire arrows." });
  item("dense_sap", "Dense sap", 40, { cat: "herb", desc: "Heavy, slow sap. A rare find while woodcutting (about 1 in 150 logs). Brews Tempering Oil for heavy arrows." });
  item("bitter_sap", "Bitter sap", 40, { cat: "herb", desc: "Sharp-smelling sap. A rare find while woodcutting (about 1 in 150 logs). Brews Arrow Venom for poison arrows." });
  item("fish_oil", "Fish oil", 5, { cat: "herb", desc: "Rendered while fishing (1 in 2 catches, you keep the fish). Brewing uses it in every slaying oil and in Searing Pitch." });
  item("stone_dust", "Stone dust", 4, { cat: "herb", desc: "Fine dust shaken loose while mining (1 in 3 ores, you keep the ore). Spellcraft binds it into Earth glyphs." });
  for (const id of ["sap", "glowing_sap", "dense_sap", "bitter_sap", "fish_oil", "stone_dust"]) ITEMS[id].blurb = ITEMS[id].desc;
  // placeholder art (tinted existing art) until the art pack lands: see BIBLE "Outstanding art"
  Object.assign(ITEM_ART, {
    sap: { v: 1, as: "vial_of_water", flt: "sepia(1) saturate(3) hue-rotate(-12deg) brightness(.95)" },
    glowing_sap: { v: 1, as: "vial_of_water", flt: "sepia(1) saturate(6) hue-rotate(-25deg) brightness(1.25)" },
    dense_sap: { v: 1, as: "vial_of_water", flt: "sepia(1) saturate(2.2) hue-rotate(-30deg) brightness(.55)" },
    bitter_sap: { v: 1, as: "vial_of_water", flt: "sepia(1) saturate(4) hue-rotate(55deg) brightness(.9)" },
    fish_oil: { v: 1, as: "oilart_beast", flt: "saturate(.55) hue-rotate(10deg) brightness(1.05)" },
    stone_dust: { v: 1, as: "diamond_dust", flt: "grayscale(1) sepia(.35) brightness(.72)" },
  });
} catch (e) {
  console.warn("v60 items", e);
}
itemIcon = ((o) =>
  function (id) {
    const h = o.apply(this, arguments);
    try {
      const b = "string" == typeof id ? id.replace(/__q\d+$/, "") : id,
        f = b && ITEM_ART[b]?.flt;
      if (f) return h.replace("<svg ", `<svg style="filter:${f}" `);
    } catch (e) {}
    return h;
  })(itemIcon);
// recipes that now use them
function byRecipes() {
  const set = (id, inp) => {
    const a = ACTIONS[id];
    a && Object.keys(inp).every((i) => ITEMS[i]) && (a.inp = inp);
  };
  set("h_coat_venom", { bitter_sap: 1, vial_of_water: 1 });
  set("h_coat_pitch", { glowing_sap: 1, fish_oil: 1 });
  set("h_coat_temper", { dense_sap: 1, iron_bar: 1 });
  set("h_ink", { mherb_1: 1, sap: 1 });
  for (const a of STATION_ACTIONS.herb || []) {
    if (!a || !/^h_oil_[a-z]+_\d$/.test(a.id) || !a.inp) continue;
    const f = Object.keys(a.inp).find((k) => /^raw_(shrimp|trout|lobster)$/.test(k));
    if (!f) continue;
    const n = a.inp[f],
      r = {};
    for (const [k, v] of Object.entries(a.inp)) k === f ? (r.fish_oil = n) : (r[k] = v);
    a.inp = r;
  }
  for (const a of STATION_ACTIONS.runealtar || []) {
    if (!a || !/^gl_earth_\d$/.test(a.id) || !a.inp?.limestone_block) continue;
    const n = a.inp.limestone_block,
      r = {};
    for (const [k, v] of Object.entries(a.inp)) k === "limestone_block" ? (r.stone_dust = n) : (r[k] = v);
    a.inp = r;
  }
}
try {
  byRecipes();
} catch (e) {
  console.warn("v60 recipes", e);
}
doYield = ((o) =>
  function (st, a, l) {
    const r = o.apply(this, arguments);
    try {
      if (!(r > 0) || !a || a.hx || a.star) return r;
      if ("forest" === st) {
        const s = rollCount(r, BY_RATE.sap);
        if (s) {
          const v = rollCount(s, BY_RATE.sapVar);
          s - v > 0 && add("sap", s - v);
          for (let i = 0; i < v; i++) {
            const id = BY_VARS[Math.floor(Math.random() * 3)];
            add(id, 1);
            OFF || toast(`${itemIcon(id)} <b>${ITEMS[id].name}</b>! A rare find while woodcutting.`, "rare", 3200);
          }
        }
      } else if ("fish" === st) {
        const n = rollCount(r, BY_RATE.fishOil);
        n && add("fish_oil", n);
      } else if ("mine" === st) {
        const n = rollCount(r, BY_RATE.stoneDust);
        n && add("stone_dust", n);
      } else if ("fire" === st) {
        const n = rollCount(r, BY_RATE.ashDM);
        n && add("ashes", n);
      }
    } catch (e) {}
    return r;
  })(doYield);
// where to get them
try {
  const put = (id, s) => ((SOURCES[id] ||= []).includes(s) || SOURCES[id].unshift(s));
  put("sap", "Woodcutting: any tree (1 in 10 logs)");
  for (const id of BY_VARS) put(id, "Woodcutting: any tree (about 1 in 150 logs)");
  put("fish_oil", "Fishing: any catch (1 in 2)");
  put("stone_dust", "Mining: any rock (1 in 3 ores)");
  // Stoking is gone: drop the stale burn lines for ashes
  SOURCES.ashes = (SOURCES.ashes || []).filter((s) => !/^Burn:/.test(s));
  put("ashes", "Dark Magic: melting fuel leaves ash (1 in 2 items)");
} catch (e) {}
ipSources = ((o) =>
  function (id) {
    const r = o.apply(this, arguments) || [];
    try {
      const sk = (k, t, s) => r.unshift(ipRow(`<i class="gi gi-sk-${k}"></i>`, t, s, `data-act="quick-st" data-sk="${k}" data-st="${SKILL_STATIONS[k][0]}"`));
      "sap" === id && sk("woodcutting", "Woodcutting", "Any tree · 1 in 10 logs, you keep the log");
      BY_VARS.includes(id) && sk("woodcutting", "Woodcutting", "Any tree · about 1 in 150 logs, you keep the log");
      "fish_oil" === id && sk("fishing", "Fishing", "Any catch · 1 in 2, you keep the fish");
      "stone_dust" === id && sk("mining", "Mining", "Any rock · 1 in 3 ores, you keep the ore");
      "ashes" === id && sk("darkmagic", "Dark Magic", "Melting fuel at the circle leaves ash · 1 in 2 items");
    } catch (e) {}
    return r;
  })(ipSources);

// ---------- welcome back: what each crew did, and why it stopped ----------
let OFFT = null;
produce = ((o) =>
  function (t) {
    const r = o.apply(this, arguments);
    try {
      if (OFF && OFFT && STATIONS[t]) {
        const now = SIMNOW || Date.now(),
          id = S.target[t],
          c = (OFFT.st[t] ||= { acts: {}, n: 0, stop: null, why: null, aid: id });
        if (r > 0) ((c.n += r), (c.acts[id] = (c.acts[id] || 0) + r), (c.stop = null), (c.why = null), (c.aid = id));
        else if (r < 0 && !c.stop) {
          c.stop = now;
          c.aid = id;
          const a = ACTIONS[id];
          if (-2 === r && a?.inp) {
            const m = Object.keys(a.inp).find((k) => have(k) < a.inp[k]);
            c.why = m ? { item: m } : { mat: 1 };
          } else c.why = { lock: 1 };
        }
      }
    } catch (e) {}
    return r;
  })(produce);
function wbMaker(id) {
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || a.hx || !a.out?.[id] || (a._s || 0) > 0) continue;
    const sk = STATIONS[a.st]?.skill;
    if (sk && (a._L ?? a.lvl) <= (LV[sk] || 1)) return sk;
  }
  return null;
}
function wbCrewHTML() {
  if (!OFFT) return "";
  const T0 = OFFT.t0,
    rows = [];
  let tip = "";
  for (const st of STATION_ORDER) {
    const c = OFFT.st[st];
    if (!c || (!c.n && !c.stop)) continue;
    const sk = STATIONS[st].skill,
      top = Object.entries(c.acts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map(([id, n]) => {
          const a = ACTIONS[id],
            out = a && Object.keys(a.out || {})[0];
          return `${out && ITEMS[out] ? itemIcon(out) : ""}${esc((a?.name || id).replace(/^\p{Extended_Pictographic}️?\s*/u, ""))} <b>×${fmt(n)}</b>`;
        })
        .join(" · ");
    let line = "";
    if (c.stop) {
      const after = fmtTime(Math.max(0, (c.stop - T0) / 1e3)),
        w = c.why || {};
      line = w.item
        ? `<span class="wbc-stop">⏸ stopped after ${after}: ran out of ${itemIcon(w.item)}${esc(ITEMS[w.item]?.name || w.item)}</span>`
        : w.lock
          ? `<span class="wbc-stop">⏸ stopped after ${after}: that job isn't unlocked</span>`
          : `<span class="wbc-stop">⏸ stopped after ${after}: missing materials</span>`;
      if (!tip && w.item) {
        const mk = wbMaker(w.item),
          nm = ITEMS[w.item]?.name || w.item;
        tip =
          mk && mk !== sk
            ? `Your ${SKILLS[sk].name} crew ran out of ${esc(nm)}. Put your ${SKILLS[mk].name} crew on ${esc(nm)} before you go, or line up a backup job on the 📋 Job board.`
            : `Your ${SKILLS[sk].name} crew ran out of ${esc(nm)}. Stock up before you go, or queue a backup job on the 📋 Job board.`;
      }
    } else line = '<span class="wbc-ok">✔ worked the whole time</span>';
    rows.push(
      `<div class="wbc-row"><i class="gi gi-sk-${sk}"></i><div><b>${SKILLS[sk].name}</b> <small>${top || "nothing made"}</small><small>${line}</small></div></div>`,
    );
  }
  // crews that were hired but not on the night shift rested the whole time
  try {
    const nt = typeof nightTeams === "function" ? nightTeams() : null;
    if (nt) {
      const rest = SKILL_ORDER.filter(
        (sk) => !nt.includes(sk) && (SKILL_STATIONS[sk] || []).some((st) => (S.workers?.[st] || 0) > 0 && !(OFFT.st[st]?.n > 0)),
      );
      if (rest.length) {
        rows.push(
          `<div class="wbc-row rest"><i class="gi gi-sk-${rest[0]}"></i><div><b>Resting: ${rest.map((sk) => SKILLS[sk].name).join(", ")}</b><small>Only your ${nightTeamsMax()} Night team${nightTeamsMax() > 1 ? "s" : ""} work${nightTeamsMax() > 1 ? "" : "s"} while you're away. <button class="wbc-link" data-act="night-teams">Choose Night teams ›</button></small></div></div>`,
        );
      }
    }
  } catch (e) {}
  if (!rows.length) return "";
  return `<h3>What your crews did</h3><div class="wbc">${rows.join("")}</div>${tip ? `<p class="wbc-tip">💡 ${tip}</p>` : ""}<p class="muted small wbc-note">Crews keep making whatever each station was set to when you left. Want something else while you're away? Switch it before you go.</p>`;
}
simulateOffline = ((o) =>
  function () {
    const away = S?.last ? (Date.now() - S.last) / 1e3 : 0;
    if (away < 30) return o.apply(this, arguments);
    OFFT = { t0: S.last, st: {} };
    try {
      return o.apply(this, arguments);
    } finally {
      try {
        const m = $("#modal"),
          card = m && !m.hidden && /Welcome back/.test(m.innerHTML) && (m.querySelector(".wb2") || m.querySelector(".modal-card") || m),
          h = wbCrewHTML();
        if (!card && h && /Resting/.test(h) && Date.now() - OFFT.t0 > 3e5)
          openModal(`<div class="item-modal wb2"><h2>Welcome back!</h2><p class="muted small">You were away <b>${fmtTime((Date.now() - OFFT.t0) / 1e3)}</b>. Nothing was made while you were gone.</p><div class="wbc-wrap">${h}</div><button class="btn big" data-act="close">Continue</button></div>`);
        else if (card && h && !card.querySelector(".wbc")) {
          const at = card.querySelector(".wb2-more") || card.querySelector('.btn.big[data-act="close"]');
          at ? at.insertAdjacentHTML("beforebegin", `<div class="wbc-wrap">${h}</div>`) : card.insertAdjacentHTML("beforeend", `<div class="wbc-wrap">${h}</div>`);
        }
      } catch (e) {}
      OFFT = null;
    }
  })(simulateOffline);

// ---------- pinned recipes (home) ----------
const PIN_MAX = 3,
  PINS = () => (S.pins ||= []).filter((id) => ACTIONS[id] && !ACTIONS[id].retired);
function pinRow(id) {
  const a = ACTIONS[id],
    st = a.st,
    sk = STATIONS[st]?.skill,
    out = Object.keys(a.out || {})[0],
    icon = out && ITEMS[out] ? out : a.icon,
    L = a._L ?? a.lvl,
    lock = a._lock || L > (LV[sk] || 1),
    on = S.target?.[st] === id,
    can = !lock && (!a.inp || canMakeOne(a)),
    nm = (a.name || id).replace(/^\p{Extended_Pictographic}️?\s*/u, ""),
    sub = lock ? `🔒 ${SKILLS[sk]?.name} ${L}` : on ? '<span class="pn-on">● working now</span>' : can ? `${SKILLS[sk]?.name} · Lv ${L}` : '<span class="pn-no">missing materials</span>';
  return `<button class="h2-pin" data-act="pin-go" data-id="${id}"><span class="h2-pi">${icon ? itemIcon(icon) : ""}</span><span class="h2-pt"><b>${esc(nm)}</b><small>${sub}</small></span><span class="h2-pg">${on ? "›" : "▶"}</span></button>`;
}
function pinCard() {
  const P = PINS();
  if (!P.length) return "";
  return `<div class="h2-card h2-pins"><h3><span class="emo">🔖</span> Pinned recipes <small>${P.length}/${PIN_MAX}</small></h3>${P.map(pinRow).join("")}</div>`;
}
VIEWS.home = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const c = pinCard();
      if (!c) return h;
      const i = h.indexOf('<div class="h2-card h2-act">');
      if (i < 0) return h;
      const d = document.createElement("div");
      d.innerHTML = h;
      const act = d.querySelector(".h2-act");
      if (!act) return h;
      act.insertAdjacentHTML("afterend", c);
      return d.innerHTML;
    } catch (e) {
      return h;
    }
  })(VIEWS.home);
viewSig = ((o) =>
  function () {
    let s = o();
    try {
      if (UI.view === "home" && S.pins?.length) s += "|pn" + S.pins.map((id) => id + (S.target?.[ACTIONS[id]?.st] === id ? 1 : 0)).join(",");
    } catch (e) {}
    return s;
  })(viewSig);
actInfo = ((o) =>
  function (id) {
    const r = o.apply(this, arguments);
    try {
      const box = document.querySelector("#modal .act-info");
      if (box && ACTIONS[id]) {
        const P = PINS(),
          on = P.includes(id);
        box.insertAdjacentHTML(
          "beforeend",
          `<div class="pn-add"><button class="btn small ${on ? "" : "vg-ok"}" data-act="pin-tog" data-id="${id}">🔖 ${on ? "Unpin from Home" : P.length >= PIN_MAX ? `Pin to Home (${PIN_MAX}/${PIN_MAX} used)` : "Pin to Home"}</button></div>`,
        );
        // the Job board: make the "buy it" note a real link
        const n = box.querySelector(".aq-add small.muted");
        n && /Buy the Job board/.test(n.textContent) &&
          (n.outerHTML = `<small class="muted">📋 The Job board lets crews work through a list of jobs, offline too.</small> <button class="btn small" data-act="v60-jb">Get it in Upgrades ›</button>`);
      }
    } catch (e) {}
    return r;
  })(actInfo);
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest('[data-act="pin-tog"],[data-act="pin-go"],[data-act="v60-jb"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const act = b.dataset.act,
      id = b.dataset.id;
    if ("v60-jb" === act) {
      UI.upTab = "gen";
      try {
        closeModal();
      } catch (x) {}
      go("upgrades");
      UI.upTab = "gen";
      UI.force = !0;
      return render();
    }
    if ("pin-tog" === act) {
      const P = (S.pins = PINS()),
        i = P.indexOf(id);
      if (i >= 0) (P.splice(i, 1), toast("🔖 Unpinned.", "", 1800));
      else {
        if (P.length >= PIN_MAX) return toast(`🔖 You can pin ${PIN_MAX} recipes. Unpin one first (tap ⓘ on it).`, "warn", 3200);
        (P.push(id), toast(`🔖 Pinned <b>${esc(ACTIONS[id].name)}</b> to Home.`, "rare", 2200));
      }
      try {
        closeModal();
      } catch (x) {}
      UI.force = !0;
      return render();
    }
    if ("pin-go" === act) {
      const a = ACTIONS[id];
      if (!a) return;
      const st = a.st,
        sk = STATIONS[st]?.skill,
        L = a._L ?? a.lvl;
      if (a._lock || L > (LV[sk] || 1)) return toast(`🔒 Needs ${SKILLS[sk]?.name} ${L}.`, "warn");
      if (S.target[st] !== id) {
        ((S.target[st] = id), (S.prog[st] = 0));
        try {
          recalc();
        } catch (x) {}
      }
      UI.station[sk] = st;
      go("skill", { skill: sk });
      UI.station[sk] = st;
      UI.force = !0;
      render();
      $("#view")?.scrollTo({ top: 0 });
    }
  },
  !0,
);
{
  const s = document.createElement("style");
  s.textContent = `
.h2-pins h3 small{color:var(--muted);font-size:.7rem;margin-left:4px;font-weight:400}
.h2-pin{font:inherit;color:inherit;width:100%;display:flex;align-items:center;gap:9px;padding:6px 2px;background:none;border:0;border-top:1px solid rgba(0,0,0,.3);text-align:left;cursor:pointer}
.h2-pins h3 + .h2-pin{border-top:0}
.h2-pi{flex:none;width:32px;height:32px;display:flex}.h2-pi .ico{width:32px;height:32px}
.h2-pt{flex:1;min-width:0;display:flex;flex-direction:column}.h2-pt b{font-size:.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h2-pt small{font-size:.7rem;color:var(--muted)}
.h2-pg{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#2f8a3a;color:#fff;font-size:.8rem;border:1px solid #000}
.pn-on{color:#5ee08a}.pn-no{color:#ff8a6a}
.pn-add{margin-top:8px}
.wbc{display:flex;flex-direction:column;gap:5px;text-align:left}
.wbc-row{display:flex;gap:8px;align-items:flex-start;padding:6px 8px;border-radius:9px;background:rgba(0,0,0,.22)}
.wbc-row > i{flex:none;margin-top:2px}.wbc-row > div{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px}.wbc-row b{font-size:.86rem}
.wbc-row small{font-size:.72rem;display:flex;flex-wrap:wrap;align-items:center;gap:2px}.wbc-row small .ico{width:16px;height:16px}
.wbc-stop{color:#ffb36a}.wbc-row.rest{opacity:.9}.wbc-link{font:inherit;font-size:.72rem;color:var(--orange);background:none;border:0;padding:0 2px;text-decoration:underline;cursor:pointer}.wbc-ok{color:#5ee08a}
.wbc-tip{margin:6px 0 2px;padding:6px 8px;border-radius:9px;background:rgba(232,192,96,.12);border:1px solid rgba(232,192,96,.35);font-size:.8rem}
.wbc-note{margin:4px 0 8px}
`;
  document.head.appendChild(s);
}
//# sourceURL=v60.js
