"use strict";
const HM = {};
function hmHero(e) {
  const [a, t] = homeRank(),
    n =
      (s = new Date().getHours()) < 5
        ? "Burning the midnight oil"
        : s < 12
          ? "Good morning"
          : s < 17
            ? "Good afternoon"
            : s < 22
              ? "Good evening"
              : "A quiet night";
  var s;
  const stat = (e, a, t, n) => `<button class="hm-stat" ${n}><i>${e}</i><b>${a}</b><small>${t}</small></button>`;
  return `<section class="hm-hero"><div class="hm-scene">${homeScene()}<div class="hm-char">${heroSVG()}</div>\n      <div class="hm-title"><small>${n},</small><h1>${a}</h1><span>${t}</span></div></div>\n    <div class="hm-stats">${stat("📈", fmt(totalLevel()), "Total level", 'data-nav="skills"')}${stat("⚔️", combatLevel(), "Combat", 'data-nav="combat"')}${stat("★", totalRanks(), "Stars", 'data-act="hub" data-id="ascension"')}${stat("👷", HM.workers(), "Workers", 'data-nav="skills"')}</div>\n    ${e ? `<div class="hm-asc ${e.classList.contains("ready") ? "ready" : ""}" data-act="hub" data-id="ascension">${e.innerHTML}</div>` : ""}</section>`;
}
((HM.workers = () => STATION_ORDER.reduce((e, a) => e + (S.workers?.[a] || 0), 0)),
  (HM.icon = (e) => SKILLS[e]?.icon || ""),
  (HM.stars = (e) => {
    const a = "function" == typeof rankOf ? rankOf(e) : 0;
    return a ? `<span class="hm-star">★${a}</span>` : "";
  }),
  (HM.station = (e) => {
    const a = (SKILL_STATIONS[e] || []).filter((e) => STATIONS[e] && ACTIONS[S.target?.[e]]);
    return a.find((e) => S.workers?.[e]) || a[0];
  }));
