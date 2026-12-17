"use strict";
const dropOf = (e, t) => MONSTER_BY_ID[e]?.drops?.find((e) => e[0] === t);
!(function () {
  ITEMS.burrower_skin && (ITEMS.burrower_skin.value = 3e3);
  const e = dropOf("basilisk", "basilisk_jaw");
  e && (e[1] = 1 / 3e3);
  const t = dropOf("lizardman_shaman", "dragon_warhammer");
  t && (t[1] = 4e-4);
  const r = dropOf("ripper_demon", "dragon_claws");
  r && (r[1] = 1 / 1500);
  for (const e of MONSTERS)
    if (!e.boss && "badlands" === e.area && e.drops?.some((e) => "ancient_relic" === e[0])) {
      const t = e.lvl < 50 ? 0.1 : e.lvl < 100 ? 0.4 : 0.5;
      for (const r of e.drops) (ITEMS[r[0]]?.value || 0) >= 5e5 && r[1] < 1 && (r[1] *= t);
    }
  const TIER = (e) => (e < 45 ? ["steel", "bluesteel"] : e < 80 ? ["bluesteel", "ancientmetal"] : ["ancientmetal", "volcanic"]),
    n = ["scimitar", "dagger"],
    o = ["full_helm", "platelegs", "kiteshield", "platebody"];
  let a = 0;
  for (const e of MONSTERS) {
    if (e.boss || e.raid || "badlands" === e.area || e.season || e.lvl < 20 || e.lvl > 110 || !(e.drops || []).length) continue;
    if (
      e.drops.some((e) => {
        const t = ITEMS[e[0]];
        return t?.slot && "tool" !== t.cat && !t.cosmetic;
      })
    )
      continue;
    const [t, r] = TIER(e.lvl),
      s = `${t}_${n[a % 2]}`,
      i = `${r}_${o[a % 4]}`;
    (a++,
      ITEMS[s] && (e.drops.push([s, 1 / 64, 1, 1]), (SOURCES[s] ||= []).push(`${e.name} (1/64)`)),
      ITEMS[i] && (e.drops.push([i, 1 / 150, 1, 1]), (SOURCES[i] ||= []).push(`${e.name} (1/150)`)));
  }
})();
const FAN_LEVELS = [
    ["notable", "Notable drops"],
    ["all", "Every rare drop"],
    ["10m", "Worth 10M+"],
    ["100m", "Worth 100M+"],
  ],
  fanMin = () => S.settings.fanMin || "notable";
function dropChance(e) {
  const t = FAN_MON;
  if (!t) return null;
  const r = (t.drops || []).filter((t) => t[0] === e);
  return r.length ? Math.min(...r.map((e) => e[1])) : null;
}
function broadcastWorthy(e) {
  const t = ITEMS[e];
  if (!t) return !1;
  const r = t.value || 0,
    n = dropChance(e),
    o = fanMin();
  if ("all" === o) return !0;
  if ("10m" === o) return r >= 1e7;
  if ("100m" === o) return r >= 1e8;
  if (r >= 1e6) return !0;
  return (
    !(
      !(("undefined" != typeof DROP_ONLY && DROP_ONLY.has(e)) || t.cosmetic || t.outfit || /^pet:/.test(e)) || !(null === n || n <= 0.004)
    ) ||
    (null !== n && n <= 0.001 && r >= 1e4)
  );
}
((dropTier = ((e) =>
  function (t, r) {
    const n = e(t, r);
    return n && broadcastWorthy(t) ? n : null;
  })(dropTier)),
  (viewSettings = ((e) =>
    function () {
      const t = fanMin();
      return e().replace(
        /(<b>✨ Rare drop fanfare<\/b>[\s\S]*?<\/div>)(<\/div>)/,
        `$1<small class="muted">Celebrate:</small><div class="chips">${FAN_LEVELS.map(([e, r]) => `<button class="chip ${t === e ? "on" : ""}" data-act="fanmin" data-id="${e}">${r}</button>`).join("")}</div><small class="muted">"Notable" = drops worth 1M+, rare drop-only gear and looks (1 in 250 or rarer), and anything 1 in 1,000 or rarer. Other rare drops show as a normal message.</small>$2`,
      );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)),
  (viewSig = ((e) =>
    function () {
      return "settings" === UI.view ? e() + fanMin() : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="fanmin"]');
      t && (e.stopImmediatePropagation(), (S.settings.fanMin = t.dataset.id), (UI.force = !0), render());
    },
    !0,
  ));
const GM = [
    [25, 2e3],
    [120, 6e4],
    [300, 15e5],
    [600, 3e7],
    [1e3, 6e8],
  ],
  OLD_UPG = new Set(UPGRADES.filter((e) => /^[a-z]+_(tap|crew)\d$/.test(e.id) && ["tap", "crew"].includes(e.eff?.type)).map((e) => e.id));
for (let e = UPGRADES.length - 1; e >= 0; e--) OLD_UPG.has(UPGRADES[e].id) && UPGRADES.splice(e, 1);
function convertOldUpgrades() {
  if (!S?.upgrades) return;
  const e = new Set();
  let t = !1;
  for (const r of Object.keys(S.upgrades)) OLD_UPG.has(r) && ((t = !0), e.add(+r.slice(-1)), delete S.upgrades[r]);
  if (t) {
    for (const t of e) S.upgrades[`guild_mastery${t}`] = !0;
    (recalc(),
      setTimeout(
        () =>
          toast(
            `🏅 Station upgrades are now 5 Guild Mastery tiers (each ×2 tap power and ×2 workers everywhere). You've been given tier${e.size > 1 ? "s" : ""} ${[
              ...e,
            ]
              .sort()
              .map((e) => e + 1)
              .join(", ")} for what you'd bought.`,
            "rare",
            9e3,
          ),
        2e3,
      ));
  }
}
(GM.forEach(([e, t], r) => {
  const n = {
    id: `guild_mastery${r}`,
    name: `Guild Mastery ${["I", "II", "III", "IV", "V"][r]}`,
    icon: "🏅",
    desc: "Tap power ×2 AND workers ×2 at every station",
    cost: t,
    req: { total: e },
    eff: { type: "tapall", mult: 2, crew2: !0 },
  };
  (UPGRADES.push(n), (UPGRADE_BY_ID[n.id] = n));
}),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S?.upgrades)) return;
      let t = 0;
      for (let e = 0; e < GM.length; e++) S.upgrades[`guild_mastery${e}`] && t++;
      if (t) {
        const e = Math.pow(2, t);
        for (const t of STATION_ORDER) void 0 !== M.rate[t] && (M.rate[t] *= e);
      }
    })(recalc4)));
for (const e of OLD_UPG) UPGRADE_BY_ID[e] && (UPGRADE_BY_ID[e] = { ...UPGRADE_BY_ID[e], eff: { type: "none", mult: 1 } });
function boot61() {
  (boot60(), convertOldUpgrades(), recalc(), (UI.force = !0), render());
}
//# sourceURL=ext61.js
