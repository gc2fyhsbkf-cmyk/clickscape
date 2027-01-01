function vxShow(id, rowText) {
  ((UI.vilOpen = id),
    (UI.force = !0),
    render(),
    requestAnimationFrame(() => {
      const c = document.getElementById("hx-" + id);
      if (!c) return;
      let el = c;
      (rowText &&
        (c.querySelectorAll("details").forEach((d) => (d.open = !0)),
        (el =
          [...c.querySelectorAll(".ac-row")].find((x) => x.textContent.includes(rowText)) ||
          [...c.querySelectorAll("div")].filter((x) => x.textContent.includes(rowText)).pop() ||
          c)),
        el.scrollIntoView({ block: "center" }),
        el.classList.remove("va-flash"),
        el.offsetWidth,
        el.classList.add("va-flash"));
    }));
}
((UI.vilOpen = UI.vilOpen || null),
  (VIEWS.village = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const t = document.createElement("template");
        t.innerHTML = h;
        const R = t.content,
          kids = [...R.children],
          pic = R.querySelector(".va-scroll"),
          intro = kids.find((e) => e.querySelector?.(":scope > h2") && /Village/.test(e.textContent)),
          grid = R.querySelector(".hx-grid"),
          rep = R.querySelector(".tut-repair");
        R.querySelectorAll(".rl-line").forEach((e) => e.remove());
        const extras = kids.filter((e) => e !== pic && e !== intro && e !== grid && e !== rep && !e.classList?.contains("rl-line"));
        if (grid)
          for (const c of grid.querySelectorAll(".hx-card")) {
            const id = (c.id || "").replace("hx-", ""),
              open = UI.vilOpen === id;
            c.classList.add(open ? "hx-open" : "hx-mini");
            const head = c.querySelector(".hx-head");
            (head &&
              ((head.dataset.act = "vx-open"),
              (head.dataset.id = id),
              head.insertAdjacentHTML("beforeend", `<span class="vx-chev">${open ? "▾" : "▸"}</span>`)),
              open && c.querySelectorAll("details.ac-box").forEach((d) => d.setAttribute("open", "")));
          }
        R.querySelectorAll(".ac-cols.n2").forEach((g) => {
          ([...g.children].forEach((col, ci) => {
            (col.classList.add("vx-flat"),
              [...col.children].forEach((k, ri) => {
                ((k.style.gridColumn = ci + 1), (k.style.gridRow = ri + 1));
              }));
          }),
            g.classList.add("vx-al"));
        });
        const out = document.createElement("div");
        if (
          (pic &&
            (out.appendChild(pic),
            out.insertAdjacentHTML(
              "beforeend",
              '<p class="muted small vx-cap">Tap a house to open it. Each house holds the workers of its stations; build it up with planks, stone and totems, and Carpentry stars raise the worker cap too.</p>',
            )),
          rep && out.appendChild(rep),
          grid && out.appendChild(grid),
          extras.length)
        ) {
          out.insertAdjacentHTML("beforeend", '<h3 class="vx-h">🏘️ Around the village</h3>');
          for (const e of extras) {
            if ("DETAILS" === e.tagName) {
              out.appendChild(e);
              continue;
            }
            const title = (e.querySelector("h3,b")?.textContent || "").trim();
            if (/Museum/.test(title)) {
              const d = document.createElement("details");
              ((d.className = "panel vx-fold"),
                (d.innerHTML = `<summary><b>${title || "More"}</b></summary>`),
                e.classList.remove("panel"),
                d.appendChild(e),
                out.appendChild(d));
            } else out.appendChild(e);
          }
        }
        return out.innerHTML;
      } catch (e) {
        return h;
      }
    })(VIEWS.village)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="vx-open"],[data-act="va-go"]');
      if (!b) return;
      if (e.target.closest("button") && e.target.closest("button") !== b && "vx-open" === b.dataset.act) return;
      (e.stopImmediatePropagation(), e.preventDefault());
      const id = b.dataset.id;
      if ("vx-open" === b.dataset.act) {
        UI.vilOpen = UI.vilOpen === id ? null : id;
        const v = document.getElementById("view"),
          y = v?.scrollTop || 0;
        return (
          (UI.force = !0),
          render(),
          void requestAnimationFrame(() => {
            const v2 = document.getElementById("view");
            v2 && (v2.scrollTop = y);
          })
        );
      }
      vxShow(id);
    },
    !0,
  ),
  (chGoTo = ((o) =>
    function (c) {
      if ("shed" === c?.k) {
        const s = AC_SHEDS.find((x) => x[0] === c.id);
        if (s) return (closeModal(), go("village"), vxShow(s[2], s[3]));
      }
      return o.apply(this, arguments);
    })(chGoTo)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.vx-cap{margin:4px 2px 8px}\n.hx-card .hx-head{cursor:pointer;position:relative;padding-right:18px}\n.vx-chev{position:absolute;right:2px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:.9rem}\n.hx-card.hx-mini{padding:6px 8px!important;margin-bottom:5px!important}\n.hx-card.hx-mini .hx-next,.hx-card.hx-mini .hx-needs,.hx-card.hx-mini details,.hx-card.hx-mini .fh-btns{display:none!important}\n.hx-card.hx-mini .hx-pic{width:40px!important;height:40px!important}\n.hx-card.hx-open{box-shadow:0 0 0 1px rgba(255,216,106,.5)}\n.ac-cols.vx-al{grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:stretch}.ac-cols.vx-al>.vx-flat{display:contents}\n.ac-cols.vx-al .ac-row{display:flex;flex-direction:column;height:100%;box-sizing:border-box}.ac-cols.vx-al .ac-row .fh-btns{margin-top:auto}\n.vx-h{margin:12px 2px 6px}\n.vx-fold summary{cursor:pointer;padding:2px 0}.vx-fold>div{margin-top:6px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=village2.js
