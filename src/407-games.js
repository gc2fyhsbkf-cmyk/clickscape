"use strict";
// v14.66 · Riddle Box mini-games: short skill games in a "quick prompt, do it, GREAT!" style.
// A miss never costs anything: the attempt restarts. Harder boxes = tighter windows and more hits.
// Forge strike (Smithing), Bite! (Fishing), Timber! (Woodcutting), Lock picking (Thieving), Herb sorting (Brewing).
const RBG_D = { easy: 0, medium: 1, hard: 2, elite: 3 },
  RBG_DEF = {
    forge: { name: "Forge strike", word: "STRIKE!", how: "Tap when the marker is in the glow.", need: [3, 3, 4, 5] },
    bite: { name: "Bite!", word: "WAIT FOR IT…", how: "Tap when the float goes under. Not on a nibble!", need: [2, 3, 3, 4] },
    timber: { name: "Timber!", word: "CHOP!", how: "The wind sways the tree. Tap the side it leans towards.", need: [4, 5, 6, 7] },
    lock: { name: "Lock picking", word: "PICK IT!", how: "Hold to slide the pick. Let go on the pin.", need: [3, 3, 4, 5] },
    herb: { name: "Herb sorting", word: "SORT!", how: "Tap the basket that matches the falling herb.", need: [5, 6, 8, 10] },
  };
const rbgArt = (p) => artURL(`art/f/${p}.webp`);
function rbgMake(t) {
  const g = rbpShuffle(Object.keys(RBG_DEF))[0],
    d = RBG_D[t] ?? 1;
  return { type: "game", g: g, d: d, need: RBG_DEF[g].need[d], got: 0 };
}
makeClueStep = ((o) =>
  function (t, i) {
    try {
      if (i > 0 && RBX_TIERS.includes(t) && Math.random() < 0.35) return rbgMake(t);
    } catch (e) {}
    return o.apply(this, arguments);
  })(makeClueStep);
clueStepText = ((o) =>
  function (s) {
    if (s?.type === "game") return `<b>${RBG_DEF[s.g].name}</b>: ${RBG_DEF[s.g].how}`;
    return o.apply(this, arguments);
  })(clueStepText);
// what to show: things from the player's own game
function rbgBar() {
  const a = rbxActs("furnace", (x) => /_bar$/.test(Object.keys(x.out || {})[0] || "")).pop();
  return a ? Object.keys(a.out)[0] : "bronze_bar";
}
function rbgFish() {
  const a = rbxActs("fish", (x) => !x.inp && /^raw_/.test(Object.keys(x.out || {})[0] || "")).pop();
  return a ? Object.keys(a.out)[0] : "raw_shrimp";
}
function rbgHerbs() {
  const k = [1, 2, 3, 4, 5, 6, 7].filter((n) => ITEMS[`mherb_${n}`] && (n <= 3 || !ACTIONS[`fa_mherb_${n}`]?._lock));
  const top = Math.max(3, k[k.length - 1] || 3);
  return [top - 2, top - 1, top].map((n) => `mherb_${n}`);
}
function rbgHTML(s) {
  const pips = `<div class="rbg-pips">${Array.from({ length: s.need }, (_, i) => `<i class="${i < s.got ? "on" : ""}"></i>`).join("")}</div>`;
  let inner = "";
  if ("forge" === s.g)
    inner = `<div class="rbg-scene" style="background-image:url(${rbgArt("smith/bg")})"><img class="rbg-anvil" src="${rbgArt("smith/anvil")}" alt=""><span class="rbg-ico rbg-bar">${itemIcon(rbgBar())}</span></div><div class="rbg-meter"><i class="z"></i><i class="m"></i></div>`;
  else if ("bite" === s.g)
    inner = `<div class="rbg-scene water" style="background-image:url(${rbgArt("fish/area_pond")})"><div class="rbg-ripple"></div><div class="rbg-float"><i></i></div><span class="rbg-ico rbg-catch">${itemIcon(rbgFish())}</span></div>`;
  else if ("timber" === s.g)
    inner = `<div class="rbg-scene" style="background-image:url(${rbgArt("forest/bg")})"><div class="rbg-wind"></div><img class="rbg-tree" src="${rbgArt("forest/oak")}" alt=""><span class="rbg-side l">◀ tap</span><span class="rbg-side r">tap ▶</span></div>`;
  else if ("lock" === s.g)
    inner = `<div class="rbg-scene dark" style="background-image:url(${rbgArt("thieve/bg")})"><div class="rbg-lockbox"><div class="rbg-track"><i class="pin"></i><i class="pick"></i></div><small>Hold anywhere here</small></div></div>`;
  else if ("herb" === s.g) {
    const H = rbgHerbs();
    inner = `<div class="rbg-scene" style="background-image:url(${rbgArt("herb/bg")})"><span class="rbg-ico rbg-fall"></span></div><div class="rbg-baskets">${H.map((id, i) => `<button class="rbg-bk" data-b="${i}">${itemIcon(id)}<small>${esc(ITEMS[id].name)}</small></button>`).join("")}</div>`;
  }
  return `<div class="rbg rbg-${s.g}" data-g="${s.g}">${pips}${inner}<div class="rbg-say"></div></div>`;
}
VIEWS.clue = ((o) =>
  function () {
    const A = S.clues?.active,
      s = A?.steps?.[A.idx];
    if (!s || "game" !== s.type) return o.apply(this, arguments);
    let h;
    A.steps[A.idx] = { type: "riddle", q: "@@RBG@@", opts: [] };
    try {
      h = o.apply(this, arguments);
    } finally {
      A.steps[A.idx] = s;
    }
    setTimeout(rbgEnsure, 0);
    return h.replace(/[“"]@@RBG@@[”"]/, clueStepText(s)).replace('<div class="riddle"></div>', rbgHTML(s));
  })(VIEWS.clue);
