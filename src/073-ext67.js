"use strict";
function fmtRange(t, a) {
  return t === a ? fmt(t) : `${fmt(t)}–${fmt(a)}`;
}
const LV_STR = () => SKILL_ORDER.map((t) => LV[t]).join(",");
((viewSig = ((t) =>
  function () {
    const a = t();
    if ("skill" !== UI.view && "combat" !== UI.view) return a;
    const n = LV_STR();
    if (!a.startsWith(n)) return a;
    let e;
    if ("skill" === UI.view) {
      const t = UI.skill,
        a = "function" == typeof nextUnlock ? nextUnlock(t) : null;
      e = `${t}:${a ? a.lvl : "max"}:${prest(t)}`;
    } else e = `c${combatLevel()}:${LV.bosshunter}:${Math.floor(LV.prayer / 5)}`;
    return e + a.slice(n.length);
  })(viewSig)),
  (function () {
    const t = IMP_LOOT,
      set = (a, n, e, s) => {
        const o = t[a]?.find((t) => t[0] === n);
        o && ((o[1] = e), (o[2] = s));
      };
    (set("crystal", "coins", 4e3, 15e3), set("dragon", "coins", 2e3, 7e3), set("ninja", "coins", 600, 3e3));
    for (const a of ["crystal", "dragon"])
      for (const n of t[a] || [])
        /^scroll_/.test(n[0]) && ((n[1] = Math.max(1, Math.round(n[1] / 2))), (n[2] = Math.max(2, Math.round(n[2] / 2))));
  })());
const nm = (t) => ITEMS[t]?.name || t,
  ic = (t) => (ITEMS[t] ? itemIcon(t) : '<span class="emo">❔</span>'),
  oneIn = (t) => (t >= 1 ? "always" : `1 in ${fmt(Math.max(1, Math.round(1 / t)))}`);
function blurb(t) {
  const a = ITEMS[t];
  if (!a) return "";
  if (a.heal) return `heals ${hpD(a.heal)}`;
  if (a.potion) return "combat potion";
  if ("tool" === a.cat && a.mult) return `${a.slot} · power ×${a.mult}`;
  if (a.slot) {
    const t = [
      ["atk", "atk"],
      ["str", "str"],
      ["def", "def"],
      ["ratk", "rng"],
      ["matk", "mag"],
    ]
      .filter(([t]) => a[t] > 0)
      .map(([t, n]) => `+${fmt(a[t])} ${n}`)
      .join(" ");
    return `${a.slot}${t ? " · " + t : ""}`;
  }
  return a.open ? "open it for loot" : `worth 🪙${fmt(a.value || 0)}`;
}
const itemLine = (t, a, n) =>
  `<button class="ai-row" data-act="info" data-id="${t}">${ic(t)}<span><b>${a ? a + " × " : ""}${nm(t)}</b><small>${[blurb(t), n].filter(Boolean).join(" · ")}</small></span>${have(t) ? `<em>own ${fmt(have(t))}</em>` : ""}</button>`;
