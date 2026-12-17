"use strict";
const MED = (e) => ("function" == typeof prest ? prest(e) : 0),
  peakOf = (e) => Math.max(S.lifetime.peakLv?.[e] || 0, LV[e] || 0);
function progDrawer(e) {
  const a = rankOf(e),
    n = LV[e],
    t = MAX_LVL[e],
    l = skReady(e),
    s = STAR_LADDER?.[e]?.[a],
    r = Math.round((100 * (n - 1 + lvFrac(e))) / Math.max(1, t - 1)),
    i = n < t ? `${fmt(Math.max(0, xpT(e)[n + 1] - S.xp[e]))} xp to level ${n + 1}` : "at the level cap",
    o = MILESTONES.filter((e) => e <= t),
    d = o.filter((e) => n >= e).length,
    p = MED(e),
    c = peakOf(e),
    g = MASTERY.find((e) => c < e),
    b = "function" == typeof nextUnlock ? nextUnlock(e) : null;
  return `<div class="pg">\n    <div class="pg-box"><div class="pg-h"><b>★ Skill star</b><span class="pg-big">★${a}</span></div>\n      <div class="pg-line">Level <b>${n}</b> / ${t} · ${i}</div><div class="pg-bar"><i style="width:${r}%"></i></div>\n      <small class="muted">${l ? `<b class="y">Ready!</b> Ascend to reach ★${a + 1}` : `At level ${t}, ascend this skill to reach <b>★${a + 1}</b>`}${s ? `, unlocking <b>${spName(e, s[0])}</b> (${spLabel(e, s)})` : ""}. Its level goes back to 1, and everything that needs a higher star opens up.</small>\n      ${l ? `<button class="btn small" data-act="sk-asc" data-id="${e}">🌀 Ascend ${SKILLS[e].name}</button>` : ""}</div>\n    ${o.length ? `<div class="pg-box"><div class="pg-h"><b>Level milestones</b><small class="muted">this climb</small></div>\n      <div class="pg-miles">${o.map((e) => `<span class="${n >= e ? "on" : ""}">${e}</span>`).join("")}</div>\n      <small class="muted">+4% speed at each (now <b>+${4 * d}%</b>). They reset when you ascend, and you earn them again on the next climb.</small></div>` : ""}\n    <div class="pg-box"><div class="pg-h"><b>🏅 Mastery medals</b><span class="pg-big">${"🏅".repeat(p)}${'<i class="pg-empty">🏅</i>'.repeat(5 - p)}</span></div>\n      <small class="muted">Kept forever, even through Transcendence. One for the highest level you've ever reached in ${SKILLS[e].name}: ${MASTERY.map((e) => `<b class="${c >= e ? "y" : ""}">${e}</b>`).join(" · ")} (above 99 opens with Transcendence). Each gives <b>+5% XP & speed</b> here${p ? `, now <b>+${5 * p}%</b>` : ""}.<br>Highest level ever: <b>${c}</b>${g ? ` · next medal at ${g}` : " · all earned"}.</small></div>\n    ${b ? `<div class="pg-box pg-next">⏭️ Next unlock: <b>${b.name}</b> at ${b.star ? `★${b.star} · ` : ""}level ${b.lvl}</div>` : ""}\n  </div>`;
}
(Object.assign(SK_LABEL, {
  spec: (e) => `🧑‍🔧 Specialists ${(e.textContent.match(/(\d+)\/3/) || [, 0])[1]}/3`,
  outfit: (e) => `👕 Outfit ${(e.textContent.match(/(\d)\/4/) || [, 0])[1]}/4`,
  work: (e) => `👷 Workers up to ${(e.textContent.match(/Worker cap (\d+)/) || [, workerCap()])[1]}`,
  star: () => "🌠 Shooting star",
  prog: () => {
    const e = UI.skill;
    return `📈 ★${rankOf(e)} · 🏅${MED(e)}`;
  },
}),
  (VIEWS.skill = ((e) =>
    function () {
      const a = e();
      if (!SKILLS[UI.skill] || a.indexOf('data-drawer="prog"') < 0) return a;
      const n = document.createElement("template");
      n.innerHTML = a;
      const t = n.content.querySelector('[data-drawer="prog"]');
      return (t && (t.innerHTML = progDrawer(UI.skill)), n.innerHTML);
    })(VIEWS.skill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view ? e() + "|pg" + MED(UI.skill) + peakOf(UI.skill) : e();
    })(viewSig)),
  (rebrand = ((e) =>
    function (a) {
      return "string" == typeof (a = e(a))
        ? a
            .replace(/⭐ (\w+) Mastery star (\d)/g, "🏅 $1 Mastery medal $2")
            .replace(/Mastery stars?/g, (e) => e.replace("star", "medal"))
            .replace(/MASTERY STAR/g, "MASTERY MEDAL")
        : a;
    })(rebrand)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.pg{display:flex;flex-direction:column;gap:8px}\n.pg-box{background:rgba(0,0,0,.22);border:1px solid rgba(0,0,0,.4);border-radius:10px;padding:9px 11px;display:flex;flex-direction:column;gap:5px}\n.pg-h{display:flex;justify-content:space-between;align-items:center}.pg-h b{color:var(--orange)}\n.pg-big{color:#ffd84a;font-weight:800;font-size:1rem;letter-spacing:.02em}.pg-empty{font-style:normal;opacity:.22;filter:grayscale(1)}\n.pg-line{font-size:.82rem}.pg-line b{color:var(--yellow)}\n.pg-bar{height:7px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden}.pg-bar i{display:block;height:100%;background:linear-gradient(90deg,#c08a20,#ffd84a)}\n.pg-miles{display:flex;gap:6px}.pg-miles span{flex:1;text-align:center;font-size:.76rem;padding:3px 0;border-radius:6px;background:rgba(0,0,0,.35);color:var(--muted);border:1px solid rgba(255,255,255,.06)}\n.pg-miles span.on{background:linear-gradient(180deg,#3a6a2a,#24481a);color:#d8ffc8;border-color:#5aa04a}\n.pg-box small b.y{color:var(--yellow)}.pg-box .btn{align-self:flex-start}.pg-next{font-size:.82rem}"),
    document.head.appendChild(e));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext124.js
