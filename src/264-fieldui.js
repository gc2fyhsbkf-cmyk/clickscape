fieldHTML = ((o) =>
  function (st) {
    let h = o.apply(this, arguments);
    const F = FIELD[st];
    if (!F?.room) return h;
    try {
      const R = ROOMS[F.room],
        seen = new Set();
      for (const [sst] of R.spots) {
        if (seen.has(sst)) continue;
        seen.add(sst);
        const a = ACTIONS[S.target?.[sst]];
        if (!a) continue;
        const per = ((M.rate?.[sst] || 0) / Math.max(1e-9, a.hp)) * 60,
          out = Object.keys(a.out || {})[0],
          info = `<span class="rm-pg ${per > 90 ? "fast" : ""}"><i data-prog="${sst}"></i></span><span class="rm-st">${per >= 1 ? `⏱️ ${fmt(Math.round(per))}/min` : per > 0 ? `⏱️ ${per.toFixed(1)}/min` : "⏸ no crew"}${out ? ` · 🎒 <b data-count="${out}">${fmt(have(out))}</b>` : ""}</span>`,
          reOn = new RegExp(`(class="rm-spot on"[^>]*data-act="room-pick" data-st="${sst}"[^>]*>[\\s\\S]*?<small>[^<]*</small>)`),
          re = reOn.test(h) ? reOn : new RegExp(`(data-act="room-pick" data-st="${sst}"[^>]*>[\\s\\S]*?<small>[^<]*</small>)`);
        h = h.replace(re, `$1${info}`);
      }
      R.desc && (h = h.replace('<div class="rm-stage"', `<div class="rm-stage" title="${R.desc.replace(/"/g, "&quot;")}"`));
    } catch (e) {}
    return h;
  })(fieldHTML);
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.rm-spot .fn-lab{display:flex;flex-direction:column;align-items:center;gap:2px}\n.rm-pg{display:block;width:100%;min-width:92px;height:5px;border-radius:3px;background:#0a0e15;border:1px solid #000;overflow:hidden;margin-top:2px}\n.rm-pg i{display:block;height:100%;width:0;background:linear-gradient(#ffe08a,#e0a020);transition:none}\n.rm-pg.fast i{width:100%!important;background:repeating-linear-gradient(-45deg,#e0a020 0 6px,#ffe08a 6px 12px);background-size:17px 17px;animation:rmfast .6s linear infinite}\n@keyframes rmfast{to{background-position:17px 0}}\n.rm-st{font-size:.62rem;color:#f4e6c8;white-space:nowrap}.rm-st b{color:#ffd86a;font-weight:700}\n/* slim skill header */\n.fhead{display:flex!important;align-items:center;gap:8px!important;padding:6px 10px!important;min-height:0!important;flex-wrap:nowrap}\n.fhead .sh-icon{width:34px!important;height:34px!important;font-size:1.3rem!important;flex:none}\n.fhead .fh-t{flex:none;min-width:0}.fhead .fh-t h1{font-size:1.15rem!important;margin:0!important;line-height:1.1}\n.fhead .fh-t small{display:none!important}\n.fhead .fh-lv{flex:none;font-size:.95rem!important;padding:2px 8px!important;min-width:0!important}\n.fhead .fh-lv b{font-size:1rem!important}\n.fhead .fh-xp{flex:1;min-width:0}\n.fhead .fh-xp .xpbar{height:14px!important}\n.fhead .fh-xp .next-unlock{font-size:.68rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fhead .pin-btn,.fhead .guide-btn{flex:none;transform:scale(.85)}\n.fhead .back{flex:none}\n@media (max-width:600px){.fhead{max-width:calc(100vw - 20px)!important;box-sizing:border-box}.fhead{flex-wrap:wrap!important;row-gap:4px!important}.fhead .fh-xp{flex-basis:100%;order:9}.fhead .fh-xp .next-unlock{display:none}.fhead .fh-xp .xpbar{height:13px!important;font-size:.6rem!important;line-height:13px!important}.fhead .fh-xp .xpbar span{font-size:.6rem!important;line-height:13px!important}.fhead .guide-btn{padding:2px 6px!important}.fhead .guide-btn small,.fhead .guide-btn span:not(:first-child){display:none}.fhead .fh-t h1{font-size:1rem!important}.fhead .sh-icon{width:28px!important;height:28px!important}}"),
    document.head.appendChild(s));
}
//# sourceURL=fieldui.js
