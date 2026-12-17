const SPEC_P = (n) => 1 / (200 * (n + 1));
let SPEC_T = 0;
tickCore = ((o) =>
  function (dt) {
    const r = o.apply(this, arguments);
    try {
      if (((SPEC_T += dt), SPEC_T < 10)) return r;
      const h = SPEC_T / 3600;
      SPEC_T = 0;
      for (const st of STATION_ORDER) {
        const w = S.workers?.[st] || 0;
        if (!w || !STATIONS[st]) continue;
        const have = specs(st);
        if (have.length >= SPEC_MAX) continue;
        const p = 1 - Math.pow(1 - SPEC_P(have.length), w * h);
        if (Math.random() < p) {
          const e = rollSpec(st);
          (have.push(e), recalc(), specFanfare(st, e));
        }
      }
    } catch (e) {}
    return r;
  })(tickCore);
const specArt = (st) => {
  const sk = STATIONS[st]?.skill;
  return `<img class="sf-art" src="${artURL(`art/ui/s_${sk}.webp`)}" alt="" onerror="this.remove()">`;
};
function specFanfare(st, e) {
  const eff = `${TRAITS[e.tr].desc(specVal(e))} at the ${STATIONS[st].name}`;
  try {
    fanBanner(specArt(st), `A specialist emerges: ${specTitle(e)}!`, eff);
  } catch (er) {}
  if (OFF)
    try {
      toast(`${specArt(st)}<span>While you were away, ${specTitle(e)} became a specialist at the ${STATIONS[st].name}.</span>`, "pet", 8e3);
    } catch (er) {}
  else
    try {
      (openModal(
        `<div class="item-modal spec-fan"><div class="sf-burst">${specArt(st)}</div><h2>A specialist emerges!</h2>\n      <p>One of your ${SKILLS[STATIONS[st].skill].name} workers has mastered the craft.</p>\n      <div class="sf-card"><b>${specTitle(e)}</b><small>${eff}</small><small class="muted">Specialist ${specs(st).length}/${SPEC_MAX} · levels up as they work · kept forever</small></div>\n      <button class="btn" data-act="close">Wonderful</button></div>`,
      ),
        (UI.force = !0));
    } catch (er) {}
}
((nextStarPanel = ((o) =>
  function (sk) {
    try {
      if (!(rankOf(sk) > 0)) return "";
    } catch (e) {}
    return o.apply(this, arguments);
  })(nextStarPanel)),
  (skAscend = ((o) =>
    function (sk) {
      const before = (() => {
          try {
            return rankOf(sk);
          } catch (e) {
            return 0;
          }
        })(),
        r = o.apply(this, arguments);
      try {
        rankOf(sk) > before &&
          setTimeout(() => {
            try {
              const body = nextStarPanel(sk);
              if (!body) return;
              openModal(
                `<div class="item-modal asc-preview"><h2>🌀 ${SKILLS[sk].name} ascended to ★${rankOf(sk)}</h2>\n          <p class="small">Here's what you'll discover on the way to your next star:</p>${body}<button class="btn" data-act="close">Onward</button></div>`,
              );
            } catch (e) {}
          }, 1200);
      } catch (e) {}
      return r;
    })(skAscend)));
try {
  const t = OBS.find((u) => "teams" === u.id);
  ((t.max = 4), (t.cost = [1, 2, 3, 4]), (t.cost[-1] = 1));
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".spec-fan{text-align:center}.spec-fan .sf-burst{font-size:64px;line-height:1;animation:sfPop .7s cubic-bezier(.2,1.6,.4,1) both;filter:drop-shadow(0 0 14px rgba(255,210,90,.9))}\n@keyframes sfPop{0%{transform:scale(.2) rotate(-20deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}\n.spec-fan .sf-card{display:flex;flex-direction:column;gap:3px;margin:10px auto 12px;max-width:300px;padding:10px;border:2px solid #ffd86a;border-radius:12px;background:linear-gradient(rgba(70,56,20,.6),rgba(20,16,8,.6));box-shadow:0 0 18px rgba(255,200,80,.35)}\n.spec-fan .sf-card b{color:#ffd86a;font-size:1.1rem}.asc-preview .ns{margin:8px 0}"),
    document.head.appendChild(s));
}
openModal = ((o) =>
  function () {
    try {
      perfWake();
    } catch (e) {}
    return o.apply(this, arguments);
  })(openModal);
{
  const s = document.createElement("style");
  ((s.textContent = "html.idle #modal,html.idle #modal *{animation-play-state:running!important}"), document.head.appendChild(s));
}
//# sourceURL=crewtidy.js
