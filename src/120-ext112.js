"use strict";
const AGW = {
    field: { sky: ["#7ec8f0", "#cfeefa"], ground: "#5a9a3a", dirt: "#7a5a32", hill: "#6aaa4a", deco: "fence", obs: "hay", sun: "#fff2a0" },
    rooftop: {
      sky: ["#f08a4a", "#5a3a6a"],
      ground: "#6a3a2a",
      dirt: "#8a5a3a",
      hill: "#3a2a3a",
      deco: "houses",
      obs: "chimney",
      sun: "#ffd080",
    },
    desert: {
      sky: ["#f0c070", "#fae8c0"],
      ground: "#e0b060",
      dirt: "#c8964a",
      hill: "#d8a85a",
      deco: "dunes",
      obs: "cactus",
      sun: "#fff8d0",
    },
    city: { sky: ["#9ab0c8", "#dde6ee"], ground: "#8a8a8a", dirt: "#6a6a6a", hill: "#7a8090", deco: "towers", obs: "crate" },
    haunted: { sky: ["#1a1030", "#4a2a5a"], ground: "#2a2a2a", dirt: "#3a2a3a", hill: "#1a1a2a", deco: "deadtrees", obs: "tomb", moon: !0 },
    snow: { sky: ["#a8c8e8", "#eef6ff"], ground: "#f4f8ff", dirt: "#c8d8ea", hill: "#dce8f6", deco: "pines", obs: "snow", flakes: !0 },
    forest: { sky: ["#6aa8c8", "#c8e8d8"], ground: "#3a6a2a", dirt: "#5a4a2a", hill: "#2a5a2a", deco: "trees", obs: "log" },
    oasis: {
      sky: ["#f0a050", "#f8e0a0"],
      ground: "#d8a858",
      dirt: "#b8864a",
      hill: "#c89850",
      deco: "pyramids",
      obs: "pot",
      sun: "#fff0c0",
    },
    fjord: { sky: ["#0a2040", "#2a6a7a"], ground: "#cfe6f0", dirt: "#8ab0c8", hill: "#3a5a6a", deco: "aurora", obs: "ice" },
    castle: { sky: ["#6a8ab8", "#c8d8e8"], ground: "#6a6a5a", dirt: "#4a4a3a", hill: "#8a8a7a", deco: "walls", obs: "barricade" },
    crystal: { sky: ["#2a3a6a", "#8ac8f0"], ground: "#a8e0f0", dirt: "#6ab0d0", hill: "#5a8ac8", deco: "spires", obs: "crystal" },
    clouds: {
      sky: ["#4a8ad8", "#d8ecff"],
      ground: "#ffffff",
      dirt: "#dde8f6",
      hill: "#eef4ff",
      deco: "cloudbank",
      obs: "cloud",
      sun: "#fff8c0",
    },
    space: { sky: ["#05030f", "#1a1040"], ground: "#4a4a5a", dirt: "#2a2a3a", hill: "#2a2040", deco: "planet", obs: "moon", stars: !0 },
  },
  AGW_OF = {
    gnome: "field",
    draynor: "rooftop",
    alkharid: "desert",
    varrock: "city",
    canifis: "haunted",
    falador: "snow",
    seers: "forest",
    pollnivneach: "oasis",
    rellekka: "fjord",
    ardougne: "castle",
    prif: "crystal",
    celestial: "clouds",
    astral: "space",
  },
  agWorld = () => {
    const t = ACTIONS[S.target?.rooftop_course];
    return AGW[AGW_OF[t?.rooftop_course?.id || ""] || (t && t.lvl > 140 ? "space" : "field")];
  };
