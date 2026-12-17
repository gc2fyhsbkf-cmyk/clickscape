const DM_FAM = {
    ore: ["an ore", [["copper_ore", "tin_ore", "silver_ore"], ["coal", "iron_ore"], ["gold_ore"]]],
    bar: ["a metal bar", [["bronze_bar"], ["silver_bar", "iron_bar"], ["gold_bar"]]],
    log: [
      "logs",
      [
        ["logs", "oak_logs", "ash_logs"],
        ["elm_logs", "cedar_logs"],
        ["ironwood_logs", "redwood_logs"],
      ],
    ],
    plank: [
      "planks",
      [
        ["plank", "oak_plank", "ash_plank"],
        ["elm_plank", "cedar_plank"],
        ["ironwood_plank", "redwood_plank"],
      ],
    ],
    fish: [
      "cooked fish",
      [
        ["shrimp", "sardine", "trout"],
        ["salmon", "pike", "eel", "carp", "perch"],
        ["mackerel", "bass", "halibut", "grouper", "marlin"],
      ],
    ],
    food: [
      "a cooked meal",
      [
        ["cooked_chicken", "cooked_meat", "veg_stew", "bread"],
        ["berry_pie", "cheese", "squash_soup"],
        ["honey_cake", "apple_pie", "mushroom_stew", "golden_loaf"],
      ],
    ],
    hide: [
      "a hide or pelt",
      [
        ["leather", "cowhide", "hare_fur"],
        ["otter_pelt", "fox_pelt"],
        ["wolf_pelt", "bear_pelt"],
      ],
    ],
    cloth: ["cloth", [["flax", "linen"], ["ball_of_wool"], ["wool_bolt"]]],
    stone: [
      "stone",
      [
        ["limestone_block", "limestone_slab"],
        ["sandstone_block", "sandstone_slab"],
        ["granite_block", "granite_slab"],
      ],
    ],
    crop: [
      "a crop",
      [
        ["veg_basket", "grain", "wool"],
        ["berries", "goat_milk", "squash"],
        ["honey", "apples", "mushrooms", "golden_grain"],
      ],
    ],
    dust: ["gem dust", [["sapphire_dust"], ["emerald_dust", "ruby_dust"], ["diamond_dust"]]],
    tips: ["arrowtips", [["bronze_arrowtips"], ["iron_arrowtips"], ["gold_arrowtips"]]],
  },
  DM_CAT = { herb: ["magic herbs", ["mherb_1", "mherb_2", "mherb_3", "mherb_4", "mherb_5"]] },
  DM_REC = [
    ["miner", "ore", "coal", "Miner's Draught", "tap", "mining"],
    ["stoneblood", "ore", "herb", "Stoneblood Tonic", "crew", "mining"],
    ["forgefire", "bar", "coal", "Forgefire Oil", "tap", "smithing"],
    ["temper", "bar", "holy_water", "Tempering Salts", "crew", "smithing"],
    ["woodsman", "log", "feather", "Woodsman's Brew", "tap", "woodcutting"],
    ["heartwood", "log", "herb", "Heartwood Sap", "crew", "woodcutting"],
    ["tidecaller", "fish", "feather", "Tidecaller Brew", "tap", "fishing"],
    ["deeplure", "fish", "herb", "Lure of the Deep", "crew", "fishing"],
    ["hearth", "food", "coal", "Hearth Spice", "tap", "cooking"],
    ["kitchen", "food", "herb", "Kitchen Rush", "crew", "cooking"],
    ["stalker", "hide", "feather", "Stalker's Musk", "tap", "hunter"],
    ["pack", "hide", "herb", "Pack Instinct", "crew", "hunter"],
    ["slyfox", "hide", "ink", "Sly Fox Tonic", "tap", "thieving"],
    ["shadowstep", "hide", "spirit_essence", "Shadowstep", "crew", "thieving"],
    ["growth", "crop", "bones", "Growth Tonic", "crew", "farming"],
    ["greenthumb", "crop", "feather", "Green Thumb", "tap", "farming"],
    ["arcane", "dust", "spirit_essence", "Arcane Surge", "crew", "spellcraft"],
    ["scribe", "dust", "ink", "Scribe's Focus", "tap", "spellcraft"],
    ["builder", "plank", "limestone_slab", "Builder's Tea", "tap", "construction"],
    ["joiner", "plank", "bowstring", "Joiner's Glue", "crew", "construction"],
    ["tailor", "cloth", "bowstring", "Tailor's Thread", "tap", "crafting"],
    ["weaver", "cloth", "herb", "Weaver's Calm", "crew", "crafting"],
    ["fletchwax", "tips", "feather", "Fletcher's Wax", "tap", "fletching"],
    ["quiver", "tips", "bowstring", "Quiver Song", "crew", "fletching"],
    ["steady", "crop", "holy_water", "Steady Hands", "tap", "brewing"],
    ["stillwater", "stone", "herb", "Still Waters", "crew", "brewing"],
    ["alchfire", "bar", "spirit_essence", "Alchemist's Fire", "tap", "darkmagic"],
    ["ogre", "food", "bones", "Ogre's Strength", "dmg", "melee"],
    ["hawkeye", "log", "bowstring", "Hawkeye Draught", "dmg", "ranged"],
    ["kindled", "dust", "holy_water", "Kindled Mind", "dmg", "magic"],
    ["stout", "food", "holy_water", "Stout Heart", "heal", "food"],
    ["ironhide", "bar", "bones", "Ironhide Tonic", "armour", "combat"],
    ["midas", "stone", "spirit_essence", "Midas Draught", "coins", "all"],
  ].filter((r) => DM_FAM[r[1]][1].some((t) => t.some((id) => ITEMS[id])) && (DM_CAT[r[2]] || ITEMS[r[2]])),
  DM_G = [
    null,
    { n: "Lesser", v: 0.1, min: 10, lv: 1 },
    { n: "Greater", v: 0.2, min: 15, lv: 30 },
    { n: "Grand", v: 0.3, min: 20, lv: 60 },
  ],
  DM_STYLE = { melee: "Melee", ranged: "Archery", magic: "Spellcasting" },
  dmS = () => {
    const d = (S.dm ||= {});
    return ((d.known ||= {}), (d.tried ||= {}), (d.boost ||= {}), (d.hint ||= {}), (d.fails ||= 0), d);
  },
  dmFamOf = (id) => {
    for (const f in DM_FAM) {
      const T = DM_FAM[f][1];
      for (let i = 0; i < 3; i++) if (T[i].includes(id)) return [f, i + 1];
    }
    return null;
  },
  dmCatOf = (id) => {
    for (const c in DM_CAT) if (DM_CAT[c][1].includes(id)) return c;
    return id;
  },
  dmSkName = (k) => SKILLS[k]?.name || k;
