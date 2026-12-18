const SK_METAL = {
  bronze: "#d08a3c",
  iron: "#9aa4ae",
  gold: "#f2c84b",
  steel: "#e4ecf3",
  bluesteel: "#4a96ee",
  ancientmetal: "#5fc08c",
  volcanic: "#ff6a2a",
  shadow: "#8a64d0",
  demonic: "#d42a40",
  goldsteel: "#fff0a8",
};
((VIEWS.skills = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const sp = h.match(/<button class="sp-wait"[^>]*>[\s\S]*?<\/button>/);
      if (sp) {
        h = h.replace(sp[0], "");
        const n = GWQ().length;
        h = h.replace(
          '<button class="ch-nav" data-act="ch-step" data-id="1"',
          `<button class="sp-pill" data-act="gw-bank" title="${n} banked spins: tap to spin">🎰<b>${n}</b></button><button class="ch-nav" data-act="ch-step" data-id="1"`,
        );
      }
      const cl = CHX().claim || [];
      cl.length &&
        (h = h.replace(
          /<button class="gw-claim"[^>]*>[\s\S]*?<\/button>/,
          `<button class="gw-claim" data-act="gw-claim"><span class="gc-t">✅ ${esc(cl[0].t)}</span><span class="gc-r">Claim 🎰${cl.length > 1 ? ` ×${cl.length}` : ""}</span></button>`,
        ));
      const n = AQ().jobs.length;
      ((h = h.replace(
        /<div class="row-between"><b>📋 Job queue<\/b><small class="muted">([^<]*)<\/small><\/div>/,
        (m, c) => `<span class="aq-lab">📋<small>${n > 1 ? "+" + (n - 1) : c}</small></span>`,
      )),
        (h = h.replace(
          /(<button class="skill-cell)([^"]*)("[^>]*data-id="([^"]+)"[^>]*>)<span class="bl-badge"[^>]*>[^<]*<\/span>/g,
          "$1$2 blessed$3",
        )));
      for (const [sk] of AC_SHEDS) {
        // v14.76: the ring is the LOWER of your tool and the crew's (the icon shows the better one): Daniel's tool tier ring
        let id = null;
        try {
          const c = uxCrewTool(sk),
            m0 = uxMyTool(sk),
            m = m0 && ITEMS[m0] ? m0 : null,
            tr = (x) => (x ? ITEMS[x]?.tier || 0 : -1);
          id = c && m ? (tr(m) >= tr(c) ? c : m) : c || m;
        } catch (e) {}
        if (!id) continue;
        const TM = ["bronze", "iron", "gold", "steel", "bluesteel", "ancientmetal", "volcanic", "shadow", "demonic", "goldsteel"];
        let ti = (AC_TIERS[sk] || []).findIndex((t) => t.id === id);
        if (ti < 0)
          try {
            ti = acShed(sk) ?? 0;
          } catch (e) {
            ti = 0;
          }
        const col = SK_METAL[String(id).split("_")[0]] || SK_METAL[TM[Math.min(ti, TM.length - 1)]] || "#c98a4b";
        h = h.replace(new RegExp(`(data-id="${sk}"[^>]*>(?:(?!<button)[\\s\\S])*?class="sc-tag sc-crew[^"]*")`), `$1 style="--m:${col}"`);
      }
      h = `<div class="skfit">${h}</div>`;
    } catch (e) {}
    return h;
  })(VIEWS.skills)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.skfit .gc-t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}.skfit .gc-r{flex:none;font-weight:700;color:#bff5c4}\n.skfit .aq-strip{display:flex;align-items:center;gap:8px}.aq-lab{flex:none;display:flex;flex-direction:column;align-items:center;font-size:1.1rem;line-height:1}.aq-lab small{font-size:.62rem;color:var(--muted)}\n.skfit .aq-strip .aq-list{flex:1;min-width:0;margin:0!important}.skfit .aq-strip .aq-n{display:none}\n.skfit .aq-strip .aq-row{display:flex;align-items:center;gap:6px}.skfit .aq-strip .aq-main{flex:1;min-width:0;display:flex;flex-direction:column}.skfit .aq-strip .aq-main b,.skfit .aq-strip .aq-main small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.skfit .ch-strip .ch-t{display:flex!important;flex-wrap:nowrap}\n.skfit .gw-claim{flex-direction:row;align-items:center;gap:6px;padding:6px 10px;margin-bottom:5px;font-size:.85rem;white-space:nowrap;overflow:hidden}\n.skfit .gw-claim b{flex:none}\n.skfit .ch-strip{padding:4px!important;margin-bottom:5px;gap:4px}\n.skfit .ch-strip .ch-row{padding:4px 8px;gap:1px 6px}\n.skfit .ch-k{font-size:.62rem}.skfit .ch-r{font-size:.8rem}\n.skfit .ch-strip .ch-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;font-size:.85rem}\n.skfit .ch-t .ico{width:18px;height:18px;vertical-align:-4px}\n.skfit .ch-bar{height:4px}.skfit .ch-n{font-size:.65rem}\n.skfit .ch-nav{width:24px;font-size:1.1rem}\n.sp-pill{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-width:40px;padding:2px 4px;border-radius:8px;border:1px solid #ffd86a;background:linear-gradient(rgba(255,216,106,.25),rgba(255,216,106,.08));color:#ffe7a0;font:inherit;font-size:1rem;cursor:pointer;animation:spPulse 1.6s ease-in-out infinite}\n.sp-pill b{font-size:.75rem;line-height:1}@keyframes spPulse{50%{box-shadow:0 0 10px rgba(255,216,106,.6)}}\n.skfit .aq-strip{padding:5px 8px!important;margin-bottom:5px}\n.skfit .aq-strip .aq-list{margin:3px 0 0!important;gap:0}\n.skfit .aq-strip .aq-row:not(:first-child),.skfit .aq-strip .aq-hint{display:none}\n.skfit .aq-strip .aq-row{padding:0;font-size:.8rem}\n.skfit .sk-page-head{margin:2px 2px 4px!important;padding:0!important;min-height:0}\n.skfit .sk-page-head h2{font-size:1rem!important;margin:0!important}.skfit .sk-page-head span{font-size:.78rem}\n.skfit .skill-grid{gap:4px;padding:4px}\n.skfit .skill-cell{padding:4px 6px 4px!important;border-radius:10px!important}\n.skfit .skill-cell[data-id]{grid-template-columns:28px 14px minmax(0,1fr)}\n.skfit .skill-cell .sc-icon .gi,.skfit .skill-cell .sc-icon .ico{width:26px!important;height:26px!important}\n.skfit .skill-cell .sc-icon{font-size:22px}\n.skfit .skill-cell[data-id] .sc-badge{min-height:20px}\n.skfit .skill-cell .sc-lvl{font-size:1.05rem!important}\n.skfit .skill-cell .sc-bar{height:4px!important;margin-top:2px}\n.skfit .skill-cell .sc-name{font-size:.68rem!important;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.skfit .sc-crew[style]{border:2px solid var(--m)!important;background:radial-gradient(circle,color-mix(in srgb,var(--m) 55%,transparent) 0%,#1d1710 72%)!important;box-shadow:0 0 5px color-mix(in srgb,var(--m) 70%,transparent)}\n.skill-cell.blessed{border-color:#6ab8ff!important;box-shadow:0 0 0 1px rgba(106,184,255,.75),0 0 9px rgba(106,184,255,.45),inset 0 0 10px rgba(106,184,255,.15)!important}\n"),
      document.head.appendChild(s));
  })());
//# sourceURL=skillsfit.js