function lootRows(t) {
  const a = [];
  if (t.thieve) {
    const n = t.thieve;
    n.coins &&
      a.push(
        `<div class="ai-row plain"><span class="emo">🪙</span><span><b>${fmtRange(n.coins[0], n.coins[1])} coins</b><small>every success</small></span></div>`,
      );
    for (const [t, e, s, o] of n.loot || [])
      "seedtable" !== t && "gemtable" !== t
        ? a.push(itemLine(t, s === o ? s : `${s}–${o}`, oneIn(e >= 1 ? 1 : e * (M.luck || 1))))
        : a.push(
            `<div class="ai-row plain"><span class="emo">${"seedtable" === t ? "🌱" : "💎"}</span><span><b>A random ${"seedtable" === t ? "seed" : "gem"}</b><small>${oneIn(e * (M.luck || 1))}</small></span></div>`,
          );
    (a.push(
      `<div class="ai-row plain"><span class="emo">🦹</span><span><b>Rogue outfit piece</b><small>1 in ${fmt(Math.round(700 / (M.luck || 1)))} successes</small></span></div>`,
    ),
      n.clue && a.push(itemLine("clue_" + n.clue[0], 0, oneIn(n.clue[1] * (M.luck || 1)))));
  }
  const n = Object.keys(t.out || {})
    .map((t) => /^([a-z]+)_nestling_jar$/.exec(t))
    .find(Boolean);
  if (n && IMP_LOOT[n[1]]) {
    const t = IMP_LOOT[n[1]];
    a.push('<p class="small muted">Each jar you open gives one of these:</p>');
    for (const [n, e, s, o] of t)
      a.push(
        "coins" === n
          ? `<div class="ai-row plain"><span class="emo">🪙</span><span><b>${fmtRange(e, s)} coins</b><small>${oneIn((o || 1) / t.length)}</small></span></div>`
          : itemLine(n, e === s ? e : `${e}–${s}`, oneIn((o || 1) / t.length)),
      );
  }
  if (t.crateDef && CRATES[t.crateDef[0]]) {
    const n = CRATES[t.crateDef[0]];
    a.push(
      `<p class="small muted">Your own taps: ${oneIn(t.crateDef[1] * (M.luck || 1))} per action earns a ${nm(t.crateDef[0])}, which holds two of:</p>`,
    );
    for (const [t, e, s] of n.loot)
      s > 0 &&
        a.push(
          "coins" === t
            ? `<div class="ai-row plain"><span class="emo">🪙</span><span><b>${fmtRange(e, s)} coins</b></span></div>`
            : itemLine(t, e === s ? e : `${e}–${s}`),
        );
    n.outfit &&
      a.push(
        `<div class="ai-row plain"><span class="emo">👷</span><span><b>${OUTFITS[n.outfit]?.[2] || ""} outfit piece</b><small>very rare</small></span></div>`,
      );
  }
  return a.join("");
}
function actInfo(t) {
  const a = ACTIONS[t];
  if (!a) return;
  const n = a.st,
    e = STATIONS[n],
    s = e?.skill,
    o = M.rate[n] > 0 ? ((M.rate[n] * frenzy()) / a.hp) * 60 : 0,
    i = Object.entries(a.inp || {}),
    l = Object.entries(a.out || {}),
    c = BONUS_DROPS[n],
    r = Object.entries(PETS).filter(([, t]) => t.st === n && t.chance),
    p = lootRows(a);
  openModal(
    `<div class="item-modal act-info"><h2>${ic(a.icon)} ${a.name}</h2>\n    <p class="small muted">${SKILLS[s]?.icon || ""} ${SKILLS[s]?.name || ""} level ${a.lvl} · ${fmtD(a.xp)} XP each · effort ${fmt(a.hp)}${o ? ` · your workers: ~${fmt(o)}/min` : ""}${a.thieve ? ` · ${Math.round(100 * thieveChance(a))}% success` : ""}${a.burn ? " · stops burning at level " + (a.burn - (has("gauntlets") ? 10 : 0)) : ""}</p>\n    ${i.length ? `<h3>Needs (each)</h3><div class="ai-list">${i.map(([t, a]) => itemLine(t, a, have(t) < a ? '<span class="r">not enough</span>' : "")).join("")}</div>` : ""}\n    ${l.length && !a.thieve ? `<h3>${a.inp ? "Makes" : "Gathers"}</h3><div class="ai-list">${l.map(([t, a]) => itemLine(t, a)).join("")}</div>` : ""}\n    ${p ? `<h3>${a.thieve ? "Loot" : "Inside"}</h3><div class="ai-list">${p}</div>` : ""}\n    ${c || r.length ? `<h3>Also at the ${e.name}</h3><div class="ai-list">${c ? c.table.map(([t]) => itemLine(t, 0, `rare find (${oneIn(c.chance * (M.luck || 1))} per action)`)).join("") : ""}${r.map(([, t]) => `<div class="ai-row plain"><span class="emo">${t.icon}</span><span><b>${t.name}</b><small>pet · ${oneIn(t.chance * (M.luck || 1))} · ${t.desc}</small></span></div>`).join("")}</div>` : ""}\n    <p class="tiny muted">Tap any item for what it's used for.</p>\n    <div class="row-btns"><button class="btn big" data-act="target" data-st="${n}" data-id="${t}">Work on this</button><button class="btn" data-act="close">Close</button></div></div>`,
  );
}
function boot67() {
  (boot66(), (UI.force = !0), render());
}
((viewSkill = ((t) =>
  function () {
    return t().replace(
      /(<button class="act-row[^"]*" data-act="target" data-st="([a-z_]+)" data-id="([a-z0-9_]+)">)([\s\S]*?)(<\/button>)/g,
      (t, a, n, e, s, o) => {
        const i = ACTIONS[e];
        if (!i) return t;
        let l = "";
        if (i.thieve) {
          const t = (i.thieve.loot || [])
            .map((t) => t[0])
            .filter((t) => ITEMS[t])
            .slice(0, 6);
          t.length && (l = `<span class="ar-loot">Loot: ${t.map(ic).join("")}${i.thieve.coins ? " 🪙" : ""}</span>`);
        }
        const c = Object.keys(i.out || {})
          .map((t) => /^([a-z]+)_nestling_jar$/.exec(t))
          .find(Boolean);
        (c &&
          IMP_LOOT[c[1]] &&
          (l = `<span class="ar-loot">Jar holds: 🪙 ${IMP_LOOT[c[1]]
            .filter((t) => "coins" !== t[0] && ITEMS[t[0]])
            .slice(0, 5)
            .map((t) => ic(t[0]))
            .join("")}</span>`),
          i.crateDef &&
            CRATES[i.crateDef[0]] &&
            (l = `<span class="ar-loot">Taps earn: ${ic(i.crateDef[0])} ${CRATES[i.crateDef[0]].loot
              .filter((t) => "coins" !== t[0] && ITEMS[t[0]] && t[2] > 0)
              .slice(0, 4)
              .map((t) => ic(t[0]))
              .join("")}</span>`));
        const r = l ? s.replace(/(<\/span>)(\s*)(<span class="ar-have">|$)/, `${l}$1$2$3`) : s;
        return `${a}${r.includes("ar-loot") || !l ? r : r + l}<span class="ar-info" data-act="actinfo" data-id="${e}" role="button" aria-label="Details">ⓘ</span>${o}`;
      },
    );
  })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest('[data-act="actinfo"]');
      a && (t.stopImmediatePropagation(), t.preventDefault(), actInfo(a.dataset.id));
    },
    !0,
  ),
  document.addEventListener(
    "click",
    (t) => {
      t.target.closest('.act-info [data-act="target"]') && setTimeout(() => closeModal(), 0);
    },
    !0,
  ));
//# sourceURL=ext67.js