function dmEffTxt(r, g) {
  const v = Math.round(100 * DM_G[g].v),
    [, , , , k, t] = r;
  return "tap" === k
    ? `${dmSkName(t)}: your actions +${v}% faster`
    : "crew" === k
      ? `${dmSkName(t)}: crew +${v}% faster`
      : "dmg" === k
        ? `${DM_STYLE[t]} hits +${v}% harder`
        : "heal" === k
          ? `Food heals +${2 * v}%`
          : "armour" === k
            ? `Take ${v}% less damage in combat`
            : "coins" === k
              ? `Coins from everything +${Math.round(v / 2)}%`
              : "";
}
const dmIcon = (r) =>
    "dmg" === r[4] || "armour" === r[4] || "heal" === r[4] ? "⚔️" : "coins" === r[4] ? "🪙" : SKILLS[r[5]]?.icon || "🧪",
  dmPot = (rid, g) => `dmp_${rid}_${g}`;
for (const r of DM_REC)
  for (let g = 1; g <= 3; g++)
    item(dmPot(r[0], g), `${r[3]} (${DM_G[g].n})`, 25 * g * g, {
      cat: "misc",
      kind: "dmpotion",
      emoji: ["", "🧪", "⚗️", "🔮"][g],
      dmRec: r[0],
      dmG: g,
    });
