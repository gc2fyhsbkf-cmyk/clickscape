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
      const l = "function" == typeof runOf ? runOf(t) : null;
      l &&
        !o &&
        n
          .querySelector("h3")
          ?.insertAdjacentHTML(
            "beforebegin",
            `<p class="small y">${l.icon} Part of ${l.name} (${l.unit.toLowerCase()} ${l.idx + 1}/${l.list.length}). Start it from Activities.</p>`,
          );
    })(openMonsterInfo)),
  (actCard = ((e) =>
    function (s) {
      const t = e(s),
        n = MONSTER_BY_ID[s.first];
      if (!n) return t;
      const a = reqList(n).filter((e) => !e.ok),
        o = s.need?.(),
        i = [...(o ? [o] : []), ...a.map((e) => e.t + (e.how ? ` <i>(${e.how})</i>` : ""))];
      return i.length && !actBusy(s)
        ? t.replace(/<div class="ac-meta">[\s\S]*?<\/div>/, `<div class="ac-meta bad">🔒 ${i.join(" · ")}</div>`)
        : t;
    })(actCard)));
const RUN_UNIT = { caves: "Wave", inferno: "Wave", ba: "Wave", pc: "Portal", gauntlet: "Stage", cgauntlet: "Stage" };
function runOf(e) {
  if (!e) return null;
  if (e.crypt) {
    const e = BARROWS.map((e) => "crypt_" + e.id);
    return { key: "crypt", name: "Barrows", icon: "⚱️", list: e, idx: Math.min(e.length - 1, S.crypt.killed.length), unit: "Brother" };
  }
  if (!e.raid) return null;
  const s = ACTS.find((s) => (s.raid || s.k) === e.raid);
  return s?.list
    ? { key: e.raid, name: s.name, icon: s.icon, list: s.list, idx: e.order || 0, unit: RUN_UNIT[e.raid] || "Room", A: s }
    : null;
}
viewCombat = ((e) =>
  function () {
    let s = e();
    const n = runOf(curMon());
    if (!n) return s;
    const a = n.list.length,
      o = n.idx,
      i = o === a - 1,
      l = MONSTER_BY_ID[n.list[a - 1]],
      r = n.list
        .map((e, s) => `<i class="${s < o ? "done" : s === o ? "cur" : ""} ${s === a - 1 ? "boss" : ""}">${s === a - 1 ? "👑" : ""}</i>`)
        .join(""),
      c = i
        ? `<div class="boss-warn final">👑 Final ${"crypt" === n.key ? "brother" : "boss"}: ${l.name}</div>`
        : o === a - 2
          ? `<div class="boss-warn">⚠️ Boss next: ${l.name}</div>`
          : "",
      u = n.key + ":" + JSON.stringify([S.raids?.[n.key] || 0, S.pc?.games || 0, S.crypt?.chests || 0]);
    let d = "";
    i && S.combat.fighting && UI._bossSplash !== u && ((UI._bossSplash = u), (UI._bossSplashT = Date.now()));
    const h = Date.now() - (UI._bossSplashT || 0);
    i &&
      UI._bossSplash === u &&
      h < 2800 &&
      (d = `<div class="boss-splash" style="animation-delay:-${h}ms"><span>⚠️ BOSS INCOMING ⚠️</span><b>${l.icon} ${l.name}</b></div>`);
    const p = `<div class="run-strip"><div><b>${n.icon} ${n.name}</b> · ${n.unit} ${o + 1}/${a}</div><div class="run-dots">${r}</div>${c}</div>`;
    return s.replace(/(<div class="mstage[^>]*>)/, `$1${p}${d}`);
  })(viewCombat);
const runSig = () => JSON.stringify([S.raids || {}, S.pc?.games || 0, S.crypt?.chests || 0]),
  chestWrap = (e) =>
    function (s) {
      const t = runSig(),
        n = { ...S.bank },
        a = S.coins,
        o = runOf(s),
        i = toast,
        l = [];
      let r;
      OFF ||
        (toast = (...e) => {
          l.push(e);
        });
      try {
        r = e.apply(this, arguments);
      } finally {
        toast = i;
      }
      if (o && runSig() !== t) {
        const e = [];
        for (const s of new Set([...Object.keys(n), ...Object.keys(S.bank)])) {
          const t = have(s) - (n[s] || 0);
          t > 0 && ITEMS[s] && e.push([s, t]);
        }
        const s = new Set(o.A?.uniques?.() || ("crypt" === o.key ? BARROWS.flatMap((e) => e.pieces.map((e) => e[0])) : []));
        e.sort((e, t) => s.has(t[0]) - s.has(e[0]) || ITEMS[t[0]].value * t[1] - ITEMS[e[0]].value * e[1]);
        const t = l.map((e) => String(e[0])).filter((e) => /pet|Pet|follow/.test(e)),
          r = (S.runChests ||= []);
        if (
          (r.push({
            k: o.key,
            name: o.name,
            icon: o.icon,
            n: "crypt" === o.key ? S.crypt.chests : "pc" === o.key ? S.pc?.games : S.raids?.[o.key],
            coins: Math.max(0, S.coins - a),
            items: e,
            purple: e.some(([e]) => s.has(e) || ITEMS[e].rare),
            notes: t,
          }),
          r.length > 30 && r.splice(0, r.length - 30),
          !OFF)
        ) {
          const e = r[r.length - 1].purple;
          i(
            `🎁 ${o.icon} ${o.name} complete!${e ? ' <b class="y">Something shiny inside…</b>' : ""} Tap the chest to open it.`,
            e ? "pet" : "rare",
            5e3,
          );
        }
      } else l.forEach((e) => i(...e));
      return r;
    };
function chestModal(e) {
  const s = S.runChests || [];
  if (!s.length) return closeModal();
  const t = e ? s.splice(0) : [s.shift()],
    n = t.reduce((e, s) => e + s.coins, 0),
    a = {};
  t.forEach((e) => e.items.forEach(([e, s]) => (a[e] = (a[e] || 0) + s)));
  const o = t.some((e) => e.purple),
    i = t[0],
    l = s.length,
    r = Object.entries(a).sort(
      (e, s) => (ITEMS[s[0]].rare ? 1 : 0) - (ITEMS[e[0]].rare ? 1 : 0) || ITEMS[s[0]].value * s[1] - ITEMS[e[0]].value * e[1],
    ),
    c = t.flatMap((e) => e.notes || []);
  (openModal(
    `<div class="item-modal chest-modal ${o ? "purple" : ""}"><h2>${e && t.length > 1 ? `🎁 ${t.length} chests` : `${i.icon} ${i.name}`}</h2>\n    <p class="muted small">${e && t.length > 1 ? "All your unopened chests" : `Clear #${fmt(i.n || 0)}`}</p>\n    <div class="chest-anim"><span>${o ? "💜" : "🎁"}</span></div>\n    <div class="chest-loot">${n ? `<div class="cl-row" style="--d:0"><span class="emo">🪙</span><b>${fmt(n)} coins</b></div>` : ""}\n      ${r.map(([e, s], t) => `<div class="cl-row ${ITEMS[e].rare ? "purple" : ""}" style="--d:${t + 1}" data-act="info" data-id="${e}">${itemIcon(e)}<b>${s > 1 ? fmt(s) + " × " : ""}${ITEMS[e].name}</b></div>`).join("")}\n      ${c.map((e, s) => `<div class="cl-row purple" style="--d:${r.length + s + 1}">${e}</div>`).join("")}\n      ${n || r.length ? "" : '<div class="cl-row muted" style="--d:0">Just glory this time.</div>'}</div>\n    <div class="row-btns">${l ? `<button class="btn big" data-act="chest-next">Open next (${l})</button>${l > 1 ? '<button class="btn" data-act="chest-all">Open all</button>' : ""}` : '<button class="btn big" data-act="close">Collect</button>'}</div>\n    <p class="tiny muted">The loot is already in your bank: the chest just shows you what the run gave.</p></div>`,
  ),
    o ? SFX.play("pet") : SFX.play("coin"),
    (UI.force = !0));
}
function boot39() {
  (boot38(), (UI.force = !0), render());
}
((raidKill = chestWrap(raidKill)),
  (barrowsKill = chestWrap(barrowsKill)),
  (viewCombat = ((e) =>
    function () {
      const s = (S.runChests || []).length,
        t = e();
      if (!s) return t;
      const n = S.runChests.some((e) => e.purple);
      return t.replace(
        '<div class="fight-btns">',
        `<div class="fight-btns"><button class="btn chest-btn ${n ? "purple" : ""}" data-act="chest-next" title="Open your run chests">🎁<b>${s}</b></button>`,
      );
    })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (viewSig = ((e) =>
    function () {
      return "combat" === UI.view
        ? e() + "|c" + (S.runChests || []).length + S.combat.mon + (curMon().order ?? "") + S.crypt.killed.length
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest("[data-act]");
      if (!s) return;
      const t = s.dataset.act;
      ("chest-next" !== t && "chest-all" !== t) || (e.stopImmediatePropagation(), chestModal("chest-all" === t));
    },
    !0,
  ),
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
