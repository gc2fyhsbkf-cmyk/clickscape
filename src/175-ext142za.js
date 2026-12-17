"use strict";
const CBX_SEC = {
    monsters: ["🗺️", "Monsters", "Pick what to fight: regions, bosses, activities and bounty targets."],
    setup: ["🎒", "Loadout", "How you fight: combat style, food, prayers, potions and gear."],
    stats: ["📊", "Stats", "Your combat levels and how strong you are."],
    events: ["✨", "Events", "World boss, Bounty tasks and the Delve."],
  },
  cbxSec = () => (UI.cbxEv ? "events" : UI.ctab || "setup");
function cbxStatus(e) {
  try {
    const t = curMon(),
      n = S.combat;
    if ("monsters" === e) return `${t.icon || ""} ${t.name} · lv ${t.lvl}`;
    if ("setup" === e) {
      const e = n.food && ITEMS[n.food] ? ITEMS[n.food].name : "no food";
      return `${(n.style || "").replace(/^\w/, (e) => e.toUpperCase())} · ${e}`;
    }
    if ("stats" === e) return `Combat ${combatLevel()}`;
    if ("events" === e) {
      return S.bosshunter?.mon ? `task: ${S.bosshunter.left} left` : "no bounty task";
    }
  } catch (e) {}
  return "";
}
((VIEWS.combat = ((e) =>
  function () {
    const t = e();
    if (t.indexOf('class="arena') < 0) return t;
    const n = document.createElement("template");
    n.innerHTML = t;
    const o = n.content,
      c = o.querySelector(".cb-top"),
      i = o.querySelector(".cb-sticky");
    if (!i) return t;
    const a = i.querySelector(".arena"),
      r = i.querySelector("#fstrip");
    i.querySelector(".ctabs")?.remove();
    const s = [];
    let d = i.nextSibling;
    for (; d;) {
      const e = d.nextSibling;
      (s.push(d), (d = e));
    }
    const l = cbxSec(),
      [p, b, x] = CBX_SEC[l],
      m = document.createElement("div");
    if (((m.className = "cbx-dock" + (S.settings?.cbScene ? " cbx-scene" : "")), a)) {
      a.classList.remove("panel");
      const e = a.querySelector(".b-scene");
      (e && a.insertBefore(e, a.querySelector(".kill-loot") || null), m.appendChild(a));
    }
    r && (r.classList.remove("panel"), m.appendChild(r));
    const g = document.createElement("button");
    ((g.className = "cbx-scenebtn"),
      (g.dataset.act = "cbx-scene"),
      (g.title = "Show or hide the battle picture"),
      (g.textContent = S.settings?.cbScene ? "🎬 Hide" : "🎬 Show"),
      a?.prepend(g));
    const f = document.createElement("div");
    ((f.className = "cbx-menu"),
      (f.innerHTML = ["monsters", "setup", "stats", "events"]
        .map((e) => {
          const [t, n] = CBX_SEC[e];
          return `<button class="cbx-tile ${l === e ? "on" : ""}" ${"events" === e ? 'data-act="cbx-ev"' : `data-act="ctab" data-id="${e}"`}><span class="cbx-ic">${t}</span><b>${n}</b><small>${esc(cbxStatus(e))}</small></button>`;
        })
        .join("")),
      m.appendChild(f));
    const u = document.createElement("div");
    ((u.className = "cbx"), u.appendChild(m));
    const h = document.createElement("div");
    ((h.className = "cbx-head"), (h.innerHTML = `<span>${p}</span><div><b>${b}</b><small>${x}</small></div>`));
    const v = document.createElement("div");
    if (((v.className = "cbx-body"), v.appendChild(h), "events" === l)) {
      const e = document.createElement("div");
      if (((e.className = "cbx-events"), c)) for (const t of [...c.children]) (t.classList.add("cbx-ev"), e.appendChild(t));
      v.appendChild(e);
    } else s.forEach((e) => v.appendChild(e));
    return (u.appendChild(v), u.outerHTML);
  })(VIEWS.combat)),
  (cbhApply = function () {
    ((cbhRaf = 0), (HDR.cb.on = !1));
  }),
  window.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t || "combat" !== UI.view) return;
      const n = t.dataset.act;
      return "cbx-ev" === n
        ? (e.stopImmediatePropagation(),
          (UI.cbxEv = !0),
          (UI.force = !0),
          render(),
          void setTimeout(() => {
            const e = document.querySelector("main");
            e && (e.scrollTop = 0);
          }, 30))
        : ("ctab" === n && (UI.cbxEv = !1),
          "cbx-scene" === n
            ? (e.stopImmediatePropagation(),
              (S.settings ||= {}),
              (S.settings.cbScene = !S.settings.cbScene),
              (UI.force = !0),
              void render())
            : void 0);
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      return "combat" === UI.view ? t + "|ev" + (UI.cbxEv ? 1 : 0) + (S.settings?.cbScene ? "s" : "") : t;
    })(viewSig)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.cbx-dock{position:sticky;top:-8px;z-index:8;margin:0 -10px 8px;padding:8px 10px 8px;background:var(--bg,#15110c);box-shadow:0 6px 10px -6px rgba(0,0,0,.7);border-bottom:1px solid rgba(255,220,150,.12)}\n.cbx-dock .arena{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;padding:6px 8px;margin:0 0 6px;background:linear-gradient(#3a5a2a,#2a4020);border:1px solid #000;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}\n.cbx-dock .fighter{grid-column:1;grid-row:1;min-width:0}\n.cbx-dock .mstage{grid-column:2;grid-row:1;min-width:0;display:flex;flex-direction:column}\n.cbx-dock .mstage .f-name{order:-1}\n.cbx-dock .f-name{font-size:.86rem;font-weight:700;color:var(--yellow);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cbx-dock .f-name small{color:var(--muted);font-weight:400}\n.cbx-dock .hpbar{height:16px;margin:2px 0}\n.cbx-dock .hpbar span{font-size:.72rem;line-height:16px}\n.cbx-dock .f-stats{display:none}\n.cbx-dock .f-stats.boosts{display:block;font-size:.68rem}\n.cbx-dock .cb-chips.mon{filter:none!important;display:flex;flex-wrap:nowrap;overflow:hidden;gap:3px;margin-top:2px;position:static}.cbx-dock .cb-chips.mon .cb-chip{font-size:.6rem;padding:0 5px;transform:none!important;position:static!important;margin:0!important;white-space:nowrap}\n.cbx-dock .b-scene{display:none}\n.cbx-dock.cbx-scene .arena{grid-template-columns:1fr 1fr}\n.cbx-dock.cbx-scene .b-scene{display:flex;min-height:70px;max-height:110px;grid-column:1/3;grid-row:2;overflow:hidden}\n.cbx-dock.cbx-scene .kill-loot,.cbx-dock.cbx-scene .bag-line{grid-row:3}.cbx-dock.cbx-scene .fight-btns{grid-row:4}\n.cbx-dock .kill-loot{grid-column:2;grid-row:2;text-align:right;font-size:.74rem;min-height:0;margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cbx-dock .bag-line{grid-column:1;grid-row:2;font-size:.74rem;margin:0;display:flex!important;align-items:center;gap:3px;flex-wrap:nowrap;white-space:nowrap;overflow:hidden;justify-content:flex-start}.cbx-dock .bag-line b:first-child{display:none}.cbx-dock .bag-line small{display:none}.cbx-dock .bag-line .ico{width:16px;height:16px;vertical-align:-3px}\n.cbx-dock .fight-btns{grid-column:1/3;grid-row:3;display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:4px}\n.cbx-dock .fight-btns .btn.big{padding:7px;font-size:1rem}\n.cbx-scenebtn{position:absolute;top:-6px;right:6px;font-size:.62rem;padding:1px 6px;border-radius:8px;border:1px solid #000;background:#2a2218;color:var(--muted);z-index:2}\n.cbx-dock .fight-strip{margin:0 0 6px;padding:4px 6px;background:rgba(0,0,0,.25);border-radius:6px}\n.cbx-dock .cb-hud{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;text-align:center}.cbx-dock .cb-hud b{font-size:.82rem;display:block;line-height:1.1}.cbx-dock .cb-hud small{font-size:.6rem;color:var(--muted)}\n.cbx-dock .fight-strip .cb-chips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:4px;margin-top:3px;scrollbar-width:none}.cbx-dock .fight-strip .cb-chip{font-size:.64rem;white-space:nowrap;padding:1px 6px}\n.cbx-menu{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}\n.cbx-tile{display:flex;flex-direction:column;align-items:center;gap:0;padding:4px 3px;border:1px solid #000;border-radius:6px;background:linear-gradient(#4f4434,#3a3125);color:var(--text);box-shadow:inset 1px 1px 0 #6e604b;min-width:0;font:inherit;cursor:pointer}\n.cbx-tile .cbx-ic{font-size:1.1rem;line-height:1.15}.cbx-tile b{font-size:.78rem}.cbx-tile small{font-size:.6rem;color:var(--muted);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cbx-tile.on{background:linear-gradient(#7a5a2a,#5a401c);border-color:#e8b04a;box-shadow:inset 0 0 0 1px #ffd070}.cbx-tile.on b{color:var(--yellow)}\n.cbx-head{display:flex;gap:10px;align-items:center;padding:4px 2px 8px}.cbx-head>span{font-size:1.5rem}.cbx-head b{display:block;font-size:1.05rem;color:var(--yellow)}.cbx-head small{color:var(--muted);font-size:.78rem}\n.cbx-events{display:grid;gap:6px}.cbx-events .cbx-ev{display:flex;align-items:center;gap:10px;width:100%;padding:12px;text-align:left}.cbx-events .cbx-ev .emo{font-size:1.6rem}\n"),
    document.head.appendChild(e));
}
//# sourceURL=ext142za.js
