"use strict";
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n:root{--edge:rgba(255,210,120,.14);--edge2:rgba(255,210,120,.28);--card:linear-gradient(180deg,rgba(74,62,46,.96),rgba(52,44,33,.96))}\n.panel{border-radius:12px!important;border:1px solid var(--edge)!important;box-shadow:0 2px 0 rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.05)!important}\n.btn{border-radius:9px!important;transition:transform .08s ease,filter .12s ease}\n.btn:active,.act-row:active,.skill-cell:active,.menu-tile:active,button.chip:active{transform:scale(.97);filter:brightness(1.12)}\n.chip{border-radius:999px!important}\nh3,.sec-h{letter-spacing:.2px}\n/* bottom bar */\n#nav{gap:3px!important;padding:5px 5px calc(5px + env(safe-area-inset-bottom))!important}\n#nav button{border-radius:10px!important;transition:background .15s ease}\n#nav button small{font-size:.66rem!important;letter-spacing:.1px}\n#nav button.on{box-shadow:inset 0 2px 0 #ffd070,0 0 10px rgba(255,190,80,.25)!important}\n/* skills grid */\n.skill-grid{gap:6px!important}\n.skill-cell{position:relative;border-radius:12px!important;border:1px solid var(--edge)!important;padding:7px 8px 6px!important;background:var(--card)!important}\n.skill-cell .sc-lvl{font-size:1.25rem!important;font-weight:800}\n.skill-cell .sc-lvl .slash,.skill-cell .sc-lvl [data-lvl]{font-size:.72rem;opacity:.55;font-weight:600}\n.skill-cell .sc-bar{height:6px!important;border-radius:4px;overflow:hidden;background:rgba(0,0,0,.45)!important}\n.skill-cell .sc-bar i{border-radius:4px;background:linear-gradient(90deg,#3fae5a,#8ee06a)!important}\n\n.skill-cell .sc-name{font-size:.74rem!important;font-weight:700;opacity:.95}.skill-cell .sk-star{color:#ffd24a;font-size:.7rem;margin-left:2px}\n.skill-cell.maxed{border-color:#e8b04a!important;box-shadow:0 0 0 1px rgba(232,176,74,.5),0 0 10px rgba(232,176,74,.18)!important}\n/* skill page header */\n.skill-head{padding:8px 10px!important}\n.skill-head .sh-title{font-size:1.15rem!important}\n.skill-head .xpbar{height:16px!important;border-radius:6px!important}\n.skill-head .next-unlock{font-size:.72rem!important;line-height:1.25;white-space:normal!important;overflow:visible!important;max-height:none!important}\n.skill-head .next-unlock .tease{display:block}\n/* bank */\n.eq-fold>*:not(.row-between){display:none!important}.eq-fold{padding-bottom:6px!important}\n.eq-head{cursor:pointer;user-select:none}\n.eq-head::after{content:' ▾';opacity:.6}.eq-fold .eq-head::after{content:' ▸'}\nmain .chips:not(.wrap) .chip,main .chips:not(.wrap) button{white-space:nowrap!important;flex:0 0 auto}main .chips:not(.wrap){flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}main .chips:not(.wrap)::-webkit-scrollbar{display:none}\n.bank-grid{gap:5px!important}\n/* upgrades */\n.upg{border-radius:12px!important}\n.upg .btn.buy-price{min-width:86px;display:flex;flex-direction:column;align-items:center;line-height:1.1;padding:5px 8px!important}\n.upg .btn.buy-price small{font-size:.66rem;opacity:.9}\n"),
    document.head.appendChild(e));
}
((VIEWS.skills = ((e) =>
  function () {
    const t = e();
    try {
      const e = document.createElement("template");
      return (
        (e.innerHTML = t),
        e.content.querySelectorAll(".skill-cell[data-id]").forEach((e) => {
          const t = e.dataset.id;
          LV[t] >= MAX_LVL[t] && e.classList.add("maxed");
          const n = rankOf(t),
            a = e.querySelector(".sc-badge"),
            r = e.querySelector(".sc-name");
          (a && /★/.test(a.textContent) && (a.textContent = ""),
            n && r && r.insertAdjacentHTML("beforeend", ` <b class="sk-star">★${n}</b>`));
        }),
        e.innerHTML
      );
    } catch (e) {
      return t;
    }
  })(VIEWS.skills)),
  (VIEWS.bank = ((e) =>
    function () {
      const t = e();
      try {
        const e = document.createElement("template");
        e.innerHTML = t;
        const n = e.content.firstElementChild;
        if (n && /Worn equipment/.test(n.textContent)) {
          const e = n.querySelector("h3") || n.firstElementChild;
          (e && (e.classList.add("eq-head"), (e.dataset.act = "eq-fold")), S.settings?.eqOpen || n.classList.add("eq-fold"));
        }
        return e.innerHTML;
      } catch (e) {
        return t;
      }
    })(VIEWS.bank)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="eq-fold"]') &&
        !e.target.closest("button:not(.eq-head)") &&
        (e.stopImmediatePropagation(), (S.settings ||= {}), (S.settings.eqOpen = !S.settings.eqOpen), (UI.force = !0), render());
    },
    !0,
  ),
  (VIEWS.upgrades = ((e) =>
    function () {
      const t = e();
      try {
        const e = document.createElement("template");
        return (
          (e.innerHTML = t),
          e.content.querySelectorAll(".upg").forEach((e) => {
            const t = e.querySelector(".upg-main small.cost"),
              n = e.querySelector('button[data-act="upg"]');
            t &&
              n &&
              !n.classList.contains("buy-price") &&
              (n.classList.add("buy-price"), (n.innerHTML = `${n.textContent.trim() || "Buy"}<small>${t.innerHTML}</small>`), t.remove());
          }),
          e.innerHTML
        );
      } catch (e) {
        return t;
      }
    })(VIEWS.upgrades)));
