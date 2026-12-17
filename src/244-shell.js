"use strict";
applySkin = function () {
  document.body.className = document.body.className.replace(/\bskin-\w+\b/g, "").trim();
};
try {
  applySkin();
} catch (e) {}
try {
  viewAscension = ((o) =>
    function () {
      return o
        .apply(this, arguments)
        .replace(/data-act="skin-pick"[^>]*/g, "")
        .replace(/<small class="muted">Tap a reached milestone to use its station skin[\s\S]*?<\/small>/, "");
    })(viewAscension);
} catch (e) {}
const SH_SKILLS = () => SKILL_ORDER.filter((s) => (SKILL_STATIONS[s] || []).length);
function shTop() {
  const t = document.getElementById("top");
  if (!t) return;
  t.querySelector(".tb-me") ||
    (t.insertAdjacentHTML(
      "afterbegin",
      '<button class="tb-me" data-nav="bank" title="Character"><span class="tb-av"></span><span class="tb-lv"><b></b><small></small></span></button>',
    ),
    t.insertAdjacentHTML("beforeend", '<button class="tb-gear" data-nav="menu" title="Settings">⚙️</button>'));
  const me = t.querySelector(".tb-me"),
    av = me.querySelector(".tb-av"),
    sig = JSON.stringify(S.equip?.head || "") + (S.equip?.body || "");
  if (av.dataset.sig !== sig) {
    av.dataset.sig = sig;
    try {
      av.innerHTML = pdSVG("tb-doll");
    } catch (e) {}
  }
  ((me.querySelector("b").textContent = `Lv ${fmt(totalLevel())}`), (me.querySelector("small").textContent = `Combat ${combatLevel()}`));
}
function shSide() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const wide = matchMedia("(min-width:1000px) and (orientation:landscape)").matches;
  let sub = nav.querySelector(".nav-sub");
  if (!(wide && ["skills", "skill"].includes(UI.view))) return void sub?.remove();
  const key =
    SH_SKILLS()
      .map((s) => s + LV[s])
      .join() + UI.skill;
  if (sub && sub.dataset.k === key) return;
  sub?.remove();
  const btn = nav.querySelector('[data-nav="skills"]');
  btn &&
    btn.insertAdjacentHTML(
      "afterend",
      `<div class="nav-sub" data-k="${key}">${SH_SKILLS()
        .map(
          (s) =>
            `<button class="${"skill" === UI.view && UI.skill === s ? "on" : ""}" data-act="skill" data-id="${s}"><i class="gi gi-sk-${s}"></i><span>${SKILLS[s].name}</span><b>${LV[s]}</b></button>`,
        )
        .join("")}</div>`,
    );
}
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (shTop(), shSide());
    } catch (e) {}
    return r;
  })(render);
{
  const s = document.createElement("style");
  ((s.textContent = `\n@font-face{font-family:Cinzel;font-weight:600;font-display:swap;src:url(${artURL("art/font/cinzel-latin-600-normal.woff2")}) format('woff2')}\n@font-face{font-family:Cinzel;font-weight:700;font-display:swap;src:url(${artURL("art/font/cinzel-latin-700-normal.woff2")}) format('woff2')}\nh1,h2,h3,.brand,#nav button small,.nav-sub button,.tb-lv b,.fb-go,.ahub-go,.fn-lab b,.fh-lv,.fh-t h1,.fb-info h2,.ha-main h2,.ahub-banner h1,.ht b{font-family:Cinzel,Georgia,serif!important;letter-spacing:.3px}\n#top{gap:12px!important}\n.tb-me{display:flex;align-items:center;gap:8px;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0}\n.tb-av{width:42px;height:42px;border-radius:50%;overflow:hidden;border:2px solid #c89a3a;background:radial-gradient(#3a4a66,#141b28);position:relative;flex:none}\n.tb-av svg{position:absolute;width:150%;left:-25%;top:-6%;height:auto}\n.tb-lv{display:flex;flex-direction:column;line-height:1.05;text-align:left}.tb-lv b{font:700 1.05rem Georgia,serif;color:var(--yellow)}.tb-lv small{color:var(--muted);font-size:.72rem}\n.tb-gear{background:linear-gradient(#273246,#161d2b);border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.6);border-radius:8px;font-size:1.2rem;padding:4px 8px;cursor:pointer}\n.purse{background:linear-gradient(#1a2232,#0e141e);border:1px solid #000;box-shadow:inset 0 0 0 1px rgba(160,122,48,.6);border-radius:10px;padding:4px 12px}\n.nav-sub{display:flex;flex-direction:column;gap:2px;margin:-2px 0 4px 10px;padding-left:6px;border-left:2px solid rgba(160,122,48,.45)}\n#nav .nav-sub button{display:flex!important;flex-direction:row!important;align-items:center;gap:8px!important;background:none!important;border:0!important;box-shadow:none!important;border-radius:6px!important;color:#e8dcc0!important;font:600 .86rem Cinzel,Georgia,serif!important;padding:4px 8px!important;cursor:pointer;text-align:left;min-height:0}\n#nav .nav-sub button span{flex:1;font-size:.86rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nav .nav-sub button b{color:var(--muted);font-size:.72rem}\n#nav .nav-sub button:hover{background:rgba(255,216,106,.08)}\n#nav .nav-sub button.on{background:linear-gradient(90deg,rgba(255,216,106,.35),rgba(255,216,106,.05));color:#ffe9a8!important;box-shadow:inset 3px 0 0 #ffd86a!important}\n#nav .nav-sub .gi{width:22px;height:22px;flex:none;font-size:inherit!important}\n@media (max-width:999px),(orientation:portrait){.brand{display:none}.tb-lv small{display:none}}\n@media (min-width:1000px) and (orientation:landscape){#nav::before{content:"CLICKSCAPE";display:block;text-align:center;font:900 1.35rem Georgia,serif;letter-spacing:1px;color:#ffd86a;text-shadow:0 2px 0 #5a3a08,0 0 12px rgba(255,200,80,.3);padding:2px 0 10px;border-bottom:1px solid rgba(160,122,48,.4);margin-bottom:6px}#top .brand{display:none}}`),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=shell.js