const dmB = (key) => {
    const b = dmS().boost[key];
    return b && b.end > Date.now() ? b.v : 0;
  },
  dmKey = (r) => `${r[4]}:${r[5]}`;
function dmDrink(id) {
  const it = ITEMS[id];
  if (!it?.dmRec || !have(id)) return;
  const r = DM_REC.find((x) => x[0] === it.dmRec),
    g = it.dmG,
    key = dmKey(r),
    B = dmS().boost,
    now = Date.now(),
    cur = B[key],
    end = now + 6e4 * DM_G[g].min;
  ((B[key] =
    cur && cur.end > now && cur.v > DM_G[g].v
      ? { ...cur, end: Math.max(cur.end, end) }
      : { v: DM_G[g].v, end: Math.max(end, cur && cur.end > now && cur.v === DM_G[g].v ? cur.end : 0), rid: r[0], g: g }),
    remove(id, 1));
  try {
    (toast(`${it.emoji} <span>${it.name}: ${dmEffTxt(r, g)} for ${DM_G[g].min} min</span>`, "good", 3500), SFX.play("eat"));
  } catch (e) {}
  (recalc(), (UI.force = !0), render());
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const B = dmS().boost,
        now = Date.now();
      for (const key in B) {
        const b = B[key];
        if (!(b.end > now)) continue;
        const [k, sk] = key.split(":");
        if ("tap" === k || "crew" === k)
          for (const st of SKILL_STATIONS[sk] || [])
            ("tap" === k && M.tap && null != M.tap[st] && (M.tap[st] *= 1 + b.v),
              "crew" === k && M.rate && null != M.rate[st] && (M.rate[st] *= 1 + b.v));
      }
    } catch (e) {}
    return r;
  })(recalc)),
  (maxHit = ((o) =>
    function () {
      const n = o.apply(this, arguments);
      try {
        const v = dmB("dmg:" + wclass());
        return v && n > 0 ? Math.max(1, Math.round(n * (1 + v))) : n;
      } catch (e) {
        return n;
      }
    })(maxHit)),
  (reduction = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const v = dmB("armour:combat");
        return v ? 1 - (1 - r) * (1 - v) : r;
      } catch (e) {
        return r;
      }
    })(reduction)),
  (autoEat = ((o) =>
    function () {
      const c = S.combat,
        before = c?.hp ?? 0,
        r = o.apply(this, arguments);
      try {
        const v = dmB("heal:food");
        r && v && (c.hp = Math.min(maxHp(), c.hp + Math.round((c.hp - before) * v * 2)));
      } catch (e) {}
      return r;
    })(autoEat)),
  (gainCoins = ((o) =>
    function (n) {
      try {
        const v = dmB("coins:all");
        if (v && n > 0) return o.call(this, Math.round(n * (1 + v / 2)));
      } catch (e) {}
      return o.apply(this, arguments);
    })(gainCoins)));
