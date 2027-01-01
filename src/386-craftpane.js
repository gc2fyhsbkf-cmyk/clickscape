{
  UI.smSel = UI.smSel || {};
  const cpTutId = (ids) => {
      try {
        if (!tutOn()) return null;
        const src = String(tutStep()?.sel) + String(tutStep()?.done);
        return ids.find((x) => src.includes(`'${x}'`) || src.includes(`"${x}"`)) || null;
      } catch (e) {
        return null;
      }
    },
    cpTime = (a, st) => {
      const r = ("undefined" != typeof M && M.rate?.[st]) || 0;
      return r > 0 ? a.hp / r : 0;
    },
    cpT = (s) =>
      s <= 0
        ? "–"
        : s < 60
          ? `${s < 10 ? s.toFixed(1) : Math.round(s)}s`
          : s < 3600
            ? `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`
            : `${Math.floor(s / 3600)}h ${Math.round((s % 3600) / 60)}m`;
  function cpDetail(st, id) {
    const a = ACTIONS[id];
    if (!a) return '<p class="muted">Pick something to make.</p>';
    const sk = STATIONS[st].skill,
      skn = SKILLS[sk]?.name || sk,
      out = roomOut(a),
      it = ITEMS[out] || {},
      q = a.out?.[out] || 1,
      star = a._s0 ?? a._s ?? 0,
      rank = ("function" == typeof rankOf && rankOf(sk)) || 0,
      lvOk = (LV[sk] || 1) >= a.lvl,
      stOk = !a._lock && rank >= star,
      tsk = (() => {
        try {
          return roomToolSk(out);
        } catch (e) {
          return null;
        }
      })();
    let stats = "";
    try {
      (it.slot || it.atk || it.def || it.ratk || it.matk || it.heal) && (stats = String(itemDesc(it) || ""));
    } catch (e) {}
    it.heal && !/heal/i.test(stats) && (stats = `❤️ Heals ${hpD(it.heal)}` + (stats ? " · " + stats : ""));
    const t = cpTime(a, st),
      xph = t > 0 ? (a.xp / t) * 3600 : 0,
      inp = Object.entries(a.inp || {}),
      canN = inp.length ? Math.min(...inp.map(([i, n]) => Math.floor((have(i) || 0) / n))) : 1 / 0,
      mats = inp
        .map(([i, n]) => {
          const h = have(i) || 0;
          return `<div class="cp-mat ${h >= n ? "ok" : "no"}">${itemIcon(i)}<span>${esc(ITEMS[i]?.name || i)}</span><b>${stk(h, n)}<small>/${fmt(n)}</small></b></div>`;
        })
        .join(""),
      req = [`<li class="${lvOk ? "ok" : "no"}">${lvOk ? "✓" : "✗"} ${esc(skn)} level ${a.lvl}</li>`];
    if ((star > 0 && req.push(`<li class="${stOk ? "ok" : "no"}">${stOk ? "✓" : "✗"} ★${star} ${esc(skn)}</li>`), it.req))
      for (const [k, v] of Object.entries(it._req || it.req))
        "number" == typeof v && v > 1 && req.push(`<li class="info">🛡️ Wear at ${esc(SKILLS[k]?.name || k)} ${v}</li>`);
    const on = S.target?.[st] === id,
      left = on && S.makeN?.[st] > 0 && S.makeNId?.[st] === id ? S.makeN[st] : 0,
      qv = UI.cpQty?.[st] || 0,
      qsel = `<select class="cp-qty" data-st="${st}" title="How many to make">${[0, 1, 5, 10, 25, 50, 100, 250, 500, 1e3].map((n) => `<option value="${n}" ${n === qv ? "selected" : ""}>${n ? `×${n}` : "×∞"}</option>`).join("")}</select>`,
      paused = on && S.paused?.[st],
      btn =
        on && !paused
          ? `<button class="cp-go on" data-act="cp-work" data-sk="${sk}" data-st="${st}">✅ Making this now${left ? ` · ${fmt(left)} left` : ""}<small>tap to work on it</small></button>`
          : lvOk
            ? stOk
              ? `<div class="cp-mk"><button class="cp-go ${canN > 0 ? "" : "short"}" data-act="room-set" data-st="${st}" data-id="${id}">${paused ? "▶️ Resume" : "🔨 Make"}</button>${qsel}</div>`
              : `<button class="cp-go" disabled>🔒 Needs ★${star} ${esc(skn)}</button>`
            : `<button class="cp-go" disabled>🔒 Needs ${esc(skn)} ${a.lvl}</button>`;
    return `<div class="cp-hero">${itemIcon(out)}${q > 1 ? `<i>×${q}</i>` : ""}</div>\n    <h3 class="cp-name">${esc(fName(a))}</h3><div class="cp-sub">${esc(skn)} · ${/^hx_[gf]_/.test(a.id) ? "House trophy" : `Lv ${a.lvl}`}${star ? ` · ★${star}` : ""}</div><div class="cp-bank">🎒 <b>${fmt(have(out) || 0)}</b> in bank</div>${tsk ? `<div class="cp-tool">🛠 A tool for ${esc(SKILLS[tsk]?.name || tsk)}</div>` : ""}\n    ${stats ? `<div class="cp-stats">${stats}</div>` : ""}\n    <div class="cp-info">${t > 0 ? `<span>⏱️<b>${cpT(t)}</b><small>each</small></span>` : `<span>⚒️<b>${fmt(Math.round(a.hp))}</b><small>work each</small></span>`}<span>✨<b>${fmt(Math.round(a.xp))}</b><small>XP each</small></span>${xph ? `<span>📈<b>${fmt(Math.round(xph))}</b><small>XP/h (crew)</small></span>` : `<span>📦<b>×${q}</b><small>per make</small></span>`}</div>\n    <h4>Requirements</h4><ul class="cp-req">${req.join("")}</ul>\n    ${inp.length ? `<h4>Materials <small>${canN === 1 / 0 ? "" : canN > 0 ? `enough for ${fmt(canN)}` : '<span class="cb-red">missing some</span>'}</small></h4><div class="cp-mats">${mats}</div>` : ""}\n    ${btn}${on || canN > 0 || !lvOk || !stOk ? "" : '<small class="cp-hint">You can still pick it: work starts when the materials arrive.</small>'}`;
  }
  ((roomList = ((o) =>
    function (st) {
      let h = o.apply(this, arguments);
      try {
        const t = document.createElement("template");
        t.innerHTML = h;
        const list = t.content.querySelector(".rm-list"),
          cards = list ? [...list.querySelectorAll(".rm-card")] : [];
        if (!cards.length) return h;
        const ids = cards.map((c) => c.dataset.id || c.dataset.lockid).filter(Boolean),
          open = cards.filter((c) => c.dataset.id).map((c) => c.dataset.id);
        let sel =
          cpTutId(ids) ||
          (ids.includes(UI.smSel[st]) ? UI.smSel[st] : ids.includes(S.target?.[st]) ? S.target[st] : open[open.length - 1] || ids[0]);
        UI.smSel[st] = sel;
        let tutDirect = !1;
        try {
          tutDirect = !!tutOn();
        } catch (e) {}
        for (const c of cards) {
          const id = c.dataset.id || c.dataset.lockid,
            a = ACTIONS[id],
            lock = !c.dataset.id,
            miss = !lock && Object.entries(a?.inp || {}).some(([i, n]) => (have(i) || 0) < n),
            r = document.createElement("button");
          ((r.className = `cp-row${lock ? " locked" : ""}${id === sel ? " sel" : ""}${S.target?.[st] === id ? " cur" : ""}`),
            (r.dataset.act = !lock && tutDirect ? "room-set" : "sm-sel"),
            (r.dataset.st = st),
            (r.dataset.id = id),
            (r.innerHTML = `<span class="cp-ri">${itemIcon(roomOut(a))}</span><span class="cp-rt"><b>${esc(fName(a))}</b><small>${lock ? "🔒 " : ""}${/^hx_[gf]_/.test(a.id) ? "House trophy" : `Lv ${a.lvl}`}${have(roomOut(a)) > 0 ? ` · 🎒${fmt(have(roomOut(a)))}` : ""}${miss ? ' · <i class="cb-red">needs items</i>' : ""}</small></span>${S.target?.[st] === id ? "<em>▶</em>" : ""}`),
            c.replaceWith(r));
        }
        const pane = document.createElement("div");
        ((pane.className = "cp"),
          (pane.innerHTML = `<div class="cp-list"></div><div class="cp-det" data-st="${st}">${cpDetail(st, sel)}</div>`),
          list.replaceWith(pane),
          pane.firstChild.appendChild(list),
          (h = t.innerHTML));
      } catch (e) {
        console.warn("craftpane", e);
      }
      return h;
    })(roomList)),
    (UI.cpQty = UI.cpQty || {}),
    document.addEventListener(
      "change",
      (e) => {
        const q = e.target.closest?.(".cp-qty");
        q && (UI.cpQty[q.dataset.st] = +q.value || 0);
      },
      !0,
    ),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="room-set"]');
        if (!b) return;
        const st = b.dataset.st,
          q = UI.cpQty[st] || 0;
        if (
          ((S.makeN ||= {}),
          (S.makeNId ||= {}),
          q > 0 ? ((S.makeN[st] = q), (S.makeNId[st] = b.dataset.id)) : (delete S.makeN[st], delete S.makeNId[st]),
          S.paused?.[st])
        ) {
          delete S.paused[st];
          try {
            recalc();
          } catch (x) {}
        }
      },
      !0,
    ),
    (produce = ((o) =>
      function (t) {
        const r = o.apply(this, arguments);
        try {
          const n = S.makeN?.[t];
          if (n > 0)
            if (S.makeNId[t] !== S.target?.[t]) (delete S.makeN[t], delete S.makeNId[t]);
            else if (r > 0 && ((S.makeN[t] = n - r), S.makeN[t] <= 0)) {
              delete S.makeN[t];
              const id = S.makeNId[t];
              (delete S.makeNId[t], ((S.paused ||= {})[t] = 1));
              try {
                recalc();
              } catch (x) {}
              OFF ||
                toast(`${itemIcon(roomOut(ACTIONS[id]))}<span>Batch done at the ${STATIONS[t].name}: station paused.</span>`, "info", 4e3);
            }
        } catch (e) {}
        return r;
      })(produce)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="sm-sel"]');
        if (!b) return;
        e.stopImmediatePropagation();
        const st = b.dataset.st;
        ((UI.smSel[st] = b.dataset.id),
          document.querySelectorAll(".cp-row.sel").forEach((x) => x.classList.remove("sel")),
          b.classList.add("sel"));
        const d = document.querySelector(".cp-det");
        d && ((d.innerHTML = cpDetail(st, b.dataset.id)), (d.scrollTop = 0));
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        "\n.cp{display:grid;grid-template-columns:44% 1fr;gap:8px;align-items:start}\n.cp-list{min-width:0}.cp-list .rm-list{display:block}.cp-list .rm-grid{display:flex!important;flex-direction:column;gap:4px;grid-template-columns:none!important}\n.cp-list details>summary{font-size:.78rem;margin:4px 0}.cp-list h4{font-size:.78rem;margin:10px 0 4px;opacity:.8}\n.cp-row{display:flex;align-items:center;gap:6px;width:100%;padding:5px 6px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.28);color:inherit;text-align:left;min-width:0;position:relative}\n.cp-ri .ico,.cp-ri img{width:30px;height:30px;flex:none}.cp-rt{min-width:0;display:flex;flex-direction:column}.cp-rt b{font-size:.74rem;line-height:1.15}.cp-rt small{font-size:.62rem;opacity:.75}.cp-rt i{font-style:normal}\n.cp-row.sel{border-color:#e8c060;background:rgba(232,192,96,.18);box-shadow:0 0 0 1px #e8c060 inset}.cp-row.locked{opacity:.55}.cp-row em{position:absolute;right:5px;top:4px;font-style:normal;font-size:.6rem;color:#7ed957}\n.cp-det{position:sticky;top:0;min-width:0;background:linear-gradient(180deg,rgba(60,44,22,.55),rgba(0,0,0,.35));border:1px solid rgba(232,192,96,.45);border-radius:14px;padding:10px;max-height:calc(100vh - 190px);overflow-y:auto}\n.cp-hero{position:relative;width:76px;height:76px;margin:0 auto 4px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(closest-side,rgba(255,220,130,.28),transparent)}.cp-hero .ico,.cp-hero img{width:64px;height:64px}.cp-hero i{position:absolute;right:0;bottom:2px;font-style:normal;font-weight:800;font-size:.8rem;background:#000a;border-radius:8px;padding:0 5px}\n.cp-name{text-align:center;margin:0;font-size:1rem;line-height:1.2}.cp-sub{text-align:center;font-size:.7rem;opacity:.75;margin-bottom:6px}\n.cp-tool{text-align:center;font-size:.68rem;color:#9ed0ff;margin:-2px 0 6px}.cp-bank{text-align:center;font-size:.72rem;margin:-2px 0 6px;color:#e8d8b0}.cp-bank b{color:#ffd76a}.cp-stats{font-size:.72rem;text-align:center;background:rgba(0,0,0,.3);border-radius:8px;padding:4px 6px;margin-bottom:6px;line-height:1.35}\n.cp-info{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:rgba(0,0,0,.3);border-radius:10px;padding:5px 0;margin-bottom:4px}.cp-info span{display:flex;flex-direction:column;align-items:center;font-size:.75rem}.cp-info b{font-size:.8rem}.cp-info small{font-size:.56rem;opacity:.7}\n.cp-det h4{font-size:.76rem;margin:8px 0 4px;color:#ffd86a}.cp-det h4 small{font-weight:400;color:#ccc;opacity:.85;margin-left:4px}\n.cp-req{list-style:none;margin:0;padding:0;font-size:.7rem;line-height:1.5}.cp-req .ok{color:#8fe07a}.cp-req .no{color:#ff8a7a}.cp-req .info{opacity:.8}\n.cp-mats{display:flex;flex-direction:column;gap:3px}.cp-mat{display:flex;align-items:center;gap:5px;font-size:.68rem;background:rgba(0,0,0,.25);border-radius:8px;padding:2px 5px}.cp-mat .ico,.cp-mat img{width:22px;height:22px;flex:none}.cp-mat span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cp-mat b{font-size:.72rem}.cp-mat small{opacity:.7;font-weight:400}.cp-mat.ok b{color:#8fe07a}.cp-mat.no b{color:#ff8a7a}\n.cp-mk{display:flex;gap:4px;margin-top:10px;align-items:stretch}.cp-mk .cp-go{margin-top:0;flex:1;min-width:0}.cp-qty{flex:none;width:58px;border-radius:12px;background:rgba(0,0,0,.45);color:#ffd86a;border:1px solid #8a5a10;font-weight:700;font-size:.8rem;padding:0 2px}.cp-go{width:100%;margin-top:10px;min-height:44px;border-radius:12px;font-weight:800;font-size:.85rem;background:linear-gradient(180deg,#ffd76a,#d89a20);color:#2a1a04;border:2px solid #8a5a10}.cp-go.on small{display:block;font-size:.62rem;font-weight:600;opacity:.8}.cp-go.short{background:linear-gradient(180deg,#e8c88a,#a8803a)}.cp-go.on{background:linear-gradient(180deg,#7ed957,#3f9a2a);color:#0b2a06;border-color:#2d6e1e}.cp-go:disabled:not(.on){opacity:.6}\n.cp-hint{display:block;font-size:.6rem;opacity:.7;margin-top:4px;text-align:center}"),
        document.head.appendChild(s));
    })(),
    (UI.impSel = UI.impSel || {}),
    (UI.impTab = UI.impTab || {}));
  let CP_MAKE = null;
  const cpMakeOf = (id) => {
    if (!CP_MAKE) {
      CP_MAKE = {};
      for (const a of Object.values(ACTIONS))
        if (a && !a.retired && !/^(bind_|work_)/.test(a.id)) for (const o of Object.keys(a.out || {})) CP_MAKE[o] ||= a;
    }
    return CP_MAKE[id];
  };
  function cpImpRows(st) {
    const sk = STATIONS[st]?.skill,
      lv = LV[sk] || 1,
      rows = rmImpRows(st).slice(),
      seen = new Set(rows.map((r) => r.base)),
      extra = [];
    for (const base of new Set(Object.values(WORKS).map((w) => w.base))) {
      if (seen.has(base)) continue;
      const w = ACTIONS[`work_${base}_w1`];
      if (!w || w.st !== st || w._lock || w.retired) continue;
      const mk = cpMakeOf(base);
      !mk ||
        mk._lock ||
        mk.lvl > lv ||
        extra.push({ kind: "new", base: base, top: -1, name: ITEMS[base]?.name || base, icon: base, lvl: mk.lvl, mst: mk.st });
    }
    return (extra.sort((a, b) => b.lvl - a.lvl), rows.concat(extra.slice(0, 8)));
  }
  function cpImpDet(st, base) {
    let h = rmImpPage(st, base, UI.impTab[st + base]);
    const t = document.createElement("template");
    t.innerHTML = h;
    const pg = t.content.querySelector(".imp-page");
    if (!pg) return h;
    pg.querySelector('[data-act="room-pick"]')?.remove();
    const h2 = pg.querySelector("h2");
    if (h2) {
      const name = h2.textContent.trim();
      h2.outerHTML = `<div class="cp-hero">${itemIcon(base)}</div><h3 class="cp-name">${esc(name)}</h3>`;
    }
    if (
      (pg.querySelectorAll('[data-act="imp-tab"]').forEach((b) => {
        b.dataset.act = "cp-imptab";
      }),
      !rmOwned(base) && !SETS[base])
    ) {
      let k = 0;
      for (let i = 1; i <= ST_MAX; i++) rmOwned(`${base}_w${i}`) && (k = i);
      if (!k) {
        pg.querySelector(":scope > p")?.remove();
        const mk = cpMakeOf(base);
        pg.insertAdjacentHTML(
          "afterbegin",
          `<div class="cp-warn">You don't have one yet. Make it first${mk ? ` (${esc(STATIONS[mk.st]?.name || "")}, Lv ${mk.lvl})` : ""}, then work it up here.</div>`,
        );
      }
    }
    return pg.outerHTML;
  }
  ((rmImpHTML = ((o) =>
    function (st) {
      try {
        const rows = cpImpRows(st);
        if (!rows.length) return o.apply(this, arguments);
        const ids = rows.filter((r) => "next" !== r.kind).map((r) => r.base);
        let sel = ids.includes(UI.impSel[st]) ? UI.impSel[st] : ids[0];
        UI.impSel[st] = sel;
        const row = (r) => {
            const lock = "next" === r.kind,
              icon = r.top > 0 ? `${r.base}_w${r.top}` : r.base,
              sub = lock
                ? `🔒 ${SKILLS[r.sk]?.name || ""} ${r.lvl}`
                : "new" === r.kind
                  ? "Not made yet"
                  : "set" === r.kind && r.top < 0
                    ? r.got >= r.need
                      ? "Ready to bind"
                      : `${r.got}/${r.need} pieces`
                    : r.top >= ST_MAX
                      ? "Fully worked"
                      : `+${r.top} → +${r.top + 1}`;
            return `<button class="cp-row ${lock ? "locked" : ""} ${r.base === sel ? "sel" : ""}" ${lock ? "disabled" : `data-act="cp-imp" data-st="${st}" data-id="${r.base}"`}><span class="cp-ri">${itemIcon(icon)}</span><span class="cp-rt"><b>${esc(r.name)}</b><small>${sub}</small></span></button>`;
          },
          grp = (t, L) => (L.length ? `<h4>${t}</h4><div class="rm-grid">${L.map(row).join("")}</div>` : "");
        return `<div class="cp cp-impw"><div class="cp-list">${
          grp(
            "Armour sets",
            rows.filter((r) => "set" === r.kind),
          ) +
          grp(
            "Weapons & offhands",
            rows.filter((r) => "item" === r.kind),
          ) +
          grp(
            "Not made yet",
            rows.filter((r) => "new" === r.kind),
          ) +
          grp(
            "Next to unlock",
            rows.filter((r) => "next" === r.kind),
          )
        }</div><div class="cp-det cp-impd" data-st="${st}">${sel ? cpImpDet(st, sel) : ""}</div></div>`;
      } catch (e) {
        return (console.warn("craftpane imp", e), o.apply(this, arguments));
      }
    })(rmImpHTML)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="cp-imp"],[data-act="cp-imptab"]');
        if (!b) return;
        e.stopImmediatePropagation();
        const st = b.dataset.st,
          base = b.dataset.id;
        "cp-imp" === b.dataset.act
          ? ((UI.impSel[st] = base),
            document.querySelectorAll(".cp-impw .cp-row.sel").forEach((x) => x.classList.remove("sel")),
            b.classList.add("sel"))
          : (UI.impTab[st + base] = b.dataset.k);
        const d = document.querySelector(".cp-impd");
        d && (d.innerHTML = cpImpDet(st, base));
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        "\n.cp-impd .imp-page{padding:0;background:none;border:0}.cp-impd .imp-page>p{font-size:.66rem;margin:2px 0 6px;text-align:center}\n.cp-impd .imp-tabs{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin-bottom:6px}.cp-impd .imp-t{padding:3px 7px;font-size:.7rem;border-radius:8px;min-width:0}\n.cp-impd .imp-out{display:flex;gap:6px;align-items:center;font-size:.68rem;background:rgba(0,0,0,.3);border-radius:8px;padding:4px}.cp-impd .imp-out .ico{width:28px;height:28px;flex:none}.cp-impd .imp-out b{display:block;font-size:.74rem}\n.cp-impd h4{font-size:.76rem;margin:8px 0 4px;color:#ffd86a}\n.cp-impd .imp-req{display:flex;align-items:center;gap:5px;font-size:.68rem;background:rgba(0,0,0,.25);border-radius:8px;padding:2px 5px;margin-bottom:3px}.cp-impd .imp-req .ico{width:22px;height:22px;flex:none}.cp-impd .imp-req span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cp-impd .imp-req b{color:#ff8a7a}.cp-impd .imp-req.ok b{color:#8fe07a}\n.cp-impd .imp-meta{display:flex;justify-content:space-between;font-size:.68rem;margin-top:4px}\n.cp-impd .imp-do:disabled{opacity:.5;filter:grayscale(.6)}.cp-impd .imp-do{flex-direction:row!important;width:100%;margin-top:10px;min-height:44px;font-size:.85rem!important;padding:6px!important;display:flex;align-items:center;justify-content:center;gap:5px}.cp-impd .imp-do .ico{width:20px;height:20px}\n.cp-warn{font-size:.68rem;background:rgba(200,120,20,.2);border:1px solid #a86a10;border-radius:8px;padding:5px 6px;margin-bottom:6px}"),
        document.head.appendChild(s));
    })());
}
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="cp-work"]');
    if (b) {
      e.stopImmediatePropagation();
      try {
        closeModal();
      } catch (x) {}
      ((UI.station[b.dataset.sk] = b.dataset.st),
        go("skill", { skill: b.dataset.sk }),
        (UI.station[b.dataset.sk] = b.dataset.st),
        (UI.force = !0),
        render());
      try {
        $("#view")?.scrollTo({ top: 0 });
      } catch (x) {}
    }
  },
  !0,
);
//# sourceURL=craftpane.js
