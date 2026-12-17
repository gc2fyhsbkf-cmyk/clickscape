"use strict";
const td1 = () => tcount() >= 1,
  MPLACES = [
    [
      "🗺️ Adventures & trade",
      [
        {
          id: "p_events",
          icon: "🌾",
          name: "Events",
          tabs: [
            ["events", "This week"],
            ["season", "Seasonal"],
          ],
        },
        { id: "p_exp", icon: "🧭", name: "Supply Runs", tabs: [["expeditions", "Supply Runs"]] },
        {
          id: "p_quest",
          icon: "🗺️",
          name: "Quests",
          tabs: [
            ["quests", "Quests"],
            ["diaries", "Diaries"],
          ],
        },
        { id: "p_maps", icon: "📜", name: "Treasure maps", tabs: [["clue", "Treasure maps"]] },
        {
          id: "p_market",
          icon: "💰",
          name: "Market",
          tabs: [
            ["ge", "Trading Post", () => !1],
            ["contracts", "Contracts"],
            ["commissions", "Commissions"],
          ],
        },
      ],
    ],
    [
      "🧍 You",
      [
        {
          id: "p_char",
          icon: "🧍",
          name: "Character",
          tabs: [
            ["character", "Gear"],
            ["wardrobe", "Wardrobe"],
            ["costume", "Costume room"],
          ],
        },
        {
          id: "p_asc",
          icon: "🌀",
          name: "Ascension",
          tabs: [
            ["ascension", "Ascension"],
            ["transcend", "Transcendence", td1],
            ["apotheosis", "Apotheosis", () => "function" == typeof apoCount && apoCount() > 0],
          ],
        },
        {
          id: "p_col",
          icon: "📚",
          name: "Collections",
          tabs: [
            ["clog", "Log"],
            ["bestiary", "Bestiary"],
            ["collections", "Codex & trophies"],
            ["pets", "Pets"],
            ["achievements", "Achievements"],
          ],
        },
        {
          id: "p_stats",
          icon: "📊",
          name: "Stats",
          tabs: [
            ["stats", "Stats"],
            ["records", "Records"],
            ["tracker", "XP tracker"],
            ["msglog", "Messages"],
          ],
        },
      ],
    ],
    [
      "⚙️ Settings",
      [
        {
          id: "p_set",
          icon: "⚙️",
          name: "Settings",
          tabs: [
            ["settings", "Settings & save"],
            ["help", "How to play"],
            ["dev", "Dev", () => !!VIEWS.dev],
          ],
        },
      ],
    ],
  ];
let MENU_OLD = new Set(),
  MENU_SUB = {};
const mpTabs = (t) => t.tabs.filter(([t, , e]) => VIEWS[t] && (!e || e())),
  mpOf = (t) => {
    for (const [, e] of MPLACES) for (const a of e) if (a.tabs.some((e) => e[0] === t)) return a;
    return null;
  };
function menuScan(t) {
  const e = document.createElement("template");
  ((e.innerHTML = t),
    (MENU_OLD = new Set()),
    (MENU_SUB = {}),
    e.content.querySelectorAll(".hub-tile").forEach((t) => {
      const e = t.dataset.id || t.dataset.nav || (/expedition/i.test(t.textContent) ? "expeditions" : "");
      e && ((t.dataset.act || t.dataset.nav) && MENU_OLD.add(e), (MENU_SUB[e] = t.querySelector("small")?.textContent.trim() || ""));
    }));
}
VIEWS.menu = ((t) =>
  function () {
    try {
      menuScan(t());
    } catch (t) {}
    let e =
      '<div class="panel more-head"><h2>☰ More</h2><small class="muted">Everything beyond skills, combat and upgrades.</small></div>';
    for (const [t, a] of MPLACES) {
      const n = a
        .map((t) => {
          const e = mpTabs(t);
          if (!e.length) return "";
          const a = e[0][0],
            n = t.sub?.() || MENU_SUB[a] || e.map((t) => t[1]).join(" · ");
          return `<button class="hub-tile" data-act="${t.act ? t.act[0] : "hub"}" data-id="${t.act ? t.act[1] : a}"><span class="ht-icon">${t.icon}</span><b>${t.name}</b><small>${esc(n)}</small></button>`;
        })
        .join("");
      n && (e += `<h3 class="home-sec">${t}</h3><div class="hub">${n}</div>`);
    }
    return rebrand(`<div class="more-page">${e}</div>`);
  })(VIEWS.menu);
const SUBHEAD_RE =
  /^\s*<div class="skill-head panel"><button class="btn back" data-nav="[^"]*">‹<\/button><div class="sh-main"><div class="sh-title">[\s\S]*?<\/div><\/div><\/div>/;