let DM_ACT = "";
function dmStrip(filter) {
  const B = dmS().boost,
    now = Date.now(),
    on = Object.entries(B).filter(([k, b]) => b.end > now && filter(k));
  return on.length
    ? `<div class="dm-strip">${on
        .map(([k, b]) => {
          const r = DM_REC.find((x) => x[0] === b.rid);
          return r
            ? `<span class="dm-chip" title="${esc(dmEffTxt(r, b.g))}">${["", "🧪", "⚗️", "🔮"][b.g]} ${r[3]} <b>+${Math.round(100 * b.v)}%</b> <small data-dm-end="${b.end}"></small></span>`
            : "";
        })
        .join("")}</div>`
    : "";
}
setInterval(() => {
  try {
    const B = dmS().boost,
      now = Date.now(),
      act = Object.keys(B)
        .filter((k) => B[k].end > now)
        .join(",");
    for (const k in B) B[k].end < now - 6e4 && delete B[k];
    (act !== DM_ACT && ((DM_ACT = act), recalc(), (UI.force = !0)),
      document.querySelectorAll("[data-dm-end]").forEach((el) => {
        const s = Math.max(0, Math.round((+el.dataset.dmEnd - now) / 1e3));
        el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      }));
  } catch (e) {}
}, 1e3);
const DM_CB_KEYS = /^(dmg|armour|heal):/;
function dmMatch(a, c) {
  const fa = dmFamOf(a),
    ca = dmCatOf(c);
  return (fa && DM_REC.find((r) => r[1] === fa[0] && r[2] === ca)) || null;
}
function dmBrew(a, c, n = 1) {
  const d = dmS();
  if (!a || !c || a === c) return { msg: "Pick one ingredient for the cauldron and a different one for the circle." };
  if (((n = Math.max(1, Math.min(n, have(a), have(c)))), !have(a) || !have(c))) return { msg: "You don't have both ingredients." };
  const r = dmMatch(a, c),
    fa = dmFamOf(a),
    tk = `${fa ? fa[0] : a}|${dmCatOf(c)}`;
  if (!r) {
    (remove(c, 1), (d.tried[tk] = 1), d.fails++);
    let hint = "";
    if (d.fails % 8 == 0) {
      const un = DM_REC.filter((x) => !d.known[x[0]] && !d.hint[x[0]]);
      if (un.length) {
        const x = un[Math.floor(rnd() * un.length)];
        ((d.hint[x[0]] = 1),
          (hint = ` A whisper from the circle: one recipe uses <b>${DM_FAM[x[1]][0]}</b> in the cauldron (${dmIcon(x)} ${"all" === x[5] ? "coins" : "food" === x[5] || "combat" === x[5] ? "combat" : DM_STYLE[x[5]] || dmSkName(x[5])}).`));
      }
    }
    try {
      SFX.play("miss");
    } catch (e) {}
    return { msg: `💨 It fizzles. The ${ITEMS[c].name} is used up; the ${ITEMS[a].name} is saved.${hint}`, bad: 1 };
  }
  const g = fa[1];
  if ((LV.darkmagic || 1) < DM_G[g].lv)
    return { msg: `A ${DM_G[g].n} brew needs Dark Magic ${DM_G[g].lv}. Use a lower tier of ${DM_FAM[r[1]][0]}.` };
  const isNew = !d.known[r[0]];
  (remove(a, n), remove(c, n), add(dmPot(r[0], g), n), (d.known[r[0]] = 1), (d.tried[tk] = 1));
  try {
    gainXP("darkmagic", (isNew ? 100 : 0) + 12 * g * n);
  } catch (e) {}
  try {
    SFX.play(isNew ? "rare" : "coin");
  } catch (e) {}
  return {
    msg: isNew
      ? `✨ <b>Discovered: ${r[3]}!</b> ${dmEffTxt(r, g)}. Added to your Recipe Book.`
      : `Brewed ${n} × ${ITEMS[dmPot(r[0], g)].name}.`,
    good: 1,
    rid: r[0],
  };
}
function dmBest(r) {
  const T = DM_FAM[r[1]][1];
  for (let g = 3; g >= 1; g--) {
    if ((LV.darkmagic || 1) < DM_G[g].lv) continue;
    const id = T[g - 1].filter((x) => ITEMS[x] && have(x) > 0).sort((x, y) => have(y) - have(x))[0];
    if (id) return [id, g];
  }
  return null;
}
const dmCatBest = (c) =>
    DM_CAT[c] ? DM_CAT[c][1].filter((x) => have(x) > 0).sort((x, y) => have(y) - have(x))[0] : have(c) > 0 ? c : null,
  dmCatName = (c) => (DM_CAT[c] ? DM_CAT[c][0] : ITEMS[c]?.name || c);
