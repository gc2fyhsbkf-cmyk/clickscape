(() => {
  const s = document.createElement("style");
  ((s.textContent =
    "\n@media (max-width: 640px) {\n  .va-scroll{overflow:hidden}\n  .va-scene{min-width:0!important}\n  .va-lab{display:none!important}\n  .va-h img{filter:drop-shadow(0 3px 3px rgba(0,0,0,.6))}\n  .hx-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:6px}\n  .hx-grid > :not(.hx-card){grid-column:1 / -1}\n  .hx-card.hx-mini{margin:0!important;padding:8px 6px!important}\n  .hx-card.hx-mini .hx-head{display:grid!important;grid-template-columns:40px 1fr;grid-template-rows:auto auto;column-gap:6px;row-gap:2px;align-items:center;padding-right:0!important}\n  .hx-card.hx-mini .hx-pic{grid-row:1 / span 2;width:40px!important;height:40px!important;object-fit:contain}\n  .hx-card.hx-mini h3{font-size:.86rem!important;line-height:1.1;margin:0!important}\n  .hx-card.hx-mini .hx-head > div small{font-size:.68rem;line-height:1.2;display:block}\n  .hx-card.hx-mini .hx-cap{grid-column:1 / -1;display:flex!important;align-items:baseline;gap:4px;justify-content:center;padding:2px 6px!important;margin-top:4px;min-width:0!important}\n  .hx-card.hx-mini .hx-cap b{font-size:1rem!important}.hx-card.hx-mini .hx-cap small{font-size:.66rem!important}\n  .hx-card.hx-mini .vx-chev,.hx-grid .hx-card .vx-chev{display:none!important}\n  .hx-card:not(.hx-mini){grid-column:1 / -1}\n}"),
    document.head.appendChild(s));
})();
const VA_TALL = {
  lab: [29, 28.5, 27],
  dock: [70, 28.8, 27],
  forge: [27.5, 40.5, 28],
  lodge: [71.5, 41, 28],
  farm: [25.5, 66.8, 29],
  works: [74, 65, 29],
  den: [24.5, 82, 29],
  sanct: [73.5, 79.8, 28],
};
((VIEWS.village = ((o) =>
  function () {
    if (innerWidth > 640 || !ART_H["v/bg_tall"]) return o.apply(this, arguments);
    const keep = {};
    for (const k of Object.keys(VA_TALL)) VA_PLOTS[k] && ((keep[k] = VA_PLOTS[k]), (VA_PLOTS[k] = VA_TALL[k]));
    try {
      return o
        .apply(this, arguments)
        .replace(
          /<div class="va-scene" style="background-image:url\([^)]*\)">/,
          `<div class="va-scene va-tall" style="background-image:url(${artURL("art/v/bg_tall.webp")})">`,
        );
    } finally {
      Object.assign(VA_PLOTS, keep);
    }
  })(VIEWS.village)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent = "@media (max-width:640px){.va-scene.va-tall{aspect-ratio:1003/1568!important;min-width:0!important}}"),
      document.head.appendChild(s));
  })());
//# sourceURL=vilphone.js
