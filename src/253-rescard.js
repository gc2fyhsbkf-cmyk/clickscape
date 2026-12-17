"use strict";
const RC_ON = new Set([]);
VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments),
      st = UI.curStation;
    if (!RC_ON.has(st) || !FIELD[st]) return h;
    try {
      const t = document.createElement("template");
      t.innerHTML = h;
      const c = t.content,
        cur = ACTIONS[S.target?.[st]],
        fres = c.querySelector(".fres");
      if (!cur || !fres) return h;
      const out = Object.keys(cur.out || {})[0] || (cur.spot || [])[0]?.[0] || cur.icon,
        pf = c.querySelector(".fb-info .pf-box");
      pf?.remove();
      const wr = c.querySelector(".f-rest .worker-row");
      wr?.remove();
      const xpEach = (() => {
          try {
            const sk = STATIONS[st].skill;
            let x = cur.xp * (1 + (profPerks(profLvl(cur)).xp || 0));
            return ("function" == typeof hrMult && (x *= hrMult(sk)), xpShow(sk, x));
          } catch (e) {
            return fmtD(cur.xp);
          }
        })(),
        card = `<div class="rc">\n      <div class="rc-top"><span class="rc-ico">${itemIcon(out)}</span><div class="rc-t"><h3>${fName(cur)}</h3><small>Lv ${cur.lvl} · ${xpEach} XP each</small></div>\n        <div class="rc-have"><b data-count="${out}">${fmt(have(out))}</b><small>in bank</small></div></div>\n      ${pf ? pf.outerHTML : ""}\n      <div class="rc-stats"><span>📦 <b data-ipm="${st}">0</b> per min</span><span>⚡ <b data-rate="${st}">0</b> power/s</span></div>\n      ${wr ? wr.outerHTML.replace("panel worker-row compact", "worker-row rc-w") : ""}\n    </div>`;
      fres.querySelector("h3")?.insertAdjacentHTML("beforebegin", card);
      const hd = fres.querySelector(":scope > h3");
      return (hd && (hd.innerHTML = "💰 All resources"), t.innerHTML);
    } catch (e) {
      return (console.warn("rescard", e), h);
    }
  })(VIEWS.skill);
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.rc{border:1px solid #c89a3a;border-radius:10px;padding:8px;margin-bottom:8px;background:linear-gradient(rgba(40,50,72,.6),rgba(14,19,29,.6))}\n.rc-top{display:flex;align-items:center;gap:8px}.rc-ico .ico,.rc-ico img{width:52px;height:52px}.rc-t{flex:1;min-width:0}.rc-t h3{margin:0;font-size:1.05rem}.rc-t small{color:var(--muted);font-size:.72rem}\n.rc-have{text-align:right}.rc-have b{display:block;font:700 1.25rem Cinzel,Georgia,serif;color:#ffd86a}.rc-have small{font-size:.65rem;color:var(--muted)}\n.rc .pf-box{margin:6px 0}.rc .pf-perks{display:block}\n.rc-stats{display:flex;gap:10px;font-size:.78rem;color:var(--muted);margin:4px 0}.rc-stats b{color:var(--yellow)}\n.rc-w{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 0;padding:6px 0 0;border-top:1px solid rgba(160,122,48,.35);background:none!important;box-shadow:none!important;border-radius:0}\n.rc-w .w-icon{font-size:1.4rem}.rc-w .w-main{flex:1 1 140px;min-width:0;font-size:.75rem}.rc-w .w-main .muted{font-size:.68rem;line-height:1.3}\n.rc-w .w-btns{display:flex;gap:4px;flex:1 1 100%}.rc-w .w-btns .btn{flex:1;padding:3px 4px;font-size:.75rem}\n@media (min-width:1000px) and (orientation:landscape){.fres{width:300px!important}.fres .fr-list{flex:1;min-height:0}}"),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=rescard.js
