"use strict";
function reqList(e) {
  const s = [],
    t = S.combat,
    n = regionOf(e),
    a = REG_BY_ID[n];
  if (a && !a.event) {
    const e = regOpen(n);
    s.push({ ok: e, t: `🗺️ ${a.name} unlocked`, s: `🗺️ ${a.name}`, how: e ? "" : gateText(n) });
  }
  if (e.season) {
    const t = activeSeason()?.id === e.season;
    s.push({ ok: t, t: `🎉 ${cap1(e.season)} event running`, s: "🎉 Event only", how: t ? "" : "Comes back with its seasonal event" });
  }
  if (e.ascReq) {
    const t = Math.max(0, e.ascReq - 2 * (S.trans?.perks?.rift || 0)),
      n = S.asc.count >= t;
    s.push({ ok: n, t: `🌀 ${t} ascension${1 === t ? "" : "s"} this cycle`, s: `🌀 AC ${t}`, how: n ? "" : `You're on AC ${S.asc.count}` });
  }
  if (e.transReq) {
    const t = tcount() >= e.transReq;
    s.push({
      ok: t,
      t: `✴️ ${e.transReq} Transcendence`,
      s: `✴️ TD ${e.transReq}`,
      how: t ? "" : "Unlocks after your first Transcendence",
    });
  }
  if (e.minCombat) {
    const t = combatLevel() >= e.minCombat;
    s.push({ ok: t, t: `⚔️ Combat level ${e.minCombat}`, s: `⚔️ Cb ${e.minCombat}`, how: t ? "" : `You're combat ${combatLevel()}` });
  }
  if (e.sl) {
    const t = LV.bosshunter >= e.sl;
    s.push({ ok: t, t: `💀 Slayer level ${e.sl}`, s: `💀 Slayer ${e.sl}`, how: t ? "" : `You're Slayer ${LV.bosshunter}` });
  }
  if (e.needs) {
    const t = e.needs,
      n = ITEMS[S.equip.head]?.slayerHelm && ["earmuffs", "nose_peg", "facemask"].includes(t),
      a = "mirror_shield" === t ? !!ITEMS[S.equip.shield]?.mirror : n || have(t) > 0 || Object.values(S.equip).includes(t);
    s.push({
      ok: a,
      t: `${"mirror_shield" === t ? "Equip" : "Bring"} a ${ITEMS[t].name}`,
      s: `🎒 ${ITEMS[t].name}`,
      how: a ? "" : "Buy it from the Slayer shop or make it",
    });
  }
  if (e.leaf) {
    const e = !!ITEMS[S.equip.weapon]?.leaf;
    s.push({ ok: e, t: "Leaf-bladed weapon equipped", s: "🍃 Leaf blade", how: e ? "" : "Only leaf-bladed weapons can hurt it" });
  }
  if (e.noMelee) {
    const e = "melee" !== wclass();
    s.push({ ok: e, t: "Ranged or Magic weapon", s: "🏹 No melee", how: e ? "" : "It flies out of reach of melee" });
  }
  if (e.god) {
    const n = S.kc[e.god] || 0,
      a = n >= GWD_KC || t.paid === e.id;
    s.push({
      ok: a,
      t: `${GWD_KC} ${GODS[e.god]} kill count`,
      s: `${GWD_KC} ${GODS[e.god]} KC`,
      how: a ? "" : `You have ${fmt(n)}: kill ${GODS[e.god]}'s soldiers in God Wars`,
    });
  }
  if (e.sacrifice) {
    const n = have(e.sacrifice) > 0 || t.paid === e.id;
    s.push({
      ok: n,
      t: `Sacrifice a ${ITEMS[e.sacrifice].name}`,
      s: `🔥 ${ITEMS[e.sacrifice].name}`,
      how: n ? "" : "It is used up when you enter",
    });
  }
  const o = canFight(e);
  return (
    o &&
      s.every((e) => e.ok) &&
      s.push({ ok: !1, t: String(o).replace(/^🗺️ /, ""), s: "🔒 " + String(o).replace(/^🗺️ /, "").split(":")[0].slice(0, 22), how: "" }),
    s
  );
}
const reqHTML = (e, s = "") => {
  const t = reqList(e);
  return t.length
    ? `<div class="reqs-list ${s}">${t.map((e) => `<div class="${e.ok ? "ok" : "bad"}"><span>${e.ok ? "✔" : "✖"}</span><div><b>${e.t}</b>${e.how ? `<small>${e.how}</small>` : ""}</div></div>`).join("")}</div>`
    : "";
};
((monRow = ((e) =>
  function (s, t) {
    const n = e(s, t),
      a = reqList(s).filter((e) => !e.ok);
    return a.length
      ? n.replace(
          /<small class="reqs bad">[\s\S]*?<\/small>/,
          `<small class="reqs bad">🔒 ${a.map((e) => e.t + (e.how && !/^Kill /.test(e.how) ? ` <i>(${e.how.replace(/^You('re| have) /, "")})</i>` : e.how ? ` <i>(${e.how})</i>` : "")).join(" · ")}</small>`,
        )
      : n;
  })(monRow)),
  (bossTile = ((e) =>
    function (s) {
      const t = e(s),
        n = reqList(s).filter((e) => !e.ok);
      return n.length
        ? t.replace(
            '<span class="bt-lock">🔒</span>',
            `<span class="bt-lock">🔒</span><small class="bt-req">${n[0].s}${n.length > 1 ? " +" + (n.length - 1) : ""}</small>`,
          )
        : t;
    })(bossTile)),
  (openMonsterInfo = ((e) =>
    function (s) {
      e(s);
      const t = MONSTER_BY_ID[s];
      if (!t) return;
      const n = $("#modal .mon-info");
      if (!n) return;
      const a = reqList(t),
        o = canFight(t);
      (a.length && n.querySelector(".mi-head")?.insertAdjacentHTML("afterend", `<h3>Requirements</h3>${reqHTML(t)}`),
        n.querySelector("p.small.reqs")?.remove());
      const i = n.querySelector('[data-act="mon-go"]');
      i && o && (i.outerHTML = '<button class="btn big disabled" disabled>🔒 Locked</button>');
      const l = null;
      l &&
        !o &&
        n
          .querySelector("h3")
          ?.insertAdjacentHTML(
            "beforebegin",
            `<p class="small y">${l.icon} Part of ${l.name} (${l.unit.toLowerCase()} ${l.idx + 1}/${l.list.length}). Start it from Activities.</p>`,
          );
    })(openMonsterInfo)));
// v14.84: raid / crypt run strip and run chests deleted with the activities (cut in v14.55).
function boot39() {
  (boot38(), (UI.force = !0), render());
}
(  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (viewSig = ((e) =>
    function () {
      return "combat" === UI.view ? e() + "|c" + S.combat.mon : e();
    })(viewSig)),
  (viewSkill = ((e) =>
    function () {
      const s = UI.skill;
      return "farming" === s || COMBAT_SKILLS.includes(s) || SKILL_STATIONS[s] ? e() : ((UI.view = "skills"), VIEWS.skills());
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)));
//# sourceURL=ext39.js
