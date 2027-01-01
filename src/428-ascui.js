"use strict";
// v14.93 Skill at its cap: clear Ascend strip at the top of the skill page.
VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    const s = UI.skill;
    if (!s || !SKILLS[s] || !skReady(s) || h.includes("asc-strip")) return h;
    const r = rankOf(s),
      b = `<button class="asc-strip" data-act="sk-asc" data-id="${s}"><span><b>Ascend ${SKILLS[s].name}</b><small>★${r} → ★${r + 1} · tap to see the cost and what resets</small></span><i>›</i></button>`;
    return h.replace('<div class="f-tabs">', b + '<div class="f-tabs">');
  })(VIEWS.skill);
(() => {
  const st = document.createElement("style");
  st.textContent = `.asc-strip{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin:0 0 8px;padding:7px 12px;border-radius:12px;border:1px solid #b48cff;background:linear-gradient(180deg,rgba(150,100,255,.35),rgba(90,50,170,.35));color:#f0e6ff;text-align:left;animation:ascGlow 1.6s ease-in-out infinite}
.asc-strip b{display:block;font-size:.9rem}.asc-strip small{display:block;font-size:.66rem;opacity:.8}.asc-strip i{font-style:normal;font-size:1.3rem;color:#d8b8ff}
.sk-asc small.y{display:block!important;text-align:center}
.skill-grid .skill-cell[data-id]{position:relative}
.skill-grid .skill-cell[data-id] .sc-ready{position:absolute;left:50%;top:-7px;transform:translateX(-50%);margin:0;z-index:2;pointer-events:none}`;
  document.head.appendChild(st);
})();
