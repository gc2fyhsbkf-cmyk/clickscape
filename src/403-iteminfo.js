"use strict";
// v14.63 · item pages: "Used for" and "Where to get it" tell the truth.
// - Used for: no retired recipes; slaying oils and warding lacquers say they're used in Combat.
// - Where to get it: no cut bosses; tiered-monster parts, bird-house birds and caravan items behind reputation are listed;
//   stale text about removed systems is dropped.
// - The whole item page goes through the rename rules (it was skipping them: "Fletching bench", "Prayer Brooch").
// - Broken inputs fixed: Ascended Elixir used Overdrive (gone with the draughts), now Healing Salve; the Runed Staff used
//   the old Basic Staff, now the Woodworking Bronze Staff; Starbloom seeds are back in the Herbal caravan stock.
const II_DEAD = /Battle draught|^Burn:|Stoking|Crypt chest|Supply Run|\bDelve\b|\bFleet\b|Portal Siege|Fight Caves?|\bInferno\b(?! scroll)|Sunken Citadel|Crimson Theatre|Tombs of the Sun|Echo raid|Divine War|Guild invest|Corrupted Trial|Crystal Trial|Horde Assault/i;
try {
  for (const id of Object.keys(SOURCES || {})) {
    const L = SOURCES[id];
    Array.isArray(L) && (SOURCES[id] = L.filter((s) => !II_DEAD.test(String(s))));
  }
} catch (e) {}
// broken inputs
try {
  const a = ACTIONS.h_ascended_elixir;
  a?.inp?.overload && ITEMS.healing_salve && (delete a.inp.overload, (a.inp.healing_salve = 1));
  const r = ACTIONS.gl_runed_staff;
  r?.inp?.gstaff_1 && ITEMS.rm_bronze_mstaff && (delete r.inp.gstaff_1, (r.inp = { rm_bronze_mstaff: 1, ...r.inp }));
  SHOP.seeds && ITEMS.starbloom_seed && !SHOP.seeds.some((x) => x.id === "starbloom_seed") && SHOP.seeds.push({ id: "starbloom_seed", price: 2e5 });
  ITEMS.fish_oil && (ITEMS.fish_oil.desc = ITEMS.fish_oil.blurb = "Rendered while fishing (1 in 2 catches, you keep the fish). Brewing uses it in every slaying oil and in Searing Pitch.");
} catch (e) {
  console.warn("iteminfo inputs", e);
}
// oils and lacquers are applied in Combat, not drunk: use their own description as the blurb
try {
  for (const id of Object.keys(typeof OIL !== "undefined" ? OIL : {})) ITEMS[id] && ITEMS[id].desc && (ITEMS[id].blurb = ITEMS[id].desc);
} catch (e) {}
// Used for: drop retired recipes
buildUses = ((o) =>
  function () {
    const t = o.apply(this, arguments);
    try {
      const ok = {};
      for (const a of Object.values(ACTIONS)) {
        if (!a || a.retired || !a.inp || !STATIONS[a.st]) continue;
        const k = `${STATIONS[a.st].name}: ${a.name}`;
        for (const i in a.inp) (ok[i] ||= new Set()).add(k);
      }
      for (const id in t) t[id] = t[id].filter((u) => !u.st || ok[id]?.has(u.t));
    } catch (e) {}
    return t;
  })(buildUses);