let DM_PICK = { a: "", c: "", out: "" };
function dmModal() {
  const d = dmS(),
    known = DM_REC.filter((r) => d.known[r[0]]).length,
    pool = Object.keys(S.bank)
      .filter((id) => S.bank[id] > 0 && ITEMS[id] && !ITEMS[id].slot && !ITEMS[id].dmRec && "gear" !== ITEMS[id].cat)
      .sort((x, y) => ITEMS[x].name.localeCompare(ITEMS[y].name)),
    opt = (sel) =>
      '<option value="">— choose —</option>' +
      pool.map((id) => `<option value="${id}" ${sel === id ? "selected" : ""}>${esc(ITEMS[id].name)} (${fmt(have(id))})</option>`).join(""),
    tried = DM_PICK.a && DM_PICK.c ? d.tried[`${dmFamOf(DM_PICK.a)?.[0] || DM_PICK.a}|${dmCatOf(DM_PICK.c)}`] : 0,
    rows = DM_REC.map((r) => {
      if (!d.known[r[0]])
        return `<div class="dm-row unk"><span class="dm-ic">${dmIcon(r)}</span><span class="dm-main"><b>???</b><small>${d.hint[r[0]] ? `Cauldron: ${DM_FAM[r[1]][0]} · Circle: ???` : "??? + ???"}</small></span></div>`;
      const best = dmBest(r),
        cat = dmCatBest(r[2]),
        pots = [3, 2, 1]
          .map((g) =>
            have(dmPot(r[0], g))
              ? `<button class="btn small" data-act="dm-drink" data-id="${dmPot(r[0], g)}">${["", "🧪", "⚗️", "🔮"][g]} ×${fmt(have(dmPot(r[0], g)))} Drink</button>`
              : "",
          )
          .join(""),
        can = best && cat;
      return `<div class="dm-row"><span class="dm-ic">${dmIcon(r)}</span><span class="dm-main"><b>${r[3]}</b><small>${DM_FAM[r[1]][0]} + ${dmCatName(r[2])} · ${dmEffTxt(r, best ? best[1] : 1)}${best ? ` · ${DM_G[best[1]].n} from ${ITEMS[best[0]].name}` : ""}</small><span class="dm-btns">${can ? `<button class="btn small" data-act="dm-make" data-id="${r[0]}" data-n="1">Brew 1</button><button class="btn small" data-act="dm-make" data-id="${r[0]}" data-n="10">Brew 10</button>` : `<small class="muted">${best ? `need ${dmCatName(r[2])}` : `need ${DM_FAM[r[1]][0]}`}</small>`}${pots}</span></span></div>`;
    }).join("");
  openModal(
    `<div class="item-modal dm-m"><h2>🧪 Brewing · Recipe Book <small class="muted">${known}/${DM_REC.length} found</small></h2>\n    <p class="muted small">Cauldron = the ingredient (its tier sets the strength: Lesser, Greater at Dark Magic 30, Grand at 60). Circle = the catalyst. A wrong pair fizzles and uses only the catalyst. Boosts are speed, crew, combat or coins, never XP.</p>\n    <div class="dm-pick"><label>⚗️ Cauldron<select data-dm="a">${opt(DM_PICK.a)}</select></label><label>✨ Circle<select data-dm="c">${opt(DM_PICK.c)}</select></label>\n    <button class="btn" data-act="dm-brew" ${DM_PICK.a && DM_PICK.c ? "" : "disabled"}>Brew${tried ? " (tried before)" : ""}</button></div>\n    ${DM_PICK.out ? `<p class="dm-out">${DM_PICK.out}</p>` : ""}\n    ${dmStrip(() => !0)}\n    <div class="dm-list">${rows}</div></div>`,
  );
}
(document.addEventListener(
  "change",
  (e) => {
    const s = e.target.closest?.("[data-dm]");
    s && ((DM_PICK[s.dataset.dm] = s.value), (DM_PICK.out = ""), dmModal());
  },
  !0,
),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act^="dm-"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act;
      if ("dm-open" === a) return ((DM_PICK.out = ""), dmModal());
      if ("dm-drink" === a) return (dmDrink(b.dataset.id), void (document.querySelector(".dm-m") ? dmModal() : closeModal()));
      if ("dm-brew" === a) {
        const r = dmBrew(DM_PICK.a, DM_PICK.c, 1);
        return (
          (DM_PICK.out = r.msg),
          have(DM_PICK.a) || (DM_PICK.a = ""),
          have(DM_PICK.c) || (DM_PICK.c = ""),
          (UI.force = !0),
          dmModal()
        );
      }
      if ("dm-make" === a) {
        const r = DM_REC.find((x) => x[0] === b.dataset.id),
          best = dmBest(r),
          cat = dmCatBest(r[2]);
        return (best && cat && (DM_PICK.out = dmBrew(best[0], cat, +b.dataset.n || 1).msg), (UI.force = !0), dmModal());
      }
    },
    !0,
  ),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        const it = ITEMS[id],
          box = document.querySelector("#modal .item-modal");
        if (it?.dmRec && box && have(id)) {
          const R = DM_REC.find((x) => x[0] === it.dmRec);
          box.insertAdjacentHTML(
            "beforeend",
            `<p class="small">${dmEffTxt(R, it.dmG)} for ${DM_G[it.dmG].min} min.</p><button class="btn big" data-act="dm-drink" data-id="${id}">Drink</button>`,
          );
        }
      } catch (e) {}
      return r;
    })(openItemModal)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const sk = UI.skill,
          d = dmS(),
          strip = dmStrip((k) => k.endsWith(":" + sk)),
          brew =
            "darkmagic" === sk
              ? `<button class="dm-open" data-act="dm-open">🧪 Brewing · Recipe Book <small>${DM_REC.filter((r) => d.known[r[0]]).length}/${DM_REC.length} found</small></button>`
              : "",
          m = h.match(/<div class="fbar panel"|<div class="rc">/);
        (strip || brew) && m && (h = h.replace(m[0], brew + strip + m[0]));
      } catch (e) {}
      return h;
    })(VIEWS.skill)));