function mpHead(t) {
  const e = mpOf(t);
  if (!e) return "";
  const a = mpTabs(e),
    n =
      a.length > 1
        ? `<div class="mp-tabs">${a.map(([e, a]) => `<button class="${e === t ? "on" : ""}" data-act="mp-tab" data-id="${e}">${a}</button>`).join("")}</div>`
        : "";
  return `<div class="mp-head"><button class="btn back" data-nav="menu">‹</button><span class="mp-ic">${e.icon}</span><b>${e.name}</b></div>${n}`;
}
for (const [, t] of MPLACES)
  for (const e of t)
    for (const [t] of e.tabs)
      VIEWS[t] &&
        (VIEWS[t] = ((e) =>
          function () {
            const a = e.apply(this, arguments);
            try {
              return rebrand(mpHead(t)) + String(a).replace(SUBHEAD_RE, "");
            } catch (t) {
              return a;
            }
          })(VIEWS[t]));
((viewCollections = ((t) =>
  function () {
    return (
      ("pets" !== UI.colTab && "log" !== UI.colTab) || (UI.colTab = "codex"),
      t.apply(this, arguments).replace(/<button class="[^"]*" data-act="col-tab" data-id="(pets|log)">[\s\S]*?<\/button>/g, "")
    );
  })(viewCollections)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="mp-tab"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const a = e.dataset.id;
      (closeModal(), go(a));
      const n = document.querySelector(".mp-tabs button.on");
      n?.scrollIntoView({ block: "nearest", inline: "center" });
    },
    !0,
  ),
  (cbTopHTML = ((t) =>
    function () {
      return t
        .apply(this, arguments)
        .replace(
          /<\/div>\s*$/,
          '<button class="cb-tb" data-act="hub" data-id="academy"><span class="emo">⛺</span><span>Training camp<small>Offline combat training</small></span></button></div>',
        );
    })(cbTopHTML)));
for (const [t, e] of [
  ["worldboss", "combat"],
  ["delve", "combat"],
  ["academy", "combat"],
  ["challenges", "home"],
  ["house", "upgrades"],
])
  VIEWS[t] &&
    (VIEWS[t] = ((t) =>
      function () {
        return String(t.apply(this, arguments)).replace(/(<button class="btn back" data-nav=")menu(">)/, `$1${e}$2`);
      })(VIEWS[t]));
