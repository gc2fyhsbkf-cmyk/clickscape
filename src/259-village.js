function vgBuild(id) {
  const a = ACTIONS[id];
  if (!a || a.retired || a._lock) return toast("That build is not open yet.", "warn", 3e3);
  const miss = Object.entries(a.inp || {}).filter(([i, q]) => have(i) < q);
  if (miss.length)
    return toast(`🔨 Still need ${miss.map(([i, q]) => `<b>${fmt(q - have(i))}</b> ${ITEMS[i]?.name || i}`).join(", ")}.`, "warn", 4500);
  const xp0 = S.xp?.construction || 0;
  if (doYield("workbench", a, 1, 1) > 0) {
    const g = Math.round((S.xp?.construction || 0) - xp0);
    g > 0 && toast(`🔨 Built! +${fmt(g)} Carpentry XP`, "pet", 2500);
    try {
      (hxSync(), recalc());
    } catch (e) {}
    ((UI.force = !0), render());
  }
}
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="hx-go"]');
    b && (e.stopImmediatePropagation(), e.preventDefault(), vgBuild(b.dataset.id));
  },
  !0,
);
const vgCan = (id) => {
  const a = ACTIONS[id];
  return !!a && !a.retired && !a._lock && Object.entries(a.inp || {}).every(([i, q]) => have(i) >= q);
};
((VIEWS.village = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    return (
      (h = h.replace(
        /<button class="btn( small)?" data-act="hx-go" data-id="([^"]+)">[^<]*<\/button>/g,
        (m, sm, id) => `<button class="btn${sm || ""} ${vgCan(id) ? "vg-ok" : "vg-no"}" data-act="hx-go" data-id="${id}">🔨 Build</button>`,
      )),
      h
        .replace(/Build them up in Carpentry \(Workbench\) with/, "Build them up right here with")
        .replace(/in Carpentry \(Workbench\)/g, "here in the Village")
    );
  })(VIEWS.village)),
  (toast = ((o) =>
    function (m) {
      return (
        "string" == typeof m && (arguments[0] = m.replace(/in Carpentry \(Workbench\)/g, "in the Village")),
        o.apply(this, arguments)
      );
    })(toast)));
try {
  for (const a of [...(STATION_ACTIONS.workbench || [])])
    a &&
      /^hx_f_/.test(a.id) &&
      ((a.st = "sawmill"),
      STATION_ACTIONS.workbench.splice(STATION_ACTIONS.workbench.indexOf(a), 1),
      (STATION_ACTIONS.sawmill ||= []).push(a));
} catch (e) {}
try {
  SKILL_STATIONS.construction = SKILL_STATIONS.construction.filter((s) => "workbench" !== s);
} catch (e) {}
function vgRetireBench() {
  if (!S || !S.workers) return;
  const n = S.workers.workbench || 0;
  if (n > 0) {
    let cap = 1 / 0;
    try {
      cap = hxCapOf("sawmill");
    } catch (e) {}
    const cur = S.workers.sawmill || 0,
      mv = Math.max(0, Math.min(n, cap - cur));
    ((S.workers.sawmill = cur + mv), (S.workers.workbench = 0), mv < n && (S.coins = (S.coins || 0) + 1e3 * (n - mv)));
  }
  "workbench" === UI.station?.construction && (UI.station.construction = "sawmill");
}
try {
  vgRetireBench();
} catch (e) {}
setTimeout(() => {
  try {
    (vgRetireBench(), recalc(), (UI.force = !0));
  } catch (e) {}
}, 0);
{
  const s = document.createElement("style");
  ((s.textContent = ".vg-no{opacity:.55;filter:saturate(.5)}.vg-ok{box-shadow:0 0 0 1px #ffd86a,0 0 10px rgba(255,216,106,.35)}"),
    document.head.appendChild(s));
}
//# sourceURL=village.js