// ---------- engine ----------
let RBG = null; // live state for the current game (not saved)
const rbgStep = () => {
  const A = S.clues?.active,
    s = A?.steps?.[A.idx];
  return s && "game" === s.type ? s : null;
};
const rbgHost = () => document.querySelector(".rbg");
function rbgSay(txt, cls = "", ms = 700) {
  const h = rbgHost()?.querySelector(".rbg-say");
  if (!h) return;
  h.className = `rbg-say show ${cls}`;
  h.textContent = txt;
  clearTimeout(rbgSay.t);
  rbgSay.t = setTimeout(() => {
    const x = rbgHost()?.querySelector(".rbg-say");
    x && (x.className = "rbg-say");
  }, ms);
}
function rbgPips(s) {
  const p = rbgHost()?.querySelectorAll(".rbg-pips i");
  p && p.forEach((e, i) => e.classList.toggle("on", i < s.got));
}
function rbgHit(s, word) {
  s.got++;
  rbgPips(s);
  try {
    SFX.play(s.got >= s.need ? "rare" : "click");
  } catch (e) {}
  if (s.got >= s.need) {
    rbgSay("GREAT!", "win", 900);
    RBG.done = 1;
    setTimeout(() => {
      RBG = null;
      clueAdvance();
      UI.force = !0;
      render();
      save();
    }, 800);
  } else rbgSay(word, "good", 550);
}
function rbgMiss(word) {
  rbgSay(word, "bad", 800);
  try {
    navigator.vibrate?.(40);
  } catch (e) {}
}
function rbgEnsure() {
  const s = rbgStep();
  if (!s || "clue" !== UI.view || !rbgHost()) return;
  if (RBG && RBG.s === s) return;
  RBG = { s: s, t0: performance.now(), last: performance.now(), go: 0, done: 0 };
  rbgInit(s);
  rbgSay(RBG_DEF[s.g].word, "start", 900);
  requestAnimationFrame(rbgLoop);
}
const rnd01 = (a, b) => a + Math.random() * (b - a);
function rbgInit(s) {
  const d = s.d;
  if ("forge" === s.g) Object.assign(RBG, { zw: [0.26, 0.2, 0.15, 0.11][d], sp: [0.85, 1.15, 1.45, 1.8][d], zc: rnd01(0.25, 0.75), ph: 0 });
  if ("bite" === s.g) Object.assign(RBG, { win: [1.0, 0.8, 0.65, 0.5][d], st: "wait", next: rnd01(1.2, 2.6), ev: 0, nib: 0 });
  if ("timber" === s.g) Object.assign(RBG, { flip: [1.7, 1.35, 1.05, 0.8][d], lean: Math.random() < 0.5 ? -1 : 1, ang: 0, nt: 0 });
  if ("lock" === s.g) Object.assign(RBG, { tol: [0.07, 0.055, 0.045, 0.035][d], sp: [0.42, 0.52, 0.65, 0.8][d], pos: 0, pin: rnd01(0.35, 0.9), hold: 0 });
  if ("herb" === s.g) Object.assign(RBG, { fall: [3.2, 2.7, 2.2, 1.8][d], y: 0, k: randInt(0, 2), miss: 0, H: rbgHerbs() });
}
function rbgLoop(now) {
  if (!RBG) return;
  const s = RBG.s;
  if (s !== rbgStep() || "clue" !== UI.view) return void (RBG = null);
  const dt = Math.min(0.05, (now - RBG.last) / 1e3);
  RBG.last = now;
  const h = rbgHost();
  const live = now - RBG.t0 > 900 && !RBG.done; // the prompt word shows first
  RBG.go = live ? 1 : 0;
  if (h) {
    if ("forge" === s.g) {
      live && (RBG.ph += dt * RBG.sp * Math.PI);
      const x = 0.5 + 0.5 * Math.sin(RBG.ph);
      RBG.x = x;
      const z = h.querySelector(".rbg-meter .z"),
        m = h.querySelector(".rbg-meter .m");
      z && ((z.style.left = `${(RBG.zc - RBG.zw / 2) * 100}%`), (z.style.width = `${RBG.zw * 100}%`));
      m && (m.style.left = `${x * 100}%`);
    } else if ("bite" === s.g) {
      if (live) {
        RBG.next -= dt;
        if ("wait" === RBG.st && RBG.next <= 0) {
          if (Math.random() < (RBG.nib < 2 ? 0.45 : 0.2)) ((RBG.st = "nibble"), (RBG.ev = 0.4), RBG.nib++);
          else ((RBG.st = "bite"), (RBG.ev = RBG.win));
        } else if ("nibble" === RBG.st && (RBG.ev -= dt) <= 0) ((RBG.st = "wait"), (RBG.next = rnd01(0.5, 1.6)));
        else if ("bite" === RBG.st && (RBG.ev -= dt) <= 0) {
          ((RBG.st = "wait"), (RBG.next = rnd01(1, 2.2)), (RBG.nib = 0));
          rbgMiss("It got away!");
        }
      }
      const f = h.querySelector(".rbg-float"),
        tt = now / 1e3,
        y = "bite" === RBG.st ? 26 : "nibble" === RBG.st ? 5 * Math.sin(tt * 40) : 3 * Math.sin(tt * 2.4);
      f && ((f.style.transform = `translate(-50%,${y}px)`), f.classList.toggle("under", "bite" === RBG.st));
      h.querySelector(".rbg-ripple")?.classList.toggle("on", "wait" !== RBG.st);
    } else if ("timber" === s.g) {
      if (live && (RBG.nt -= dt) <= 0) ((RBG.nt = RBG.flip * rnd01(0.7, 1.3)), Math.random() < 0.6 && (RBG.lean *= -1));
      const target = live ? 11 * RBG.lean : 0;
      RBG.ang += (target - RBG.ang) * Math.min(1, dt * 5);
      const tr = h.querySelector(".rbg-tree");
      tr && (tr.style.transform = `translateX(-50%) rotate(${RBG.ang + 1.2 * Math.sin(now / 180)}deg)`);
      const w = h.querySelector(".rbg-wind");
      w && (w.className = `rbg-wind ${RBG.lean > 0 ? "r" : "l"}`);
    } else if ("lock" === s.g) {
      if (live && RBG.hold) {
        RBG.pos += dt * RBG.sp;
        if (RBG.pos > 1.02) ((RBG.pos = 0), (RBG.hold = 0), rbgMiss("Slipped!"));
      }
      const p = h.querySelector(".rbg-track .pick"),
        pin = h.querySelector(".rbg-track .pin");
      p && (p.style.left = `${RBG.pos * 100}%`);
      pin && ((pin.style.left = `${(RBG.pin - RBG.tol) * 100}%`), (pin.style.width = `${RBG.tol * 200}%`));
    } else if ("herb" === s.g) {
      if (live) {
        RBG.y += dt / RBG.fall;
        if (RBG.y >= 1) {
          RBG.miss++;
          rbgHerbMissed(s, "Dropped it!");
        }
      }
      const f = h.querySelector(".rbg-fall");
      if (f) {
        const id = RBG.H[RBG.k];
        f.dataset.id !== id && ((f.innerHTML = itemIcon(id)), (f.dataset.id = id));
        f.style.top = `${4 + RBG.y * 70}%`;
        f.style.opacity = live ? 1 : 0;
      }
    }
  }
  requestAnimationFrame(rbgLoop);
}
function rbgHerbMissed(s, word) {
  if (RBG.miss >= 3) ((s.got = 0), (RBG.miss = 0), rbgPips(s), rbgMiss("3 misses: start again"));
  else rbgMiss(word);
  RBG.y = 0;
  RBG.k = randInt(0, 2);
}
function rbgInput(e, kind) {
  const s = rbgStep();
  if (!s || !RBG || RBG.s !== s || !RBG.go || RBG.done) return;
  if ("forge" === s.g && "down" === kind) {
    Math.abs(RBG.x - RBG.zc) <= RBG.zw / 2 ? (rbgHit(s, "CLANG!"), (RBG.zc = rnd01(0.2, 0.8))) : ((s.got = 0), rbgPips(s), rbgMiss("Too cold! Again"));
  } else if ("bite" === s.g && "down" === kind) {
    if ("bite" === RBG.st) (rbgHit(s, "CAUGHT!"), (RBG.st = "wait"), (RBG.next = rnd01(1, 2.4)), (RBG.nib = 0));
    else (rbgMiss("Too early! It swam off"), (RBG.st = "wait"), (RBG.next = rnd01(1.2, 2.4)), (RBG.nib = 0));
  } else if ("timber" === s.g && "down" === kind) {
    const r = rbgHost().getBoundingClientRect(),
      side = e.clientX < r.left + r.width / 2 ? -1 : 1;
    side === RBG.lean && Math.abs(RBG.ang) > 4 ? rbgHit(s, "CHOP!") : (s.got > 0 && (s.got--, rbgPips(s)), rbgMiss("Other side!"));
  } else if ("lock" === s.g) {
    if ("down" === kind) RBG.hold = 1;
    else if ("up" === kind && RBG.hold) {
      RBG.hold = 0;
      if (Math.abs(RBG.pos - RBG.pin) <= RBG.tol) (rbgHit(s, "CLICK!"), (RBG.pin = rnd01(0.35, 0.9)));
      else rbgMiss("Missed the pin");
      RBG.pos = 0;
    }
  } else if ("herb" === s.g && "down" === kind) {
    const b = e.target.closest?.(".rbg-bk");
    if (!b) return;
    +b.dataset.b === RBG.k ? (rbgHit(s, "SORTED!"), (RBG.y = 0), (RBG.k = randInt(0, 2))) : (RBG.miss++, rbgHerbMissed(s, "Wrong basket"));
  }
}
window.addEventListener(
  "pointerdown",
  (e) => {
    if (!e.target.closest?.(".rbg")) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    rbgEnsure();
    rbgInput(e, "down");
  },
  { capture: !0, passive: !1 },
);
window.addEventListener(
  "pointerup",
  (e) => {
    RBG?.s?.g === "lock" && rbgInput(e, "up");
  },
  !0,
);
window.addEventListener(
  "click",
  (e) => {
    e.target.closest?.(".rbg") && e.stopImmediatePropagation();
  },
  !0,
);
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      rbgStep() && "clue" === UI.view && rbgEnsure();
    } catch (e) {}
    return r;
  })(render);
{
  const st = document.createElement("style");
  st.textContent = `
.rbg{position:relative;margin:8px 0;border-radius:12px;overflow:hidden;border:2px solid #000;background:#120d08;user-select:none;-webkit-user-select:none;touch-action:none;cursor:pointer}
.rbg-pips{position:absolute;z-index:4;top:6px;left:50%;transform:translateX(-50%);display:flex;gap:5px;padding:3px 7px;border-radius:10px;background:rgba(0,0,0,.55)}
.rbg-pips i{width:11px;height:11px;border-radius:50%;border:2px solid #c9a46a;background:transparent}.rbg-pips i.on{background:#3ee07a;border-color:#3ee07a}
.rbg-scene{position:relative;height:190px;background-size:cover;background-position:center}
.rbg-scene.dark::after{content:"";position:absolute;inset:0;background:rgba(5,4,10,.55)}
.rbg-say{position:absolute;z-index:5;left:50%;top:46%;transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;font:900 2rem/1 Georgia,serif;letter-spacing:.04em;color:#fff3c8;text-shadow:0 3px 0 #000,0 0 14px rgba(0,0,0,.9);white-space:nowrap;transition:transform .14s,opacity .14s}
.rbg-say.show{opacity:1;transform:translate(-50%,-50%) scale(1)}.rbg-say.good{color:#7dffaa}.rbg-say.bad{color:#ff8a6a;font-size:1.5rem}.rbg-say.win{color:#ffd84a;font-size:2.4rem}.rbg-say.start{font-size:1.8rem}
.rbg-ico .ico{width:100%;height:100%}
.rbg-anvil{position:absolute;left:50%;bottom:6px;width:46%;transform:translateX(-50%)}
.rbg-bar{position:absolute;left:50%;bottom:62px;width:64px;height:64px;transform:translateX(-50%);filter:drop-shadow(0 0 10px #ff8a2a) brightness(1.2) sepia(.4) saturate(2)}
.rbg-meter{position:relative;height:26px;margin:0;background:linear-gradient(90deg,#2a2f3a,#4a3a2a);border-top:2px solid #000}
.rbg-meter .z{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#ff6a1a,#ffd84a,#ff6a1a);box-shadow:0 0 12px #ff9a2a}
.rbg-meter .m{position:absolute;top:-4px;bottom:-4px;width:6px;margin-left:-3px;background:#fff;border:1px solid #000;border-radius:3px}
.rbg-scene.water .rbg-float{position:absolute;left:50%;top:48%;width:22px;height:30px}
.rbg-float i{display:block;width:22px;height:22px;border-radius:50%;background:linear-gradient(#e0302a 50%,#f4f0e8 50%);border:2px solid #000;box-shadow:0 2px 4px rgba(0,0,0,.5)}
.rbg-float.under i{opacity:.35}
.rbg-ripple{position:absolute;left:50%;top:54%;width:60px;height:16px;margin-left:-30px;border:2px solid rgba(255,255,255,.0);border-radius:50%;transition:border-color .15s}.rbg-ripple.on{border-color:rgba(255,255,255,.7)}
.rbg-catch{position:absolute;right:10px;bottom:8px;width:44px;height:44px;opacity:.9}
.rbg-tree{position:absolute;left:50%;bottom:-4px;height:92%;transform-origin:50% 100%}
.rbg-side{position:absolute;bottom:8px;font-size:.7rem;color:#fff3c8;background:rgba(0,0,0,.45);padding:2px 7px;border-radius:8px}.rbg-side.l{left:8px}.rbg-side.r{right:8px}
.rbg-wind{position:absolute;inset:0;opacity:.5;background:repeating-linear-gradient(0deg,transparent 0 22px,rgba(255,255,255,.18) 22px 24px);background-size:200% 100%;animation:rbgWind 1s linear infinite}.rbg-wind.l{animation-direction:reverse}
@keyframes rbgWind{from{background-position:0 0}to{background-position:-60px 0}}
.rbg-lockbox{position:absolute;z-index:2;left:8%;right:8%;top:40%;display:flex;flex-direction:column;gap:6px;align-items:center}
.rbg-track{position:relative;width:100%;height:30px;border-radius:6px;background:linear-gradient(#5a4a30,#2a2012);border:2px solid #000;box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}
.rbg-track .pin{position:absolute;top:3px;bottom:3px;border-radius:3px;background:rgba(255,216,74,.55);box-shadow:0 0 8px rgba(255,216,74,.6)}
.rbg-track .pick{position:absolute;top:-6px;bottom:-6px;width:4px;margin-left:-2px;background:#dfe6ee;border-radius:2px;box-shadow:0 0 4px #fff}
.rbg-lockbox small{color:#f3e6c8;font-size:.7rem}
.rbg-fall{position:absolute;left:50%;width:52px;height:52px;margin-left:-26px}
.rbg-baskets{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;background:#1a130c;border-top:2px solid #000}
.rbg-bk{font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;background:linear-gradient(#5a3e22,#3a2814);border:1px solid #000;cursor:pointer}
.rbg-bk .ico{width:34px;height:34px}.rbg-bk small{font-size:.62rem;color:#f3e6c8}`;
  document.head.appendChild(st);
}
//# sourceURL=games.js