const hmSec = (e, a, t = "") => (a ? `<div class="hm-sec"><h3>${e}</h3>${t}</div>${a}` : "");
function hmReady(e) {
  const a = SKILL_ORDER.filter((e) => "function" == typeof skReady && skReady(e)),
    t = [];
  return (
    a.length &&
      t.push(
        `<button class="hm-row hot" ${1 === a.length ? `data-act="skill" data-id="${a[0]}"` : 'data-act="hub" data-id="ascension"'}><span class="hm-ri">🌀</span><span class="hm-rt"><b>${a.length} skill${a.length > 1 ? "s" : ""} ready to ascend</b><small>${a
          .slice(0, 4)
          .map((e) => SKILLS[e].name)
          .join(", ")}${a.length > 4 ? "…" : ""}</small></span><span class="hm-go">›</span></button>`,
      ),
    t.join("") + e.map((e) => `<div class="hm-alert">${e}</div>`).join("")
  );
}
function hmCarry() {
  const e = SKILLS[UI.skill] ? UI.skill : "mining",
    a = HM.station(e),
    t = a && ACTIONS[S.target[a]],
    n = `<span class="hm-lv">Lv <b>${LV[e]}</b>${HM.stars(e)}</span>`,
    s = `<button class="hm-card hm-train" data-act="skill" data-id="${e}"><span class="hm-ct">Training</span>\n      <span class="hm-ch"><span class="hm-ci">${HM.icon(e)}</span><span><b>${SKILLS[e].name}</b>${n}</span></span>\n      <span class="hm-bar"><i data-xp="${e}"></i></span><small class="hm-xpt" data-xptext="${e}"></small>\n      ${t ? `<small class="hm-make">${itemIcon(t.icon)} ${t.name}${S.workers[a] ? ` · <b data-ipm="${a}"></b>/min` : ""}</small>` : ""}</button>`,
    r = S.combat || {},
    o = MONSTER_BY_ID[r.mon];
  return `<div class="hm-two">${s}<button class="hm-card hm-fight" data-nav="combat"><span class="hm-ct">${r.fighting ? '<b class="hm-live">● Fighting</b>' : "Combat"}</span>\n      <span class="hm-ch"><span class="hm-ci">⚔️</span><span><b>${o ? esc(o.name) : "Pick a fight"}</b><span class="hm-lv">Combat <b>${combatLevel()}</b></span></span></span>\n      <small class="hm-make">${o ? `Level ${o.level ?? o.lvl ?? "?"} · ${r.fighting ? "tap to watch" : "tap to fight"}` : "Choose a monster"}</small></button></div>`;
}
function hmCrew(e) {
  const a = STATION_ORDER.filter((e) => S.workers?.[e] && STATIONS[e] && ACTIONS[S.target?.[e]]),
    t = e
      ? `<div class="hm-meals ${/hungry/.test(e.className) ? "bad" : ""}">${e.innerHTML.replace(/<small class="muted">\([^)]*\)<\/small>/, "")}</div>`
      : "";
  if (!a.length)
    return '<div class="hm-box hm-empty"><b>No workers yet</b><small>Open a skill and hire some help: they keep working while you\'re away.</small><button class="btn small" data-nav="skills">Hire workers</button></div>';
  return `<div class="hm-box">${a
    .map((e) => {
      const a = ACTIONS[S.target[e]],
        t = S.paused?.[e];
      return `<button class="hm-crew-row ${t ? "paused" : ""}" data-act="skill" data-id="${STATIONS[e].skill}"><span class="hm-wi">${STATIONS[e].wicon}</span>\n      <span class="hm-cm"><span class="hm-cl"><b>${S.workers[e]}</b> ${esc(S.workers[e] > 1 ? STATIONS[e].worker.replace(/man$/, "men").replace(/([^n])$/, "$1s") : STATIONS[e].worker)} <span class="muted">· ${esc(STATIONS[e].name)}</span></span>\n      <span class="hm-cl2">${itemIcon(a.icon)} ${a.name} <span class="status" data-status="${e}"></span></span>\n      <span class="hm-bar thin"><i data-prog="${e}"></i></span></span>\n      <span class="hm-ipm">${t ? "<small>paused</small>" : `<b data-ipm="${e}"></b><small>/min</small>`}</span></button>`;
    })
    .join("")}${t}</div>`;
}
function hmGoals(e) {
  if (!e) return "";
  const a = [...e.querySelectorAll(":scope > div")].map((e) => ({
    done: e.classList.contains("cb-green") || /^\s*✔/.test(e.textContent),
    html: e.innerHTML.replace(/^\s*[○✔]\s*/, ""),
  }));
  if (!a.length) return "";
  const t = a.filter((e) => e.done).length,
    n = a.filter((e) => !e.done).slice(0, 3);
  return n.length
    ? `<div class="hm-box hm-goals"><div class="hm-gh"><b>🎓 Getting started</b><span>${t}/${a.length}</span></div><div class="hm-bar"><i style="width:${(100 * t) / a.length}%"></i></div>\n    ${n.map((e) => `<div class="hm-goal"><span class="hm-dot"></span><span>${e.html}</span></div>`).join("")}</div>`
    : "";
}
function hmNear() {
  const e = SKILL_ORDER.filter((e) => !("function" == typeof skReady && skReady(e)) && LV[e] < MAX_LVL[e])
    .map((e) => [e, (LV[e] - 1 + ("function" == typeof lvFrac ? lvFrac(e) : 0)) / Math.max(1, MAX_LVL[e] - 1)])
    .sort((e, a) => a[1] - e[1])
    .slice(0, 3);
  return !e.length || e[0][1] < 0.25
    ? ""
    : `<div class="hm-box">${e.map(([e, a]) => `<button class="hm-near" data-act="skill" data-id="${e}"><span class="hm-ci sm">${HM.icon(e)}</span>\n    <span class="hm-cm"><span class="hm-cl"><b>${SKILLS[e].name}</b>${HM.stars(e)}<span class="muted"> · ${LV[e]} / ${MAX_LVL[e]}</span></span><span class="hm-bar thin gold"><i style="width:${(100 * a).toFixed(1)}%"></i></span></span>\n    <span class="hm-ipm"><b>${Math.floor(100 * a)}%</b></span></button>`).join("")}</div>`;
}
const HM_SHORT = ["character", "house", "ascension", "quests", "achievements", "clog", "pets", "stats"];
function hmShortcuts() {
  const e = document.createElement("template");
  try {
    e.innerHTML = VIEWS.menu();
  } catch (e) {
    return "";
  }
  const a = {};
  e.content.querySelectorAll(".hub-tile").forEach((e) => {
    const t = e.dataset.id || e.dataset.nav;
    t && !a[t] && (a[t] = e);
  });
  const t = HM_SHORT.filter((e) => a[e])
    .map((e) => {
      const t = a[e],
        n = t.querySelector(".ht-icon")?.innerHTML || "•",
        s = (r = (t.querySelector("b")?.textContent || e).replace(/^Your /, "")).charAt(0).toUpperCase() + r.slice(1);
      var r;
      return `<button class="hm-sc" ${t.dataset.nav ? `data-nav="${t.dataset.nav}"` : `data-act="${t.dataset.act || "hub"}" data-id="${e}"`}><span>${n}</span><small>${esc(s)}</small></button>`;
    })
    .join("");
  return t ? `<div class="hm-short">${t}</div>` : "";
}
((VIEWS.home = ((e) =>
  function () {
    const a = document.createElement("template");
    a.innerHTML = e();
    let t = null,
      n = null,
      s = null;
    const r = [],
      o = [],
      i = [];
    for (const e of [...a.content.children])
      e.matches(".home-hero")
        ? (t = e.querySelector(".hh-asc"))
        : e.matches(".home-sec, .home-quick2, .home-quick") ||
          (e.matches(".meals")
            ? (n = e)
            : e.matches(".tut")
              ? (s = e)
              : /Your workforce/.test(e.querySelector("h3")?.textContent || "") ||
                (e.matches(".ev-banner")
                  ? (e.querySelectorAll("small.muted").forEach((e) => {
                      e.innerHTML = e.innerHTML.replace(/^\s*·\s*/, "");
                    }),
                    e.querySelectorAll("br").forEach((e) => e.remove()),
                    r.push(e.outerHTML))
                  : e.matches(".glow") || e.querySelector(".btn") || e.matches("[data-act],[data-nav]")
                    ? o.push(e.outerHTML)
                    : i.push(e.outerHTML)));
    const l = o.length + (SKILL_ORDER.some((e) => "function" == typeof skReady && skReady(e)) ? 1 : 0);
    return (
      '<div class="hm">' +
      hmHero(t) +
      hmSec(`Ready for you <span class="hm-count">${l}</span>`, l ? hmReady(o) : "") +
      hmSec("Carry on", hmCarry()) +
      hmSec("Events", r.length ? `<div class="hm-events ${r.length > 1 ? "two" : ""}">${r.join("")}</div>` : "") +
      hmSec("Your crew", hmCrew(n), HM.workers() ? `<small>${HM.workers()} working</small>` : "") +
      hmSec("Goals", hmGoals(s) + i.join("")) +
      hmSec("Closest to a star", hmNear()) +
      hmSec("Shortcuts", hmShortcuts()) +
      "</div>"
    );
  })(VIEWS.home)),
  (viewSig = ((e) =>
    function () {
      return "home" === UI.view
        ? e() +
            "|hm" +
            JSON.stringify(S.workers) +
            JSON.stringify(S.target) +
            JSON.stringify(S.paused || {}) +
            (S.combat?.mon || "") +
            (S.combat?.fighting ? 1 : 0) +
            SKILL_ORDER.map((e) => LV[e]).join()
        : e();
    })(viewSig)),
  (VIEWS.skills = ((e) =>
    function () {
      const a = document.createElement("template");
      a.innerHTML = e();
      const t = a.content.querySelector(".skill-grid");
      return t
        ? (t.querySelectorAll(".skill-cell.total").forEach((e) => e.remove()),
          `<div class="sk-page-head"><h2>📜 Skills</h2><span>Total <b>${fmt(totalLevel())}</b> · ★ <b>${totalRanks()}</b></span></div>` +
            t.outerHTML)
        : a.innerHTML;
    })(VIEWS.skills)));
