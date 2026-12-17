"use strict";
const SK_SKIP = () => "sailing" === UI.skill || COMBAT_SKILLS.includes(UI.skill);
function skClassify(t) {
  const e = t.className || "",
    s = (t.textContent || "").trim();
  return e.includes("skill-head")
    ? "head"
    : "tabs" === e || e.startsWith("tabs")
      ? "tabs"
      : e.includes("stage")
        ? "stage"
        : e.includes("worker-row")
          ? "worker"
          : "list" === e
            ? "list"
            : "chips" === e
              ? "chips"
              : e.includes("milestones") || e.includes("prestige-row") || e.includes("next-lvl")
                ? "prog"
                : e.includes("outfit-row")
                  ? "outfit"
                  : e.includes("spec-panel")
                    ? "spec"
                    : e.includes("tool-row")
                      ? "tool"
                      : e.includes("worker-note") || /Auto-supply/.test(s)
                        ? "work"
                        : /shooting star|Shooting star|🌠/.test(s)
                          ? "star"
                          : /Bird house/.test(s)
                            ? "bird"
                            : e.includes("museum")
                              ? "museum"
                              : "info";
}
const SK_LABEL = {
    spec: (t) => `⭐ ${(t.textContent.match(/(\d+)\/3/) || [, 0])[1]}/3`,
    tool: (t) => `🛠️ Tool ×${(t.textContent.match(/×\s?([\d.]+)/) || [, 1])[1]}`,
    outfit: (t) => `👕 ${(t.textContent.match(/(\d)\/4/) || [, 0])[1]}/4`,
    prog: () => "📈 Progress",
    work: (t) => `👷 Cap ${(t.textContent.match(/Worker cap (\d+)/) || [, workerCap()])[1]}`,
    star: () => "🌠 Star",
    bird: () => "🏠 Bird houses",
    museum: () => "🏛️ Museum",
    info: () => "💡 Tips",
  },
  SK_ORDER = ["spec", "tool", "star", "bird", "museum", "work", "outfit", "prog", "info"];
function boot47() {
  (boot46(), (UI.force = !0), render());
}
((viewSkill = ((t) =>
  function () {
    const e = t();
    if (SK_SKIP()) return e;
    const s = document.createElement("template");
    s.innerHTML = e;
    const o = [...s.content.children];
    if (!o.some((t) => "stage" === skClassify(t))) return e;
    const r = o.findIndex((t) => "list" === skClassify(t)),
      n = {},
      i = [],
      a = [];
    o.forEach((t, e) => {
      const s = skClassify(t);
      "head" === s || "tabs" === s ? i.push(t.outerHTML) : r >= 0 && e > r ? a.push(t.outerHTML) : (n[s] ||= []).push(t);
    });
    const l = n.worker?.[0];
    let c = "";
    if (l) {
      l.classList.add("compact");
      const t = l.querySelector(".tiny");
      t && ((c = `<p class="small muted">${t.innerHTML}</p>`), t.remove());
    }
    const d = `<div class="sk-sticky">${(n.stage || []).map((t) => t.outerHTML).join("")}${l ? l.outerHTML : ""}</div>`,
      u = SK_ORDER.filter((t) => n[t]?.length),
      k = u.includes(UI.skDrawer) ? UI.skDrawer : null,
      p = u
        .map((t) => {
          const e = n[t][0],
            s =
              ("star" === t && !/No shooting star/.test(e.textContent)) ||
              ("bird" === t && /ready|Collect/i.test(e.textContent)) ||
              ("spec" === t && e.querySelector(".glow"));
          return `<button class="skc ${k === t ? "on" : ""} ${s ? "hot" : ""}" data-act="sk-drawer" data-id="${t}">${SK_LABEL[t](e)}</button>`;
        })
        .join(""),
      m = u
        .map(
          (t) =>
            `<div class="sk-drawer ${k === t ? "open" : ""}" data-drawer="${t}">${"work" === t ? c : ""}${n[t].map((t) => t.outerHTML).join("")}</div>`,
        )
        .join(""),
      w = u.length ? `<div class="sk-chips">${p}</div>${m}` : "";
    return (
      i.join("") +
      d +
      w +
      (n.chips || []).map((t) => (t.classList.add("one-row"), t.outerHTML)).join("") +
      (r >= 0 ? o[r].outerHTML : "") +
      a.join("")
    );
  })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view ? t() + "|dr" + (UI.skDrawer || "") : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="sk-drawer"]');
      e && (t.stopImmediatePropagation(), (UI.skDrawer = UI.skDrawer === e.dataset.id ? null : e.dataset.id), (UI.force = !0), render());
    },
    !0,
  ));
//# sourceURL=ext47.js