try {
  VIEWS.combat = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const s = dmStrip((k) => DM_CB_KEYS.test(k) || "coins:all" === k);
        return s ? s + h : h;
      } catch (e) {
        return h;
      }
    })(VIEWS.combat);
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".dm-open{display:flex;justify-content:space-between;align-items:center;width:100%;margin:6px 0;padding:10px 12px;border-radius:10px;border:1px solid #9a6bd6;background:linear-gradient(90deg,rgba(154,107,214,.25),rgba(154,107,214,.06));color:#e9dcff;font:inherit;font-weight:700;cursor:pointer}.dm-open small{color:#c7b2ef;font-weight:400}\n.dm-strip{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.dm-chip{display:inline-flex;gap:4px;align-items:center;padding:4px 8px;border-radius:999px;border:1px solid #9a6bd6;background:rgba(154,107,214,.18);font-size:.78rem;color:#efe6ff;animation:chFlash 2.4s ease infinite}.dm-chip small{color:#c7b2ef}\n.dm-m .dm-pick{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:end;margin:8px 0}.dm-m .dm-pick label{display:flex;flex-direction:column;gap:2px;font-size:.78rem}.dm-m .dm-pick select{font:inherit;padding:6px;border-radius:8px;background:#141a26;color:inherit;border:1px solid #39445c;min-width:0}.dm-m .dm-pick .btn{grid-column:1/-1}\n.dm-out{padding:8px;border-radius:8px;background:rgba(255,255,255,.05)}.dm-list{display:flex;flex-direction:column;gap:4px;max-height:46vh;overflow:auto;text-align:left}\n.dm-row{display:grid;grid-template-columns:30px 1fr;gap:6px;padding:6px;border-radius:8px;background:rgba(255,255,255,.04)}.dm-row.unk{opacity:.6}.dm-ic{font-size:1.3rem}.dm-main{display:flex;flex-direction:column;gap:2px;min-width:0}.dm-main small{color:var(--muted)}.dm-btns{display:flex;flex-wrap:wrap;gap:4px;margin-top:2px}"),
    document.head.appendChild(s));
}
//# sourceURL=recipes.js
