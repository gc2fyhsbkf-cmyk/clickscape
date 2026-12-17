"use strict";
const SND_GAP = {
    rare: 2e3,
    coin: 1500,
    clue: 1500,
    pet: 1200,
    level: 900,
    ach: 1500,
    quality: 1500,
    chest: 800,
    legend: 1500,
    contract: 1200,
    error: 800,
  },
  SND_LAST = {};
let SND_WIN = [];
const sndOk = (t) => {
  const n = performance.now(),
    e = SND_GAP[t] ?? 160;
  return !(
    n - (SND_LAST[t] || -1e9) < e ||
    ((SND_WIN = SND_WIN.filter((t) => n - t < 1e3)), SND_WIN.length >= 8 || ((SND_LAST[t] = n), SND_WIN.push(n), 0))
  );
};
SFX.play = ((t) =>
  function (n) {
    if (sndOk(n)) return t.apply(this, arguments);
  })(SFX.play);
let BUZZ_T = 0;
function boot63() {
  boot62();
}
((buzz = ((t) =>
  function () {
    const n = Date.now();
    if (!(n - BUZZ_T < 1500)) return ((BUZZ_T = n), t.apply(this, arguments));
  })(buzz)),
  (function () {
    const t = CLOG.find((t) => "beyond" === t.id);
    if (t) {
      t.items = t.items
        .map((t) => {
          if (!/_undefined$/.test(t)) return t;
          const n = BEYOND_BOSSES.find((n) => t.startsWith(n[0] + "_")),
            e = n && `${n[0]}_${n[9]}`;
          return e && ITEMS[e] ? e : null;
        })
        .filter(Boolean);
      for (const t of BEYOND_BOSSES) {
        const n = SOURCES[`${t[0]}_undefined`];
        n && ((SOURCES[`${t[0]}_${t[9]}`] ||= []).push(...n), delete SOURCES[`${t[0]}_undefined`]);
      }
    }
  })());
//# sourceURL=ext63.js
