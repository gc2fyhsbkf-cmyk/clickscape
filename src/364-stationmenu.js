{
  const T_ORDER = ["bronze", "iron", "gold", "steel", "bluesteel", "ancientmetal", "volcanic", "dusksteel", "dragon", "primal"],
    T_NAME = {
      bronze: "Bronze",
      iron: "Ferrous",
      gold: "Gold",
      steel: "Steel",
      bluesteel: "Blue Steel",
      ancientmetal: "Ancient",
      volcanic: "Volcanic",
      dusksteel: "Shadow",
      dragon: "Demonic",
      primal: "Gold Steel",
    },
    T_ICON = {
      bronze: "bronze_bar",
      iron: "iron_bar",
      gold: "gold_bar",
      steel: "steel_bar",
      bluesteel: "bluesteel_bar",
      ancientmetal: "ancientmetal_bar",
      volcanic: "volcanic_bar",
      dusksteel: "dusksteel_bar",
      dragon: "dragon_bar",
      primal: "primal_bar",
    },
    outOf = (a) => Object.keys(a?.out || {})[0] || a?.spot?.[0]?.[0] || "",
    tierOf = (a) => {
      const s = `${a.id} ${outOf(a)}`,
        m = s.match(/(?:^|[_ ])(bronze|iron|gold|steel|bluesteel|ancientmetal|volcanic|dusksteel|dragon|primal)(?:_|$| )/);
      if (m) return m[1];
      const g = s.match(/gt_[a-z]+_(\d)\b/);
      if (g) return ["bronze", "iron"][+g[1]] || null;
      const p = s.match(/gb_pick_(\d)/);
      return (p && ["", "bronze", "iron", "gold"][+p[1]]) || null;
    },
    FAM = ["beast", "undead", "demon", "dragon", "humanoid", "construct", "elemental"],
    famOf = (a) => (outOf(a).match(/^(?:oil|lac)_([a-z]+)_/) || [])[1] || null,
    ELE = { fire: "🔥 Fire", frost: "❄️ Frost", storm: "⚡ Storm", earth: "🪨 Earth", light: "☀️ Light", shadow: "🌑 Shadow" },
    eleOf = (a) => (outOf(a).match(/^scroll_([a-z]+)_/) || [])[1] || null,
    R = (re) => (a) => re.test(outOf(a)) || re.test(a.id),
    SM = {
      anvil: [
        ["melee", "Melee", "bronze_scimitar", R(/_(dagger|scimitar|kiteshield|dfward)$/), "Swords and shields for Swordsmanship.", "tier"],
        [
          "archery",
          "Archery parts",
          "rm_bronze_limbs",
          R(/_(arrowtips|limbs|armguard(_[dh])?)$/),
          "Arrowtips and bow limbs for Fletching, and quivers for archers.",
          "tier",
        ],
        ["magicp", "Magic parts", "rm_bronze_staffhead", R(/_staffhead$/), "Staff heads: Fletching fits them to a staff shaft.", "tier"],
        [
          "armour",
          "Armour",
          "bronze_platebody",
          R(/_(platebody|platelegs|full_helm|gauntlets|sabatons)$/),
          "The five pieces of a melee set. Make all five, then bind them in Improve.",
          "tier",
        ],
        [
          "tools",
          "Tools",
          "bronze_pickaxe",
          R(/^gt_|_(pickaxe|hatchet|harpoon)$|^gb_pick_/),
          "Tools for every skill: a better tool works faster.",
          "tier",
        ],
      ],
      craft: [
        [
          "leather",
          "Leather",
          "leather_body",
          R(/^leather(_|$)|^cr_leather$/),
          "Tan cowhide into leather, then make the starter armour any style can wear.",
          null,
        ],
        [
          "archery",
          "Archery armour",
          "rm_bronze_r_body",
          R(/^rm_[a-z]+_r_/),
          "Studded pieces for an Archer's set. Make all five, then bind them in Improve.",
          "tier",
        ],
        [
          "magic",
          "Magic gear",
          "rm_bronze_m_robe",
          R(/^rm_[a-z]+_m_|_tome(_[dh])?$/),
          "Woven pieces for a Spellcaster's set, and spellbooks.",
          "tier",
        ],
        ["jewel", "Jewellery", "gold_ring", R(/_(ring|necklace|amulet|bracelet)$|^gb_brooch/), "Rings, necklaces and brooches.", null],
        ["mat", "Materials", "linen", () => !0, "Thread, cloth, rope and lined hides that other recipes need.", null],
      ],
      fletch: [
        ["bows", "Bows", "rm_bronze_rbow", R(/_(stave|rbow)$/), "Carve a stave, then string it with limbs into a bow.", "tier"],
        ["staffs", "Staffs", "rm_bronze_mstaff", R(/^rm_[a-z]+_(shaft|mstaff)$/), "Carve a staff shaft, then fit a staff head.", "tier"],
        ["arrows", "Arrows", "bronze_arrow", () => !0, "Arrow shafts from any logs, then arrowtips and feathers make arrows.", "tier"],
      ],
      herb: [
        ["oil", "Slaying oils", "oil_beast_1", R(/^oil_/), "Rub on your weapon: extra damage against one monster family.", "fam"],
        ["lac", "Warding lacquers", "lac_beast_1", R(/^lac_/), "Coat your armour: less damage from one monster family.", "fam"],
        ["brew", "Brews & salves", "pot_mend_1", R(/^pot_|salve|brew|tonic/), "Potions and salves to drink or use in fights.", null],
        ["dust", "Dusts & ink", "ink", () => !0, "Ground gems and ink that other skills need.", null],
      ],
      range: [
        [
          "fish",
          "Fish",
          "salmon",
          (a) =>
            /^raw_/.test(Object.keys(a.inp || {})[0] || "") &&
            /(shrimp|sardine|trout|salmon|pike|eel|carp|perch|mackerel|bass|halibut|grouper|marlin)/.test(outOf(a)),
          "Cook what you catch. Better fish heal more.",
          null,
        ],
        ["meat", "Meat & dairy", "cooked_meat", R(/meat|chicken|cheese|beef/), "Meat from the pasture and the hunt, and cheese.", null],
        ["bake", "Baking & stews", "berry_pie", () => !0, "Breads, pies, cakes, soups and stews from the farm.", null],
      ],
      altar: [
        [
          "bless",
          "Blessings",
          "holy_water",
          (a) => /^Bless/.test(a.name || "") || /holy_water/.test(outOf(a)),
          "Bless gear against demons and undead, and make holy water.",
          "tier",
        ],
        ["offer", "Offerings", "big_bones", () => !0, "Offer bones and gifts at the shrine for Spiritualism XP.", null],
      ],
      runealtar: [
        ["scroll", "Scrolls", "scroll_fire_1", R(/^scroll_/), "Spell scrolls: your ammunition for Spellcasting.", "ele"],
        ["ench", "Enchanting", "ring_of_protection", () => !0, "Enchant jewellery and staffs.", null],
      ],
      workbench: [
        ["work", "Workers", "plank", (a) => /workers/.test(a.name || ""), "More workers per house.", null],
        ["bed", "Bedrooms", "plank", (a) => /Bedrooms/.test(a.name || ""), "Bedrooms let workers rest and work longer.", null],
        ["kit", "Kitchens", "plank", (a) => /Kitchen/.test(a.name || ""), "Kitchens feed your workers.", null],
        ["shop", "Workshops", "plank", (a) => /Workshop/.test(a.name || ""), "Workshops make your workers faster.", null],
        [
          "shed",
          "Tool sheds",
          "plank",
          (a) => /🧰|Shed|Rack|Loft|Cabin|Larder|Barn|Cupboard|Chest|Bench|Cache|Case|Shelf/.test(a.name || ""),
          "Tool sheds give your workers their own tools.",
          null,
        ],
        ["other", "Repairs & more", "plank", () => !0, "Repairs and everything else for the village.", null],
      ],
      mine: [
        ["ore", "Ores", "copper_ore", R(/_ore$|^coal$/), "Ores and coal for the furnace.", null],
        ["stone", "Stone", "limestone_block", R(/_block$/), "Quarry stone for Carpentry's stonecutter.", null],
        ["gem", "Gems & essence", "sapphire", () => !0, "Gems for jewellery and dust, and essence for Spellcraft.", null],
      ],
    };
  globalThis.SM_TABS = SM;
  const isImp = (a) => a && /^(bind_|work_)/.test(a.id),
    tabOf = (st, a) => {
      for (const t of SM[st]) if (t[3](a)) return t[0];
      return SM[st][SM[st].length - 1][0];
    };
  ((UI.smTab = UI.smTab || {}), (UI.smF = UI.smF || {}), (UI.smQ = UI.smQ || {}));
  const qMatch = (a, q) => {
    const n = (x) => (ITEMS[x]?.name || x || "").toLowerCase();
    return [a.name, n(outOf(a)), ...Object.keys(a.inp || {}).map(n)].some((s) =>
      String(s || "")
        .toLowerCase()
        .includes(q),
    );
  };
  roomList = ((o) =>
    function (st) {
      const L0 = STATION_ACTIONS[st] || [],
        searchable = L0.filter((a) => a && !isImp(a)).length >= 10;
      if (!SM[st] && !searchable) return o.apply(this, arguments);
      const base = L0.filter((a) => a && !isImp(a)),
        sk = STATIONS[st].skill,
        q = (UI.smQ[st] || "").trim().toLowerCase(),
        hasImp =
          "function" == typeof rmImpRows &&
          (L0.some(isImp) || Object.values(ACTIONS).some((a) => a && a.st === st && isImp(a) && !a._lock && a.lvl < 9999)),
        tabs = SM[st] ? SM[st].filter((t) => base.some((a) => tabOf(st, a) === t[0])) : [];
      hasImp &&
        SM[st] &&
        tabs.push(["imp", "Improve", "gt_hammer_1", null, "Bind finished sets and work sets and weapons up to +5.", null]);
      let cur = UI.smTab[st];
      tabs.some((t) => t[0] === cur) || (cur = tabs[0]?.[0]);
      try {
        if (tutOn()) {
          const src = String(tutStep()?.sel) + String(tutStep()?.done),
            A = base.find((x) => src.includes(`'${x.id}'`) || src.includes(`"${x.id}"`));
          A && SM[st] && ((cur = UI.smTab[st] = tabOf(st, A)), (UI.smF[st] = null));
        }
      } catch (e) {}
      const T = tabs.find((t) => t[0] === cur);
      let h,
        list = base,
        chips = "",
        note = T?.[4] || "";
      if (q) list = base.filter((a) => qMatch(a, q));
      else if (T && "imp" !== cur) {
        list = base.filter((a) => tabOf(st, a) === cur);
        const facet = T[5];
        if (facet) {
          const key = "tier" === facet ? tierOf : "fam" === facet ? famOf : eleOf,
            vals = ("tier" === facet ? T_ORDER : "fam" === facet ? FAM : Object.keys(ELE)).filter((v) => list.some((a) => key(a) === v));
          if (vals.length > 1) {
            let f = UI.smF[st];
            if ("all" !== f && !vals.includes(f)) {
              const ok = (a) =>
                  a.lvl <= (LV[sk] || 1) &&
                  a.lvl < 9999 &&
                  !a._lock &&
                  !a.retired &&
                  (a._s0 ?? a._s ?? 0) <= ("function" == typeof rankOf ? rankOf(sk) : 0),
                open = vals.filter((v) => list.some((a) => key(a) === v && ok(a)));
              f = ("tier" === facet && open[open.length - 1]) || vals[0];
            }
            try {
              if (tutOn()) {
                const src = String(tutStep()?.sel) + String(tutStep()?.done),
                  A = list.find((x) => src.includes(`'${x.id}'`) || src.includes(`"${x.id}"`));
                A && key(A) && (f = key(A));
              }
            } catch (e) {}
            const locked = (v) => "tier" === facet && !list.some((a) => key(a) === v && !a._lock && a.lvl < 9999),
              wd = (v) => {
                try {
                  if ("fletch" === st && "function" == typeof wtLogFor) {
                    const lg = wtLogFor(`${v}_bar`);
                    if (ITEMS[lg]) return [lg, wtWood(lg)];
                  }
                } catch (e) {}
                return [T_ICON[v], T_NAME[v]];
              },
              lab = (v) =>
                "tier" === facet
                  ? `${itemIcon(wd(v)[0])}${wd(v)[1]}${locked(v) ? " 🔒" : ""}`
                  : "fam" === facet
                    ? v[0].toUpperCase() + v.slice(1)
                    : ELE[v];
            ((chips = `<div class="sm-chips">${vals.map((v) => `<button class="sm-chip ${v === f ? "on" : ""}" data-act="sm-f" data-st="${st}" data-id="${v}">${lab(v)}</button>`).join("")}<button class="sm-chip ${"all" === f ? "on" : ""}" data-act="sm-f" data-st="${st}" data-id="all">All</button></div>`),
              "all" !== f && (list = list.filter((a) => !key(a) || key(a) === f)));
          }
        }
      }
      if ("imp" !== cur || q) {
        ((STATION_ACTIONS[st] = list), (globalThis.RM_RAW = !0));
        try {
          h = o.apply(this, arguments);
        } finally {
          ((globalThis.RM_RAW = !1), (STATION_ACTIONS[st] = L0));
        }
      } else ((UI.rmCat[st] = "imp"), (h = o.apply(this, arguments)));
      h = h.replace(/<div class="rm-tabs">[\s\S]*?<\/div>/, "").replace(/<div class="rm-sub">[\s\S]*?<\/div>/, "");
      const tabBar = tabs.length
          ? `<div class="sm-tabs">${tabs.map(([k, n, ic]) => `<button class="sm-tab ${k !== cur || q ? "" : "on"}" data-act="sm-tab" data-st="${st}" data-id="${k}"><span>${itemIcon(ic)}</span>${n}</button>`).join("")}</div>`
          : "",
        head = `${searchable ? `<div class="sm-search"><input class="sm-q" data-st="${st}" type="text" autocomplete="off" placeholder="Search ${SKILLS[sk]?.name || ""}…" value="${esc(UI.smQ[st] || "")}">${q ? `<button class="sm-clear" data-act="sm-clear" data-st="${st}">✕</button>` : ""}</div>` : ""}${tabBar}${q ? `<p class="sm-note">${list.length} match${1 === list.length ? "" : "es"} for “${esc(UI.smQ[st])}”</p>` : `${note ? `<p class="sm-note">${note}</p>` : ""}${chips}`}`;
      return h.replace(/(<h2>[\s\S]*?<\/h2>)/, `$1${head}`);
    })(roomList);
  const reopen = (st, focus) => {
    if ((openModal(roomList(st)), focus)) {
      const i = document.querySelector("#modal .sm-q");
      if (i) {
        i.focus();
        const n = i.value.length;
        i.setSelectionRange(n, n);
      }
    }
  };
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="sm-tab"],[data-act="sm-f"],[data-act="sm-clear"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const st = b.dataset.st;
      ("sm-tab" === b.dataset.act
        ? ((UI.smTab[st] = b.dataset.id), (UI.smF[st] = null), (UI.smQ[st] = ""))
        : "sm-f" === b.dataset.act
          ? (UI.smF[st] = b.dataset.id)
          : (UI.smQ[st] = ""),
        reopen(st));
    },
    !0,
  );
  let smT = 0;
  (document.addEventListener("input", (e) => {
    const i = e.target.closest?.(".sm-q");
    i &&
      (clearTimeout(smT),
      (smT = setTimeout(() => {
        ((UI.smQ[i.dataset.st] = i.value), reopen(i.dataset.st, !0));
      }, 180)));
  }),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        "\n.sm-search{position:relative;margin:2px 0 8px}.sm-q{width:100%;box-sizing:border-box;padding:9px 34px 9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.35);color:inherit;font-size:.95rem}\n.sm-clear{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:#ccc;font-size:1rem;padding:4px 8px}\n.sm-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.sm-tabs::-webkit-scrollbar{display:none}\n.sm-tab{flex:1 1 22%;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:6px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:inherit;font-size:.74rem;line-height:1.1}\n.sm-tab span .ico,.sm-tab span img{width:26px;height:26px}.sm-tab.on{border-color:#e8c060;background:rgba(232,192,96,.16);color:#ffd86a}\n.sm-note{font-size:.8rem;opacity:.8;margin:2px 2px 8px;line-height:1.3}\n.sm-chips{display:flex;gap:6px;overflow-x:auto;margin:0 0 10px;padding-bottom:2px;scrollbar-width:none}.sm-chips::-webkit-scrollbar{display:none}\n.sm-chip{flex:0 0 auto;display:flex;align-items:center;gap:4px;padding:5px 10px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.25);color:inherit;font-size:.8rem;white-space:nowrap}\n.sm-chip .ico,.sm-chip img{width:18px;height:18px}.sm-chip.on{border-color:#e8c060;background:rgba(232,192,96,.2);color:#ffd86a}"),
        document.head.appendChild(s));
    })());
}
//# sourceURL=stationmenu.js
