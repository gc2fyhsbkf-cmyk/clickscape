"use strict";
((VIEWS.home = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      const t = document.createElement("template");
      t.innerHTML = e;
      const a = t.content.querySelector(".hm");
      if (!a) return e;
      const n = [...a.children],
        secOf = (t) => (t.classList.contains("hm-sec") ? (t.querySelector("h3")?.textContent || t.textContent).trim().toLowerCase() : null),
        o = n.find((t) => t.classList.contains("hm-hero")),
        r = [];
      let s = null;
      for (const t of n) {
        if (t === o) continue;
        const e = secOf(t);
        null != e ? ((s = [e, t, []]), r.push(s)) : s ? s[2].push(t) : r.push(["", null, [t]]);
      }
      const get = (t) => r.find((e) => t.test(e[0])),
        i = r.flatMap((t) => t[2]).find((t) => t.classList.contains("hm-alert") && /journey/i.test(t.textContent)),
        c = [];
      o && c.push(o.outerHTML);
      try {
        c.push(hmShortcuts());
      } catch (t) {}
      const l = get(/carry on/);
      l && c.push(l[1].outerHTML, ...l[2].map((t) => t.outerHTML));
      const m = get(/^today/),
        h = get(/this week/),
        d = get(/^goals/);
      if (m || h) {
        const t = "week" === UI.hmGoal && h ? "week" : "day",
          e = "week" === t ? h : m,
          a = (m?.[1].querySelector("small")?.textContent || "").trim();
        c.push(
          `<div class="hm-sec"><h3>Goals</h3><small class="muted">${"day" === t ? a : "bigger rewards"}</small></div><div class="hm-gtabs"><button class="${"day" === t ? "on" : ""}" data-act="hm-goal" data-id="day">Today</button><button class="${"week" === t ? "on" : ""}" data-act="hm-goal" data-id="week">This week</button></div>${e ? e[2].map((t) => t.outerHTML).join("") : ""}`,
        );
      }
      d && c.push(d[1].outerHTML, ...d[2].map((t) => t.outerHTML));
      const p = get(/events/);
      (p && c.push(...p[2].map((t) => t.outerHTML)), i && c.push(i.outerHTML));
      const u = get(/your crew/);
      if (u) {
        const t = u[2].find((t) => t.classList.contains("hm-box")),
          e = t?.classList.contains("hm-empty"),
          n = (t && t.children.length, Object.values(S.workers || {}).reduce((t, e) => t + (e || 0), 0)),
          o = STATION_ORDER.filter((t) => (S.workers?.[t] || 0) > 0).length;
        e || !t
          ? c.push(u[1].outerHTML, ...u[2].map((t) => t.outerHTML))
          : c.push(
              `<button class="hm-crew" data-act="hm-crew"><span class="hm-crew-ic">👷</span><span><b>Your crew</b><small>${fmt(n)} working at ${o} station${1 === o ? "" : "s"}</small></span><span class="hm-crew-go">${UI.hmCrew ? "▾" : "▸"}</span></button>${
                UI.hmCrew
                  ? u[2].map((t) => t.outerHTML).join("")
                  : u[2]
                      .filter((e) => e !== t)
                      .map((t) => t.outerHTML)
                      .join("")
              }`,
            );
      }
      return ((a.innerHTML = c.join("")), t.innerHTML);
    } catch (t) {
      return (console.warn("home", t), e);
    }
  })(VIEWS.home)),
  (viewSig = ((t) =>
    function () {
      return "home" === UI.view ? t() + "|hm2" + (UI.hmGoal || "") + (UI.hmCrew ? 1 : 0) : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="hm-goal"],[data-act="hm-crew"]');
      e &&
        (t.stopImmediatePropagation(),
        "hm-goal" === e.dataset.act ? (UI.hmGoal = e.dataset.id) : (UI.hmCrew = !UI.hmCrew),
        (UI.force = !0),
        render());
    },
    !0,
  ));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.hm-short{display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:6px!important}.hm-short .hm-sc{min-width:0!important;width:auto!important;padding:8px 2px!important}.hm-short .hm-sc small{font-size:.68rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.hm-gtabs{display:flex;gap:6px;margin:0 0 6px}.hm-gtabs button{flex:1;padding:7px;border-radius:999px;border:1px solid var(--edge,#5a4a30);background:rgba(0,0,0,.25);color:inherit;font:inherit;font-size:.85rem}\n.hm-gtabs button.on{background:linear-gradient(#e0a838,#b07a20);color:#2a1a08;border-color:#f0c060;font-weight:700}\n.hm-crew{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 6px;padding:10px 12px;border-radius:12px;border:1px solid var(--edge,#5a4a30);background:linear-gradient(rgba(255,220,150,.06),rgba(0,0,0,.2));color:inherit;font:inherit;text-align:left}\n.hm-crew-ic{font-size:1.6rem}.hm-crew span:nth-child(2){flex:1;display:flex;flex-direction:column}.hm-crew small{opacity:.75}.hm-crew-go{font-size:1.2rem;color:var(--gold,#f0b030)}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zzd.js
