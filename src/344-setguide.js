const ST_STAGE = ["", "Layered", "Improved", "Refined", "Legendary", "Perfect"],
  ST_ARM = { melee: "Plate Armour", ranged: "Archer's Armour", magic: "Mage's Robes" },
  stMetalName = (I) => (ITEMS[stPid(I.style, I.metal, "body")]?.name || "").split(" ")[0],
  stSetName = (base) => {
    const I = SETS[base];
    return `${stMetalName(I)} ${ST_ARM[I.style]}`;
  };
for (const [id, I] of Object.entries(SETS)) {
  const n = stSetName(I.base);
  ((ITEMS[id].name = I.k ? `${ST_STAGE[I.k]} ${n}` : n),
    (ITEMS[id].desc =
      "A bound set: helm, body, legs, gloves and boots in one." +
      (I.k < ST_MAX ? ` Improve it at the ${"melee" === I.style ? "anvil" : "crafting table"} (Improve tab).` : " Fully improved.")));
}
for (const [id, W] of Object.entries(WORKS)) ITEMS[id].name = `${ST_STAGE[W.k]} ${ITEMS[W.base].name}`;
for (const [id, I] of Object.entries(SETS))
  if (!I.k) {
    const b = ACTIONS[`bind_${I.style}_${I.metal}`];
    b && (b.name = `Bind ${ITEMS[id].name}`);
  }
const ST_OF_PIECE = {};
for (const [id, I] of Object.entries(SETS))
  if (!I.k)
    for (const p of ST_PARTS) {
      const pid = stPid(I.style, I.metal, p);
      ITEMS[pid] && (ST_OF_PIECE[pid] = id);
    }
for (const [pid, base] of Object.entries(ST_OF_PIECE)) {
  const I = SETS[base];
  ITEMS[pid].desc =
    `One of the 5 pieces of ${ITEMS[base].name}. Armour is worn as a whole set: make the helm, body, legs, gloves and boots, then bind them in the Improve tab at the ${"melee" === I.style ? "anvil (Smithing)" : "crafting table (Crafting)"}.`;
}
ipExtraUses = ((o) =>
  function (id) {
    const R = o.apply(this, arguments) || [],
      base = ST_OF_PIECE[id];
    if (base) {
      const I = SETS[base],
        st = ST_STATION[I.style],
        n = Object.keys(ACTIONS[`bind_${I.style}_${I.metal}`]?.inp || {}).filter((x) => rmOwned(x)).length;
      R.unshift(
        ipRow(
          itemIcon(base),
          `Part of ${ITEMS[base].name}`,
          `${n}/5 pieces made. With all 5, bind them in the ${"melee" === I.style ? "anvil" : "crafting table"}'s Improve tab to get armour you can wear.`,
          `data-act="stg-imp" data-st="${st}" data-id="${base}"`,
        ),
      );
    }
    return R;
  })(ipExtraUses);
const stGoImp = (st, base) => {
  (closeModal(),
    (UI.skill = STATIONS[st].skill),
    (UI.station ||= {}),
    (UI.station[UI.skill] = st),
    go("skill"),
    setTimeout(() => {
      ((UI.rmCat[st] = "imp"), openModal(rmImpPage(st, base)));
    }, 60));
};
(window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="stg-imp"]');
    b && (e.stopImmediatePropagation(), stGoImp(b.dataset.st, b.dataset.id));
  },
  !0,
),
  (trkNeeds = ((o) =>
    function () {
      const T = S.track;
      if ("set" !== T?.k) return o.apply(this, arguments);
      const I = SETS[T.id];
      if (!I) return null;
      if ([0, 1, 2, 3, 4, 5].some((k) => rmOwned(k ? `${T.id}_w${k}` : T.id))) return ((S.track = null), null);
      const st = ST_STATION[I.style],
        rows = ST_PARTS.map((p) => stPid(I.style, I.metal, p))
          .filter((x) => ITEMS[x])
          .map((x) => {
            const a = stRecipe(x);
            return {
              icon: itemIcon(x),
              name: ITEMS[x].name,
              have: Math.min(1, rmOwned(x)),
              need: 1,
              src: a ? { sk: STATIONS[a.st].skill, st: a.st, aid: a.id, lvl: a.lvl } : null,
            };
          }),
        done = rows.every((r) => r.have >= 1);
      return {
        title: ITEMS[T.id].name,
        rows: rows,
        next: done
          ? {
              txt: `All 5 pieces made: bind them in the ${"anvil" === st ? "anvil" : "crafting table"}'s Improve tab`,
              src: { imp: T.id, st: st },
            }
          : null,
      };
    })(trkNeeds)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="trk-gonext"]');
      if (!b || "set" !== S.track?.k) return;
      const n = trkNeeds()?.next;
      n?.src?.imp && (e.stopImmediatePropagation(), stGoImp(n.src.st, n.src.imp));
    },
    !0,
  ));
{
  const i = TUTS.findIndex((s) => /Put (the dagger|your old sword) in the caravan chest/.test(s.t || ""));
  i >= 0 &&
    TUTS.splice(
      i + 1,
      0,
      {
        enter: () => {
          have("bronze_sabatons") || add("bronze_sabatons", 1);
        },
        t: "Here are some Bronze Sabatons. Tap them in your Bank to see what they are for.",
        sel: () => (tView("bank") ? (tModal() ? null : '.tile[data-id="bronze_sabatons"]') : tNav("bank")),
        done: () => tModal() && /Sabatons/.test(document.getElementById("modal")?.textContent || ""),
      },
      {
        t: "Every item page tells you what it is for. Armour is worn as a full set: make all 5 pieces at the anvil, then bind them. Close this to carry on.",
        sel: () => '#modal [data-act="close"]',
        done: () => !tModal(),
      },
    );
}
((() => {
  const s = document.createElement("style");
  ((s.textContent = ".ip-row .ico,.ip-row .wkb{max-width:40px;max-height:40px}"), document.head.appendChild(s));
})(),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        const M = document.getElementById("modal");
        if (!M) return r;
        if (
          (M.querySelectorAll("p").forEach((p) => {
            /Plain quality|can roll Fine|drop as Fine/.test(p.textContent) && p.remove();
          }),
          ST_OF_PIECE[id])
        ) {
          (M.querySelectorAll('[data-act="equip"],[data-act="wear"],[data-act="kit-put"],[data-act="look"],[data-act="use-look"]').forEach(
            (b) => b.remove(),
          ),
            M.querySelectorAll(".ip-row").forEach((r) => {
              /^\s*(Wear it \(|Anvil: Bind|Crafting table: Bind|Bind )/.test(r.querySelector("b")?.textContent || "") && r.remove();
            }),
            M.querySelectorAll("button").forEach((b) => {
              /Use as look/.test(b.textContent) && b.remove();
            }));
          const bl = [...M.querySelectorAll("p,em,i,.ip-desc")].find((x) => /gear\.|Wear it/.test(x.textContent));
          (bl && (bl.textContent = ITEMS[id].desc),
            M.querySelectorAll('.cmp-box,.cmp-line,.oc-line,[class*="cmp-"]').forEach((b) => {
              /Worse than|Better than|Same as/.test(b.textContent) && b.remove();
            }));
        }
      } catch (e) {}
      return r;
    })(openItemModal)));
//# sourceURL=setguide.js
