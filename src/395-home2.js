const h2Harvest = (html) => {
  const t = document.createElement("div");
  return ((t.innerHTML = html), t);
};
function h2Act() {
  const c = S.combat;
  if (c?.fighting) {
    const m = curMon();
    return `<div class="h2-card h2-act"><h3><span class="emo">⏱️</span> Current activity</h3><div class="h2-am"><div><b>Combat – ${esc(m?.name || "monsters")}</b><small>Combat ${LV.combat || ""}</small></div><span class="h2-ai"><span class="emo">⚔️</span></span></div>\n      <div class="h2-ab"><button class="h2-go" data-nav="combat">▶ Resume</button><button class="h2-ch" data-nav="combat">🔄 Change</button></div></div>`;
  }
  const [sk, st] = (S.settings?.recentSt?.[0] || "mining:mine").split(":"),
    a = ACTIONS[S.target?.[st]],
    pct = hubPct(sk),
    nm = a ? (a.name || "").replace(/^\p{Extended_Pictographic}️?\s*/u, "") : STATIONS[st]?.name || "",
    ic = a ? Object.keys(a.out || {})[0] || a.icon : null;
  return `<div class="h2-card h2-act"><h3><span class="emo">⏱️</span> Current activity</h3>\n    <div class="h2-am"><div><b>${SKILLS[sk]?.name || ""} – ${esc(nm)}</b><div class="h2-xp"><span>Lv ${LV[sk]}</span><div class="ahub-bar"><i style="width:${pct}%"></i></div><span>${Math.floor(pct)}%</span></div></div>\n      <span class="h2-ai">${ic && ITEMS[ic] ? itemIcon(ic) : `<i class="gi gi-sk-${sk}"></i>`}</span></div>\n    <div class="h2-ab"><button class="h2-go" data-act="quick-st" data-sk="${sk}" data-st="${st}">▶ Resume</button><button class="h2-ch" data-nav="skills">🔄 Change</button></div></div>`;
}
function h2Events(T) {
  const L = [...T.querySelectorAll(".hm-events .ev-banner")].map((e) => {
    const b = e.querySelector("[data-act]") || e,
      title = (e.querySelector("b")?.textContent || "").trim(),
      time = (e.querySelector("small.muted")?.textContent || "").trim(),
      emo = (e.textContent.match(/\p{Extended_Pictographic}/u) || ["✨"])[0];
    return `<button class="h2-ev" data-act="${b.dataset.act || "hub"}" data-id="${b.dataset.id || "events"}"><span class="emo">${emo}</span><span><b>${esc(title.replace(/^\p{Extended_Pictographic}️?\s*/u, ""))}</b><small>${esc(time)}</small></span></button>`;
  });
  return L.length ? `<div class="h2-evs">${L.slice(0, 2).join("")}</div>` : "";
}
function h2Daily() {
  const L = S.ch?.daily || [];
  if (!L.length) return "";
  return `<button class="h2-card h2-daily" data-nav="challenges"><h3><span class="emo">📜</span> Daily objectives <small>(${L.filter((e) => e.done).length}/${L.length})</small><span class="h2-more">›</span></h3>\n    ${L.slice(
    0,
    3,
  )
    .map((e) => {
      const p = Math.min(100, (100 * (e.prog || 0)) / (e.n || 1));
      return `<div class="h2-dr ${e.done ? "done" : ""}"><span class="hd-box">${e.done ? "✔" : ""}</span><div><span class="h2-dt"><b>${e.text}</b><small>${fmt(Math.min(e.prog || 0, e.n || 0))} / ${fmt(e.n || 0)}</small></span><div class="ahub-bar"><i style="width:${p}%"></i></div></div></div>`;
    })
    .join("")}</button>`;
}
const h2Quick = () =>
    `<div class="h2-quick">\n  <button data-nav="skills"><img src="${artURL("art/ui/s_smithing.webp")}" alt=""><b>Train skills</b></button>\n  <button data-act="hub" data-id="character"><img src="${artURL("art/ui/s_defence.webp")}" alt=""><b>Equipment</b></button>\n  <button data-nav="journal"><span class="emo">📖</span><b>Journal</b></button>\n  <button data-act="hub" data-id="quests"><span class="emo">🗺️</span><b>Quests</b></button></div>`,
  H2_OLD = VIEWS.home;
