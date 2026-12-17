const SKN = {
  ranged: "Archery",
  magic: "Spellcasting",
  health: "Health",
  darkmagic: "Dark Magic",
  spellcraft: "Spellcraft",
  brewing: "Brewing",
  hunter: "Trapping",
  prayer: "Spiritualism",
  fletching: "Woodworking",
};
for (const [k, v] of Object.entries(SKN)) SKILLS[k] && (SKILLS[k].name = v);
const SKN_RULES = [
  [
    /(?<!Dark |Elder |Eternal |\w)Magic\b(?!\w| (?:logs?|Logs?|herbs?|Herbs?|shortbow|Shortbow|longbow|Longbow|cape|Cape|[Tt]ree|[Pp]otion|Plank|plank|star|stall|[Ff]ang|bird|staff|Staff|robe|hat|Imp|imp|seed|sapling|stone|tome|Tome|wing|Wing|pouch|chest|Mushroom|mushroom|Bolt|bolt|Fire|shield|boots|gloves|tiara))/g,
    "Spellcasting",
  ],
  [/(?<!\w)Ranged(?!\w)/g, "Archery"],
  [/(?<!\w)Vitality(?!\w)/g, "Health"],
  [/(?<!\w)Alchemy(?!\w)/g, "Dark Magic"],
  [/(?<!\w)Glyphcrafter(?!\w)/g, "Spellcrafter"],
  [/(?<!\w)Glyphcraft(?!\w)/g, "Spellcraft"],
  [/(?<!\w)Herbalism(?!\w)/g, "Brewing"],
  [
    /(?<!(?:Boss|Treasure|Trophy|Bounty|Demon|Demonic|Dragon|Wyrm|Monster|Head|Headless|Fortune|Big Game|the) |\w)Hunter(?![\w']| ?Kebbit| Den| Helm| Top| Legs| Boots| Gloves)/g,
    "Trapping",
  ],
  [/(?<!\w)Fletching(?!\w)/g, "Woodworking"],
  [/(?<!\w)Fletchers(?!\w)/g, "Woodworkers"],
  [/(?<!\w)Fletcher(?!\w)/g, "Woodworker"],
  [
    /(?<!\w)Prayer(?!\w| (?:potion|Potion|points?|Points?|bonus|book|Book|scroll|Scroll|restore|Restore|drain|cape|Cape|renewal|amulet))/g,
    "Spiritualism",
  ],
];
function sknText(t) {
  return "string" != typeof t || t.length < 4
    ? t
    : t.replace(/(>|^)([^<]+)(?=<|$)|(title=")([^"]*)(")/g, (m, a, txt, ta, tv, tb) => {
        if (void 0 !== txt) {
          let x = txt;
          for (const [re, to] of SKN_RULES) x = x.replace(re, to);
          return a + x;
        }
        let x = tv;
        for (const [re, to] of SKN_RULES) x = x.replace(re, to);
        return ta + x + tb;
      });
}
rebrand = ((o) =>
  function (t) {
    return sknText(o.apply(this, arguments));
  })(rebrand);
for (const k of Object.keys(VIEWS)) {
  const f = VIEWS[k];
  "function" == typeof f &&
    (VIEWS[k] = function () {
      return sknText(f.apply(this, arguments));
    });
}
((openModal = ((o) =>
  function (h, ...r) {
    return o.call(this, sknText(h), ...r);
  })(openModal)),
  (toast = ((o) =>
    function (m, ...r) {
      return o.call(this, sknText(m), ...r);
    })(toast)));
try {
  fanBanner = ((o) =>
    function (...a) {
      return o.apply(
        this,
        a.map((x) => sknText(x)),
      );
    })(fanBanner);
} catch (e) {}
try {
  document.title = sknText(document.title);
} catch (e) {}
{
  const u = (p) => {
      try {
        return artURL(p);
      } catch (e) {
        return p;
      }
    },
    s = document.createElement("style");
  ((s.textContent = `.gi-sk-ranged{background-image:url(${u("art/ui/s_fletching.webp")})!important}.gi-sk-fletching{background-image:url(${u("art/i/rm_bronze_shaft.webp")})!important}`),
    document.head.appendChild(s));
}
SKN_RULES.push(
  [/(?<!\w)Herbalists(?!\w)/g, "Brewers"],
  [/(?<!\w)Herblore(?!\w)/g, "Brewing"],
  [/(?<!\w)Runecrafting(?!\w)/g, "Spellcraft"],
  [/(?<!\w)Hitpoints(?!\w)/g, "Health"],
);
{
  const fix = (root) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    for (; (n = w.nextNode());) {
      const v = n.nodeValue;
      if (!/[A-Z]/.test(v)) continue;
      let x = v;
      for (const [re, to] of SKN_RULES) x = x.replace(re, to);
      x !== v && (n.nodeValue = x);
    }
  };
  let busy = !1;
  const mo = new MutationObserver(() => {
      if (!busy) {
        busy = !0;
        try {
          const m = document.getElementById("modal");
          m && !m.hidden && fix(m);
          const t = document.getElementById("toasts");
          t && fix(t);
        } catch (e) {}
        busy = !1;
      }
    }),
    start = () => {
      const m = document.getElementById("modal");
      m && mo.observe(m, { childList: !0, subtree: !0, characterData: !0 });
      const t = document.getElementById("toasts");
      t && mo.observe(t, { childList: !0, subtree: !0 });
    };
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", start) : start();
}
SKN_RULES.push(
  [/(?<!\w)Clue Scrolls(?!\w)/g, "Riddle Boxes"],
  [/(?<!\w)Clue Scroll(?!\w)/g, "Riddle Box"],
  [/(?<!\w)Caskets(?!\w)/g, "Chests"],
  [/(?<!\w)clue scrolls(?!\w)/g, "riddle boxes"],
  [/(?<!\w)Clue scrolls(?!\w)/g, "Riddle boxes"],
  [/(?<!\w)clue scroll(?!\w)/g, "riddle box"],
  [/(?<!\w)Clue scroll(?!\w)/g, "Riddle box"],
  [/(?<!\w)clues(?!\w)/g, "riddle boxes"],
  [/(?<!\w)Clues(?!\w)/g, "Riddle boxes"],
  [/(?<!\w)clue(?!\w)/g, "riddle box"],
  [/(?<!\w)Clue(?!\w)/g, "Riddle box"],
  [/(?<!\w)reward caskets(?!\w)/g, "reward chests"],
  [/(?<!\w)reward casket(?!\w)/g, "reward chest"],
  [/(?<!\w)caskets(?!\w)/g, "chests"],
  [/(?<!\w)casket(?!\w)/g, "chest"],
  [/(?<!\w)Casket(?!\w)/g, "Chest"],
);
//# sourceURL=skillnames.js
