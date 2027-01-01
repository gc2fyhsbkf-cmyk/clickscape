"use strict";
// v15.08 (31 Dec): Boss fight screen visual pass (Daniel: "looks a bit eh").
// Painted emblems on Block/Attack/Dodge, forged-metal button plates, framed bars, framed ability slots.
const BHUI_EMB = { blk: "bhui_block", atk: "bhui_attack", dodge: "bhui_dodge" };
try {
  bhBuild = ((o) => function () {
    const r = o.apply(this, arguments);
    try {
      for (const [f, a] of Object.entries(BHUI_EMB)) {
        const b = document.querySelector(`.bhf [data-f="${f}"]`);
        if (b && !b.querySelector(".bhui-emb")) b.insertAdjacentHTML("afterbegin", `<img class="bhui-emb" src="${artURL(`art/ui/${a}.webp`)}" alt="" draggable="false">`);
      }
    } catch (e) {}
    return r;
  })(bhBuild);
} catch (e) { console.warn("bhui", e); }
(function () {
  const s = document.createElement("style");
  s.textContent = `
.bhf .bhf-b{border:0!important;border-radius:16px;isolation:isolate;
  background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.10),rgba(255,255,255,0) 55%),linear-gradient(180deg,#2e2a24,#16130f)!important;
  box-shadow:inset 0 0 0 2px #0b0906,inset 0 0 0 3px var(--bhr,#8a7044),inset 0 2px 0 3px rgba(255,235,190,.18),inset 0 -6px 14px rgba(0,0,0,.55),0 4px 10px rgba(0,0,0,.55)!important;
  text-shadow:0 2px 3px #000;color:#f6e7c6}
.bhf .bhf-b b{font-family:Georgia,'Times New Roman',serif;letter-spacing:.08em;font-weight:800}
.bhf .bhf-r2 .bhf-b{height:92px;justify-content:flex-end;padding-bottom:9px}
.bhf .bhf-r2 .bhf-b b{font-size:.9rem}
.bhf .bhui-emb{position:absolute;left:50%;top:6px;transform:translateX(-50%);height:52px;width:auto;filter:drop-shadow(0 3px 3px rgba(0,0,0,.7));pointer-events:none;z-index:-1;transition:transform .08s}
.bhf .bhf-b.dn .bhui-emb{transform:translateX(-50%) scale(.9)}
.bhf .bhf-blk{--bhr:#c9a54a}
.bhf .bhf-blk.on{background:radial-gradient(120% 90% at 50% 0%,rgba(255,230,140,.35),rgba(255,255,255,0) 60%),linear-gradient(180deg,#5a4a1a,#241c06)!important;box-shadow:inset 0 0 0 2px #0b0906,inset 0 0 0 3px #ffd76a,0 0 16px rgba(255,210,90,.6)!important;color:#fff}
.bhf .bhf-atk{--bhr:#e0763a;background:radial-gradient(120% 90% at 50% 0%,rgba(255,170,90,.22),rgba(255,255,255,0) 60%),linear-gradient(180deg,#4a2414,#1c0c06)!important}
.bhf .bhf-atk .bhui-emb{height:58px}
.bhf .bhf-dg{--bhr:#5fb6c8}
.bhf .bhf-r2 .bhf-blk small{display:none}.bhf .bhf-r2 small{font-size:.55rem;opacity:.7}
.bhf .bhf-pips{margin:0 0 2px}
.bhf .bhf-chg{z-index:-2;border-radius:16px;background:linear-gradient(0deg,rgba(255,150,60,.30),rgba(255,120,40,.06))!important;border-top:2px solid rgba(255,210,140,.85);box-shadow:0 -4px 10px rgba(255,160,70,.35)}
.bhf .bhf-r1 .bhf-b{height:62px;border-radius:12px}
.bhf .bhf-r1 .bhf-b>span{display:grid;place-items:center;width:38px;height:38px;margin-top:2px}
.bhf .bhf-r1 .bhf-b b{font-family:inherit;letter-spacing:0;font-weight:700;font-size:.64rem}
.bhf .bhf-sk{--bhr:var(--bhc,#8a7044)}
.bhf .bhf-ult{--bhr:#a582ff}
.bhf .bhf-bar{height:18px;border-radius:10px;border:0;background:linear-gradient(180deg,#0c0a08,#1d1914);
  box-shadow:inset 0 0 0 2px #0b0906,inset 0 0 0 3px #7a6238,inset 0 3px 5px rgba(0,0,0,.7),0 2px 6px rgba(0,0,0,.5)}
.bhf .bhf-bar i{border-radius:10px;box-shadow:inset 0 3px 0 rgba(255,255,255,.28),inset 0 -3px 4px rgba(0,0,0,.35)}
.bhf .bhf-bar span{line-height:18px;font-size:.7rem}
.bhf .bhf-bar.en{height:11px}.bhf .bhf-bar.en span{line-height:11px}
.bhf .bhf-x,.bhf .bhf-eat{border:0;background:linear-gradient(180deg,#2e2a24,#16130f);box-shadow:inset 0 0 0 1px #0b0906,inset 0 0 0 2px #7a6238,0 2px 5px rgba(0,0,0,.5)}
`;
  document.head.appendChild(s);
})();