(Object.assign(AGR, {
  y: 0,
  vy: 0,
  hs: [],
  t: 0,
  score: 0,
  spawn: 1.2,
  last: 0,
  flash: 0,
  frame: 0,
  hold: !1,
  jt: 0,
  dust: [],
  stars: null,
}),
  (agiJump = function () {
    if (AGR.y <= 0.5) {
      ((AGR.vy = 300),
        (AGR.jt = 0),
        (AGR.hold = !0),
        AGR.dust.push(
          ...Array.from({ length: 4 }, () => ({ x: 46, y: 0, vx: -30 - 40 * Math.random(), vy: 20 + 30 * Math.random(), t: 0.4 })),
        ));
      try {
        SFX.play("click");
      } catch (t) {}
    }
  }));
const agiRelease = () => {
  AGR.hold = !1;
};
function drawRunner(t, e, l, a, i) {
  const o = i ? 0.6 : Math.sin(a),
    n = i ? -0.4 : Math.sin(a + Math.PI),
    f = l - 15 - (i ? 0 : 1.5 * Math.abs(Math.cos(a))),
    r = f - 13;
  ((t.fillStyle = "rgba(0,0,0,.25)"), t.beginPath(), t.ellipse(e + 7, l + 1 + 0, i ? 6 : 9, 2.5, 0, 0, 2 * Math.PI), t.fill());
  const limb = (e, l, a, i, o, n) => {
    const s = e + Math.sin(a) * i,
      f = l + Math.cos(a) * i;
    return (
      (t.strokeStyle = o),
      (t.lineWidth = n),
      (t.lineCap = "round"),
      t.beginPath(),
      t.moveTo(e, l),
      t.lineTo(s, f),
      t.stroke(),
      [s, f]
    );
  };
  let [c, h] = limb(e + 6, f, 0.7 * n, 8, "#3a2a1e", 4),
    [d, y] = limb(c, h, 0.7 * n - 0.6 - (i ? 0.6 : 0), 8, "#3a2a1e", 4);
  ((t.fillStyle = "#1e140c"),
    t.fillRect(d - 1, y - 2, 6, 3),
    limb(e + 7, r + 2, 0.9 * -o, 9, "#c89a74", 3),
    (t.fillStyle = "#2f62c8"),
    t.beginPath(),
    t.roundRect ? t.roundRect(e + 1, r - 1, 12, 15, 3) : t.rect(e + 1, r - 1, 12, 15),
    t.fill(),
    (t.fillStyle = "#5a8ae8"),
    t.fillRect(e + 2, r, 4, 13),
    (t.fillStyle = "#5a3a1e"),
    t.fillRect(e + 1, f - 3, 12, 3),
    (t.fillStyle = "#e8c060"),
    t.fillRect(e + 6, f - 3, 2, 3),
    ([c, h] = limb(e + 8, f, 0.7 * o, 8, "#4a3626", 4)),
    ([d, y] = limb(c, h, 0.7 * o - 0.6 - (i ? 0.6 : 0), 8, "#4a3626", 4)),
    (t.fillStyle = "#2a1a10"),
    t.fillRect(d - 1, y - 2, 7, 3),
    limb(e + 7, r + 2, 0.9 * o, 9, "#f0c8a0", 3),
    (t.fillStyle = "#f0c8a0"),
    t.beginPath(),
    t.arc(e + 8, r - 6, 5.5, 0, 2 * Math.PI),
    t.fill(),
    (t.fillStyle = "#6a3a1a"),
    t.beginPath(),
    t.arc(e + 7, r - 8, 5.6, 0.95 * Math.PI, 2.15 * Math.PI),
    t.fill(),
    t.fillRect(e + 2, r - 9, 4, 5),
    (t.fillStyle = "#1a1a1a"),
    t.fillRect(e + 10, r - 7, 1.6, 1.8),
    (t.fillStyle = "#e85a4a"),
    t.fillRect(e + 3, r - 3, 2, 1));
}
function drawDeco(t, e, l, a, i, o, n) {
  const par = (t, e) => ((((-o * n * t) % e) + e) % e) - e;
  if (i.stars) {
    ((AGR.stars ||= Array.from({ length: 40 }, () => [Math.random(), 0.7 * Math.random(), Math.random()])), (t.fillStyle = "#fff"));
    for (const [a, i, s] of AGR.stars)
      ((t.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(2 * o + 9 * s))),
        t.fillRect((((a * e - o * n * 0.05) % e) + e) % e, i * l, s > 0.8 ? 2 : 1, s > 0.8 ? 2 : 1));
    t.globalAlpha = 1;
  }
  (i.sun && ((t.fillStyle = i.sun), t.beginPath(), t.arc(e - 40, 22, 12, 0, 2 * Math.PI), t.fill()),
    i.moon &&
      ((t.fillStyle = "#f0ecd0"),
      t.beginPath(),
      t.arc(e - 40, 22, 11, 0, 2 * Math.PI),
      t.fill(),
      (t.fillStyle = i.sky[0]),
      t.beginPath(),
      t.arc(e - 35, 19, 10, 0, 2 * Math.PI),
      t.fill()),
    (t.fillStyle = i.hill));
  const s = i.deco;
  if ("houses" === s || "towers" === s || "walls" === s)
    for (let l = par(0.3, 70); l < e + 70; l += 70) {
      const e = "walls" === s ? 34 : 22 + ((7 * l + 1e3) % 30);
      if (
        (t.fillRect(l, a - e, 52, e),
        "houses" === s && (t.beginPath(), t.moveTo(l - 4, a - e), t.lineTo(l + 26, a - e - 14), t.lineTo(l + 56, a - e), t.fill()),
        "walls" === s)
      )
        for (let i = 0; i < 52; i += 12) t.fillRect(l + i, a - e - 6, 7, 6);
      if ("towers" === s) {
        t.fillStyle = "rgba(255,240,180,.5)";
        for (let i = 6; i < 46; i += 12) t.fillRect(l + i, a - e + 6, 4, 5);
        t.fillStyle = i.hill;
      }
    }
  else if ("pines" === s || "trees" === s || "deadtrees" === s)
    for (let l = par(0.35, 46); l < e + 46; l += 46)
      "deadtrees" === s
        ? ((t.strokeStyle = i.hill),
          (t.lineWidth = 3),
          t.beginPath(),
          t.moveTo(l, a),
          t.lineTo(l, a - 34),
          t.moveTo(l, a - 22),
          t.lineTo(l - 9, a - 32),
          t.moveTo(l, a - 26),
          t.lineTo(l + 8, a - 36),
          t.stroke())
        : ((t.fillStyle = "pines" === s ? "#7a9ab8" : i.hill),
          t.beginPath(),
          t.moveTo(l - 12, a),
          t.lineTo(l, a - ("pines" === s ? 40 : 30)),
          t.lineTo(l + 12, a),
          t.fill(),
          "trees" === s && (t.beginPath(), t.arc(l, a - 30, 13, 0, 2 * Math.PI), t.fill()));
  else if ("pyramids" === s)
    for (let l = par(0.2, 140); l < e + 140; l += 140)
      (t.beginPath(), t.moveTo(l, a), t.lineTo(l + 40, a - 40), t.lineTo(l + 80, a), t.fill());
  else if ("spires" === s)
    for (let l = par(0.3, 60); l < e + 60; l += 60)
      ((t.fillStyle = "rgba(200,240,255,.55)"), t.beginPath(), t.moveTo(l, a), t.lineTo(l + 8, a - 46), t.lineTo(l + 16, a), t.fill());
  else if ("aurora" === s) {
    for (let l = 0; l < 3; l++) {
      ((t.strokeStyle = `rgba(${120 + 40 * l},255,${180 - 30 * l},.35)`), (t.lineWidth = 6), t.beginPath());
      for (let a = 0; a <= e; a += 10) t.lineTo(a, 16 + 8 * l + 6 * Math.sin(a / 40 + o + l));
      t.stroke();
    }
    t.fillStyle = i.hill;
    for (let l = par(0.2, 120); l < e + 120; l += 120)
      (t.beginPath(), t.moveTo(l, a), t.lineTo(l + 50, a - 36), t.lineTo(l + 110, a), t.fill());
  } else if ("cloudbank" === s) {
    t.fillStyle = "rgba(255,255,255,.85)";
    for (let l = par(0.25, 90); l < e + 90; l += 90)
      (t.beginPath(),
        t.arc(l, a - 6, 14, 0, 2 * Math.PI),
        t.arc(l + 16, a - 12, 18, 0, 2 * Math.PI),
        t.arc(l + 36, a - 6, 13, 0, 2 * Math.PI),
        t.fill());
  } else if ("planet" === s)
    ((t.fillStyle = "#3a7ad8"),
      t.beginPath(),
      t.arc(60, 30, 16, 0, 2 * Math.PI),
      t.fill(),
      (t.fillStyle = "#4ac86a"),
      t.beginPath(),
      t.arc(55, 26, 6, 0, 2 * Math.PI),
      t.arc(66, 35, 5, 0, 2 * Math.PI),
      t.fill(),
      (t.strokeStyle = "rgba(255,220,160,.6)"),
      (t.lineWidth = 2),
      t.beginPath(),
      t.ellipse(e - 70, 26, 18, 5, -0.3, 0, 2 * Math.PI),
      t.stroke(),
      (t.fillStyle = "#d8a86a"),
      t.beginPath(),
      t.arc(e - 70, 26, 9, 0, 2 * Math.PI),
      t.fill());
  else {
    for (let l = par(0.25, 110); l < e + 220; l += 110) (t.beginPath(), t.arc(l, a + 10, 50, Math.PI, 0), t.fill());
    if ("fence" === s) {
      t.fillStyle = "#a8865a";
      for (let l = par(0.6, 24); l < e + 24; l += 24) t.fillRect(l, a - 12, 3, 12);
      t.fillRect(0, a - 9, e, 2);
    }
  }
  if (i.flakes) {
    t.fillStyle = "#fff";
    for (let l = 0; l < 26; l++) {
      const i = (((53 * l - 30 * o) % e) + e) % e,
        n = (37 * l + 25 * o) % a;
      t.fillRect(i, n, 2, 2);
    }
  }
}
function drawObs(t, e, l, a) {
  const i = e.x,
    o = e.h,
    n = e.w,
    s = l - o,
    f = a.obs;
  if ((e.hit && (t.globalAlpha = 0.5), "hay" === f)) {
    ((t.fillStyle = "#e8c860"), t.fillRect(i, s, n, o), (t.strokeStyle = "#b8963a"), (t.lineWidth = 1));
    for (let e = s + 5; e < l; e += 6) (t.beginPath(), t.moveTo(i, e), t.lineTo(i + n, e), t.stroke());
    ((t.fillStyle = "#a8742a"), t.fillRect(i + n / 3, s, 2, o), t.fillRect(i + (2 * n) / 3, s, 2, o));
  } else if ("chimney" === f) {
    ((t.fillStyle = "#a8483a"), t.fillRect(i, s, n, o), (t.fillStyle = "#7a3028"));
    for (let e = s + 4; e < l; e += 6) t.fillRect(i, e, n, 1);
    ((t.fillStyle = "#4a2a20"), t.fillRect(i - 2, s - 3, n + 4, 4));
  } else if ("cactus" === f)
    ((t.fillStyle = "#4a9a4a"),
      t.fillRect(i + n / 2 - 3, s, 6, o),
      t.fillRect(i, s + 0.35 * o, 3, 0.35 * o),
      t.fillRect(i, s + 0.35 * o, n / 2, 3),
      t.fillRect(i + n - 3, s + 0.2 * o, 3, 0.3 * o),
      t.fillRect(i + n / 2, s + 0.45 * o, n / 2, 3));
  else if ("crate" === f)
    ((t.fillStyle = "#a87a4a"),
      t.fillRect(i, s, n, o),
      (t.strokeStyle = "#6a4a2a"),
      (t.lineWidth = 2),
      t.strokeRect(i + 1, s + 1, n - 2, o - 2),
      t.beginPath(),
      t.moveTo(i + 1, s + 1),
      t.lineTo(i + n - 1, l - 1),
      t.stroke());
  else if ("tomb" === f)
    ((t.fillStyle = "#8a8a9a"),
      t.beginPath(),
      t.moveTo(i, l),
      t.lineTo(i, s + 6),
      t.arc(i + n / 2, s + 6, n / 2, Math.PI, 0),
      t.lineTo(i + n, l),
      t.fill(),
      (t.fillStyle = "#5a5a6a"),
      t.fillRect(i + n / 2 - 1, s + 6, 2, 8),
      t.fillRect(i + n / 2 - 4, s + 8, 8, 2));
  else if ("snow" === f)
    ((t.fillStyle = "#ffffff"),
      o > 26
        ? (t.beginPath(),
          t.arc(i + n / 2, l - 9, 10, 0, 2 * Math.PI),
          t.arc(i + n / 2, l - 24, 7, 0, 2 * Math.PI),
          t.fill(),
          (t.fillStyle = "#f08a2a"),
          t.fillRect(i + n / 2 + 4, l - 25, 5, 2),
          (t.fillStyle = "#222"),
          t.fillRect(i + n / 2 + 1, l - 27, 2, 2))
        : (t.beginPath(),
          t.arc(i + n / 2, l - o / 2, o / 2, 0, 2 * Math.PI),
          t.fill(),
          (t.fillStyle = "#d8e4f4"),
          t.beginPath(),
          t.arc(i + n / 2 + 2, l - o / 2 + 2, o / 3, 0, 2 * Math.PI),
          t.fill()));
  else if ("log" === f)
    o > 26
      ? ((t.fillStyle = "#7a5230"),
        t.fillRect(i, s, n, o),
        (t.fillStyle = "#c89a5a"),
        t.beginPath(),
        t.ellipse(i + n / 2, s, n / 2, 3, 0, 0, 2 * Math.PI),
        t.fill())
      : ((t.fillStyle = "#7a5230"),
        t.fillRect(i, s, n, o),
        (t.fillStyle = "#c89a5a"),
        t.beginPath(),
        t.ellipse(i + n, s + o / 2, 3, o / 2, 0, 0, 2 * Math.PI),
        t.fill());
  else if ("pot" === f) {
    t.fillStyle = "#c8784a";
    const e = o > 26 ? 2 : 1;
    for (let a = 0; a < e; a++) {
      const e = l - 15 * (a + 1);
      (t.beginPath(), t.ellipse(i + n / 2, e + 8, n / 2, 7, 0, 0, 2 * Math.PI), t.fill(), t.fillRect(i + n / 2 - 3, e, 6, 3));
    }
  } else if ("ice" === f)
    ((t.fillStyle = "rgba(200,240,255,.9)"),
      t.fillRect(i, s, n, o),
      (t.fillStyle = "rgba(255,255,255,.8)"),
      t.fillRect(i + 2, s + 2, 3, o - 4));
  else if ("barricade" === f) {
    ((t.fillStyle = "#8a6a3a"),
      t.fillRect(i, s + 2, 3, o - 2),
      t.fillRect(i + n - 3, s + 2, 3, o - 2),
      (t.fillStyle = "#d84a3a"),
      t.fillRect(i - 2, s, n + 4, 4),
      (t.fillStyle = "#fff"));
    for (let e = 0; e < n + 4; e += 6) t.fillRect(i - 2 + e, s, 3, 4);
    o > 26 && ((t.fillStyle = "#d84a3a"), t.fillRect(i - 2, s + o / 2, n + 4, 4));
  } else
    "crystal" === f
      ? ((t.fillStyle = "rgba(160,220,255,.9)"),
        t.beginPath(),
        t.moveTo(i, l),
        t.lineTo(i + n / 2, s),
        t.lineTo(i + n, l),
        t.fill(),
        (t.fillStyle = "rgba(255,255,255,.7)"),
        t.beginPath(),
        t.moveTo(i + n / 2, s),
        t.lineTo(i + n / 2 + 3, l),
        t.lineTo(i + n / 2 - 1, l),
        t.fill())
      : "cloud" === f
        ? ((t.fillStyle = o > 26 ? "#6a7a9a" : "#e8eef8"),
          t.beginPath(),
          t.arc(i + n / 2, l - o / 2, o / 2, 0, 2 * Math.PI),
          t.arc(i + 4, l - o / 3, o / 3, 0, 2 * Math.PI),
          t.arc(i + n - 4, l - o / 3, o / 3, 0, 2 * Math.PI),
          t.fill(),
          o > 26 &&
            ((t.fillStyle = "#ffe04a"),
            t.beginPath(),
            t.moveTo(i + n / 2, l - 4),
            t.lineTo(i + n / 2 - 3, l + 4),
            t.lineTo(i + n / 2 + 2, l + 2),
            t.fill()))
        : "moon" === f &&
          ((t.fillStyle = o > 26 ? "#d8c8a8" : "#c8c8d0"),
          t.beginPath(),
          t.arc(i + n / 2, l - o / 2, o / 2, 0, 2 * Math.PI),
          t.fill(),
          (t.fillStyle = "rgba(0,0,0,.18)"),
          t.beginPath(),
          t.arc(i + n / 2 - o / 6, l - o / 2 - o / 8, o / 7, 0, 2 * Math.PI),
          t.arc(i + n / 2 + o / 5, l - o / 2 + o / 6, o / 9, 0, 2 * Math.PI),
          t.fill());
  t.globalAlpha = 1;
}
(window.addEventListener("pointerup", agiRelease),
  window.addEventListener("pointercancel", agiRelease),
  (agiLoop = function (t) {
    const e = document.getElementById("agi-run");
    if (!e) return void (AGR.run = !1);
    const l = Math.min(0.05, AGR.last ? (t - AGR.last) / 1e3 : 0.016);
    AGR.last = t;
    const a = e.clientWidth || 300,
      i = e.clientHeight || 110;
    (e.width === 2 * a && e.height === 2 * i) || ((e.width = 2 * a), (e.height = 2 * i));
    const o = e.getContext("2d");
    o.setTransform(2, 0, 0, 2, 0, 0);
    const n = agWorld(),
      s = ACTIONS[S.target.rooftop_course],
      f = 150 + 0.9 * (s?.lvl || 1) + Math.min(90, 1.5 * AGR.score);
    AGR.jt += l;
    const r = AGR.hold && AGR.vy > 0 && AGR.jt < 0.26 ? 520 : 1500;
    if (
      ((AGR.vy -= r * l),
      (AGR.y = Math.max(0, AGR.y + AGR.vy * l)),
      0 === AGR.y && AGR.vy < 0 && (AGR.vy = 0),
      (AGR.t += l),
      (AGR.spawn -= l),
      (AGR.frame += (l * f) / 22),
      AGR.spawn <= 0)
    ) {
      const t = Math.random() < Math.min(0.45, 0.15 + (s?.lvl || 1) / 300);
      (AGR.hs.push({ x: a + 10, h: t ? 34 + 6 * Math.random() : 13 + 6 * Math.random(), w: t ? 16 : 14 + 8 * Math.random(), done: !1 }),
        (AGR.spawn = (0.7 + 1.5 * Math.random()) * (170 / f) + (t ? 0.25 : 0)));
    }
    const c = i - 16;
    for (const t of AGR.hs) {
      if (((t.x -= f * l), !t.done && t.x < 53 && t.x + t.w > 42 && AGR.y < t.h - 3)) {
        ((t.done = !0), (t.hit = !0), (AGR.score = 0), (AGR.flash = 0.35));
        try {
          SFX.play("slip");
        } catch (t) {}
        floaterOn("#agi-run", "Oof!", "bad");
      }
      if (!t.done && t.x + t.w < 40) {
        ((t.done = !0), AGR.score++, AGR.score > (S.agiHi || 0) && (S.agiHi = AGR.score));
        const e = produce("rooftop_course", (M.tap.rooftop_course || 1) * (t.h > 26 ? 3 : 2));
        floaterOn("#agi-run", e > 0 ? `+${fmtD(s.xp * e)} xp` : t.h > 26 ? "Big jump!" : "Hop!", "good");
      }
    }
    AGR.hs = AGR.hs.filter((t) => t.x > -30);
    const y = o.createLinearGradient(0, 0, 0, i);
    (y.addColorStop(0, n.sky[0]),
      y.addColorStop(1, n.sky[1]),
      (o.fillStyle = y),
      o.fillRect(0, 0, a, i),
      (AGR.flash = Math.max(0, AGR.flash - l)),
      drawDeco(o, a, i, c, n, AGR.t, f),
      (o.fillStyle = n.ground),
      o.fillRect(0, c, a, i - c),
      (o.fillStyle = n.dirt));
    for (let t = (-AGR.t * f) % 20; t < a; t += 20) o.fillRect(t, c + 6, 9, 2);
    for (const t of AGR.hs) drawObs(o, t, c, n);
    for (const t of AGR.dust)
      ((t.t -= l),
        (t.x += t.vx * l),
        (t.y += t.vy * l),
        (o.fillStyle = `rgba(220,210,190,${Math.max(0, t.t)})`),
        o.fillRect(t.x, c - t.y, 3, 3));
    ((AGR.dust = AGR.dust.filter((t) => t.t > 0)),
      AGR.y <= 0 && Math.random() < 6 * l && AGR.dust.push({ x: 42, y: 1, vx: -40, vy: 10, t: 0.3 }),
      drawRunner(o, 40, c - AGR.y, AGR.frame, AGR.y > 0.5),
      AGR.flash > 0 && ((o.fillStyle = `rgba(220,40,30,${(0.6 * AGR.flash).toFixed(2)})`), o.fillRect(0, 0, a, i)));
    const u = document.getElementById("agi-sc");
    u && (u.textContent = AGR.score);
    const g = document.getElementById("agi-hi");
    (g && (g.textContent = S.agiHi || 0), requestAnimationFrame(agiLoop));
  }),
  (VIEWS.skill = ((t) =>
    function () {
      return t().replace(
        /Tap to jump the hurdles · every hurdle cleared counts towards a lap/,
        "Tap to hop, hold to jump high · every hurdle cleared counts towards a lap",
      );
    })(VIEWS.skill)));
