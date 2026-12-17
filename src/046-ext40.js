"use strict";
let FAN_MON = null;
function dropTier(e, n) {
  const a = ITEMS[e];
  if (!a) return null;
  const t = FAN_MON;
  if (!t) return "drop" === n || (a.value || 0) >= 1e7 ? ((a.value || 0) >= 1e8 ? "legend" : "rare") : null;
  const s = (t.drops || []).filter((n) => n[0] === e),
    l = s.length ? Math.min(...s.map((e) => e[1])) : null;
  return null === l
    ? t.raid || t.boss
      ? "legend"
      : "rare"
    : (t.boss && l <= 0.02) || l <= 0.001 || (a.value || 0) >= 1e8
      ? "legend"
      : "rare";
}
killMonster = ((e) =>
  function (n) {
    const a = FAN_MON;
    FAN_MON = n;
    try {
      return e.apply(this, arguments);
    } finally {
      FAN_MON = a;
    }
  })(killMonster);
const fanRate = (e) => {
    const n = FAN_MON,
      a = (n?.drops || []).filter((n) => n[0] === e);
    if (!a.length) return "";
    const t = Math.min(...a.map((e) => e[1]));
    return `1/${fmt(Math.max(1, Math.round(1 / (t * M.luck))))}`;
  },
  FANQ = [];