((VIEWS.home = function () {
  const T = h2Harvest(H2_OLD.apply(this, arguments)),
    crew = T.querySelector(".hm-crew")?.outerHTML || "";
  return `<div class="h2">${`<div class="h2-banner" style="background-image:linear-gradient(90deg,rgba(8,12,20,.9),rgba(8,12,20,.25) 65%,rgba(8,12,20,0)),url(${artURL("art/ui/banner.webp")})"><h1>Adventurer's Hub</h1><small>Train · Craft · Battle · Grow</small></div>`}${h2Act()}${h2Events(T)}${h2Daily()}${h2Quick()}${crew}</div>`;
}),
  (VIEWS.journal = function () {
    let T = null;
    try {
      T = h2Harvest(H2_OLD());
    } catch (e) {}
    const pick = (sel) => (T ? [...T.querySelectorAll(sel)].map((e) => e.outerHTML).join("") : "");
    return `<div class="h2-j"><h2 class="h2-jt">📖 Journal</h2>${pick(".hm-short")}${pick(".wn-card")}${pick(".rv-card")}\n    ${T?.querySelector(".hm-two") ? `<div class="hm-sec"><h3>Carry on</h3></div>${pick(".hm-two")}` : ""}\n    ${pick(".hm-alert")}${(() => {
      try {
        return hubLoot();
      } catch (e) {
        return "";
      }
    })()}\n    <div class="row" style="margin-top:10px"><button class="btn" data-nav="home">‹ Home</button></div></div>`;
  }),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.h2{display:flex;flex-direction:column;gap:8px;padding:0 2px 10px}\n.h2-banner{border-radius:12px;border:2px solid var(--edge-light);background-size:cover;background-position:100% 22%;padding:12px 16px;min-height:80px;box-shadow:0 4px 12px rgba(0,0,0,.45)}\n.h2-banner h1{margin:0;font-family:Cinzel,Georgia,serif!important;font:700 1.55rem Georgia,serif;color:#fff2d0;text-shadow:0 2px 0 #000,0 0 10px rgba(0,0,0,.8);font-variant:small-caps}.h2-banner small{color:#e8dcc0;text-shadow:0 1px 2px #000;font-size:.85rem}\n.h2-card{display:block;width:100%;text-align:left;font:inherit;color:inherit;border-radius:12px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.55),0 3px 8px rgba(0,0,0,.4);background:linear-gradient(#1b2433,#121925);padding:9px 12px}\nbutton.h2-card{cursor:pointer}\n.h2-card h3{display:flex;align-items:center;gap:6px;margin:0 0 6px;font:700 1rem Georgia,serif;color:var(--yellow);font-variant:small-caps;letter-spacing:.03em}.h2-card h3 small{color:var(--text);font-variant:normal}.h2-more{margin-left:auto;font-size:1.3rem;color:var(--yellow)}\n.h2-am{display:flex;align-items:center;gap:10px}.h2-am>div{flex:1;min-width:0}.h2-am b{display:block;font:700 1.15rem Georgia,serif;color:#fff2d0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.h2-ai .ico,.h2-ai .gi{width:46px;height:46px}.h2-ai .emo{font-size:2rem}\n.h2-xp{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:.82rem;color:var(--muted)}.h2-xp .ahub-bar{flex:1}\n.h2-ab{display:flex;gap:8px;margin-top:8px}\n.h2-go{flex:1.3;font:700 1rem Georgia,serif;color:#2a1a04;padding:9px;border-radius:9px;border:2px solid #7a5010;background:linear-gradient(#ffd86a,#e8a020);box-shadow:inset 0 1px 0 #fff4c0,0 3px 8px rgba(0,0,0,.5);cursor:pointer}\n.h2-ch{flex:1;font:700 .95rem Georgia,serif;color:#f0e0b8;padding:9px;border-radius:9px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.6);background:linear-gradient(#243045,#151c29);cursor:pointer}\n.h2-evs{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.h2-ev{display:flex;align-items:center;gap:8px;text-align:left;font:inherit;color:inherit;padding:8px 10px;border-radius:12px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.55);background:linear-gradient(#1b2433,#121925);cursor:pointer;min-width:0}\n.h2-ev .emo{font-size:1.7rem}.h2-ev .emo img,.h2-ev img{width:32px;height:32px}.h2-ev>span:last-child{display:flex;flex-direction:column;min-width:0}.h2-ev b{font:700 .9rem Georgia,serif;color:#fff2d0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h2-ev small{color:var(--muted);font-size:.75rem}\n.h2-dr{display:flex;align-items:center;gap:8px;margin:5px 0}.h2-dr>div{flex:1;min-width:0}.h2-dt{display:flex;justify-content:space-between;gap:6px;font-size:.84rem}.h2-dt b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h2-dt small{color:var(--text);white-space:nowrap}\n.h2-dr .ahub-bar{height:5px;margin-top:3px}.h2-dr.done .ahub-bar i{background:linear-gradient(#8af0a0,#2ab050)}\n.h2-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\n.h2-quick button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px 7px;border-radius:12px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.55);background:linear-gradient(#273246,#141b28);color:#f0e0b8;font:inherit;cursor:pointer}\n.h2-quick img,.h2-quick .emo img{width:38px;height:38px}.h2-quick .emo{font-size:1.9rem;line-height:38px}.h2-quick b{font:700 .78rem Georgia,serif}\n.h2 .hm-crew{margin:0}\n.h2-j{padding:0 2px 10px}.h2-jt{margin:4px 0 10px;font:700 1.4rem Georgia,serif;color:var(--yellow)}.h2-j .panel{margin-bottom:8px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=home2.js