const THV = { x: 0.5, y: 0.5, vx: 0.32, vy: 0.24, last: 0, run: !1 };
function thvLoop(t) {
  const e = document.getElementById("thv-dot");
  if (!e) return void (THV.run = !1);
  const l = Math.min(0.05, THV.last ? (t - THV.last) / 1e3 : 0.016);
  THV.last = t;
  const a = ACTIONS[S.target.thieve],
    i = 0.8 + (a?.lvl || 1) / 70;
  if (
    ((THV.x += THV.vx * i * l),
    (THV.y += THV.vy * i * l),
    (THV.x < 0.08 || THV.x > 0.92) && ((THV.vx *= -1), (THV.x = Math.max(0.08, Math.min(0.92, THV.x)))),
    (THV.y < 0.15 || THV.y > 0.85) && ((THV.vy *= -1), (THV.y = Math.max(0.15, Math.min(0.85, THV.y)))),
    Math.random() < 0.8 * l)
  ) {
    const t = Math.random() * Math.PI * 2,
      e = Math.hypot(THV.vx, THV.vy);
    ((THV.vx = Math.cos(t) * e), (THV.vy = Math.sin(t) * e));
  }
  const o = Date.now() < (UI.stunUntil || 0);
  ((e.style.left = 100 * THV.x + "%"), (e.style.top = 100 * THV.y + "%"), e.classList.toggle("stun", o), requestAnimationFrame(thvLoop));
}
const thvSize = () => {
  const t = ACTIONS[S.target.thieve];
  return Math.max(30, 54 - (t?.lvl || 1) / 5);
};
((tapStation = ((t) =>
  function (e, l, a) {
    if ("thieve" !== e) return t.apply(this, arguments);
    const i = document.getElementById("thv-dot");
    if (!i) return t.apply(this, arguments);
    if (Date.now() < (UI.stunUntil || 0)) return void floater(l, a, "Stunned!", "bad");
    const o = i.getBoundingClientRect(),
      n = o.left + o.width / 2,
      s = o.top + o.height / 2;
    if (!(Math.hypot(l - n, a - s) <= o.width / 2 + 6)) {
      ((UI.stunUntil = Date.now() + 1200), floater(l, a, "Caught! Stunned…", "bad"));
      try {
        SFX.play("hurt");
      } catch (t) {}
      return;
    }
    const r = ACTIONS[S.target.thieve];
    if (!r) return;
    (S.stats.taps++, S.lifetime.taps++);
    const c = r.lvl;
    r.lvl = -1e3;
    let h = 0;
    try {
      const t = Math.max(1, r.hp - (S.prog.thieve || 0));
      h = produce("thieve", t);
    } finally {
      r.lvl = c;
    }
    if (h > 0 && LAST_FAIL < h) {
      floater(l, a, LAST_LOOT ? `+${LAST_LOOT}` : "Success!", "good");
      try {
        SFX.play("coin");
      } catch (t) {}
    } else h > 0 && floater(l, a, "Fumbled it", "bad");
    ((THV.vx = 0.7 * (Math.random() - 0.5)), (THV.vy = 0.6 * (Math.random() - 0.5)));
  })(tapStation)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      if ("thieving" !== UI.skill || "thieve" !== UI.curStation) return e;
      const l = thvSize();
      return (
        (e = e.replace(
          /(<div class="stage[^"]*" data-tap="thieve">)/,
          `$1<div class="thv-zone"><i id="thv-dot" style="width:${l}px;height:${l}px"><b>👛</b></i></div>`,
        )),
        (e = e.replace(
          /(<div class="stage-sub">TAP to [^<]*)/,
          '<div class="stage-sub">Tap the 👛 to pick a pocket · miss it and you\'re caught</div>$1',
        )),
        THV.run || ((THV.run = !0), (THV.last = 0), setTimeout(() => requestAnimationFrame(thvLoop), 0)),
        e
      );
    })(VIEWS.skill)));
const css110 = document.createElement("style");
((css110.textContent =
  "\n.stage .thv-zone{position:absolute !important;inset:0;grid-column:1/-1 !important;grid-row:auto;pointer-events:none;z-index:2 !important;overflow:hidden;border-radius:inherit}\n#thv-dot{position:absolute;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(255,240,160,.95),rgba(232,170,40,.85) 60%,rgba(140,90,20,.8));box-shadow:0 0 0 3px rgba(255,230,120,.35),0 0 14px rgba(255,210,80,.7);display:flex;align-items:center;justify-content:center;animation:thvPulse 1s ease-in-out infinite}\n#thv-dot b{font-size:18px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}\n#thv-dot.stun{filter:grayscale(1) brightness(.6);animation:none}\n@keyframes thvPulse{50%{box-shadow:0 0 0 6px rgba(255,230,120,.2),0 0 20px rgba(255,210,80,.9)}}\n"),
  document.head.appendChild(css110));
//# sourceURL=ext112.js