function fanLegend(e) {
  (FANQ.push(e), 1 === FANQ.length && showLegend());
}
function showLegend() {
  const e = FANQ[0];
  if (!e) return;
  let n = document.getElementById("fanfare");
  (n || ((n = document.createElement("div")), (n.id = "fanfare"), document.body.appendChild(n)),
    (n.innerHTML = `<div class="fan-rays"></div><div class="fan-card"><div class="fan-kind">${e.kind}</div><div class="fan-icon">${e.icon}</div>\n    <div class="fan-name">${e.name}</div><div class="fan-sub">${e.sub || ""}</div><div class="fan-tap">Tap to continue</div></div>`),
    (n.className = "show " + (e.cls || "")),
    (n.onclick = () => {
      Date.now() - n._t < 700 || ((n.className = ""), (n.innerHTML = ""), FANQ.shift(), FANQ.length && setTimeout(showLegend, 250));
    }),
    (n._t = Date.now()));
  try {
    (buzz([80, 60, 160]), SFX.play("pet"));
  } catch (e) {}
}
function fanBanner(e, n, a) {
  let t = document.getElementById("fanbanner");
  (t || ((t = document.createElement("div")), (t.id = "fanbanner"), document.body.appendChild(t)),
    (t.innerHTML = `<div class="fb-icon">${e}</div><div><b>${n}</b><small>${a}</small></div>`),
    (t.className = ""),
    t.offsetWidth,
    (t.className = "show"),
    clearTimeout(t._h),
    (t._h = setTimeout(() => {
      t.className = "";
    }, 4200)));
  try {
    (buzz(40), SFX.play("rare"));
  } catch (e) {}
}
((rareGet = ((e) =>
  function (n, a, t) {
    const s = OFF || "off" === S.settings?.fanfare ? null : dropTier(n, t);
    if (!s) return e(n, a, t);
    const l = toast;
    toast = () => {};
    try {
      e(n, a, t);
    } finally {
      toast = l;
    }
    const o = ITEMS[n],
      i = FAN_MON ? `from ${FAN_MON.name}` : "drop" === t ? "from a treasure chest" : "",
      r = fanRate(n),
      c = [i, r && `(${r})`].filter(Boolean).join(" ");
    "legend" === s && "small" !== S.settings?.fanfare
      ? fanLegend({
          kind: FAN_MON?.raid ? "💜 RAID PURPLE 💜" : "✨ LEGENDARY DROP ✨",
          icon: itemIcon(n),
          name: `${a > 1 ? fmt(a) + " × " : ""}${o.name}`,
          sub: c,
          cls: FAN_MON?.raid ? "purple" : "",
        })
      : fanBanner(itemIcon(n), `Rare drop: ${a > 1 ? fmt(a) + " × " : ""}${o.name}`, c);
  })(rareGet)),
  (givePet = ((e) =>
    function (n) {
      if (S.pets?.[n] || OFF || "off" === S.settings?.fanfare) return e(n);
      const a = toast;
      toast = () => {};
      try {
        e(n);
      } finally {
        toast = a;
      }
      const t = PETS[n];
      t &&
        ("small" === S.settings?.fanfare
          ? fanBanner(`<span class="emo">${t.icon}</span>`, `New pet: ${t.name}!`, t.desc)
          : fanLegend({
              kind: "🐾 NEW PET 🐾",
              icon: `<span class="emo">${t.icon}</span>`,
              name: t.name,
              sub: `You have a funny feeling you're being followed… ${t.desc}`,
              cls: "pet",
            }));
    })(givePet)),
  (viewSettings = ((e) =>
    function () {
      const n = S.settings?.fanfare || "big";
      return e().replace(
        '<div class="panel"><h3>💾 Save</h3>',
        `<div class="panel"><b>✨ Rare drop fanfare</b><br><small class="muted">Big = full-screen moment for boss uniques, raid purples and pets; banners for other rare drops.</small>\n    <div class="chips">${[
          ["big", "Big"],
          ["small", "Banners only"],
          ["off", "Off"],
        ]
          .map(([e, a]) => `<button class="chip ${n === e ? "on" : ""}" data-act="fan-set" data-id="${e}">${a}</button>`)
          .join("")}</div></div><div class="panel"><h3>💾 Save</h3>`,
      );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)),
  (viewSig = ((e) =>
    function () {
      return "settings" === UI.view ? e() + (S.settings?.fanfare || "") : e();
    })(viewSig)));
let FH_ON = !1;
((farmhandTick = ((e) =>
  function () {
    FH_ON = !0;
    try {
      return e();
    } finally {
      FH_ON = !1;
    }
  })(farmhandTick)),
  (harvest = ((e) =>
    function (n) {
      const a = S.plots[n],
        t = a && a.c,
        s = e(n);
      if (FH_ON && s && t) {
        const e = (S.fhLog ||= { n: 0 });
        ((e.n += s), (e.t = now()), (e.c = t), (e.y = e.t0 && now() - e.t0 < 3e3 ? (e.y || 0) + s : s), (e.t0 = now()));
      }
      return s;
    })(harvest)),
  (farmlandTick = ((e) =>
    function (n) {
      const a = S.farmlands || [],
        t = a.map((e) => e.made || 0);
      (e(n),
        a.forEach((e, n) => {
          const a = (e.made || 0) - t[n];
          a > 0 && (e.last = { t: now(), y: a });
        }));
    })(farmlandTick)));
const ago = (e) => {
  const n = Math.max(0, (now() - e) / 1e3);
  return n < 5 ? "just now" : n < 90 ? `${Math.round(n)}s ago` : `${fmtTime(n)} ago`;
};
function farmAutoStrip() {
  const e = fhN(),
    n = (S.farmlands || []).filter((e) => CROP_BY_ID[e.crop] && e.hands),
    a = S.fhLog,
    t = e
      ? `🧑‍🌾 <b>${e} farmhand${e > 1 ? "s" : ""}</b> harvest & replant your patches${a?.t ? ` · last: <b>${fmt(a.y || 0)} ${CROP_BY_ID[a.c]?.name || ""}</b> ${ago(a.t)}` : " · waiting for a crop to be ready"}`
      : "🧑‍🌾 No farmhands yet: patches only grow when you plant them",
    s = n.reduce((e, n) => {
      const a = CROP_BY_ID[n.crop];
      return e + 60 * flYield(a) * flCps(n, a);
    }, 0),
    l = n.filter((e) => e.idle).length,
    o = n.length
      ? `🌾 <b>${n.length} farmland${n.length > 1 ? "s" : ""}</b> producing ≈ <b>${fmtD(s)}/min</b>${l ? ` · <span class="cb-red">${l} out of seeds</span>` : ""}`
      : "🌾 No working farmland yet: buy one below for non-stop crops";
  return `<div class="panel small farm-auto"><b>🤖 Running on its own</b><div class="${e ? "on" : ""}">${t}</div><div class="${n.length ? "on" : ""}">${o}</div></div>`;
}
((farmlandPanel = ((e) =>
  function () {
    let n = e();
    return (
      (S.farmlands || []).forEach((e, a) => {
        const s = CROP_BY_ID[e.crop] && e.hands && !e.idle,
          l = `<div class="fl-status ${s ? "on" : e.idle ? "bad" : ""}">${s ? `<span class="fl-work">🧑‍🌾</span><div class="bar"><i data-flprog="${a}" style="width:${Math.round(100 * (flAcc[a] || 0))}%"></i></div><small>${e.last ? `+${fmt(e.last.y)} ${ago(e.last.t)}` : "growing…"} · ${fmt(e.made || 0)} total</small>` : e.idle ? "<small>⚠️ Out of seeds and not enough coins to buy more</small>" : "<small>Idle: pick a crop and hire hands</small>"}</div>`;
        n = n.replace(
          `<div class="shop-btns"><button class="btn small" data-act="fl-crop" data-i="${a}"`,
          l + `<div class="shop-btns"><button class="btn small" data-act="fl-crop" data-i="${a}"`,
        );
      }),
      n.replace('<h3>🌾 Farmlands <small class="muted">', '<h3>🌾 Farmlands <small class="muted">automatic ')
    );
  })(farmlandPanel)),
  (liveUpdate = ((e) =>
    function () {
      (e(),
        document.querySelectorAll("[data-flprog]").forEach((e) => {
          e.style.width = Math.round(100 * (flAcc[+e.dataset.flprog] || 0)) + "%";
        }));
    })(liveUpdate)),
  (viewFarming = ((e) =>
    function () {
      const n = document.createElement("template");
      n.innerHTML = e();
      const a = [...n.content.children],
        rank = (e) => {
          const n = e.className || "",
            a = e.textContent || "";
          return n.includes("farm-guide")
            ? 13
            : n.includes("skill-head")
              ? 0
              : n.includes("milestones")
                ? 1
                : n.includes("prestige-row")
                  ? 2
                  : n.includes("farm-auto")
                    ? 3
                    : a.includes("Harvest all")
                      ? 4
                      : n.includes("plots")
                        ? 5
                        : /^\s*Seeds/.test(a) && n.includes("panel")
                          ? 6
                          : "list" === n
                            ? 7
                            : a.includes("Farmlands")
                              ? 9
                              : a.includes("Farmhands")
                                ? 10
                                : a.includes("contract")
                                  ? 11
                                  : n.includes("farm-guide")
                                    ? 13
                                    : 8;
        };
      a.sort((e, n) => rank(e) - rank(n));
      const t = a.map((e) => {
          const n = rank(e);
          if (13 === n) {
            const n = e.querySelector("h3"),
              a = n ? n.innerHTML : "How your farm works";
            return (
              n?.remove(),
              `<details class="panel farm-guide"><summary><b>${a}</b> <small class="muted">tap to read</small></summary>${e.innerHTML}</details>`
            );
          }
          if (6 === n) {
            const n = e.querySelector("p");
            n && (n.className = "small muted");
          }
          if (7 === n && !UI.seedAll) {
            const n = [...e.children],
              a = n.filter((e) => {
                const n = (e.lastElementChild || e).textContent.trim();
                return /^\D*0$/.test(n) || e.classList.contains("locked");
              });
            a.length && a.length < n.length ? a.forEach((e) => e.remove()) : a.length === n.length && n.slice(5).forEach((e) => e.remove());
            const t = n.length - e.children.length;
            if (t)
              return e.outerHTML + `<button class="btn small more-voy" data-act="seed-all">Show all seeds (+${t} you don't have)</button>`;
          }
          if (7 === n && UI.seedAll)
            return e.outerHTML + '<button class="btn small more-voy" data-act="seed-all">Only show seeds I have</button>';
          let a = "";
          return (
            4 === n && (a = '<h3 class="sec-h">🟫 Your patches <small class="muted">· tap a patch to plant or harvest</small></h3>'),
            9 === n && (a = '<h3 class="sec-h">🤖 Automation</h3>'),
            a + e.outerHTML
          );
        }),
        s = t.findIndex((e) => e.includes("prestige-row")) + 1 || 1;
      return (t.splice(s, 0, farmAutoStrip()), t.join(""));
    })(viewFarming)),
  (viewSig = ((e) =>
    function () {
      return "skill" !== UI.view || "farming" !== UI.skill
        ? e()
        : e() +
            "|" +
            (UI.seedAll ? "S" : "") +
            (S.fhLog?.n || 0) +
            (S.farmlands || []).map((e) => (e.idle ? "i" : "") + Math.floor((e.made || 0) / 50)).join();
    })(viewSig)),
  (voyReturn = ((e) =>
    function (n) {
      const a = e(n);
      return ((S.lifetime.voys = (S.lifetime.voys || 0) + 1), a);
    })(voyReturn)));
const SRC = {},
  itemSource = (e) => {
    if (e in SRC) return SRC[e];
    const n = Object.entries(STATION_ACTIONS).find(([, n]) => n.some((n) => n.out?.[e]));
    return (SRC[e] = n ? `${STATIONS[n[0]]?.name} (${SKILLS[STATIONS[n[0]]?.skill]?.name || ""})` : "");
  };
function sailGuide() {
  const e = S.lifetime.voys || 0,
    n = (S.voy || []).some(Boolean);
  if (e >= 3 && !UI.sailHelp) return "";
  return `<div class="panel sail-guide"><h3>🧭 How sailing works ${e >= 3 ? '<button class="btn small" data-act="sail-help">Hide</button>' : ""}</h3>${[
    [e > 0 || n, "Send a ship", "Tap <b>Send</b> on a voyage. The Coastal trade run needs no supplies, so start there."],
    [e > 0, "Let it sail", "Ships sail in real time, even while you're away. The bar on your fleet shows when they're back."],
    [
      e >= 3,
      "Grow your fleet",
      "Each voyage brings cargo and big XP. Hire deckhands for more ships, turn on Auto-resend, and upgrade your ship at the bottom of the page.",
    ],
  ]
    .map(
      ([e, n, a], t) =>
        `<div class="sg-step ${e ? "ok" : ""}"><span>${e ? "✔" : t + 1}</span><div><b class="sg-t">${n}</b><small>${a}</small></div></div>`,
    )
    .join("")}</div>`;
}
function boot40() {
  (boot39(), (UI.force = !0), render());
}
((viewSkill = ((e) =>
  function () {
    let n = e();
    if ("sailing" !== UI.skill) return n;
    n = n.replace(/<span class="cb-red">(\d+) ([^<]+)<\/span>/g, (e, n, a) => {
      const t = Object.keys(ITEMS).find((e) => ITEMS[e].name.toLowerCase() === a),
        s = t && itemSource(t);
      return s ? `${e} <i class="src">(${s})</i>` : e;
    });
    let a = 0,
      t = 0,
      s = 0;
    return (
      (n = n.replace(
        /<div class="upg locked">[\s\S]*?<span class="muted">Lv (\d+)<\/span><\/div>/g,
        (e, n) => (a++, 1 === a || UI.voyAll ? e : (t++, (s = Math.max(s, +n)), "")),
      )),
      t &&
        (n = n.replace(
          /(<h3>🗺️ Voyages[\s\S]*?<div class="list">[\s\S]*?)(<\/div><\/div>)(?=<div class="panel"><h3>🚢|[\s\S]*?🚢)/,
          (e, n, a) =>
            `${n}<button class="btn small more-voy" data-act="voy-all">+${t} more voyages unlock up to Lv ${s} · show</button>${a}`,
        )),
      UI.voyAll && (n = n.replace("<h3>🗺️ Voyages", '<h3>🗺️ Voyages <button class="btn small" data-act="voy-all">Fold</button>')),
      n.replace('<div class="panel voy">', sailGuide() + '<div class="panel voy">')
    );
  })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view && "sailing" === UI.skill
        ? e() + (UI.voyAll ? "A" : "") + (UI.sailHelp ? "H" : "") + (S.lifetime.voys || 0)
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const n = e.target.closest("[data-act]");
      if (!n) return;
      const a = n.dataset.act;
      ("seed-all" === a && (e.stopImmediatePropagation(), (UI.seedAll = !UI.seedAll), (UI.force = !0), render()),
        "voy-all" === a && (e.stopImmediatePropagation(), (UI.voyAll = !UI.voyAll), (UI.force = !0), render()),
        "sail-help" === a &&
          (e.stopImmediatePropagation(),
          (UI.sailHelp = !1),
          (S.lifetime.voys = Math.max(3, S.lifetime.voys || 0)),
          (UI.force = !0),
          render()));
    },
    !0,
  ),
  document.addEventListener(
    "click",
    (e) => {
      const n = e.target.closest("[data-act]");
      if (!n) return;
      "fan-set" === n.dataset.act &&
        (e.stopImmediatePropagation(),
        (S.settings.fanfare = n.dataset.id),
        (UI.force = !0),
        render(),
        "big" === n.dataset.id &&
          fanLegend({
            kind: "✨ LEGENDARY DROP ✨",
            icon: '<span class="emo">🗡️</span>',
            name: "Preview",
            sub: "This is what a boss unique looks like",
          }));
    },
    !0,
  ));
//# sourceURL=ext40.js
