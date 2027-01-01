"use strict";
// v15.14 (1 Jan): UI tidy. Old-style sub-headers (boxed, title pushed right) on views outside the page groups
// (Challenges, World boss, ...) become the same flat header the rest of the menu pages use. Swap-step cost no
// longer breaks over three lines; the world boss bar matches the framed boss bars.
const TDY_OLDHEAD = /^(\s*)<div class="skill-head panel"><button class="btn back" data-nav="([^"]*)">‹<\/button><div class="sh-main"><div class="sh-title">([\s\S]*?)<\/div><\/div><\/div>/;
function tdyHead(html) {
  if (typeof html !== "string") return html;
  return html.replace(TDY_OLDHEAD, (m, sp, nav, title) => {
    const t = title.trim(), mm = t.match(/^(<img[^>]*>|\S+)\s+([\s\S]+)$/);
    const ic = mm ? mm[1] : "", nm = mm ? mm[2] : t;
    return `${sp}<div class="mp-head"><button class="btn back" data-nav="${nav}">‹</button>${ic ? `<span class="mp-ic">${ic}</span>` : ""}<b>${nm}</b></div>`;
  });
}
for (const k of Object.keys(VIEWS)) {
  if (k === "skill") continue;
  const f = VIEWS[k];
  if (typeof f !== "function") continue;
  VIEWS[k] = function () { return tdyHead(f.apply(this, arguments)); };
}
{
  const s = document.createElement("style");
  s.textContent = `
.nowrap-cost{white-space:nowrap;display:inline-flex;align-items:center;gap:2px}
.nowrap-cost img{display:inline-block!important;margin:0!important}
.wb .hpbar{height:22px;border-radius:9px;background:linear-gradient(#120b08,#24160f);border:2px solid #000;box-shadow:inset 0 0 0 1px rgba(214,160,90,.45),0 1px 0 rgba(255,255,255,.06);overflow:hidden;position:relative}
.wb .hpbar i{background:linear-gradient(#ef6a45,#b3261a 60%,#7d150d);box-shadow:inset 0 1px 0 rgba(255,220,200,.45)}
.wb .hpbar span{text-shadow:0 1px 2px #000,0 0 3px #000;font-weight:800}
`;
  document.head.appendChild(s);
}
