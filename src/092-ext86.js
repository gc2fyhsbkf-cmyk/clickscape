"use strict";
const SKILLS_FULL = VIEWS.skills,
  GRID_KEEP = (e) => e.classList.contains("skill-grid") || e.classList.contains("title-panel");
function splitSkills() {
  const e = document.createElement("template");
  e.innerHTML = SKILLS_FULL();
  const t = [],
    n = [],
    s = [];
  for (const o of [...e.content.children])
    o.classList.contains("title-panel")
      ? (s.push(o.outerHTML), n.push(o.outerHTML))
      : GRID_KEEP(o)
        ? n.push(o.outerHTML)
        : t.push(o.outerHTML);
  return { home: t, grid: n, title: s };
}
function renderNav() {
  const e = document.getElementById("nav");
  e &&
    (e.innerHTML = NAV.map(
      ([e, t, n]) => `<button data-nav="${e}" class="${UI.view === e ? "on" : ""}"><span>${t}</span><small>${n}</small></button>`,
    ).join(""));
}
((VIEWS.skills = function () {
  return splitSkills().grid.join("");
}),
  (VIEWS.home = function () {
    const { home: e, title: t } = splitSkills();
    return (
      '<div class="panel home-head"><h2>🏠 Home</h2><small class="muted">Everything that needs you, in one place.</small></div>' +
      t.join("") +
      e.join("") +
      '<div class="home-quick"><button class="btn" data-nav="ascension">🌀 Ascension</button><button class="btn" data-nav="house">🏰 House</button><button class="btn" data-nav="msglog">📜 Messages</button></div>'
    );
  }),
  (viewSig = ((e) =>
    function () {
      if ("home" !== UI.view) return e();
      const t = UI.view;
      UI.view = "skills";
      try {
        return "home|" + e();
      } finally {
        UI.view = t;
      }
    })(viewSig)),
  (navAlerts = ((e) =>
    function () {
      const t = e() || {};
      try {
        const e = splitSkills().home.join("");
        t.home = /ready|Hand in|Collect|Choose a boon|Proclaim/i.test(e);
      } catch (e) {}
      return t;
    })(navAlerts)),
  NAV.some((e) => "home" === e[0]) || NAV.unshift(["home", "🏠", "Home"]));
const css86 = document.createElement("style");
function boot86() {
  (boot85(), renderNav(), (UI.view = "home"), (UI.force = !0), render());
}
((css86.textContent =
  "#nav{gap:2px;grid-template-columns:repeat(7,1fr)}#nav button small{font-size:.58rem;letter-spacing:-.01em}\n.home-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.home-head h2{margin:0}\n.home-quick{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}"),
  document.head.appendChild(css86));
//# sourceURL=ext86.js