((HM_SHORT.length = 0), HM_SHORT.push("character", "ascension", "quests", "clog", "stats"));
const UP_TABS = [
  ["upg", "Workshops"],
  ["gen", "General"],
  ["obs", "Observatory"],
  ["auto", "Automation", td1],
  ["estate", "Estate", td1],
];
((VIEWS.upgrades = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      const t = document.createElement("template");
      t.innerHTML = e;
      const a = { upg: [], gen: [], obs: [], auto: [], estate: [] };
      for (const e of [...t.content.children]) {
        const t = e.className || "",
          n = e.textContent || "";
        if (/au-panel/.test(t)) a.auto.push(e.outerHTML);
        else if (/\bobs\b|night/.test(t)) a.obs.push(e.outerHTML);
        else {
          if (/Estate/.test(n) && e.querySelector('[data-id="house"]')) continue;
          /Bulk hire/.test(n) ? a.upg.unshift(e.outerHTML) : "function" != typeof upgWorkshopHTML && a.upg.push(e.outerHTML);
        }
      }
      const n = UP_TABS.filter(([, , t]) => !t || t());
      if (
        (n.some((t) => t[0] === UI.upTab) || (UI.upTab = "upg"),
        "function" == typeof upgWorkshopHTML &&
          ("upg" === UI.upTab && a.upg.push(upgWorkshopHTML()), "gen" === UI.upTab && (a.gen = [upgGeneralHTML()])),
        "estate" === UI.upTab)
      )
        try {
          a.estate = [String(VIEWS.house()).replace(SUBHEAD_RE, "")];
        } catch (t) {}
      return (
        `<div class="up-head"><h2>⭐ Upgrades</h2><div class="mp-tabs up-tabs">${n.map(([t, e]) => `<button class="${UI.upTab === t ? "on" : ""}" data-act="up-tab" data-id="${t}">${e}</button>`).join("")}</div></div>` +
        a[UI.upTab].join("").replace(/<h2>⭐ Upgrades<\/h2>/, "")
      );
    } catch (t) {
      return e;
    }
  })(VIEWS.upgrades)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="up-tab"]');
      if (e) {
        (t.stopImmediatePropagation(), (UI.upTab = e.dataset.id), (UI.force = !0), render());
        try {
          document.getElementById("view").scrollTop = 0;
        } catch (t) {}
      }
    },
    !0,
  ),
  (viewSig = ((t) =>
    function () {
      return "upgrades" === UI.view ? t() + "|up" + (UI.upTab || "") : t();
    })(viewSig)),
  (go = ((t) =>
    function (e) {
      return "house" === e && td1() ? ((UI.upTab = "estate"), t.call(this, "upgrades")) : t.apply(this, arguments);
    })(go)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.mp-head{display:flex;align-items:center;gap:10px;margin:2px 0 8px}.mp-head .mp-ic{font-size:1.5rem}.mp-head b{font-size:1.25rem;color:var(--gold,#f0b030)}\n.mp-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 10px;padding-bottom:2px}.mp-tabs::-webkit-scrollbar{display:none}\n.mp-tabs button{flex:0 0 auto;padding:7px 13px;border-radius:999px;border:1px solid var(--edge,#5a4a30);background:rgba(0,0,0,.25);color:inherit;font:inherit;font-size:.85rem;white-space:nowrap}\n.mp-tabs button.on{background:linear-gradient(#e0a838,#b07a20);color:#2a1a08;border-color:#f0c060;font-weight:700}\n.up-tabs button{flex:1 1 0;padding:7px 4px;font-size:.8rem}.up-head{margin:2px 0 8px}.up-head h2{margin:0 0 8px}"),
    document.head.appendChild(t));
}
const fold = (t, e) => {
  try {
    const a = document.createElement("template");
    return ((a.innerHTML = t), e(a.content), a.innerHTML);
  } catch (e) {
    return t;
  }
};
((VIEWS.achievements = ((t) =>
  function () {
    return fold(t.apply(this, arguments), (t) => {
      const e = t.querySelector(".list");
      if (!e) return;
      const a = [...e.children].filter((t) => t.classList.contains("got"));
      if (!a.length) return;
      const n = document.createElement("details");
      ((n.className = "panel fold"),
        (n.innerHTML = `<summary>✅ Completed (${a.length})</summary><div class="list"></div>`),
        a.forEach((t) => n.querySelector(".list").appendChild(t)),
        e.after(n),
        e.children.length || e.remove());
    });
  })(VIEWS.achievements)),
  (VIEWS.pets = ((t) =>
    function () {
      return fold(t.apply(this, arguments), (t) => {
        t.querySelectorAll("h3.home-sec").forEach((t) => {
          const e = t.nextElementSibling;
          if (!e?.classList.contains("pet-grid2")) return;
          const a = /(\d+)\/(\d+)/.exec(t.querySelector(".hs-count")?.textContent || ""),
            n = document.createElement("details");
          ((n.className = "fold pets-fold"),
            a && +a[1] > 0 && (n.open = !0),
            (n.innerHTML = `<summary>${t.innerHTML}</summary>`),
            t.replaceWith(n),
            n.appendChild(e));
        });
      });
    })(VIEWS.pets)),
  (VIEWS.diaries = ((t) =>
    function () {
      return fold(t.apply(this, arguments).replace(/Reach Bounty /g, "Reach Boss Hunter "), (t) => {
        t.querySelectorAll(".panel").forEach((t) => {
          const e = t.querySelector(":scope > h3");
          if (!e) return;
          const a = t.querySelectorAll(".diary"),
            n = [...a].filter((t) => /\bdone\b|\bclaimed\b/.test(t.className) || !t.querySelector("button")).length,
            s = [...t.querySelectorAll('button[data-act="diary"]')].some((t) => !t.classList.contains("poor")),
            o = document.createElement("details");
          for (
            o.className = "panel fold",
              s && (o.open = !0),
              o.innerHTML = `<summary>${e.innerHTML} <small class="muted">${n}/${a.length} tiers</small>${s ? ' <b class="cb-green">· claim ready</b>' : ""}</summary>`,
              e.remove();
            t.firstChild;
          )
            o.appendChild(t.firstChild);
          t.replaceWith(o);
        });
      });
    })(VIEWS.diaries)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\ndetails.fold>summary{cursor:pointer;font-weight:700;list-style:none;padding:2px 0}details.fold>summary::-webkit-details-marker{display:none}\ndetails.fold>summary::before{content:'▸ ';color:var(--gold,#f0b030)}details.fold[open]>summary::before{content:'▾ '}\ndetails.pets-fold{margin:8px 0}details.pets-fold>summary{font-size:1rem;padding:6px 2px}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zzb.js