const css114 = document.createElement("style");
((css114.textContent =
  "\n.hm{padding-bottom:6px}\n.hm-hero{border-radius:16px;overflow:hidden;margin:2px 0 4px;border:2px solid #000;background:linear-gradient(#2c2219,#18120c);box-shadow:inset 0 0 0 1px rgba(255,220,150,.1),0 6px 18px rgba(0,0,0,.5)}\n.hm-scene{position:relative;height:150px;overflow:hidden}\n.hm-scene .hs-bg{position:absolute;inset:0;width:100%;height:100%}\n.hm-scene::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,7,4,.62) 0%,rgba(10,7,4,.18) 55%,transparent 75%),linear-gradient(180deg,transparent 65%,rgba(24,18,12,.95));pointer-events:none}\n.hm-char{position:absolute;right:16%;bottom:2px;width:74px;height:110px;z-index:1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.55))}\n.hm-char svg{width:100%;height:100%}\n.hm-title{position:absolute;left:14px;bottom:16px;right:44%;z-index:2;text-shadow:0 2px 3px #000}\n.hm-title small{display:block;color:#f3e6c8;font-size:.74rem;opacity:.9}\n.hm-title h1{margin:1px 0 2px;font-family:Georgia,\"Times New Roman\",serif;font-size:1.42rem;line-height:1.05;color:var(--yellow)}\n.hm-title span{display:inline-block;font-size:.68rem;color:#f3e6c8;background:rgba(0,0,0,.45);border:1px solid rgba(255,220,150,.25);border-radius:20px;padding:1px 8px}\n.hm-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:8px 8px 0}\n.hm-stat{font:inherit;color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:center;padding:5px 2px 4px;border-radius:10px;background:rgba(0,0,0,.32);border:1px solid rgba(255,220,150,.14)}\n.hm-stat i{font-style:normal;font-size:.78rem;line-height:1;color:var(--yellow)}.hm-stat b{color:var(--yellow);font-size:1.02rem;line-height:1.2}.hm-stat small{color:var(--muted);font-size:.56rem;text-transform:uppercase;letter-spacing:.05em}\n.hm-stat:active,.hm-card:active,.hm-row:active,.hm-crew-row:active,.hm-near:active,.hm-sc:active{transform:translateY(1px)}\n.hm-asc{cursor:pointer;padding:8px 10px 10px}\n.hm-asc .hh-asc-top{display:flex;justify-content:space-between;font-size:.76rem;margin-bottom:5px}.hm-asc .hh-asc-top b{color:var(--yellow)}\n.hm-asc .hh-bar{height:8px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden}.hm-asc .hh-bar i{display:block;height:100%;min-width:4px;border-radius:5px;background:linear-gradient(90deg,#5a3ad8,#a87aff)}\n.hm-asc.ready .hh-bar i{background:linear-gradient(90deg,#a87aff,#ffd27a)}\n.hm-sec{display:flex;align-items:center;gap:8px;margin:16px 2px 7px}\n.hm-sec h3{margin:0;font-size:.7rem;text-transform:uppercase;letter-spacing:.09em;color:var(--muted);display:flex;align-items:center;gap:6px;white-space:nowrap}\n.hm-sec::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(255,220,150,.22),transparent);order:1}\n.hm-sec > small{order:2;color:var(--muted);font-size:.68rem}\n.hm-count{background:var(--orange);color:#000;border-radius:8px;padding:0 6px;font-size:.64rem;letter-spacing:0}\n.hm-box,.hm-card,.hm-row,.hm-alert > .panel{border-radius:12px;background:linear-gradient(180deg,var(--stone-2),var(--stone));border:1px solid #000;box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 2px 6px rgba(0,0,0,.35)}\n.hm-row{font:inherit;color:var(--text);width:100%;display:flex;align-items:center;gap:10px;padding:9px 11px;margin-bottom:6px;text-align:left;cursor:pointer}\n.hm-row.hot{border-color:#8a6aff;box-shadow:0 0 0 1px rgba(160,120,255,.35),0 0 14px rgba(140,100,255,.25)}\n.hm-ri{font-size:22px}.hm-rt{flex:1;display:flex;flex-direction:column}.hm-rt small{color:var(--muted);font-size:.72rem}.hm-go{color:var(--orange);font-size:1.4rem;line-height:1}\n.hm-alert > .panel{margin:0 0 6px;padding:9px 11px;font-size:.86rem}\n.hm-alert > .panel.glow{border-color:var(--orange)}\n.hm-two{display:grid;grid-template-columns:1fr 1fr;gap:6px}\n.hm-card{font:inherit;color:var(--text);text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:9px 10px;min-width:0}\n.hm-ct{font-size:.6rem;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}.hm-live{color:#ff6a5a;font-weight:700}\n.hm-ch{display:flex;align-items:center;gap:7px;min-width:0}.hm-ch > span:last-child{display:flex;flex-direction:column;min-width:0}\n.hm-ch b{color:var(--orange);font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hm-ci{flex:none;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:24px}.hm-ci .ico,.hm-ci svg{width:34px;height:34px}\n.hm-ci.sm{width:28px;height:28px;font-size:20px}.hm-ci.sm .ico,.hm-ci.sm svg{width:28px;height:28px}\n.hm-lv{font-size:.72rem;color:var(--muted)}.hm-lv b{color:var(--yellow)}\n.hm-star{color:#ffd84a;font-size:.68rem;font-weight:700;margin-left:4px}\n.hm-bar{display:block;height:7px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden;margin-top:2px}.hm-bar i{display:block;height:100%;max-width:100%;border-radius:5px;background:linear-gradient(90deg,#1f9a4a,#3ee07a)}\n.hm-bar.thin{height:4px;margin-top:4px}.hm-bar.gold i{background:linear-gradient(90deg,#c08a20,#ffd84a)}\n.hm-xpt{font-size:.62rem;color:var(--muted)}\n.hm-make{font-size:.7rem;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:3px}.hm-make .ico{width:16px;height:16px;flex:none}.hm-make b{color:var(--yellow)}\n.hm-events{display:grid;gap:6px}.hm-events.two{grid-template-columns:1fr 1fr}\n.hm-events > .panel{margin:0;padding:9px 10px;border-radius:12px;display:flex;flex-direction:column;align-items:stretch;gap:6px;font-size:.8rem;cursor:pointer}\n.hm-events > .panel small{font-size:.68rem}\n.hm-events > .panel > div > small.muted:first-of-type{display:block;margin:1px 0 3px}\n.hm-events > .panel > div small:not(.muted){display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.hm-events > .panel .btn{padding:4px 8px;font-size:.78rem;align-self:flex-start}\n.hm-events > .panel .ev-go{display:none}\n.hm-box{padding:4px 10px}\n.hm-crew-row,.hm-near{font:inherit;color:var(--text);width:100%;display:flex;align-items:center;gap:9px;padding:8px 0;background:none;border:0;border-bottom:1px solid rgba(0,0,0,.35);text-align:left;cursor:pointer}\n.hm-box > :last-child{border-bottom:0}\n.hm-wi{font-size:22px;width:28px;text-align:center}\n.hm-cm{flex:1;min-width:0;display:flex;flex-direction:column}\n.hm-cl{font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hm-cl b{color:var(--yellow)}\n.hm-cl2{font-size:.74rem;display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden}.hm-cl2 .ico{width:16px;height:16px;flex:none}.hm-cl2 .status{color:#ff8a6a;font-size:.66rem}\n.hm-ipm{flex:none;text-align:right;min-width:44px;display:flex;flex-direction:column;line-height:1.1}.hm-ipm b{color:var(--yellow);font-size:.9rem}.hm-ipm small{color:var(--muted);font-size:.6rem}\n.hm-crew-row.paused{opacity:.55}\n.hm-meals{font-size:.72rem;color:var(--muted);padding:7px 0 6px;border-top:1px solid rgba(0,0,0,.35)}.hm-meals b{color:var(--text)}.hm-meals.bad{color:#ff8a6a}\n.hm-empty{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:11px}.hm-empty small{color:var(--muted)}\n.hm-goals{padding:9px 11px}.hm-gh{display:flex;justify-content:space-between;align-items:center;font-size:.86rem}.hm-gh b{color:var(--orange)}.hm-gh span{color:var(--yellow);font-size:.78rem;font-weight:700}\n.hm-goals .hm-bar i{background:linear-gradient(90deg,#c08a20,#ffd84a)}\n.hm-goal{display:flex;align-items:center;gap:8px;font-size:.82rem;padding:6px 0 0}.hm-goal small{font-size:.7rem}\n.hm-dot{width:9px;height:9px;border-radius:50%;border:2px solid var(--orange);flex:none}\n.hm-short{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}\n.hm-sc{font:inherit;color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 2px 7px;border-radius:12px;background:linear-gradient(180deg,var(--stone-2),var(--stone));border:1px solid #000;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}\n.hm-sc span{font-size:22px;line-height:1.1}.hm-sc small{font-size:.64rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.sk-page-head{display:flex;align-items:baseline;justify-content:space-between;margin:2px 4px 8px}.sk-page-head h2{margin:0;font-size:1.1rem;color:var(--orange)}\n.sk-page-head span{font-size:.8rem;color:var(--muted)}.sk-page-head b{color:var(--yellow)}\n"),
  document.head.appendChild(css114));
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext114.js
