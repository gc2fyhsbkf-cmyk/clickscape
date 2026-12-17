"use strict";
function saveUnforge(t) {
  return "string" == typeof t && t.includes("__t") ? t.replace(/"([a-z0-9_]+?)((?:__t\d+)+)(__q\d)?"/g, '"$1$3"') : t;
}
try {
  const t = localStorage.getItem(SAVE_KEY),
    e = saveUnforge(t);
  e !== t && localStorage.setItem(SAVE_KEY, e);
} catch (t) {}
//# sourceURL=savefix.js
