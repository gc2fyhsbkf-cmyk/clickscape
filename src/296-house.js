const HR_ROOMS = [
    {
      id: "gather",
      icon: "🧭",
      name: "Map Room",
      what: "gathering",
      sk: ["mining", "woodcutting", "fishing", "hunter", "thieving", "farming", "archaeology", "sailing", "rooftop"],
    },
    {
      id: "make",
      icon: "📜",
      name: "Study",
      what: "making",
      sk: ["smithing", "brewing", "cooking", "crafting", "darkmagic", "fletching", "spellcraft", "construction", "prayer"],
    },
    {
      id: "combat",
      icon: "🥋",
      name: "Training Hall",
      what: "combat",
      sk: ["attack", "strength", "defence", "health", "ranged", "magic", "bosshunter"],
    },
  ],
  HR_MAX = 20,
  HR_STEP = 0.05,
  hrCost = (n) => 1e3 * (n + 1),
  HRMS = () => (S.hrooms ||= {}),
  HR_OF = {};
for (const r of HR_ROOMS) for (const s of r.sk) HR_OF[s] = r.id;
const hrMult = (sk) => 1 + 0.05 * (HRMS()[HR_OF[sk]] || 0);
function hrHTML() {
  const H = HRMS();
  return `<div class="panel"><h3>🏠 Your house</h3><p class="muted small">Each room level: +5% XP for its skills. Rooms stay through Ascension.</p><div class="list">${HR_ROOMS.map(
    (r) => {
      const n = H[r.id] || 0,
        mx = n >= 20,
        c = hrCost(n);
      return `<div class="upg ${n ? "got" : ""}"><div class="upg-icon">${r.icon}</div><div class="upg-main"><b>${r.name} ${n}/20</b><small>+${Math.round(5 * n)}% ${r.what} XP${mx ? "" : ` → +${Math.round(5 * (n + 1))}%`}</small></div>${mx ? '<span class="y">MAX</span>' : `<button class="btn" data-act="hr-buy" data-id="${r.id}" ${S.coins >= c ? "" : "disabled"}>🪙${fmt(c)}</button>`}</div>`;
    },
  ).join("")}</div></div>`;
}
gainXP = ((o) =>
  function (sk, amt) {
    return (amt > 0 && HR_OF[sk] && (amt *= hrMult(sk)), o.call(this, sk, amt, ...[].slice.call(arguments, 2)));
  })(gainXP);
try {
  UP_TABS.splice(
    UP_TABS.findIndex((t) => "obs" === t[0]),
    0,
    ["house", "House"],
  );
} catch (e) {}
((VIEWS.upgrades = ((o) =>
  function () {
    if ("house" !== UI.upTab) return o.apply(this, arguments);
    let h;
    UI.upTab = "obs";
    try {
      h = String(o.apply(this, arguments));
    } finally {
      UI.upTab = "house";
    }
    const m = h.match(/^[\s\S]*?<div class="up-head">[\s\S]*?<\/div><\/div>/);
    return (
      (m ? m[0] : "")
        .replace(/class="on" (data-act="up-tab" data-id="obs")/, 'class="" $1')
        .replace(/class="[^"]*" (data-act="up-tab" data-id="house")/, 'class="on" $1') + hrHTML()
    );
  })(VIEWS.upgrades)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="hr-buy"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const r = HR_ROOMS.find((x) => x.id === b.dataset.id),
        H = HRMS(),
        n = H[r.id] || 0,
        c = hrCost(n);
      n >= 20 ||
        S.coins < c ||
        ((S.coins -= c),
        (H[r.id] = n + 1),
        toast(`${r.icon} ${r.name} level ${n + 1}: +${Math.round(5 * (n + 1))}% ${r.what} XP`, "rare"),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (fieldHTML = ((o) =>
    function (st) {
      const h = o.apply(this, arguments);
      if ("range" !== st) return h;
      try {
        const a = ACTIONS[S.target?.range];
        if (!a?.burn) return h;
        const c = burnChance(a),
          lab = c > 0 ? `🔥 ${Math.round(100 * c)}% burn · safe at ${a.burn - (has("gauntlets") ? 10 : 0)}` : "✅ never burns";
        return h.replace(/(<span class="fn-lab"><b>[^<]*<\/b><small>[^<]*)(<\/small>)/, `$1 · ${lab}$2`);
      } catch (e) {
        return h;
      }
    })(fieldHTML)));
//# sourceURL=house.js
