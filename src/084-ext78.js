"use strict";
for (const t of Object.values(ITEMS))
  ("mattock" !== t.kind && "mattock" !== t.slot) || (t.name = t.name.replace(/mattock/g, "crowbar").replace(/Mattock/g, "Crowbar"));
((STATIONS.dig.toolName = "crowbar"),
  PETS.mole && Object.assign(PETS.mole, { name: "Rivet the Magpie", icon: "🐦‍⬛", desc: "+10% Salvaging speed" }));
{
  const t = UPGRADES.find((t) => "ancient_brush" === t.id);
  t && Object.assign(t, { name: "Pneumatic Crowbar", icon: "🔧", desc: "Salvaging ×2 (tap & workers)", items: { metal_scrap: 5e3 } });
}
const MATTOCK_RE = /(?<![\w'"=-])([Mm])attock(s?)(?![\w"])/g,
  fixMattock = (t) => ("string" == typeof t ? t.replace(MATTOCK_RE, (t, o, e) => ("M" === o ? "Crowbar" : "crowbar") + e) : t),
  FLOAT_RE = /(\d+)\.(\d*?)(0{6,}\d{1,3}|9{6,}\d{0,3})(?!\d)/g,
  fixFloats = (t) =>
    "string" == typeof t
      ? t.replace(FLOAT_RE, (t, o, e) => {
          const a = (+t).toFixed(e.length);
          return String(+a);
        })
      : t;
function boot78() {
  (boot77(), (UI.force = !0), render());
}
((rebrand = ((t) =>
  function (o) {
    return fixMattock(fixFloats(t(o)));
  })(rebrand)),
  (toast = ((t) =>
    function (o, ...e) {
      return t(fixMattock(fixFloats(o)), ...e);
    })(toast)),
  (openModal = ((t) =>
    function (o, ...e) {
      return t(fixMattock(fixFloats(o)), ...e);
    })(openModal)),
  (offlineHours = ((t) =>
    function () {
      return Math.round(100 * t()) / 100;
    })(offlineHours)));
//# sourceURL=ext78.js
