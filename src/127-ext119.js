"use strict";
function realReq(e, t) {
  const acts = (SKILL_STATIONS[t] || [])
    .flatMap((x) => STATION_ACTIONS[x] || [])
    .filter((x) => x && !x.retired && !(x.variantOf || VAR_OF?.[x.id]));
  let n = "act" === e.kind ? acts.find((x) => x.name === e.name && (!x.out || Object.keys(x.out)[0] === e.id)) : null;
  if ((!n && e.id && (n = acts.find((x) => x.out?.[e.id])), n)) {
    let rk = 0;
    try {
      rk = rankOf(t);
    } catch (err) {}
    return { lvl: (n._s || 0) === rk && n.lvl < LOCK ? n.lvl : (n._L ?? n.lvl), star: n._s || 0 };
  }
  if ("item" === e.kind && e.id && ITEMS[e.id]) {
    const n = ITEMS[e.id],
      l = REQ_INFO.get(n.req),
      s = l?.req || n._req || n.req,
      r = s?.[t];
    if ("number" == typeof r) return { lvl: lvlOfE(t, r), star: l?.star ?? itemStar(n) };
  }
  return { lvl: e.lvl, star: 0 };
}
const gotIt = (e, t) => rankOf(e) > t.star || (rankOf(e) === t.star && LV[e] >= t.lvl);
((guideEntries = ((e) =>
  function (t) {
    return e(t)
      .map((e) => {
        const n = realReq(e, t);
        return { ...e, lvl: n.lvl, star: n.star };
      })
      .filter((e) => e.lvl < LOCK)
      .sort((e, t) => e.star - t.star || e.lvl - t.lvl || ("act" === e.kind ? -1 : 1));
  })(guideEntries)),
  (nextUnlock = function (e) {
    return guideEntries(e).find((t) => !gotIt(e, t));
  }),
  (openGuide = function (e, t = "all") {
    const n = guideEntries(e),
      l = rankOf(e),
      s = LV[e],
      r = n.filter((e) => "all" === t || ("act" === t ? "act" === e.kind : "item" === t ? "item" === e.kind : "other" === e.kind)),
      a = n.find((t) => !gotIt(e, t));
    UI.guide = { sk: e, filter: t };
    const o = a
      ? a.star > l
        ? `next unlock at <b class="y">★${a.star} · ${a.lvl}</b>: ${a.name}`
        : `next unlock at <b class="y">${a.lvl}</b>: ${a.name} (${fmt(Math.max(0, XP_TABLE[a.lvl] - S.xp[e]))} xp to go)`
      : "everything unlocked!";
    openModal(
      `<h2>${SKILLS[e].icon} ${SKILLS[e].name} guide</h2>\n    <p class="muted small">${l ? `★${l} · ` : ""}Level ${s} · ${o}</p>\n    <div class="chips">${[
        ["all", "All"],
        ["act", "Training"],
        ["item", "Equipment"],
        ["other", "Other"],
      ]
        .map(([n, l]) => `<button class="chip ${t === n ? "on" : ""}" data-act="guide" data-id="${e}" data-f="${n}">${l}</button>`)
        .join("")}</div>\n    <div class="guide">${
        r
          .map((t) => {
            const n = gotIt(e, t);
            return `<div class="g-row ${n ? "got" : ""} ${a && t === a ? "next" : ""}" ${t.id && ITEMS[t.id] ? `data-act="info" data-id="${t.id}"` : ""}>\n      <span class="g-lvl">${((e) => `${e.star ? `<small class="g-star">★${e.star}</small>` : ""}${e.lvl}`)(t)}</span><span class="g-icon">${t.icon}</span><span class="g-main"><b>${t.name}</b><small>${t.note}</small></span>${n ? '<span class="g-tick">✔</span>' : ""}</div>`;
          })
          .join("") || '<p class="muted">Nothing here.</p>'
      }</div>`,
    );
  }));
{
  const e = document.createElement("style");
  ((e.textContent =
    ".g-lvl{display:flex;flex-direction:column;align-items:center;line-height:1.05}.g-lvl .g-star{font-size:.62rem;color:#ffd84a;font-weight:700}"),
    document.head.appendChild(e));
}
for (const e in SOURCES)
  Array.isArray(SOURCES[e]) &&
    ITEMS[e] &&
    (SOURCES[e] = SOURCES[e].map((t) =>
      "string" == typeof t ? t.replace(/^(Smith|Smelt|Craft|Fletch|Cook|Brew|Carve|Make|Build): [^(]+\(/, `$1: ${ITEMS[e].name} (`) : t,
    ));
function readyList() {
  const e = [];
  try {
    const t = {};
    (S.plots || []).forEach((e) => {
      if (e && plotReady(e)) {
        const n = CROPS.find((t) => t.id === e.c),
          l = n?.name || e.c;
        t[l] = (t[l] || 0) + 1;
      }
    });
    for (const [n, l] of Object.entries(t)) e.push(`🌱 ${l > 1 ? l + "× " : ""}${n}`);
  } catch (e) {}
  try {
    S.bird && now() >= S.bird.t + BH_TIME && e.push("🐦 Bird house");
  } catch (e) {}
  for (const t of ["daily", "weekly"])
    for (const n of S.ch?.[t] || [])
      n.done && !n.claimed && e.push(`📅 ${"daily" === t ? "Daily" : "Weekly"}: ${n.text || n.name || "challenge"}`);
  return e;
}
const fixReady = (e) =>
  e.replace(/<small class="muted">Crops, bird houses (?:&amp;|&) challenge rewards<\/small>/, () => {
    const e = readyList();
    return `<small class="muted">${e.length ? e.slice(0, 4).join(" · ") + (e.length > 4 ? ` +${e.length - 4} more` : "") : "Crops, bird houses & challenge rewards"}</small>`;
  });
VIEWS.home = ((e) =>
  function () {
    return fixReady(e());
  })(VIEWS.home);
for (let e = UPGRADES.length - 1; e >= 0; e--) /^(field|pasture)_(tap|crew)\d$/.test(UPGRADES[e].id) && UPGRADES.splice(e, 1);
const MAST = [
  [70, 2e4],
  [80, 1e5],
  [90, 5e5],
];
for (const e of STATION_ORDER) {
  const t = STATIONS[e];
  t?.skill &&
    SKILLS[t.skill] &&
    !COMBAT_SKILLS.includes(t.skill) &&
    !/field|pasture/.test(e) &&
    MAST.forEach(([n, l], s) => {
      const r = `${e}_mastery${s}`;
      UPGRADES.some((e) => e.id === r) ||
        UPGRADES.push({
          id: r,
          name: `${t.upg || t.name} Expertise ${["I", "II", "III"][s]}`,
          icon: SKILLS[t.skill].icon,
          desc: `${t.name} ×1.5 (tap & workers)`,
          cost: Math.round((t.wbase || 20) * l),
          req: { skill: t.skill, lvl: n },
          eff: { type: "station", st: e, mult: 1.5 },
        });
    });
}
for (const e of UPGRADES) UPGRADE_BY_ID[e.id] = e;
let WCAP_ST = null;
const capR = (e) => Math.min(starCap(), rankOf(e)),
  capFor = (e) => {
    const t = STATIONS[e]?.skill;
    return 10 * (t ? capR(t) : 0);
  };
((workerCap = ((e) =>
  function (t) {
    const n = e();
    return "*" === (t = t || WCAP_ST)
      ? n + 10 * Math.max(0, ...SKILL_ORDER.map(capR))
      : !t && "skill" === UI.view && SKILLS[UI.skill]
        ? n + 10 * capR(UI.skill)
        : t
          ? n + capFor(t)
          : n + 10 * Math.max(0, ...SKILL_ORDER.map(capR));
  })(workerCap)),
  (hire = ((e) =>
    function (t, n) {
      const l = WCAP_ST;
      WCAP_ST = t;
      try {
        return e.apply(this, arguments);
      } finally {
        WCAP_ST = l;
      }
    })(hire)),
  (recalc4 = ((e) =>
    function () {
      const t = WCAP_ST;
      WCAP_ST = "*";
      try {
        e.apply(this, arguments);
      } finally {
        WCAP_ST = t;
      }
      if (S?.workers && M.rate)
        for (const e of STATION_ORDER) {
          if (void 0 === M.rate[e]) continue;
          M.rate[e] *= 1.2;
          const t = S.workers[e] || 0,
            n = workerCap(e);
          t > n && (M.rate[e] *= n / t);
        }
    })(recalc4)),
  (viewSkill = ((e) =>
    function () {
      return e().replace(
        /\(both rise with ascensions and Transcendence\)/,
        "(+10 per star of this skill · efficiency rises with star milestones)",
      );
    })(viewSkill)),
  (VIEWS.home = ((e) =>
    function () {
      const t = document.createElement("template");
      t.innerHTML = e();
      const n = t.content.querySelector(".hm");
      if (!n) return t.innerHTML;
      const l = [...n.querySelectorAll(":scope > .hm-sec")],
        drop = (e) => {
          let t = e.nextElementSibling;
          for (e.remove(); t && !t.classList.contains("hm-sec");) {
            const e = t.nextElementSibling;
            (t.remove(), (t = e));
          }
        };
      for (const e of l) {
        const t = e.querySelector("h3")?.textContent || "";
        /^Shortcuts|^Closest to a star/.test(t) && drop(e);
      }
      const s = n.querySelector(".hm-events");
      s && s.classList.add("slim");
      const r = n.querySelector(".hm-box:not(.hm-goals):not(.hm-empty)");
      if (r) {
        const e = r.querySelectorAll(".hm-crew-row");
        e.length > 5 &&
          ([...e].slice(5).forEach((e) => e.remove()),
          r
            .querySelector(".hm-meals")
            ?.insertAdjacentHTML("beforebegin", `<button class="hm-more" data-nav="skills">+${e.length - 5} more stations ›</button>`));
      }
      return t.innerHTML;
    })(VIEWS.home)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.hm-events.slim > .panel > div > small:not(.muted){display:none}\n.hm-events.slim > .panel{padding:7px 10px;gap:4px}\n.hm-more{font:inherit;font-size:.74rem;color:var(--orange);background:none;border:0;padding:6px 0;cursor:pointer;width:100%;text-align:left;border-bottom:1px solid rgba(0,0,0,.35)}"),
    document.head.appendChild(e));
}
try {
  (recalc(), (UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext119.js
