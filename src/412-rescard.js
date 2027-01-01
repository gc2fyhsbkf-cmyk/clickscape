// v14.68: resource card. Three boxes (needs, XP each, title), then a two-column list of perks with item art, then the next unlock.
const RC_NAME = {};
function rcByName(n) {
  if (!RC_NAME._ok) {
    for (const k in ITEMS) ITEMS[k]?.name && (RC_NAME[ITEMS[k].name.toLowerCase()] = k);
    RC_NAME._ok = 1;
  }
  return RC_NAME[String(n).toLowerCase()];
}
function rcIco(id) {
  try {
    return id ? `<span class="rp-i">${itemIcon(id)}</span>` : '<span class="rp-i"></span>';
  } catch (e) {
    return '<span class="rp-i"></span>';
  }
}
function rcSkIco(st) {
  let sk = "";
  for (const k in SKILL_STATIONS) SKILL_STATIONS[k]?.includes?.(st) && !sk && (sk = k);
  return `<span class="rp-i"><i class="gi gi-sk-${sk}" style="width:16px;height:16px;vertical-align:0"></i></span>`;
}
cpPerks = function () {
  const el = document.querySelector(".fview .pf-perks");
  if (!el || el.dataset.cp === el.innerHTML.length + "") return;
  const a = ACTIONS[el.closest(".pf-box")?.dataset.pf];
  if (!a) return;
  const out = Object.keys(a.out || {})[0] || Object.keys(a.catch || a.loot || {})[0],
    inp = Object.keys(a.inp || {})[0],
    rare = BONUS_DROPS?.[a.st]?.table?.[0]?.[0];
  let title = "",
    next = "";
  const L = [],
    R = [];
  const row = (ico, v, lab) => `<div class="rp">${ico}<b>${v}</b><span>${lab}</span></div>`;
  el.innerHTML
    .split(" · ")
    .map((x) => x.trim())
    .filter(Boolean)
    .forEach((p) => {
      const nx = /^<em>next (.*)<\/em>$/.exec(p);
      if (nx) return void (next = nx[1].replace(/<[^>]+>/g, ""));
      const tt = /class="pf-title">([^<]+)</.exec(p);
      if (tt) return void (title = tt[1]);
      const t = p.replace(/<[^>]+>/g, "");
      let m;
      if ((m = /^\+([\d.,]+%) XP$/.exec(t))) L.push(row(rcSkIco(a.st), "+" + m[1], "XP"));
      else if ((m = /^(\d+%) chance of an extra item$/.exec(t))) R.push(row(rcIco(out), m[1], "extra"));
      else if ((m = /^(\d+%) chance of bonus coal$/.exec(t))) R.push(row(rcIco("coal"), m[1], "coal"));
      else if ((m = /^(\d+%) chance of a bonus (.+)$/.exec(t))) L.push(row(rcIco(rcByName(m[2])), m[1], m[2]));
      else if ((m = /^(\d+%) chance to save materials?$/.exec(t))) L.push(row(rcIco(inp), m[1], "saved"));
      else if ((m = /^(\d+%) chance to come out (.+)$/.exec(t))) L.push(row(rcIco(out), m[1], m[2]));
      else if ((m = /^(×[\d.]+) rare finds$/.exec(t))) R.push(row(rcIco(rare), m[1], "rare finds"));
      else L.push(`<div class="rp"><span class="rp-i"></span><span>${t}</span></div>`);
    });
  const sm = el.closest(".fb-info")?.querySelector(":scope>small"),
    m = /Lv (\d+) · ([\d.,]+[KMBT]?) XP/.exec(sm?.textContent || "");
  m && (sm.innerHTML = `${/^hx_[gf]_/.test(a.id) ? "House trophy" : `Needs Lv ${m[1]}`} · <b>${m[2]}</b> XP each` + (title ? ` · <b class="rc-ttl">${title}</b>` : ""), sm.classList.add("rc-sub"), (sm.style.display = ""));
  el.innerHTML = `<div class="rc-perks">${L.join("")}${R.join("")}</div>`;
  const bar = el.closest(".pf-box")?.querySelector(".pf-bar");
  if (bar) {
    let s = bar.querySelector(".rc-nx");
    s || (bar.insertAdjacentHTML("beforeend", '<span class="rc-nx"></span>'), (s = bar.querySelector(".rc-nx")));
    s.textContent = next
      ? next.replace(/^Lv (\d+): /, "P$1: ").replace(/ chance of an extra item/, " extra").replace(/ extra item/, " extra").replace(/ chance of bonus /, " bonus ").replace(/ chance to save materials/, " saved").replace(/^(P\d+): (\w+): /, "$1 $2: ")
      : "";
  }
  el.dataset.cp = el.innerHTML.length + "";
  el.classList.add("rc2");
};
{
  const s = document.createElement("style");
  s.textContent = `
.fview .fbar .fb-info>small.rc-sub{display:block!important;font-size:.74rem;color:var(--muted);margin:1px 0 2px}
.rc-sub b{color:#fff}.rc-sub b.rc-ttl{color:#ffd86a}
.fview .pf-perks.rc2{display:block!important;grid-column:1/-1;font-size:inherit;margin-top:3px}
.rc2 .rc-perks{display:grid;grid-template-columns:repeat(3,max-content);justify-content:space-between;gap:3px 8px;padding-top:4px;border-top:1px solid rgba(255,255,255,.08)}
.rc2 .rp{background:none!important;border:0!important;padding:0!important;display:flex;align-items:center;gap:4px;min-width:0;font-size:.66rem;line-height:1.1;color:var(--muted)}
.rc2 .rp b{color:#9fd0ff;font-size:.76rem;white-space:nowrap}
.rc2 .rp span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.rc2 .rp-i{flex:none;width:16px;height:16px;display:inline-flex;align-items:center;justify-content:center}
.rc2 .rp-i svg,.rc2 .rp-i img{width:16px;height:16px;object-fit:contain}
.fview .pf-box .pf-bar{position:relative;height:14px;border-radius:7px}
.fview .pf-bar .rc-nx{position:absolute;inset:0;display:block;text-align:center;text-overflow:ellipsis;padding:0 4px;font-size:.6rem;color:#fff;white-space:nowrap;overflow:hidden;text-shadow:0 1px 2px #000,0 0 3px #000;pointer-events:none}
.fview .fres-below{padding:6px!important}
.fview .fres-below>h3{display:none}
.fview .fres-below .fr-list{display:grid!important;grid-template-columns:1fr 1fr!important;gap:3px 5px!important}
.fview .fres-below .fr-row{display:flex!important;flex-direction:row!important;align-items:center!important;gap:6px!important;height:28px!important;min-height:0!important;padding:0 8px 0 4px!important;aspect-ratio:auto!important;text-align:left!important}
.fview .fres-below .fr-row svg,.fview .fres-below .fr-row img{width:24px!important;height:24px!important;flex:none;position:static!important;margin:0!important}
.fview .fres-below .fr-row .st-nm{flex:1;min-width:0;font-size:.72rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:static!important;margin:0!important}
.fview .fres-below .fr-row b{position:static!important;font-size:.8rem!important;margin:0!important}
`;
  document.head.appendChild(s);
}
//# sourceURL=rescard2.js
{
  const s = document.createElement("style");
  s.textContent = `
.fview .fb-misses{display:flex!important;flex-direction:row!important;flex-wrap:wrap;gap:4px;margin:3px 0 0}
.fview .fb-miss{display:flex!important;align-items:center;gap:4px;padding:2px 8px 2px 3px!important;min-height:0!important;border-radius:14px!important;flex:0 1 auto!important;width:auto!important;max-width:100%}
.fview .fb-miss .fm-i,.fview .fb-miss .fm-i svg,.fview .fb-miss .fm-i img{width:20px!important;height:20px!important;margin:0!important}
.fview .fb-miss .fm-t{font-size:.72rem!important;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fview .fb-miss .fm-t small{color:var(--muted)}
`;
  document.head.appendChild(s);
}
