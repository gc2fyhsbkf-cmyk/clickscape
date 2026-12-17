"use strict";
function cbdHTML() {
  const pots = (S.combat?.pots || []).filter(Boolean),
    potRows = pots.length
      ? pots.map((id) => `<div class="cbd-row">${itemIcon(id)}<span>${ITEMS[id]?.name || id}</span><b>${fmt(have(id))}</b></div>`).join("")
      : '<p class="cbd-empty">No potions.<br><small>Make them with Herbalism.</small></p>',
    c = S.coat || {},
    oil = c.oil && ITEMS[c.oil],
    lac = c.lac && ITEMS[c.lac],
    coat =
      oil || lac
        ? [oil, lac]
            .filter(Boolean)
            .map((it) => `<div class="cbd-row">${itemIcon(it.id)}<span>${it.name}</span></div>`)
            .join("")
        : '<small class="muted">Brew oils and lacquers in Herbalism.</small>';
  let gear = "";
  try {
    gear = gearLine();
  } catch (e) {
    gear = `⚔️ +${M.gear?.atk || 0} · 💪 +${M.gear?.str || 0} · 🛡️ +${M.gear?.def || 0}`;
  }
  let tr = "";
  try {
    tr = tcSummary();
  } catch (e) {}
  return `<div class="cbd">\n    <div class="panel cbd-p cbd-loot"><h3>🧰 Loot</h3><div id="lootlog" class="lootlog"></div></div>\n    <div class="panel cbd-p cbd-gear"><h3>🛡️ Gear</h3><div class="cbd-gl">${gear}</div><button class="btn" data-act="hub" data-id="character">⚙️ Gear &amp; loadouts</button></div>\n    <div class="panel cbd-p cbd-pot"><h3>🧪 Potions &amp; buffs</h3>${potRows}</div>\n    <div class="panel cbd-p cbd-small"><div><h3>⛺ Training camp</h3><small class="muted">${tr}</small></div><button class="btn" data-act="tc-open">Open</button></div>\n    <div class="panel cbd-p cbd-small"><div><h3>🧴 Oils &amp; lacquers</h3>${coat}</div><button class="btn" data-act="ctab" data-id="setup">Open</button></div>\n  </div>`;
}
((monstersBody = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      if ("regions" !== (UI.cbSec || "regions")) return h;
      const end = h.indexOf("</div>");
      if (end < 0) return h;
      const seg = h.slice(0, end + 6),
        cur = regionOf(curMon()),
        rid = UI.region || (REG_BY_ID[cur] ? cur : "farm"),
        regs = REGIONS.filter((r) => !r.event || regMons("event").length);
      return (
        seg +
        `<div class="cbr-wrap"><div class="cbr-list">${regs
          .map((r) => {
            const open = regOpen(r.id),
              ms = regMons(r.id),
              lo = ms[0]?.lvl || 0,
              hi = ms[ms.length - 1]?.lvl || 0;
            return `<button class="cbr-reg ${r.id === rid ? "on" : ""} ${open ? "" : "locked"} ${cur === r.id ? "here" : ""}" data-act="reg-open" data-id="${r.id}"><span class="cbr-ic">${r.icon}</span><span class="cbr-t"><b>${r.name}</b><small>${open ? `Lv ${fmt(lo)}–${fmt(hi)}` : "🔒 Locked"}</small></span></button>`;
          })
          .join("")}</div><div class="cbr-page">${regionPage(rid)}</div></div>`
      );
    } catch (e) {
      return h;
    }
  })(monstersBody)),
  (VIEWS.combat = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        ((h = h
          .replace(/👆\s*Tap to (attack|start the fight)/g, "")
          .replace(/Tap to strike! /g, "")
          .replace(/>\s*Tap to attack\s*(·\s*)?/g, ">")),
          (h = h.replace(/<span class="cb-chip[^"]*"[^>]*>\s*<\/span>/g, "")),
          (h = h.replace(/\(level-(\d+)\)/g, "Level $1")),
          (h = h.replace(/(data-act="fight"[^>]*>)Fight!</, "$1⚔️ Fight!<").replace(/📋 Drops/, "🧰 Drops")));
        const t = document.createElement("template");
        t.innerHTML = h;
        const root = t.content;
        for (const sel of ["#php", "#mstage"]) {
          const box = root.querySelector(sel);
          if (!box) continue;
          const nm = box.querySelector(":scope > .f-name"),
            hp = box.querySelector(":scope > .hpbar");
          if (!nm || !hp) continue;
          const card = document.createElement("div");
          ((card.className = "cbx-card"), nm.before(card), card.append(nm, hp));
          const ch = box.querySelector(":scope > .cb-chips");
          ch && card.append(ch);
        }
        root.querySelectorAll("#lootlog").forEach((el) => (el.closest(".panel") || el).remove());
        const body = root.querySelector(".cbx-body");
        if (body) {
          body.querySelectorAll('[data-act="hub"][data-id="academy"]').forEach((b) => b.closest(".panel")?.remove());
          const spacers = [...root.querySelectorAll(".skh-spacer")],
            dock = root.querySelector(".cbx-dock"),
            note = root.querySelector(".sr-note");
          (dock && note && dock.append(note),
            root.querySelectorAll(".co-sec").forEach((c) => {
              const tab = "function" == typeof cbxSec ? cbxSec() : UI.ctab || "setup";
              "setup" !== tab || body.contains(c) ? "setup" !== tab && c.remove() : body.append(c);
            }));
          const tail = document.createElement("template");
          tail.innerHTML = cbdHTML();
          const cbx = root.querySelector(".cbx") || body.parentNode;
          cbx.append(...tail.content.childNodes);
          for (const sp of spacers) cbx.append(sp);
        }
        h = t.innerHTML;
      } catch (e) {
        console.warn("combatui", e);
      }
      return h;
    })(VIEWS.combat)));
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.cbx-dock{position:relative;border:2px solid #b8862a;border-radius:16px;background:linear-gradient(#1b1408,#0e0b06);padding:14px 10px 8px;box-shadow:0 0 0 1px #3a2a10 inset,0 6px 24px rgba(0,0,0,.6);margin-top:16px}\n.cbx-dock::before{content:'⚔️';position:absolute;left:50%;top:-17px;transform:translateX(-50%);width:42px;height:32px;display:grid;place-items:center;font-size:1.1rem;background:linear-gradient(#8a1a1a,#4a0c0c);border:2px solid #d8a84a;border-radius:10px;z-index:3}\n.cbx-dock .arena{border:0;background:transparent;box-shadow:none}\n.cbx-card{background:rgba(8,10,14,.82);border:1px solid #6b5a2e;border-radius:10px;padding:6px 10px 8px;box-shadow:0 2px 10px rgba(0,0,0,.5)}\n.cbx-card .f-name{font-weight:800;color:#ffd86a;font-size:1rem}.cbx-card .f-name small{color:#e8dcc0;font-weight:600;margin-left:6px}\n.cbx-card .hpbar{width:100%!important;max-width:none!important;height:18px;border-radius:9px;border:1px solid #000;overflow:hidden;margin-top:4px}\n.cbx-card .hpbar i{background:linear-gradient(#5ce65c,#1a9a1a)!important}\n.cbx-card .hpbar span{font-weight:800;font-size:.8rem;text-shadow:0 1px 2px #000}\n.cbx-card .cb-chips{margin-top:6px;justify-content:flex-end}\n.cbx-dock .fight-btns{display:flex;gap:8px}\n.cbx-dock .fight-btns [data-act=\"fight\"]{flex:1;font-size:1.25rem;font-weight:800;background:linear-gradient(#ffe08a,#d89a20);color:#2a1a04;border:2px solid #8a5a10}\n.cbx-dock .fight-btns [data-act=\"moninfo\"]{border:2px solid #8a6a2a;background:#1a140a;color:#f4e6c8;font-weight:700;min-width:110px}\n.fight-strip{display:flex;flex-wrap:wrap;align-items:center;gap:6px;border:1px solid #4a3a1a;border-radius:12px;background:rgba(10,10,14,.6);padding:6px;margin-top:8px}\n.fight-strip .cb-hud{flex:1 1 420px;display:grid;grid-template-columns:repeat(5,1fr)}\n.fight-strip .cb-hud>div{border-right:1px solid #3a2e18;text-align:center}.fight-strip .cb-hud>div:last-child{border:0}\n.fight-strip .cb-hud>div::before{display:block;font-size:1rem;line-height:1.1}\n.fight-strip .cb-hud>div:nth-child(1)::before{content:'🗡️'}.fight-strip .cb-hud>div:nth-child(2)::before{content:'⚡'}.fight-strip .cb-hud>div:nth-child(3)::before{content:'⏱️'}\n.fight-strip .cb-hud>div:nth-child(4)::before{content:'💥'}.fight-strip .cb-hud>div:nth-child(5)::before{content:'❤️'}\n.fight-strip .cb-hud b{color:#ffd86a;font-size:1.1rem}\n.fight-strip>.cb-chips{flex:0 1 auto}\n.cbx-menu .cbx-tile{border:2px solid #4a3a1a;border-radius:10px;font-weight:800;font-size:1rem;padding:10px}\n.cbx-menu .cbx-tile.on{background:linear-gradient(#ffd86a,#c8901a);color:#2a1a04;border-color:#8a5a10}\n.seg4{display:flex;gap:8px}.seg4 button{flex:1;border:2px solid #4a3a1a;border-radius:10px;background:#15110a;color:#e8dcc0;font-weight:700;padding:8px}\n.seg4 button.on{background:linear-gradient(#ffd86a,#c8901a);color:#2a1a04;border-color:#8a5a10}\n.cbr-wrap{display:grid;grid-template-columns:230px 1fr;gap:12px;margin-top:10px}\n.cbr-list{display:flex;flex-direction:column;gap:6px}\n.cbr-reg{display:flex;align-items:center;gap:10px;padding:8px 10px;border:2px solid #3a2e18;border-radius:10px;background:#141018;color:#f4e6c8;text-align:left;cursor:pointer}\n.cbr-reg .cbr-ic{font-size:1.6rem;width:44px;height:38px;display:grid;place-items:center;background:#0a0810;border-radius:8px;border:1px solid #4a3a1a}\n.cbr-reg .cbr-t{display:flex;flex-direction:column}.cbr-reg small{color:var(--muted);font-size:.72rem}\n.cbr-reg.on{border-color:#d8a84a;background:linear-gradient(#3a2a10,#1a1208);box-shadow:0 0 12px rgba(216,168,74,.35)}\n.cbr-reg.here .cbr-t b::after{content:' ⚔️';font-size:.8em}\n.cbr-reg.locked{opacity:.55}\n.cbr-page{border:2px solid #4a3a1a;border-radius:12px;padding:8px;background:rgba(10,10,14,.5);min-width:0}\n.cbr-page [data-act=\"reg-back\"]{display:none}\n.cbr-page .reg-head{border:0;background:transparent}.cbr-page .reg-head b{font-size:1.15rem;color:#ffd86a}\n.cbr-page .gate{border:2px solid #b8862a;border-radius:10px;background:#1a1408}\n.cbr-page .mrow{border:1px solid #2e2a22;border-radius:8px;background:#12100c;margin-bottom:4px}\n.cbr-page .mrow.on{border-color:#d8a84a}\n.cbr-page .mrow .ar-main small span[class^=\"cb-\"]{display:inline-block;background:#1e3a14;border-radius:6px;padding:0 6px;font-weight:700}\n.cbr-page .mrow .info-btn{border:1px solid #8a6a2a;border-radius:8px;padding:4px 8px;background:#1a140a}\n.cbx-dock .sr-note{margin:8px 0 0;padding:6px 8px;border:1px solid #3a2e18;border-radius:10px;background:rgba(10,10,14,.6)}\n.cbd{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}\n.cbd-p{border:2px solid #4a3a1a!important;border-radius:12px!important;background:linear-gradient(#17130c,#0e0c08)!important}\n.cbd-p h3{color:#ffd86a;margin:0 0 6px}\n.cbd-loot .lootlog{max-height:150px;overflow:auto}\n.cbd-gear{display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center}\n.cbd-row{display:flex;align-items:center;gap:6px;font-size:.85rem}.cbd-row b{margin-left:auto;color:#ffd86a}.cbd-row svg{width:22px;height:22px}\n.cbd-empty{text-align:center;color:var(--muted);margin:10px 0}\n.cbd-small{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.cbd .cbd-small:nth-of-type(4){grid-column:1/2}.cbd .cbd-small:nth-of-type(5){grid-column:2/4}\n@media (max-width:999px),(orientation:portrait){\n  .cbr-wrap{grid-template-columns:1fr}\n  .cbr-list{flex-direction:row;overflow-x:auto;padding-bottom:4px}\n  .cbr-reg{flex:0 0 auto}.cbr-reg .cbr-ic{width:34px;height:30px;font-size:1.25rem}\n  .cbd{grid-template-columns:1fr}.cbd .cbd-small:nth-of-type(4),.cbd .cbd-small:nth-of-type(5){grid-column:auto}\n  .fight-strip .cb-hud b{font-size:.95rem}\n}"),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=combatui.js
