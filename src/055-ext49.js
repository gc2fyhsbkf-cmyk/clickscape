"use strict";
item("dragonheart", "Dragonheart", 2e6, { cat: "misc", kind: "orb", tint: "#e8401a", rare: !0 });
const WARDS = [];
((STATION_ACTIONS.anvil || []).slice().forEach((t) => {
  const e = Object.keys(t.out || {}).find((t) => /_kiteshield$/.test(t)),
    a = e && ITEMS[e];
  if (!a || a.cosmetic) return;
  const n = e.replace(/_kiteshield$/, ""),
    s = n + "_dfward",
    o = n + "_dbward",
    i = a.name.replace(/ kiteshield$/i, ""),
    r = Math.max(5, Math.round(t.lvl / 4)),
    d = { kind: "dfs", tint: a.tint, dragonward: !0, req: a.req, value: Math.round(0.95 * (a.value || 100) + 50 * r) };
  ((ITEMS[s] = { ...a, ...d, id: s, name: `${i} dragonfire ward`, trim: "#ff7a1a", def: Math.round(1.1 * (a.def || 0) * 10) / 10 }),
    (ITEMS[o] = {
      ...a,
      ...d,
      id: o,
      name: `${i} dragonbane ward`,
      trim: "#ffd040",
      dragonbane: 1.25,
      rare: !0,
      value: d.value + 15e5,
      def: Math.round(1.25 * (a.def || 0) * 10) / 10,
    }));
  for (const t of ["atk", "str", "ratk", "rstr", "matk", "mdmg", "prayer"])
    a[t] && ((ITEMS[s][t] = a[t]), (ITEMS[o][t] = Math.round(1.15 * a[t] * 10) / 10));
  ((ITEM_ORDER[s] = (ITEM_ORDER[e] || 0) + 0.01),
    (ITEM_ORDER[o] = (ITEM_ORDER[e] || 0) + 0.02),
    act3({
      id: "a_dfw_" + n,
      st: "anvil",
      metal: t.metal,
      name: `${i} dragonfire ward`,
      lvl: t.lvl + 3,
      xp: 2.5 * t.xp,
      hp: 2 * t.hp,
      inp: { [e]: 1, dragon_scale_dust: r },
      out: { [s]: 1 },
      icon: s,
    }),
    RECIPES.push({ out: o, inp: { [s]: 1, dragonheart: 1 } }),
    (SOURCES[s] ||= []).push(`Smith: ${i} kiteshield + ${r} dragon scale dust (Smithing ${t.lvl + 3})`),
    (SOURCES[o] ||= []).push(`Combine: ${i} dragonfire ward + Dragonheart`),
    WARDS.push(s, o));
}),
  STATION_ACTIONS.anvil.sort((t, e) => t.lvl - e.lvl));
for (const t of MONSTERS)
  if (t.dragon || /dragon|wyrm|drake|vorkath/.test(t.id)) {
    const e = t.boss ? 1 / 120 : t.lvl >= 200 ? 1 / 600 : 5e-4;
    (t.drops.push(["dragonheart", e, 1, 1]), (SOURCES.dragonheart ||= []).push(`Drop: ${t.name} (1/${Math.round(1 / e)})`));
  }
((ITEMS.dragonfire_shield.kind = "dfs"),
  (ITEMS.dragonfire_shield.trim = "#ff7a1a"),
  (ITEMS.anti_dragon_shield.kind = "dfs"),
  (weaponVs = ((t) =>
    function (e) {
      const a = ITEMS[S.equip?.shield];
      return t(e) * (a?.dragonbane && e?.dragon ? a.dragonbane : 1);
    })(weaponVs)),
  (itemDesc = ((t) =>
    function (e) {
      let a = t(e);
      return (
        e.dragonbane && (a += `<br>🐉 +${Math.round(100 * (e.dragonbane - 1))}% damage against dragons`),
        "dragonheart" === e.id && (a += "<br>Combine with any dragonfire ward to make a Dragonbane ward."),
        a
      );
    })(itemDesc)),
  GE_SET.add("dragonheart"));
