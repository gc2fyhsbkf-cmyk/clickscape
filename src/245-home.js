"use strict";
const hubPct = (s) => {
  const l = LV[s] || 1,
    a = xpT(s)[l] || 0,
    b = xpT(s)[l + 1] || a + 1;
  return Math.max(0, Math.min(100, ((S.xp[s] - a) / (b - a)) * 100));
};
function hubActivity() {
  const c = S.combat;
  if (c?.fighting) {
    const m = curMon();
    return `<div class="ahub-act panel"><h3>⚔️ Current activity</h3><div class="ha-main"><div><h2>Combat</h2><small>Fighting ${m?.name || "monsters"}</small></div><span class="ha-ico">⚔️</span></div>\n      <div class="ha-btns"><button class="ahub-go" data-nav="combat">⚔️ Resume combat ▸</button><button class="btn" data-nav="skills">🔄 Change activity</button></div></div>`;
  }
  const [sk, st] = (S.settings?.recentSt?.[0] || "mining:mine").split(":"),
    a = ACTIONS[S.target?.[st]],
    pct = hubPct(sk);
  return `<div class="ahub-act panel"><h3>⏱️ Current activity</h3><div class="ha-main"><div><h2>${SKILLS[sk]?.name || ""}</h2><small>${a ? (a.name || "").replace(/^\p{Extended_Pictographic}️?\s*/u, "") : STATIONS[st]?.name || ""}</small></div><span class="ha-ico"><i class="gi gi-sk-${sk}"></i></span></div>\n    <div class="ha-xp"><span>Lv ${LV[sk]}</span><div class="ahub-bar"><i style="width:${pct}%"></i></div><span>${Math.floor(pct)}%</span></div>\n    <div class="ha-btns"><button class="ahub-go" data-act="quick-st" data-sk="${sk}" data-st="${st}">▶ Resume ${SKILLS[sk]?.name || ""}</button><button class="btn" data-nav="skills">🔄 Change activity</button></div></div>`;
}
function hubDaily() {
  return `<div class="ahub-daily panel"><h3>📅 Daily objectives</h3>${(S.ch?.daily || []).map((e) => `<div class="hd-row ${e.done ? "done" : ""}"><span class="hd-box">${e.done ? "✔" : ""}</span><div><b>${e.text}</b><div class="ahub-bar"><i style="width:${Math.min(100, (100 * (e.prog || 0)) / (e.n || 1))}%"></i></div></div><small>${fmt(Math.min(e.prog || 0, e.n))} / ${fmt(e.n)}</small></div>`).join("") || '<small class="muted">No objectives today.</small>'}</div>`;
}
function hubTrain() {
  const seen = new Set(),
    L = [];
  for (const r of S.settings?.recentSt || []) {
    const [sk, st] = r.split(":");
    !seen.has(sk) && SKILLS[sk] && (seen.add(sk), L.push([sk, st]));
  }
  for (const sk of SKILL_ORDER) {
    if (L.length >= 8) break;
    const st = (SKILL_STATIONS[sk] || [])[0];
    st && !seen.has(sk) && (seen.add(sk), L.push([sk, st]));
  }
  return `<div class="ahub-train panel"><h3>📊 Train a skill <button class="ahub-link" data-nav="skills">View all skills ›</button></h3><div class="ht-grid">${L.slice(
    0,
    8,
  )
    .map(
      ([sk, st]) =>
        `<button class="ht" data-act="quick-st" data-sk="${sk}" data-st="${st}"><i class="gi gi-sk-${sk}"></i><b>${SKILLS[sk].name}</b><small>Lv ${LV[sk]}</small><div class="ahub-bar"><i style="width:${hubPct(sk)}%"></i></div></button>`,
    )
    .join("")}</div></div>`;
}
function hubLoot() {
  const L = (S.loot || []).slice(-6).reverse(),
    byName = (hubLoot.N ||= Object.fromEntries(
      Object.entries(ITEMS)
        .filter(([k]) => !k.includes("__"))
        .map(([k, v]) => [String(v.name).toLowerCase(), k]),
    ));
  return `<div class="ahub-loot panel"><h3>💰 Recent loot</h3>${
    L.map((t) => {
      const [src, rest] = String(t).split(/:\s(.+)/),
        parts = (rest || "")
          .split(", ")
          .slice(0, 5)
          .map((p) => {
            const m = p.match(/^(\d+)×\s(.+)$/),
              n = m ? m[2] : p.replace(/^🪙/, "Coins "),
              id = byName[n.toLowerCase()];
            return id
              ? `<span class="hl-it" title="${ITEMS[id].name}">${itemIcon(id)}<b>${m ? "×" + m[1] : ""}</b></span>`
              : `<span class="hl-it txt">${p}</span>`;
          })
          .join("");
      return `<div class="hl-row"><small>${(src || "").replace(/</g, "&lt;")}</small><div class="hl-its">${parts}</div></div>`;
    }).join("") || '<small class="muted">Nothing yet.</small>'
  }</div>`;
}
function hubEquip() {
  let act = "melee";
  try {
    act = kitActive();
  } catch (e) {}
  const styles = ("undefined" != typeof KIT_STYLES ? KIT_STYLES : [["melee", "⚔️", "Melee"]])
      .slice()
      .sort((a, b) => (b[0] === act) - (a[0] === act)),
    nm = { melee: "Melee", ranged: "Archery", magic: "Spellcasting" },
    ic = { melee: "art/ui/s_attack.webp", ranged: "art/ui/s_ranged.webp", magic: "art/ui/s_magic.webp" };
  return `<div class="ahub-eq panel"><h3>🛡️ Equipment <button class="ahub-link" data-nav="bank">›</button></h3>${styles
    .map(([k]) => {
      const g = k === act ? S.equip || {} : (S.kit || {})[k] || {},
        items = ("undefined" != typeof KIT_SLOTS ? KIT_SLOTS : ["weapon", "body", "shield"])
          .map((sl) => [sl, g[sl]])
          .filter(([, id]) => id && ITEMS[id]),
        gear = items.length
          ? items
              .map(([sl, id]) =>
                k === act
                  ? `<button class="he" data-act="item-eq" data-slot="${sl}" title="${esc(ITEMS[id].name)}">${itemIcon(id)}</button>`
                  : `<span class="he" title="${esc(ITEMS[id].name)}">${itemIcon(id)}</span>`,
              )
              .join("")
          : '<small class="muted">Nothing set</small>';
      let src = ic[k];
      try {
        src = artURL(src);
      } catch (e) {}
      return `<div class="he-kit ${k === act ? "on" : ""}"><span class="he-st"><img src="${src}" alt=""><b>${nm[k] || k}</b>${k === act ? "<em>wearing</em>" : ""}</span><div class="he-row">${gear}</div></div>`;
    })
    .join("")}</div>`;
}
((() => {
  const s = document.createElement("style");
  ((s.textContent =
    ".ahub-eq .he-kit{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:12px;margin-top:5px;background:rgba(0,0,0,.2);border:1px solid transparent}.ahub-eq .he-kit.on{border-color:#e8c060;background:rgba(232,192,96,.1)}\n.ahub-eq .he-st{display:flex;flex-direction:column;align-items:center;width:78px;flex:none}.ahub-eq .he-st img{width:26px;height:26px}.ahub-eq .he-st b{font-size:.66rem}.ahub-eq .he-st em{font-style:normal;font-size:.56rem;color:#7ed957}\n.ahub-eq .he-kit .he-row{display:flex;gap:5px;flex-wrap:wrap;flex:1;min-width:0}.ahub-eq .he-kit .he{width:42px;height:42px;display:grid;place-items:center}.ahub-eq .he-kit .he .ico{width:34px;height:34px}"),
    document.head.appendChild(s));
})(),
  (VIEWS.home = ((orig) =>
    function () {
      let rest = orig.apply(this, arguments);
      try {
        rest = rest.replace(/<section class="hm-hero">[\s\S]*?<\/section>/, "");
      } catch (e) {}
      let doll = "";
      try {
        doll = pdSVG("pd-hub");
      } catch (e) {}
      return `<div class="ahub">\n    <div class="ahub-banner" style="background-image:linear-gradient(90deg,rgba(8,12,20,.92),rgba(8,12,20,.35) 60%,rgba(8,12,20,.1)),url(${artURL("art/f/mine/bg.webp")})"><h1>Adventurer's Hub</h1><small>Train skills, battle enemies and grow your character.</small></div>\n    <div class="ahub-grid"><div class="ahub-char">${doll}</div>${hubActivity()}${hubDaily()}${hubTrain()}${hubLoot()}${hubEquip()}</div></div>${rest}`;
    })(VIEWS.home)));
{
  const s = document.createElement("style");
  ((s.textContent =
    '\n.ahub{margin-bottom:10px}\n.ahub-banner{border-radius:12px;border:2px solid var(--edge-light);background-size:cover;background-position:center 30%;padding:22px 24px 60px;box-shadow:0 6px 18px rgba(0,0,0,.5)}\n.ahub-banner h1{margin:0;font:700 2.1rem Georgia,serif;color:#fff2d0;text-shadow:0 3px 0 #000,0 0 14px rgba(0,0,0,.8)}.ahub-banner small{color:#e8dcc0;text-shadow:0 1px 2px #000;font-size:.95rem}\n.ahub-grid{display:grid;gap:10px;margin-top:-44px;padding:0 10px;grid-template-columns:1fr;grid-template-areas:"char" "act" "daily" "train" "loot" "eq"}\n@media (min-width:820px){.ahub-grid{grid-template-columns:230px minmax(0,1fr) 280px;grid-template-areas:"char act daily" "char train loot" "eq train loot"}}\n.ahub-char{grid-area:char;display:flex;align-items:flex-end;justify-content:center;min-height:260px}.ahub-char svg{height:340px;width:auto;filter:drop-shadow(0 8px 10px rgba(0,0,0,.6))}\n@media (max-width:819px){.ahub-char{display:none}}\n.ahub-act{grid-area:act}.ahub-daily{grid-area:daily}.ahub-train{grid-area:train}.ahub-loot{grid-area:loot}.ahub-eq{grid-area:eq}\n.ahub .panel{margin:0}.ahub h3{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-size:1.05rem;border-bottom:1px solid rgba(160,122,48,.35);padding-bottom:6px}\n.ahub-link{margin-left:auto;background:none;border:0;color:var(--muted);font:inherit;font-size:.8rem;cursor:pointer}\n.ha-main{display:flex;align-items:center;gap:10px}.ha-main>div{flex:1}.ha-main h2{margin:0;font:700 1.6rem Georgia,serif;color:#fff2d0}.ha-main small{color:var(--muted)}\n.ha-ico{font-size:2.4rem}.ha-ico .gi{width:56px;height:56px}\n.ha-xp{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:.85rem;color:var(--muted)}.ha-xp .ahub-bar{flex:1}\n.ahub-bar{height:8px;border-radius:5px;background:#0a0e15;border:1px solid #000;overflow:hidden}.ahub-bar i{display:block;height:100%;background:linear-gradient(#ffe08a,#e0a020)}\n.ha-btns{display:flex;gap:8px;flex-wrap:wrap}.ha-btns .btn{flex:1}\n.ahub-go{flex:2;font:700 1.05rem Georgia,serif;color:#2a1a04;padding:10px 14px;border-radius:9px;border:2px solid #7a5010;background:linear-gradient(#ffd86a,#e8a020);box-shadow:inset 0 1px 0 #fff4c0,0 3px 8px rgba(0,0,0,.5);cursor:pointer}\n.hd-row{display:flex;align-items:center;gap:8px;margin:6px 0}.hd-row>div{flex:1;min-width:0}.hd-row b{font-size:.85rem;font-weight:600}.hd-row small{color:var(--yellow);font-size:.78rem}\n.hd-box{width:20px;height:20px;border:1px solid #c89a3a;border-radius:4px;display:grid;place-items:center;color:#3ad06a;flex:none}\n.hd-row.done .ahub-bar i{background:linear-gradient(#8af0a0,#2ab050)}\n.ht-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\n.ht{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 6px 8px;border-radius:9px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.5);background:linear-gradient(#273246,#141b28);color:var(--text);font:inherit;cursor:pointer}\n.ht .gi{width:44px;height:44px}.ht b{font-size:.85rem}.ht small{color:var(--muted);font-size:.72rem}.ht .ahub-bar{width:80%;height:5px}\n.hl-row{font-size:.8rem;padding:5px 2px;border-bottom:1px solid rgba(255,255,255,.06);color:#d8ccb0}.hl-row small{color:var(--muted)}.hl-its{display:flex;flex-wrap:wrap;gap:6px;margin-top:3px}.hl-it{display:inline-flex;align-items:center;gap:2px}.hl-it .ico{width:26px;height:26px}.hl-it b{color:var(--yellow);font-size:.75rem}.hl-it.txt{color:var(--yellow);font-weight:700}\n.he-row{display:flex;gap:6px;flex-wrap:wrap}.he{width:44px;height:44px;border-radius:7px;border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.5);background:#101622;padding:3px;cursor:pointer}.he .ico{width:100%;height:100%}.he.empty{opacity:.4}'),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=home.js
