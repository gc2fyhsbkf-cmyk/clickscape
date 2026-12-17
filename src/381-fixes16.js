"use strict";
function fxSourceOf(id) {
  let best = null;
  for (const a of Object.values(ACTIONS))
    a && !a.retired && a.out?.[id] && a.lvl < 9999 && !/^(bind_|work_)/.test(a.id) && !a.hx && (!best || a.lvl < best.lvl) && (best = a);
  if (!best) return null;
  const sk = STATIONS[best.st]?.skill;
  return { a: best, sk: sk, txt: `${SKILLS[sk]?.name || best.st}: ${best.name} (Lv ${best.lvl})` };
}
((() => {
  let t1 = 0,
    t2 = 0;
  const redo = () => {
    (clearTimeout(t1), clearTimeout(t2));
    const f = () => {
      try {
        ((UI.force = !0), render());
      } catch (e) {}
    };
    ((t1 = setTimeout(f, 120)), (t2 = setTimeout(f, 700)));
  };
  (addEventListener("orientationchange", redo), addEventListener("resize", redo));
  try {
    screen.orientation?.addEventListener?.("change", redo);
  } catch (e) {}
})(),
  (openItemModal = ((o) =>
    function (id) {
      const was = UI.usesAll;
      let r;
      UI.usesAll = !0;
      try {
        r = o.apply(this, arguments);
      } finally {
        UI.usesAll = was;
      }
      try {
        const box = document.querySelector("#modal .item-modal");
        if (!box) return r;
        const sec = [...box.querySelectorAll(".ip-sec")].find((s) => /Used for/.test(s.querySelector(".ip-h")?.textContent || "")),
          list = sec?.querySelector(".ip-list");
        if (!list) return r;
        const rows = [...list.children],
          groups = new Map();
        for (const el of rows) {
          const t = (el.querySelector("b")?.textContent || el.textContent || "").trim(),
            key = t.replace(/\d+/g, "#").replace(/^([^:]+): [^:]+: /, "$1: ");
          (groups.has(key) || groups.set(key, []), groups.get(key).push([el, t]));
        }
        for (const [key, g] of groups) {
          if (g.length < 3) continue;
          const [first] = g[0],
            names = [
              ...new Set(
                g
                  .map(([, t]) => {
                    const m = /^[^:]+: ([^:]+): /.exec(t);
                    return m ? m[1].replace(/^\W+/, "").trim() : null;
                  })
                  .filter(Boolean),
              ),
            ],
            label = key.replace(/ ?#/g, "").replace(/\s+/g, " ").trim(),
            sub = `${g.length} ${names.length > 1 ? "village upgrades" : "levels"}${names.length > 1 ? `: ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` and ${names.length - 3} more` : ""}` : ""}`,
            b = first.querySelector("b");
          b && (b.textContent = label);
          const sm = first.querySelector("small");
          sm ? (sm.textContent = sub) : first.insertAdjacentHTML("beforeend", `<small>${sub}</small>`);
          for (const [el] of g.slice(1)) el.remove();
        }
        const left = [...list.children].filter((x) => x.classList.contains("ip-row") || x.classList.contains("use-row"));
        (left.length > 8 &&
          (left.slice(8).forEach((x) => (x.style.display = "none")),
          list.insertAdjacentHTML(
            "beforeend",
            `<button class="btn small fx-more" onclick="this.parentElement.querySelectorAll('[style*=none]').forEach(x=>x.style.display='');this.remove()">Show ${left.length - 8} more</button>`,
          )),
          /^camp_bed_/.test(id) &&
            list.insertAdjacentHTML("afterbegin", ipRow("⛺", "Training camp: every trainer you hire needs one", "Combat › Training")));
      } catch (e) {}
      return r;
    })(openItemModal)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const a = ACTIONS[S.target?.[UI.curStation]];
        if (!a?.inp || h.indexOf("fb-req") < 0) return h;
        const miss = Object.entries(a.inp).filter(([i, q]) => have(i) < q && ITEMS[i]);
        if (!miss.length) return h;
        const line = miss
            .slice(0, 2)
            .map(([i, q]) => {
              const s = fxSourceOf(i);
              return `<div class="fb-miss" role="button" ${s?.sk ? `data-act="quick-st" data-sk="${s.sk}" data-st="${s.a.st}"` : `data-act="item" data-id="${i}"`}><div class="fm-i">${itemIcon(i)}</div><div class="fm-t">Missing <b>${fmt(q - have(i))}× ${ITEMS[i].name}</b>${s ? `<br><small>from ${s.txt}</small>` : ""}</div></div>`;
            })
            .join(""),
          t = document.createElement("template");
        t.innerHTML = h;
        const st = t.content.querySelector(".fb-req")?.closest(".fb-stats");
        if (!st) return h;
        (st.insertAdjacentHTML("afterend", `<div class="fb-misses">${line}</div>`), (h = t.innerHTML));
      } catch (e) {}
      return h;
    })(VIEWS.skill)),
  (() => {
    const tipA = ACTIONS.a_iron_arrowtips,
      arA = ACTIONS.fl_iron_arrow,
      tipI = ITEMS.iron_arrowtips,
      arI = ITEMS.iron_arrow;
    if (!tipA || !arA || !tipI || !arI || ITEMS.gold_arrow) return;
    ((ITEMS.gold_arrowtips = { ...tipI, id: "gold_arrowtips", name: "Gold Arrowtips", value: 3 * (tipI.value || 10) }),
      (ITEMS.gold_arrow = { ...arI, id: "gold_arrow", name: "Gold Arrow", value: 3 * (arI.value || 10), rstr: 13 }),
      (ITEM_ART.gold_arrowtips = { v: 1 }),
      (ITEM_ART.gold_arrow = { v: 1 }));
    const mk = (base, o) => {
      const a = { ...base, ...o, _s: 0, _s0: 0, _E: o.lvl, _L: o.lvl, retired: !1 };
      (delete a._lock, act3(a));
      const L = o.lvl,
        g = () => L;
      try {
        (Object.defineProperty(a, "lvl", { get: g, set() {}, configurable: !0 }),
          Object.defineProperty(a, "_L", { get: g, set() {}, configurable: !0 }));
      } catch (e) {}
    };
    mk(tipA, {
      id: "a_gold_arrowtips",
      name: "Gold Arrowtips",
      lvl: SMT_G + 1,
      inp: { gold_bar: 1 },
      out: { gold_arrowtips: Object.values(tipA.out)[0] },
      icon: "gold_arrowtips",
    });
    const ai = { ...arA.inp };
    (delete ai.iron_arrowtips,
      (ai.gold_arrowtips = arA.inp.iron_arrowtips || 1),
      mk(arA, {
        id: "fl_gold_arrow",
        name: "Gold Arrows",
        lvl: SMT_G + 1,
        inp: ai,
        out: { gold_arrow: Object.values(arA.out)[0] },
        icon: "gold_arrow",
      }));
  })(),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".fb-misses{display:flex;flex-direction:column;gap:4px;margin-top:6px;grid-column:1/-1;width:100%}.fb-miss .fm-t{flex:1;min-width:0;white-space:normal;line-height:1.25}.fb-miss .fm-t small{opacity:.8}.fb-miss .fm-i{flex:none;width:24px;height:24px}.fb-miss .fm-i .ico{width:24px;height:24px}\n.fb-miss{width:100%!important;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:row;align-items:center;gap:8px;text-align:left;background:rgba(200,60,50,.15);border:1px solid rgba(220,90,80,.5);border-radius:10px;padding:4px 8px;color:inherit;font-size:.8rem}\n.fb-miss .ico{width:22px;height:22px;flex:none}\n.jw-guide{background:rgba(255,255,255,.04);border:1px solid var(--edge2,#554);border-radius:12px;padding:8px 10px;margin:6px 0 10px}\n.jw-step{display:flex;align-items:center;gap:10px;padding:6px 2px;border-top:1px solid rgba(255,255,255,.06)}.jw-step>span{flex:none;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#000;font-weight:800;display:grid;place-items:center}\n.jw-step>div{flex:1}.jw-step small{display:block;color:var(--muted)}.jw-step-go{cursor:pointer}.jw-step>i{font-style:normal;color:var(--orange);font-size:1.2rem}\n.jw-why{display:block;color:#ffb060}"),
      document.head.appendChild(s));
  })());
//# sourceURL=fixes16.js
