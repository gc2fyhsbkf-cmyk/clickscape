{
  const s = document.createElement("style");
  ((s.textContent =
    '\n.ahub{container-type:inline-size;container-name:ahub}\n.ahub-banner{padding:18px 20px!important;min-height:0!important}\n.ahub-banner h1{font-size:clamp(1.3rem,4cqi,2.1rem)!important}\n.ahub-grid{margin-top:10px!important;padding:0!important;gap:10px!important;grid-template-columns:minmax(0,1fr)!important;\n  grid-template-areas:"act" "daily" "train" "loot" "eq"!important}\n.ahub-grid>*{min-width:0}\n.ahub-char{display:none!important}\n@container ahub (min-width:560px){\n  .ahub-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-areas:"act daily" "train train" "eq loot"!important}\n}\n@container ahub (min-width:900px){\n  .ahub-char{display:flex!important;min-height:0!important}\n  .ahub-char svg{height:min(320px,100%)!important}\n  .ahub-grid{grid-template-columns:220px minmax(0,1fr) minmax(0,1fr)!important;grid-template-areas:"char act daily" "char train train" "eq loot loot"!important}\n}\n.ahub h3{flex-wrap:nowrap;white-space:nowrap;min-width:0}\n.ahub h3 .ahub-link{white-space:nowrap;flex:none}\n.ht-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important}\n@container ahub (min-width:700px){.ht-grid{grid-template-columns:repeat(8,minmax(0,1fr))!important}}\n@media (max-height:500px){.ahub-banner{padding:8px 14px!important}.ahub-banner small{display:none}.ahub-banner h1{font-size:1.15rem!important}}\n/* the drop feed floats over the bottom of the page: leave room so the last card can scroll clear of it */\n@media (max-width:999px),(orientation:portrait){#view{padding-bottom:calc(var(--navh,74px) + 84px + var(--safe-b,0px))!important}}\n.ht-grid>*{min-width:0}\n.ht b,.ht small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.ht b{font-size:clamp(.6rem,1.45cqi,.85rem)!important;letter-spacing:0!important}\n.ha-btns{flex-wrap:wrap}.ha-btns>*{min-width:0}\n.bk-switch{display:flex;gap:6px;margin:0 0 10px}\n.bk-switch button{flex:1;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,210,120,.3);background:rgba(20,16,10,.7);color:#f4e6c8;font:700 .95rem Georgia,serif;cursor:pointer}\n.bk-switch button.on{background:linear-gradient(#ffd86a,#e8a020);color:#2a1a04;border-color:#7a5010}'),
    document.head.appendChild(s));
}
{
  const i = NAV.findIndex((n) => "caravan" === n[0]);
  i >= 0 && NAV.splice(i, 1);
  try {
    renderNav();
  } catch (e) {}
}
const BK_TABS = [
  ["bank", "🏦 Bank"],
  ["caravan", "🐪 Caravan"],
];
for (const v of ["bank", "caravan"])
  "function" == typeof VIEWS[v] &&
    (VIEWS[v] = ((o) =>
      function () {
        const h = o.apply(this, arguments);
        return (
          `<div class="bk-switch">${BK_TABS.map(([id, l]) => `<button data-nav="${id}" class="${UI.view === id ? "on" : ""}">${l}</button>`).join("")}</div>` +
          h
        );
      })(VIEWS[v]));
((renderNav = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      "caravan" === UI.view && document.querySelector('#nav [data-nav="bank"]')?.classList.add("on");
    } catch (e) {}
    return r;
  })(renderNav)),
  (go = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        document
          .querySelectorAll("#nav [data-nav]")
          .forEach((b) => b.classList.toggle("on", b.dataset.nav === UI.view || ("caravan" === UI.view && "bank" === b.dataset.nav)));
      } catch (e) {}
      return r;
    })(go)),
  window.addEventListener(
    "click",
    (e) => {
      const g = e.target.closest?.(".tb-gear");
      g && (e.stopImmediatePropagation(), e.preventDefault(), go("settings"));
    },
    !0,
  ));
//# sourceURL=home.js