let USES = null;
function buildUses() {
  const t = {},
    put = (e, a) => {
      ITEMS[e] && ((t[e] ||= []), t[e].some((t) => t.t === a.t) || t[e].push(a));
    };
  for (const t of Object.values(ACTIONS)) {
    if (!t.inp || !STATIONS[t.st]) continue;
    const e = STATIONS[t.st].skill;
    for (const a in t.inp)
      put(a, {
        t: `${STATIONS[t.st].name}: ${t.name}`,
        s: `${SKILLS[e]?.name || ""} ${t.lvl} · needs ${t.inp[a]}`,
        sk: e,
        st: t.st,
        lvl: t.lvl,
        out: Object.keys(t.out || {})[0],
      });
  }
  (RECIPES.forEach((t) =>
    Object.keys(t.inp).forEach((e) =>
      put(e, {
        t: `Combine into ${ITEMS[t.out]?.name}`,
        s: Object.keys(t.inp)
          .filter((t) => t !== e)
          .map((t) => ITEMS[t]?.name)
          .join(" + ")
          ? `with ${Object.keys(t.inp)
              .filter((t) => t !== e)
              .map((t) => ITEMS[t]?.name)
              .join(" + ")}`
          : "",
        out: t.out,
        comb: !0,
      }),
    ),
  ),
    (CROPS || []).forEach((t) => {
      const e = t.id + "_seed";
      ITEMS[e] && put(e, { t: `Plant: ${t.name}`, s: `Farming ${t.lvl}`, farm: !0, out: t.cropItem || t.id });
    }),
    (UPGRADES || []).forEach((t) =>
      Object.keys(t.items || {}).forEach((e) => put(e, { t: `Upgrade: ${t.name}`, s: `needs ${t.items[e]}`, upg: !0 })),
    ),
    "undefined" != typeof SHIP &&
      SHIP.forEach(([, t, , e]) =>
        Object.keys(e || {}).forEach((e) => put(e, { t: `Ship upgrade: ${t.replace(/^\S+\s/, "")}`, s: "Sailing", sk: "sailing" })),
      ),
    "undefined" != typeof VOY &&
      Object.entries(VOY).forEach(
        ([t, [, e]]) =>
          ACTIONS[t] &&
          !ACTIONS[t].retired &&
          Object.keys(e || {}).forEach((e) =>
            put(e, { t: `Voyage supplies: ${ACTIONS[t]?.name}`, s: `Sailing ${ACTIONS[t]?.lvl}`, sk: "sailing" }),
          ),
      ));
  for (const e in t) {
    const a = t[e].filter((t) => / Demonic Guard$/.test(t.t));
    if (a.length > 2) {
      const n = a.map((t) => t.lvl);
      ((t[e] = t[e].filter((t) => !a.includes(t))),
        t[e].push({
          t: "Anvil: Demonic Guards (any metal)",
          s: `Smithing ${Math.min(...n)}–${Math.max(...n)} · a kiteshield + a Demonic Skull`,
          sk: "smithing",
          st: "anvil",
          lvl: Math.min(...n),
          out: a[0].out,
        }));
    }
    t[e].sort((t, e) => (t.lvl || 0) - (e.lvl || 0));
  }
  return t;
}
function usedFor(t) {
  USES ||= buildUses();
  const e = ITEMS[t],
    a = [...(USES[t] || [])];
  (e?.heal && a.unshift({ t: `Food: heals ${hpD(e.heal)} HP`, s: "Pick it as auto-eat food in Combat" }),
    e?.potion && a.unshift({ t: "Drink it for a boost", s: "Or pick it as an auto-drink potion in Combat" }),
    e?.dragonward &&
      a.unshift(
        "function" == typeof fireShieldUse
          ? fireShieldUse(e)
          : { t: "🔥 Blocks dragonfire when worn", s: "Equip in the shield slot to fight dragons safely" },
      ));
  const n = S.tribute?.items?.find(([e]) => e === t);
  n && a.unshift({ t: `Ascension tribute: ${fmt(n[1])} needed`, s: "Hand it in at the Ascension altar" });
  for (const e of "undefined" != typeof FACTIONS ? FACTIONS : []) {
    const n = S.lifetime.contracts?.[e.id],
      s = n?.items.find(([e, a, n]) => e === t && n < a);
    s && a.unshift({ t: `Contract: ${e.name}`, s: `${fmt(s[1] - s[2])} still wanted`, con: !0 });
  }
  return a;
}
((openItemModal = ((t) =>
  function (e, a) {
    t(e, a);
    const n = $("#modal .item-modal");
    if (!n) return;
    const s = usedFor(e),
      o = s.length > 6,
      i = s
        .slice(0, UI.usesAll ? 99 : 6)
        .map(
          (t) =>
            `<div class="use-row" ${t.st ? `data-act="quick-st" data-sk="${t.sk}" data-st="${t.st}"` : t.con ? 'data-act="hub" data-id="contracts"' : t.farm ? 'data-act="skill" data-id="farming"' : "sailing" === t.sk ? 'data-act="skill" data-id="sailing"' : ""}>${t.out && ITEMS[t.out] ? itemIcon(t.out) : '<span class="emo">➜</span>'}<div><b>${t.t}</b>${t.s ? `<small>${t.s}</small>` : ""}</div>${t.st || t.con || t.farm || t.sk ? "<i>›</i>" : ""}</div>`,
        )
        .join(""),
      r =
        "<h3>What it's used for</h3>" +
        (s.length
          ? `<div class="uses">${i}${o && !UI.usesAll ? `<button class="btn small" data-act="uses-all" data-id="${e}">Show all ${s.length}</button>` : ""}</div>`
          : `<p class="small muted">${ITEMS[e]?.slot ? "Wear it." : "Nothing uses this. It's for selling (or collecting)."}</p>`),
      d = n.querySelector("h3");
    d && /Where to get/.test(d.textContent) ? d.insertAdjacentHTML("beforebegin", r) : n.insertAdjacentHTML("beforeend", r);
  })(openItemModal)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      e &&
        ("uses-all" === e.dataset.act &&
          (t.stopImmediatePropagation(), (UI.usesAll = !0), closeModal(), openItemModal(e.dataset.id), (UI.usesAll = !1)),
        e.closest(".use-row") && $("#modal") && !$("#modal").hidden && setTimeout(() => closeModal(), 0));
    },
    !0,
  ),
  (SHAPES.dfs = (t) =>
    `<path d="M16 2.5 L27.5 6.5 C 27.5 17, 23.5 24.5, 16 30.5 C 8.5 24.5, 4.5 17, 4.5 6.5 Z" fill="${t}" ${K}/>\n  <path d="M16 5 L25 8.2 C 25 16.5, 21.6 22.6, 16 27.6 C 10.4 22.6, 7 16.5, 7 8.2 Z" fill="${shade(t, -0.35)}"/>\n  <path d="M10 11 Q13 8 16 10 Q19 8 22 11 L20.5 13 Q23 15 21 19 Q18.5 17.5 16 21 Q13.5 17.5 11 19 Q9 15 11.5 13 Z" fill="#e8501a" stroke="#000" stroke-width=".9" stroke-linejoin="round"/>\n  <path d="M13.5 13.2 L14.6 14 M18.5 13.2 L17.4 14" stroke="#ffe08a" stroke-width="1.3" stroke-linecap="round"/>\n  <path d="M11 8.5 L9.5 5.8 M21 8.5 L22.5 5.8" stroke="#3a1a0a" stroke-width="1.4" stroke-linecap="round"/>`));
for (const t of [...WARDS, "dragonfire_shield", "anti_dragon_shield"]) delete _iconCache[t];
function boot49() {
  (boot48(), (USES = null), (UI.force = !0), render());
}
//# sourceURL=ext49.js
