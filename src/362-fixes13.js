((cmpGear = ((o) =>
  function (id) {
    const it = ITEMS[id];
    return it && (it.ltPiece || ("function" == typeof stIsPiece && stIsPiece(it))) ? null : o.apply(this, arguments);
  })(cmpGear)),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        const t = ITEMS[id];
        if (!t || !KIT_SLOTS.includes(t.slot) || t.cosmetic) return r;
        const st = kitStyleOf(t);
        if (!st || st === kitActive()) return r;
        const b = document.querySelector(`#modal [data-act="equip"][data-id="${id}"]`),
          K = KIT_STYLES.find((x) => x[0] === st);
        b && K && (b.textContent = `Wear it in your ${{ melee: "Melee", ranged: "Archery", magic: "Spellcasting" }[st] || K[2]} loadout`);
      } catch (e) {}
      return r;
    })(openItemModal)),
  (equip = ((o) =>
    function (id) {
      const it = ITEMS[id];
      try {
        if (it && KIT_SLOTS.includes(it.slot) && !it.cosmetic && "tool" !== it.cat && have(id) && !KIT_DIRECT) {
          const st = kitStyleOf(it);
          if (st && st !== kitActive()) {
            if (it.req && !reqOk(it.req)) return toast(`You need ${reqText(it.req)} to wear that.`, "warn");
            if ("function" == typeof stIsPiece && stIsPiece(it)) return o.apply(this, arguments);
            if (kitPut(st, id)) {
              (toast(
                `${itemIcon(id)}<span>Wearing ${it.name} in your ${{ melee: "Melee", ranged: "Archery", magic: "Spellcasting" }[st]} loadout</span>`,
              ),
                (UI.force = !0));
              try {
                closeModal();
              } catch (e) {}
              render();
            }
            return;
          }
        }
      } catch (e) {}
      return o.apply(this, arguments);
    })(equip)));
{
  const ARM_GRP = [
      ["leather", "leather_body", "Leather"],
      ["ranged", "rm_bronze_r_body", "Archery"],
      ["magic", "rm_bronze_m_robe", "Spellcasting"],
    ],
    armGrp = (a) => {
      const id = Object.keys(a?.out || {})[0] || "";
      return /^lt_leather_/.test(a?.id || "") && /^leather_/.test(id)
        ? "leather"
        : /^rm_[a-z]+_r_/.test(id)
          ? "ranged"
          : /^rm_[a-z]+_m_/.test(id)
            ? "magic"
            : null;
    };
  ((UI.rmSub = UI.rmSub || {}),
    (roomList = ((o) =>
      function (st) {
        const L0 = STATION_ACTIONS[st] || [],
          groups = ARM_GRP.filter(([g]) => L0.some((a) => a && armGrp(a) === g));
        if (groups.length < 2) return o.apply(this, arguments);
        let h,
          cur = UI.rmSub[st];
        try {
          if (tutOn()) {
            const src = String(tutStep()?.sel) + String(tutStep()?.done),
              A = L0.find((x) => x && armGrp(x) && (src.includes(`'${x.id}'`) || src.includes(`"${x.id}"`)));
            A && (cur = UI.rmSub[st] = armGrp(A));
          }
        } catch (e) {}
        if (!groups.some((g) => g[0] === cur)) {
          const k = "function" == typeof kitActive ? kitActive() : "melee";
          cur = groups.some((g) => g[0] === k) ? k : groups[0][0];
        }
        STATION_ACTIONS[st] = L0.filter((a) => !a || !armGrp(a) || armGrp(a) === cur);
        try {
          h = o.apply(this, arguments);
        } finally {
          STATION_ACTIONS[st] = L0;
        }
        if (!/class="rm-tab on"[^>]*data-id="armour"/.test(h)) return h;
        const chips = `<div class="rm-sub">${groups.map(([g, ic, n]) => `<button class="rm-subt ${g === cur ? "on" : ""}" data-act="rm-sub" data-st="${st}" data-id="${g}">${itemIcon(ic)}${n}</button>`).join("")}</div>`;
        return h.replace(/(<div class="rm-tabs">[\s\S]*?<\/div>)/, `$1${chips}`);
      })(roomList)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="rm-sub"]');
        b && (e.stopImmediatePropagation(), (UI.rmSub[b.dataset.st] = b.dataset.id), openModal(roomList(b.dataset.st)));
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        ".rm-sub{display:flex;gap:6px;margin:-2px 0 10px}.rm-subt{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:rgba(0,0,0,.25);color:inherit;font-size:.8rem}.rm-subt .ico{width:22px;height:22px}.rm-subt.on{border-color:#e8c060;background:rgba(232,192,96,.18);color:#ffd86a}"),
        document.head.appendChild(s));
    })());
}
//# sourceURL=fixes13.js