for (const e of ["shop", "menu", "upgrades"])
  VIEWS[e] &&
    (VIEWS[e] = ((e) =>
      function () {
        let t = e();
        try {
          const e = "function" == typeof est2Open && est2Open(),
            n = e ? EST2.reduce((e, t) => e + est2Lvl(t[0]), 0) : 0;
          ((t = t
            .replace(/Your house &amp; Estate|Your house & Estate/g, "Estate")
            .replace(
              /Endless buildings and looks to spend your fortune on/g,
              e ? "End-game upgrades and looks to spend your fortune on" : "Opens after your first Transcendence · looks shop",
            )),
            (t = t
              .replace(/Your house(<\/b>|<\/span>|<\/div>)/g, "Estate$1")
              .replace(
                /\d+ room levels? · well &amp; guild|\d+ room levels? · well & guild/g,
                e ? `${n} / 29 levels` : "🔒 after Transcendence",
              )));
        } catch (e) {}
        return t;
      })(VIEWS[e]));
{
  let e = 0,
    t = 0,
    n = 0;
  toast = ((a) =>
    function (r, ...o) {
      try {
        const o = "string" == typeof r && /^🦹 Duplicate (.+) traded for 🪙([\d,.]+[KMBT]?)\./.exec(r);
        if (o) {
          e++;
          const r = o[2].replace(/,/g, ""),
            i = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[r.slice(-1)] || 1;
          return (
            (t += parseFloat(r) * i),
            void (
              n ||
              (n = setTimeout(() => {
                n = 0;
                const r = e,
                  o = t;
                ((e = 0), (t = 0), a(`🦹 ${r} duplicate rogue piece${r > 1 ? "s" : ""} traded for 🪙${fmt(Math.round(o))}.`, "", 3e3));
              }, 5e3))
            )
          );
        }
      } catch (e) {}
      return a.call(this, r, ...o);
    })(toast);
}
//# sourceURL=ext142zi.js