USES = null;
ipExtraUses = ((o) =>
  function (id) {
    const R = o.apply(this, arguments);
    try {
      const c = typeof OIL !== "undefined" && OIL[id];
      if (c) {
        const vs = MTYPES[c.vs]?.[1] || c.vs;
        R.unshift(
          ipRow(
            c.kind === "oil" ? "🗡️" : "🛡️",
            c.kind === "oil" ? `Coat your weapon against ${vs} monsters` : `Coat your armour against ${vs} monsters`,
            `Apply it in Combat · lasts ${c.kills} kills`,
            'data-nav="combat"',
          ),
        );
      }
      // items used by systems that aren't plain recipes
      const jw = (s) => R.push(ipRow("💍", s, "Crafting → Jewellery", 'data-act="jw-box"'));
      typeof JW_G !== "undefined" && JW_G.some((g) => g[2] === id) && jw("Jewellery: cut into gems for rings and amulets");
      typeof JW_BANDS !== "undefined" && JW_BANDS.some((b) => b[0] === id) && jw("Jewellery: the band a gem is set into");
      /^ench_scroll_\d$/.test(id) && jw("Jewellery: enchants rings and amulets of its gem");
      /^jbox_\d$/.test(id) && jw("Jewellery box: holds your jewellery");
      /^bird_house_\d$/.test(id) && R.push(ipRow('<i class="gi gi-sk-hunter"></i>', "Hang it in a bird house spot", "Trapping · bait it with seeds, then collect", 'data-act="bh-open"'));
      ITEMS[id]?.nest && R.push(ipRow("🪺", "Search it for loot", "Trapping → Bird houses", 'data-act="bh-open"'));
    } catch (e) {}
    return R;
  })(ipExtraUses);
// Where to get it
function iiRepNeed(town, id) {
  try {
    cvStock(town);
    const all = CV_STOCK[town] || [],
      i = all.findIndex((x) => x.id === id);
    if (i < 0) return null;
    for (let rl = 0; rl < CV_REP_SHOW.length; rl++) if (Math.max(1, Math.ceil(all.length * CV_REP_SHOW[rl])) > i) return rl;
  } catch (e) {}
  return null;
}
ipSources = ((o) =>
  function (id) {
    let r = o.apply(this, arguments) || [];
    try {
      const cutN = [...CUT_MON].map((k) => MONSTERS.find((m) => m.id === k)?.name).filter(Boolean);
      r = r.filter((h) => {
        const m = /data-act="mon-goto" data-id="([^"]+)"/.exec(h);
        return !(m && (CUT_MON.has(m[1]) || CUT_MON.has(m[1].replace(/^echo_/, "")))) && !cutN.some((n) => h.includes(n));
      });
      const part = Object.entries(typeof OIL_PART !== "undefined" ? OIL_PART : {}).find(([, p]) => p[0] === id);
      if (part) {
        const vs = MTYPES[part[0]]?.[1] || part[0];
        r.unshift(ipRow("⚔️", `Tiered ${vs} monsters (✴️1 and up)`, "1 in 10 kills, bosses 1 in 3 · more per kill on higher tiers", 'data-nav="combat"'));
      }
      "raw_bird" === id && r.unshift(ipRow('<i class="gi gi-sk-hunter"></i>', "Bird houses", "Trapping · hang a house, bait it, collect", 'data-act="bh-open"'));
      // caravan stock that the town only shows at a higher reputation
      if (typeof CV_TOWNS !== "undefined") {
        const vis = CV_TOWNS.some((t) => cvStock(t.id).some((x) => x.id === id));
        if (!vis)
          for (const t of CV_TOWNS) {
            const rl = iiRepNeed(t.id, id);
            if (rl != null && rl > 0) {
              r.push(ipRow("🐪", `Order from ${t.name}`, `once your reputation there reaches level ${rl}`, 'data-nav="caravan"'));
              break;
            }
          }
      }
    } catch (e) {}
    return r;
  })(ipSources);
// rename rules on the item page itself
openItemModal = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const b = document.querySelector("#modal .item-modal");
      if (b) {
        // cut bosses can still be listed by the boss guide rows and the old source text
        const cutN = [...CUT_MON].map((k) => MONSTERS.find((m) => m.id === k)?.name).filter(Boolean);
        b.querySelectorAll(".ip-src > *").forEach((e) => cutN.some((n) => e.textContent.includes(n)) && e.remove());
        const src = b.querySelector(".ip-src");
        src && !src.children.length && (src.innerHTML = '<small class="muted">Not made or dropped anywhere right now.</small>');
        b.innerHTML = sknText(b.innerHTML).replace(/\bPrayer points\b/g, "Spirit points");
      }
    } catch (e) {}
    return r;
  })(openItemModal);
//# sourceURL=iteminfo.js
