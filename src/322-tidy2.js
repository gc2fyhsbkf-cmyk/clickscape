try {
  ((rlCard = () => ""), (rlLine = () => ""));
} catch (e) {}
((CBX_SEC.events = ["📖", "Adventures", "Gamebook adventures: you are the hero."]),
  (cbxStatus = ((o) =>
    function (e) {
      if ("events" === e)
        try {
          const g = gbS();
          return g.run ? `in progress · ❤️ ${g.run.stam}/${g.run.stam0}` : `${Object.keys(g.codex.seen).length}/${GB_TOTAL} sections found`;
        } catch (x) {
          return "";
        }
      return o.apply(this, arguments);
    })(cbxStatus)),
  (VIEWS.combat = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        if (
          ((h = h
            .replace(/<button class="gb-card"[\s\S]*?<\/button>/, "")
            .replace(/<button class="cbx-tile[^"]*"[^>]*data-id="stats"[\s\S]*?<\/button>/, "")),
          UI.cbxEv)
        ) {
          const g = gbS(),
            r = g.run,
            book =
              ((h.match(/<div[^>]*class="[^"]*cbx-ev[^"]*"[^>]*>(?:(?!<div[^>]*cbx-ev)[\s\S])*?Delve[\s\S]*?<\/div>/) || [""])[0],
              `<button class="gb-card" data-act="gb-open">📖 <b>${GB_BOOK.title}</b><small>${r ? `In progress · section ${GB_NUM[r.sec]}` : `${Object.keys(g.codex.seen).length}/${GB_TOTAL} sections · ${Object.keys(g.codex.ends).length} endings found`}</small></button><p class="muted small">More adventures are on the way.</p>`);
          h = h.replace(/<div class="cbx-events">[\s\S]*$/, `<div class="cbx-events">${book}</div></div></div>`);
        } else if ("stats" !== UI.ctab) {
          const i = h.lastIndexOf("</div>", h.lastIndexOf("</div>") - 1);
          i > 0 &&
            (h =
              h.slice(0, i) +
              '<button class="btn ghost" style="width:100%;margin-top:8px" data-act="ctab" data-id="stats">📊 Combat stats</button>' +
              h.slice(i));
        }
      } catch (e) {}
      return h;
    })(VIEWS.combat)));
try {
  ((GB_SACK[0][0] = 8), (GB_SACK[1][0] = 14), (GB_SACK[2][0] = 22), (GB_SACK[3][0] = 32));
} catch (e) {}
((scheduleEvent = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const now = Date.now();
      S.nextEvent > now && (S.nextEvent = now + 1.5 * (S.nextEvent - now));
    } catch (e) {}
    return r;
  })(scheduleEvent)),
  (tutSkip = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        ((CS().up.teams ?? 0) < 0 && (CS().up.teams = 0), recalc());
      } catch (e) {}
      return r;
    })(tutSkip)));
try {
  PROF.mins50 *= 0.85;
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".cbx-menu{grid-template-columns:repeat(3,1fr)!important;display:grid!important}.cbx-menu .cbx-tile{width:auto!important;min-width:0}"),
    document.head.appendChild(s));
}
//# sourceURL=tidy2.js
