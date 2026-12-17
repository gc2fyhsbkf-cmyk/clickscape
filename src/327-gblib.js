const GB_LIB = {};
let GB_LOADED = "witch";
function gbNumFor(B) {
  const keys = Object.keys(B.s).filter((k) => k !== B.start);
  let seed = 7;
  const r = () => (seed = (9301 * seed + 49297) % 233280) / 233280;
  for (let i = keys.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  const m = { [B.start]: 1 };
  return (keys.forEach((k, i) => (m[k] = i + 2)), m);
}
function gbRegister(k, B, meta) {
  ((GB_LIB[k] = { key: k, book: B, num: gbNumFor(B), total: Object.keys(B.s).length, endN: 1, ...meta }),
    meta.ends && Object.assign(GB_END, meta.ends));
}
function gbSync() {
  const k = S.gbCur && GB_LIB[S.gbCur] ? S.gbCur : "witch";
  if (GB_LOADED === k && GB_NUM.__k === k) return;
  const L = GB_LIB[k];
  for (const x of Object.keys(GB_BOOK)) delete GB_BOOK[x];
  Object.assign(GB_BOOK, L.book);
  for (const x of Object.keys(GB_NUM)) delete GB_NUM[x];
  (Object.assign(GB_NUM, L.num),
    Object.defineProperty(GB_NUM, "__k", { value: k, configurable: !0, enumerable: !1, writable: !0 }),
    (GB_LOADED = k));
}
function gbUse(k) {
  if (!GB_LIB[k]) return;
  const g = gbS(),
    cur = S.gbCur && GB_LIB[S.gbCur] ? S.gbCur : "witch";
  if (cur !== k) {
    ((S.gbx ||= {}), (S.gbx[cur] = { codex: g.codex, run: g.run || null, last: g.last || null }));
    const x = S.gbx[k] || {};
    ((g.codex = x.codex), (g.run = x.run || null), (g.last = x.last || null), delete S.gbx[k], (S.gbCur = k), gbS());
  }
  ((GB_UI.msg = []), (GB_UI.dice = null), gbSync());
}
function gbBookState(k) {
  if (k === (S.gbCur && GB_LIB[S.gbCur] ? S.gbCur : "witch")) return gbS();
  const x = (S.gbx || {})[k] || {};
  return { codex: x.codex || { seen: {}, ends: {} }, run: x.run || null };
}
{
  const B = GB_BOOK.s;
  (B.tombgold && (B.tombgold.c = [{ t: "Leave the crypt", to: "tombskel" }]),
    (B.tombskel = {
      t: "As you turn to go, the little iron door at the back of the crypt bangs open against the wall. The thief was not the only one sleeping down here. A SKELETON in a rusted helm steps through, a notched sword in one hand and a round shield in the other, its jaw hanging open in a grin that has lasted two hundred years. Whoever buried it here buried it to guard something, and it has decided that something is the bone pick in your hand.",
      fight: { n: "Crypt Skeleton", sk: 6, st: 6, win: "skelwin", flee: "square" },
    }),
    (B.skelwin = {
      t: "The skeleton comes apart all at once, like a puppet with its strings cut, and the helm rolls away into the dark. You wait. Nothing else moves. You decide the dead of Millbrook have made their point, and climb back up into the night air.",
      c: [{ t: "Leave the crypt", to: "square" }],
    }));
  const ILL = {
    crows: "well",
    scarecrow: "scarecrow",
    hermit: "hut",
    fight1: "witch",
    cureend: "agnes",
    bog: "bones",
    tombskel: "skeleton",
  };
  for (const [k, v] of Object.entries(ILL)) B[k] && (B[k].ill = v);
  (gbRegister("witch", { ...GB_BOOK }, { title: GB_BOOK.title, endN: 3 }), (GB_LOADED = ""), gbSync());
}
function gbMakeMap() {
  const m = {};
  for (const F of GB_BOOK.slots || []) {
    const pool = F.pool.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picks = pool.slice(0, F.doors.length - 1),
      at = Math.floor(rnd() * F.doors.length);
    (picks.splice(at, 0, F.stair), F.doors.forEach((d, i) => (m[d] = picks[i])));
  }
  return m;
}
function gbShelfHTML() {
  return `<div class="gb-shelf">${GB_SHELF.map(([k, n, , blurb]) => {
    const L = GB_LIB[k];
    let sub = "Coming soon";
    if (L) {
      const g = gbBookState(k),
        r = g.run;
      sub = r
        ? `In progress · ❤️ ${r.stam}/${r.stam0}`
        : `${Object.keys(g.codex.seen).length}/${L.total} sections · ${Object.keys(g.codex.ends).filter((x) => !x.includes(":")).length}/${L.endN} endings`;
    }
    return `<button class="gb-bk ${L ? "" : "soon"}" data-act="${L ? "gb-open" : "gbsoon"}" data-id="${k}" aria-label="${n}"><img src="art/gb/${k}.webp" alt="${n}" loading="lazy" onerror="this.remove()"><span class="gb-bkt">${n}</span><small>${sub}</small></button>`;
  }).join("")}</div>`;
}
((gbEnter = ((o) =>
  function (k, first) {
    if ("string" == typeof k && "@" === k[0]) {
      const r = gbRun();
      r && ((r.map ||= gbMakeMap()), (r.flags["v_" + k.slice(1)] = 1), (k = r.map[k] || k));
    }
    return o.call(this, k, first);
  })(gbEnter)),
  (gbPageHTML = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const r = gbRun(),
          S2 = r && GB_BOOK.s[r.sec];
        S2?.ill &&
          (h = h.replace(
            '<div class="gb-page">',
            `<div class="gb-page"><figure class="gb-ill"><img src="art/gb/ill/${S2.ill}.webp" alt="" onerror="this.parentNode.remove()"></figure>`,
          ));
      } catch (e) {}
      return h;
    })(gbPageHTML)),
  (gbStart = ((o) =>
    function () {
      const M = GB_BOOK.mods || {};
      {
        const re = M.noPack ? new RegExp(M.noPack) : null;
        for (const id of Object.keys(GB_UI.packSel)) ((re && re.test(id)) || ITEMS[id]?.slot) && delete GB_UI.packSel[id];
      }
      return o.apply(this, arguments);
    })(gbStart)),
  (gbEnd = ((o) =>
    function (e) {
      const E = GB_END[e],
        drops = [],
        r = gbRun();
      if (E?.drops && r) for (const [id, n, p] of E.drops) ITEMS[id] && rnd() < p && (add(id, n), drops.push(`${n} ${ITEMS[id].name}`));
      const res = o.apply(this, arguments);
      try {
        const g = gbS();
        g.last && (g.last.drops = drops);
      } catch (x) {}
      return res;
    })(gbEnd)),
  (gbLobbyHTML = ((o) =>
    function () {
      gbSync();
      let h = o.apply(this, arguments);
      try {
        const L = GB_LIB[GB_LOADED],
          g = gbS(),
          last = g.last;
        ((h = h.replace("art/gb/witch.webp", `art/gb/${GB_LOADED}.webp`)),
          (h = h.replace(/\d+\/\d+ sections found/, `${Object.keys(g.codex.seen).length}/${L.total} sections found`)),
          L.intro &&
            ((h = h.replace(/<p class="small">Friday night in Millbrook[\s\S]*?<\/p>/, `<p class="small">${L.intro}</p>`)),
            (h = h.replace("Four chapters · three endings", L.sub))));
        const M = GB_BOOK.mods || {};
        {
          const re = M.noPack ? new RegExp(M.noPack) : null;
          h = h
            .split('<div class="gb-prow">')
            .map((seg, i) => {
              if (!i) return seg;
              const id = (seg.match(/data-id="([^"]+)"/) || [])[1];
              if (id && ((re && re.test(id)) || ITEMS[id]?.slot)) {
                const e = seg.indexOf("+</button></div>");
                return e >= 0 ? seg.slice(e + 16) : seg;
              }
              return '<div class="gb-prow">' + seg;
            })
            .join("");
        }
        if (M.extraPack) {
          const sel = GB_UI.packSel,
            rows = Object.entries(M.extraPack)
              .filter(([id]) => ITEMS[id] && have(id) > 0)
              .map(
                ([id, note]) =>
                  `<div class="gb-prow">${itemIcon(id)}<span>${ITEMS[id].name}<small>${note} · bank ${fmt(have(id))}</small></span><button class="btn small ghost" data-act="gb-p" data-id="${id}" data-n="-1">−</button><b>${sel[id] || 0}</b><button class="btn small" data-act="gb-p" data-id="${id}" data-n="1">+</button></div>`,
              )
              .join("");
          h = h.replace('<div class="gb-plist">', '<div class="gb-plist">' + rows);
        }
        if (
          (M.packNote && (h = h.replace('<div class="gb-plist">', `<p class="small"><b>${M.packNote}</b></p><div class="gb-plist">`)),
          last && !last.dead)
        ) {
          const back = Object.entries(last.back || {})
              .filter(([, n]) => n > 0)
              .map(([id, n]) => `${n} ${ITEMS[id]?.name}`),
            log = `${last.drops?.length ? `<br><b>Loot:</b> ${last.drops.join(", ")}` : ""}${back.length ? `<br><b>Brought home:</b> ${back.join(", ")}` : ""}`;
          h = h.replace("Unused pack returned to the bank.", `Unused pack returned to the bank.${log}`);
        }
      } catch (e) {}
      return h;
    })(gbLobbyHTML)),
  (VIEWS.gamebook = ((o) =>
    function () {
      return (gbSync(), o.apply(this, arguments));
    })(VIEWS.gamebook)),
  (cbxStatus = ((o) =>
    function (e) {
      if ("events" === e)
        try {
          gbSync();
          return gbS().run ? `${GB_LIB[GB_LOADED].title}: in progress` : `${Object.keys(GB_LIB).length} books to read`;
        } catch (x) {
          return "";
        }
      return o.apply(this, arguments);
    })(cbxStatus)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act^="gb-"]');
      if (b) {
        if ("gb-open" === b.dataset.act && "function" == typeof gbLocked) {
          const k = b.dataset.id || (S.gbCur && GB_LIB[S.gbCur] ? S.gbCur : "witch");
          if (gbLocked(k)) return (e.stopImmediatePropagation(), gbReqModal(k));
        }
        "gb-open" === b.dataset.act && b.dataset.id ? gbUse(b.dataset.id) : gbSync();
      }
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".gb-ill{margin:0 0 10px;padding:6px;background:#fff;border:1px solid #8a6a3a;box-shadow:0 2px 6px rgba(0,0,0,.25);text-align:center}.gb-ill img{display:block;width:100%;max-height:48vh;object-fit:contain;margin:0 auto}"),
      document.head.appendChild(s));
  })());
//# sourceURL=gblib.js
