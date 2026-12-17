"use strict";
const UIA_SK = {
    attack: "attack",
    health: "health",
    mining: "mining",
    smithing: "smithing",
    defence: "defence",
    brewing: "brewing",
    fishing: "fishing",
    ranged: "ranged",
    thieving: "thieving",
    cooking: "cooking",
    prayer: "prayer",
    crafting: "crafting",
    darkmagic: "alchemy",
    magic: "magic",
    fletching: "fletching",
    woodcutting: "woodcutting",
    farming: "farming",
    spellcraft: "runecraft",
    construction: "carpentry",
    hunter: "hunter",
    bosshunter: "bosshunter",
  },
  UIA_NAV = {
    home: "home",
    skills: "quests",
    combat: "combat",
    bank: "bank",
    caravan: "caravan",
    shop: "caravan",
    upgrades: "ascend",
    menu: "more",
  };
try {
  ((SKILLS.darkmagic.icon = '<i class="gi gi-sk-darkmagic"></i>'), (SKILLS.bosshunter.icon = '<i class="gi gi-sk-bosshunter"></i>'));
} catch (e) {}
NAV.forEach((n) => {
  UIA_NAV[n[0]] && (n[1] = `<i class="gi gi-nv gi-nv-${n[0]}"></i>`);
});
try {
  renderNav();
} catch (e) {}
((hubActivity = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    if (!S.combat?.fighting) return h;
    const m = curMon(),
      p = m && pzFor(m);
    return p ? h.replace('<span class="ha-ico">⚔️</span>', `<span class="ha-ico ha-mon">${pzHTML(p.id, p.tint)}</span>`) : h;
  })(hubActivity)),
  (() => {
    let css = Object.entries(UIA_SK)
      .map(([k, f]) => `.gi-sk-${k}{background-image:url(${artURL("art/ui/s_" + f + ".webp")})!important}`)
      .join("\n");
    ((css += Object.entries(UIA_NAV)
      .map(([k, f]) => `\n.gi-nv-${k}{background-image:url(${artURL("art/ui/n_" + f + ".webp")})}`)
      .join("")),
      (css += `\n#nav button>span .gi-nv{width:1.6em;height:1.6em;vertical-align:middle;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}\n#nav button.on>span .gi-nv{transform:scale(1.08)}\n.ahub-banner{background-image:linear-gradient(90deg,rgba(8,12,20,.85),rgba(8,12,20,.25) 45%,rgba(8,12,20,0) 70%),url(${artURL("art/ui/banner.webp")})!important;background-position:100% 18%!important;min-height:170px}\n.ha-ico.ha-mon{width:96px;height:96px;display:block;flex:none}\n@media (min-width:1000px) and (orientation:landscape){\n #nav .nav-sub button span{letter-spacing:0!important;font-size:.78rem!important;white-space:nowrap;overflow:visible}\n #nav::before{content:""!important;height:86px;margin:0 6px 8px;background:url(${artURL("art/ui/logo.webp")}) center/contain no-repeat;border-bottom:0!important;padding:0!important}\n #nav button>span .gi-nv{width:30px;height:30px}\n}\n@media (max-width:819px){\n .ahub-grid{padding:0!important;grid-template-columns:minmax(0,1fr)!important;margin-top:-30px!important}\n .ahub-grid>*{min-width:0}\n .ahub-banner{padding:16px 16px 44px!important;min-height:0}.ahub-banner h1{font-size:1.6rem!important}\n .ht-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important}.ht{padding:7px 2px 6px!important;min-width:0}\n .ht b{font-size:.68rem!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ht .gi{width:34px!important;height:34px!important}\n .ha-btns .btn,.ahub-go{min-width:0;font-size:.9rem!important}\n}\n@media (max-width:999px),(orientation:portrait){\n #view,.fview,.f-rest{max-width:100vw;overflow-x:hidden}\n .f-rest .chips,.f-rest .skchips,.f-rest .sk-chips{flex-wrap:wrap!important;overflow:visible!important}\n #nav button>span .gi-nv{width:26px;height:26px}\n #top::before{content:"";width:92px;height:40px;flex:none;background:url(${artURL("art/ui/logo.webp")}) left center/contain no-repeat;order:1}\n}`));
    const s = document.createElement("style");
    ((s.id = "uiart-css"), (s.textContent = css), document.head.appendChild(s));
  })(),
  (() => {
    const ok = (t) =>
      !((t.sk && !SKILL_ORDER.includes(t.sk)) || ("yield" === t.type && !(STATION_ACTIONS[t.key] || []).some((a) => a && !a.retired)));
    for (let i = CH_TPL.length; i--;) ok(CH_TPL[i]) || CH_TPL.splice(i, 1);
    const keys = new Set(CH_TPL.map((t) => t.type + ":" + t.key)),
      fix = (list, seed, n) => {
        Array.isArray(list) &&
          list.forEach((c, i) => {
            if (keys.has(c.type + ":" + c.key)) return;
            const pool = makeChallenges(seed + "fix" + i, CH_TPL.length, n).filter(
              (x) => !list.some((y) => y.type === x.type && y.key === x.key),
            );
            pool[0] && (list[i] = pool[0]);
          });
      };
    try {
      (fix(S.ch?.daily, S.ch?.day, 1), fix(S.ch?.weekly, S.ch?.week + "wk", 7));
    } catch (e) {}
  })());
//# sourceURL=uiart.js
