const GB_STYLE_SK = { melee: "attack", ranged: "ranged", magic: "magic" };
function gbStyleLvl() {
  try {
    return LV[GB_STYLE_SK[gbMyStyle()]] || 1;
  } catch (e) {
    return LV.attack || 1;
  }
}
const GB_REQ = {
    witch: { style: 10, sk: { prayer: 10 } },
    tower: { sk: { thieving: 20, hunter: 20 }, after: "witch" },
    hell: { asc: { attack: 1 }, secret: 1 },
  },
  gbFinished = (k) => {
    try {
      return Object.keys(gbBookState(k).codex.ends || {}).some((x) => !x.includes(":") && !/^chapter/.test(x));
    } catch (e) {
      return !1;
    }
  },
  gbStarted = (k) => {
    try {
      const g = gbBookState(k);
      return !!g.run || Object.keys(g.codex.seen || {}).length > 1;
    } catch (e) {
      return !1;
    }
  };
function gbReqRows(k) {
  const R = GB_REQ[k];
  if (!R) return [];
  const rows = [];
  if (R.style) {
    const best = Math.max(LV.attack || 1, LV.ranged || 1, LV.magic || 1);
    rows.push([`⚔️ Swordsmanship, Archery or Spellcasting ${R.style}`, best >= R.style, `best: ${best}`]);
  }
  for (const [s, n] of Object.entries(R.sk || {}))
    rows.push([`${SKILLS[s]?.icon || ""} ${SKILLS[s]?.name || s} ${n}`, (LV[s] || 1) >= n, `you: ${LV[s] || 1}`]);
  for (const [s, n] of Object.entries(R.asc || {})) {
    const r = "function" == typeof rankOf ? rankOf(s) : 0;
    rows.push([`🌀 Reach ★${n} ${SKILLS[s]?.name || s} (ascend it ${n > 1 ? n + " times" : "once"})`, r >= n, `you: ★${r}`]);
  }
  return (
    R.after && rows.push([`📕 Finish ${GB_LIB[R.after]?.title || R.after}`, gbFinished(R.after), gbFinished(R.after) ? "done" : "not yet"]),
    rows
  );
}
function gbLocked(k) {
  return !(!k || !GB_REQ[k]) && gbReqRows(k).some((r) => !r[1]);
}
const gbAscAny = () => {
  try {
    return (skAscCount() || 0) > 0;
  } catch (e) {
    return !1;
  }
};
function gbReqModal(k) {
  if (GB_REQ[k]?.secret && !gbAscAny())
    return openModal(
      `<div class="item-modal gbq-m"><h2>🔒 ${GB_LIB[k]?.title || "Locked"}</h2><p class="gbq-secret">The way to unlock this is unknown at this time.</p><button class="btn" data-act="close">OK</button></div>`,
    );
  const rows = gbReqRows(k)
    .map(([t, ok, you]) => `<div class="gbq-r ${ok ? "ok" : "no"}"><span>${ok ? "✓" : "✗"}</span><b>${t}</b><small>${you}</small></div>`)
    .join("");
  openModal(
    `<div class="item-modal gbq-m"><h2>🔒 ${GB_LIB[k]?.title || "Locked"}</h2><p class="muted small">You need all of these to start this adventure:</p>${rows}<button class="btn" data-act="close">OK</button></div>`,
  );
}
((gbShelfHTML = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    for (const k of Object.keys(GB_REQ))
      gbLocked(k) &&
        (h = h
          .replace(`data-act="gb-open" data-id="${k}"`, `data-act="gbq-lock" data-id="${k}"`)
          .replace(new RegExp(`(data-id="${k}"[^>]*>[\\s\\S]*?<small>)([^<]*)(</small>)`), '$1<span class="gbq-pad">🔒</span>$3'));
    return h.replace(/class="gb-bk "(\s*data-act="gbq-lock")/g, 'class="gb-bk gbq-lk"$1');
  })(gbShelfHTML)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="gbq-lock"]');
      b && (e.stopImmediatePropagation(), gbReqModal(b.dataset.id));
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".gbq-lk img{filter:grayscale(.85) brightness(.6)}.gbq-lk small{color:#ffb38a}.gbq-pad{font-size:1.4rem}.gbq-pad .emo-i{height:26px!important}.gbq-secret{font-style:italic;text-align:center;margin:14px 0;opacity:.85}\n.gbq-r{display:flex;align-items:center;gap:8px;padding:6px 8px;margin:4px 0;border-radius:8px;background:rgba(0,0,0,.25)}.gbq-r span{font-weight:800;width:1.2em}.gbq-r.ok span{color:#7fe07f}.gbq-r.no span{color:#ff7a6a}.gbq-r b{flex:1;font-size:.88rem}.gbq-r small{opacity:.7}"),
      document.head.appendChild(s));
  })());
//# sourceURL=gbreqs.js
