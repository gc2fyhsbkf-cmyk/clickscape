"use strict";
function cbToList() {
  const e = document.getElementById("view"),
    t = e?.querySelector(".cbx-dock");
  if (!e || !t) return;
  const c = parseFloat(getComputedStyle(e).paddingTop) || 0,
    a = t.getBoundingClientRect().bottom - e.getBoundingClientRect().top - c + 8;
  e.scrollTop = Math.max(0, e.scrollTop + a);
}
((VIEWS.combat = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    if (t.indexOf('class="cbx"') < 0) return t;
    try {
      const e = document.createElement("template");
      e.innerHTML = t;
      const c = e.content,
        a = c.querySelector(".cbx"),
        n = c.querySelector(".cbx-dock"),
        o = c.querySelector(".cbx-menu");
      if (a && n && o) {
        const e = S.combat,
          t = Math.max(1, maxHp()),
          c = Math.max(1, e.mmax || curMon().hp || 1);
        o.insertAdjacentHTML(
          "beforeend",
          `<div class="cbm-bars"><i class="p"><b id="cbm-p" style="width:${((100 * Math.max(0, e.hp)) / t).toFixed(1)}%"></b></i><i class="m"><b id="cbm-m" style="width:${((100 * Math.max(0, e.mhp || 0)) / c).toFixed(1)}%"></b></i></div>`,
        );
        const a = document.createElement("div");
        ((a.className = "cbx-menuwrap"), a.appendChild(o), n.after(a));
      }
      return e.innerHTML;
    } catch (e) {
      return t;
    }
  })(VIEWS.combat)),
  (gearBoot = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      try {
        ((S.settings ||= {}), null == S.settings.cbScene2 && ((S.settings.cbScene = !0), (S.settings.cbScene2 = 1)));
      } catch (e) {}
      return t;
    })(gearBoot)),
  (tickCore = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      try {
        if ("combat" === UI.view && !OFF) {
          const e = S.combat,
            t = document.getElementById("cbm-p"),
            c = document.getElementById("cbm-m");
          (t && (t.style.width = ((100 * Math.max(0, e.hp)) / Math.max(1, maxHp())).toFixed(1) + "%"),
            c && (c.style.width = ((100 * Math.max(0, e.mhp || 0)) / Math.max(1, e.mmax || curMon().hp || 1)).toFixed(1) + "%"));
        }
      } catch (e) {}
      return t;
    })(tickCore)),
  window.addEventListener(
    "click",
    (e) => {
      if ("combat" !== UI.view) return;
      const t = e.target.closest("[data-act]");
      t && ["reg-open", "reg-back", "cb-sec", "ctab", "cbx-ev", "col-tab"].includes(t.dataset.act) && setTimeout(cbToList, 90);
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent =
    '\n.cbx .cbx-dock{position:static;top:auto;margin:0 -10px 0;padding:8px 10px 6px;box-shadow:none;border-bottom:0}\n.cbx-menuwrap{position:sticky;top:-8px;z-index:9;margin:0 -10px 8px;padding:6px 10px 6px;background:var(--bg,#15110c);box-shadow:0 6px 10px -6px rgba(0,0,0,.7);border-bottom:1px solid rgba(255,220,150,.12)}\n.cbx-menuwrap .cbx-menu{position:relative}\n.cbm-bars{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:5px}\n.cbm-bars i{display:block;height:4px;border-radius:2px;background:rgba(0,0,0,.5);overflow:hidden}.cbm-bars b{display:block;height:100%;transition:width .25s}\n.cbm-bars .p b{background:#4ac04a}.cbm-bars .m b{background:#d03a2a}\n.cbx .cbx-dock .arena{grid-template-columns:1fr 1fr;grid-template-areas:"p m" "sc sc" "fb fb" "kl kl" "bg mv";padding:8px 8px 6px}\n.cbx .cbx-dock .fighter{grid-area:p}.cbx .cbx-dock .mstage{grid-area:m}\n.cbx .cbx-dock .fight-btns{grid-area:fb;margin-top:6px}\n.cbx .cbx-dock .kill-loot,.cbx .cbx-dock.cbx-scene .kill-loot{grid-area:kl;display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;justify-content:flex-start;text-align:left;white-space:normal;max-height:42px;overflow:hidden;font-size:.72rem;margin-top:6px}\n.cbx .cbx-dock .kill-loot svg{width:16px;height:16px}\n.cbx .cbx-dock .bag-line,.cbx .cbx-dock.cbx-scene .bag-line{grid-area:bg;margin-top:4px}\n.cbx .cbx-dock .mv-row{grid-area:mv;display:flex;flex-wrap:wrap;gap:3px;align-items:center;justify-content:flex-end;margin-top:4px;min-width:0}\n.cbx .cbx-dock .mv-row small{display:none}.cbx .cbx-dock .mv-row .mv-chip{font-size:.66rem;padding:1px 7px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cbx .cbx-dock .b-scene{display:none}\n.cbx .cbx-dock.cbx-scene .b-scene{grid-area:sc;display:flex;align-items:flex-end;justify-content:space-around;height:176px;min-height:176px;max-height:none;overflow:hidden;margin:6px -8px 0;padding:0 12px 6px;\n  background:radial-gradient(ellipse at 50% 100%,rgba(0,0,0,.35),transparent 60%),linear-gradient(#6a9ac8 0%,#a8c8e0 45%,#5a8a3a 46%,#3a6a2a 100%);border-top:1px solid rgba(0,0,0,.4);border-bottom:1px solid rgba(0,0,0,.4)}\n.cbx .cbx-dock.cbx-scene .b-hero{position:relative;width:auto;height:164px;flex:0 0 auto}.cbx .cbx-dock.cbx-scene .b-hero svg{width:auto!important;height:164px!important}\n.cbx .cbx-dock.cbx-scene .b-mon{position:relative;flex:0 1 auto;width:auto;height:150px;display:flex;align-items:flex-end;justify-content:center}.cbx .cbx-dock.cbx-scene .b-mon .mon{font-size:112px;line-height:1}\n.cbx .cbx-dock.cbx-scene .b-mon .splats{inset:0;width:100%;height:100%}\n.cbx-scenebtn{top:4px!important;right:8px!important}\n.cbx .cbx-dock .fight-strip{margin:6px 0 0}\n.cbx .cbx-dock .fight-strip .cb-chips{flex-wrap:wrap;overflow:visible}\n.cbx .lootlog{overflow:hidden!important;max-height:66px}'),
    document.head.appendChild(e));
}
((VIEWS.combat = ((e) =>
  function () {
    return String(e.apply(this, arguments))
      .replace(/⚔️ Attack(?=[ <+])/g, "⚔️ Melee accuracy")
      .replace(/💪 Strength(?=[ <+])/g, "💪 Melee damage");
  })(VIEWS.combat)),
  (itemDesc = ((e) =>
    function () {
      return String(e.apply(this, arguments))
        .replace(/% Attack\b/g, "% accuracy")
        .replace(/% Strength\b/g, "% melee damage")
        .replace(/⚔️ Attack \+/g, "⚔️ Accuracy +")
        .replace(/💪 Strength \+/g, "💪 Melee damage +");
    })(itemDesc)));
//# sourceURL=ext142zze.js
