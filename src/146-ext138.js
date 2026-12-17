"use strict";
((AGR.dist = AGR.dist || 0),
  (drawDeco = function (t, e, a, r, o, n, i) {
    const par = (t, e) => ((((-i * t) % e) + e) % e) - e,
      idx = (t, e, a) => Math.round((a + i * t) / e);
    if (o.stars) {
      ((AGR.stars ||= Array.from({ length: 40 }, () => [Math.random(), 0.7 * Math.random(), Math.random()])), (t.fillStyle = "#fff"));
      for (const [r, o, s] of AGR.stars)
        ((t.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(2 * n + 9 * s))),
          t.fillRect((((r * e - 0.05 * i) % e) + e) % e, o * a, s > 0.8 ? 2 : 1, s > 0.8 ? 2 : 1));
      t.globalAlpha = 1;
    }
    (o.sun && ((t.fillStyle = o.sun), t.beginPath(), t.arc(e - 40, 22, 12, 0, 2 * Math.PI), t.fill()),
      o.moon &&
        ((t.fillStyle = "#f0ecd0"),
        t.beginPath(),
        t.arc(e - 40, 22, 11, 0, 2 * Math.PI),
        t.fill(),
        (t.fillStyle = o.sky[0]),
        t.beginPath(),
        t.arc(e - 35, 19, 10, 0, 2 * Math.PI),
        t.fill()),
      (t.fillStyle = o.hill));
    const s = o.deco;
    if ("houses" === s || "towers" === s || "walls" === s)
      for (let a = par(0.3, 70); a < e + 70; a += 70) {
        const e = idx(0.3, 70, a),
          n = "walls" === s ? 34 : 22 + ((37 * e + 11) % 5) * 7;
        if (
          (t.fillRect(a, r - n, 52, n),
          "houses" === s &&
            (t.beginPath(),
            t.moveTo(a - 4, r - n),
            t.lineTo(a + 26, r - n - 14),
            t.lineTo(a + 56, r - n),
            t.fill(),
            (t.fillStyle = "rgba(255,220,150,.35)"),
            t.fillRect(a + 10, r - n + 8, 6, 6),
            t.fillRect(a + 34, r - n + 8, 6, 6),
            (t.fillStyle = o.hill)),
          "walls" === s)
        )
          for (let e = 0; e < 52; e += 12) t.fillRect(a + e, r - n - 6, 7, 6);
        if ("towers" === s) {
          t.fillStyle = "rgba(255,240,180,.5)";
          for (let e = 6; e < 46; e += 12) t.fillRect(a + e, r - n + 6, 4, 5);
          t.fillStyle = o.hill;
        }
      }
    else if ("pines" === s || "trees" === s || "deadtrees" === s)
      for (let a = par(0.35, 46); a < e + 46; a += 46)
        "deadtrees" === s
          ? ((t.strokeStyle = o.hill),
            (t.lineWidth = 3),
            t.beginPath(),
            t.moveTo(a, r),
            t.lineTo(a, r - 34),
            t.moveTo(a, r - 22),
            t.lineTo(a - 9, r - 32),
            t.moveTo(a, r - 26),
            t.lineTo(a + 8, r - 36),
            t.stroke())
          : ((t.fillStyle = "pines" === s ? "#7a9ab8" : o.hill),
            t.beginPath(),
            t.moveTo(a - 12, r),
            t.lineTo(a, r - ("pines" === s ? 40 : 30)),
            t.lineTo(a + 12, r),
            t.fill(),
            "trees" === s && (t.beginPath(), t.arc(a, r - 30, 13, 0, 2 * Math.PI), t.fill()));
    else if ("pyramids" === s)
      for (let a = par(0.2, 140); a < e + 140; a += 140)
        (t.beginPath(), t.moveTo(a, r), t.lineTo(a + 40, r - 40), t.lineTo(a + 80, r), t.fill());
    else if ("spires" === s)
      for (let a = par(0.3, 60); a < e + 60; a += 60)
        ((t.fillStyle = "rgba(200,240,255,.55)"), t.beginPath(), t.moveTo(a, r), t.lineTo(a + 8, r - 46), t.lineTo(a + 16, r), t.fill());
    else if ("aurora" === s) {
      for (let a = 0; a < 3; a++) {
        ((t.strokeStyle = `rgba(${120 + 40 * a},255,${180 - 30 * a},.35)`), (t.lineWidth = 6), t.beginPath());
        for (let r = 0; r <= e; r += 10) t.lineTo(r, 16 + 8 * a + 6 * Math.sin(r / 40 + n + a));
        t.stroke();
      }
      t.fillStyle = o.hill;
      for (let a = par(0.2, 120); a < e + 120; a += 120)
        (t.beginPath(), t.moveTo(a, r), t.lineTo(a + 50, r - 36), t.lineTo(a + 110, r), t.fill());
    } else if ("cloudbank" === s) {
      t.fillStyle = "rgba(255,255,255,.85)";
      for (let a = par(0.25, 90); a < e + 90; a += 90)
        (t.beginPath(),
          t.arc(a, r - 6, 14, 0, 2 * Math.PI),
          t.arc(a + 16, r - 12, 18, 0, 2 * Math.PI),
          t.arc(a + 36, r - 6, 13, 0, 2 * Math.PI),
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
      for (let a = par(0.25, 110); a < e + 220; a += 110) (t.beginPath(), t.arc(a, r + 10, 50, Math.PI, 0), t.fill());
      if ("fence" === s) {
        t.fillStyle = "#a8865a";
        for (let a = par(0.6, 24); a < e + 24; a += 24) t.fillRect(a, r - 12, 3, 12);
        t.fillRect(0, r - 9, e, 2);
      }
    }
    if (o.flakes) {
      t.fillStyle = "#fff";
      for (let a = 0; a < 26; a++) {
        const o = (((53 * a - 30 * n) % e) + e) % e,
          i = (37 * a + 25 * n) % r;
        t.fillRect(o, i, 2, 2);
      }
    }
  }),
  (agiLoop = function (t) {
    const e = document.getElementById("agi-run");
    if (!e) return void (AGR.run = !1);
    const a = Math.min(0.05, AGR.last ? (t - AGR.last) / 1e3 : 0.016);
    AGR.last = t;
    const r = e.clientWidth || 300,
      o = e.clientHeight || 110;
    (e.width === 2 * r && e.height === 2 * o) || ((e.width = 2 * r), (e.height = 2 * o));
    const n = e.getContext("2d");
    n.setTransform(2, 0, 0, 2, 0, 0);
    const i = agWorld(),
      s = ACTIONS[S.target.rooftop_course],
      l = 150 + 0.9 * (s?.lvl || 1) + Math.min(90, 1.5 * AGR.score);
    AGR.spd = AGR.spd ? AGR.spd + (l - AGR.spd) * Math.min(1, 1.5 * a) : l;
    const h = AGR.spd;
    AGR.jt += a;
    const d = AGR.hold && AGR.vy > 0 && AGR.jt < 0.26 ? 520 : 1500;
    if (
      ((AGR.vy -= d * a),
      (AGR.y = Math.max(0, AGR.y + AGR.vy * a)),
      0 === AGR.y && AGR.vy < 0 && (AGR.vy = 0),
      (AGR.t += a),
      (AGR.dist += h * a),
      (AGR.spawn -= a),
      (AGR.frame += (a * h) / 22),
      AGR.spawn <= 0)
    ) {
      const t = Math.random() < Math.min(0.45, 0.15 + (s?.lvl || 1) / 300);
      (AGR.hs.push({ x: r + 10, h: t ? 34 + 6 * Math.random() : 13 + 6 * Math.random(), w: t ? 16 : 14 + 8 * Math.random(), done: !1 }),
        (AGR.spawn = (0.7 + 1.5 * Math.random()) * (170 / h) + (t ? 0.25 : 0)));
    }
    const c = o - 16;
    let p = 0;
    for (const t of AGR.hs) {
      if (((t.x -= h * a), !t.done && t.x < 53 && t.x + t.w > 42 && AGR.y < t.h - 3)) {
        ((t.done = !0), (t.hit = !0), (AGR.score = 0), (AGR.flash = 0.35));
        try {
          SFX.play("slip");
        } catch (t) {}
        floaterOn("#agi-run", "Oof!", "bad");
      }
      !t.done &&
        t.x + t.w < 40 &&
        ((t.done = !0), AGR.score++, AGR.score > (S.agiHi || 0) && (S.agiHi = AGR.score), (p += t.h > 26 ? 3 : 2));
    }
    AGR.hs = AGR.hs.filter((t) => t.x > -30);
    const g = n.createLinearGradient(0, 0, 0, o);
    (g.addColorStop(0, i.sky[0]),
      g.addColorStop(1, i.sky[1]),
      (n.fillStyle = g),
      n.fillRect(0, 0, r, o),
      (AGR.flash = Math.max(0, AGR.flash - a)),
      drawDeco(n, r, o, c, i, AGR.t, AGR.dist),
      (n.fillStyle = i.ground),
      n.fillRect(0, c, r, o - c),
      (n.fillStyle = i.dirt));
    for (let t = -AGR.dist % 20; t < r; t += 20) n.fillRect(t, c + 6, 9, 2);
    for (const t of AGR.hs) drawObs(n, t, c, i);
    for (const t of AGR.dust)
      ((t.t -= a),
        (t.x += t.vx * a),
        (t.y += t.vy * a),
        (n.fillStyle = `rgba(220,210,190,${Math.max(0, t.t)})`),
        n.fillRect(t.x, c - t.y, 3, 3));
    ((AGR.dust = AGR.dust.filter((t) => t.t > 0)),
      AGR.y <= 0 && Math.random() < 6 * a && AGR.dust.push({ x: 42, y: 1, vx: -40, vy: 10, t: 0.3 }),
      drawRunner(n, 40, c - AGR.y, AGR.frame, AGR.y > 0.5),
      AGR.flash > 0 && ((n.fillStyle = `rgba(220,40,30,${(0.6 * AGR.flash).toFixed(2)})`), n.fillRect(0, 0, r, o)));
    const u = document.getElementById("agi-sc");
    u && (u.textContent = AGR.score);
    const k = document.getElementById("agi-hi");
    (k && (k.textContent = S.agiHi || 0),
      requestAnimationFrame(agiLoop),
      p &&
        setTimeout(() => {
          try {
            const t = produce("rooftop_course", (M.tap.rooftop_course || 1) * p);
            floaterOn("#agi-run", t > 0 ? `+${fmtD(s.xp * t)} xp` : p > 2 ? "Big jump!" : "Hop!", "good");
          } catch (t) {}
        }, 0));
  }),
  (LAYOUT.thieve = { hero: [0, 58], res: [30, 0, 104, 64], k: 3 }));
const THV_LOOK = [
    [/master_farmer/, { c: "#4a6a2a", hat: "straw", beard: "#e8e8e0" }],
    [/farmer/, { c: "#6a8a3a", hat: "straw" }],
    [/guard/, { c: "#7a7a82", hat: "helm", spear: 1 }],
    [/knight/, { c: "#a8b0c0", hat: "plume", metal: 1 }],
    [/paladin/, { c: "#ece6d6", hat: "helmgold", metal: 1, trim: "#d8a830" }],
    [/hero/, { c: "#3a5ac8", cape: "#c83a2a" }],
    [/elf_lord/, { c: "#2a6a8a", hair: "#f0e0a0", ears: 1, hat: "circlet", robe: 1 }],
    [/elf/, { c: "#3a8a5a", hair: "#f0e0a0", ears: 1 }],
    [/obsidianfolk/, { c: "#5a2a1a", skin: "#c8582a", hair: "#ff9a2a" }],
    [/rift/, { c: "#5a2a8a", hat: "hood", robe: 1 }],
    [/star_sprite/, { c: "#bfe8ff", skin: "#e8f8ff", glow: "#bfe8ff", small: 1 }],
    [/_mark$/, { robe: 1, hat: "crown" }],
    [/man/, { c: "#8a6a4a" }],
  ],
  thvLook = (t) => {
    const e = { c: "#8a6a4a", skin: "#e6b58c", hair: "#5a3a1e", ...(THV_LOOK.find(([e]) => e.test(t.id)) || [0, {}])[1] };
    if (/_mark$/.test(t.id)) {
      const a = ITEMS[(t.thieve?.loot || []).map((t) => t[0]).find((t) => ITEMS[t]?.tint)]?.tint;
      e.c =
        a ||
        ["#c8a040", "#6a8ad8", "#e8e0c8", "#8a3ac8", "#c8582a", "#3a8ac8", "#4a2a6a", "#2a8a5a"][
          Math.abs([...t.id].reduce((t, e) => t + e.charCodeAt(0), 0)) % 8
        ];
    }
    return e;
  },
  isStall = (t) => /stall/.test(t?.id || "");
function thvNPC(t, e, a) {
  const r = RO_,
    o = 5 * Math.sin(e),
    n = t.skin,
    i = t.small ? 0.7 : 1,
    leg = (e, a) =>
      `<path d="M${e} -20 L${e + a} 0" stroke="${r}" stroke-width="5.4" stroke-linecap="round"/><path d="M${e} -20 L${e + a} 0" stroke="${ishade(t.c, -0.35)}" stroke-width="3.4" stroke-linecap="round"/>`,
    s = t.robe
      ? `<path d="M-7 -38 Q0 -41 7 -38 L10 -2 L-10 -2 Z" fill="${t.c}" ${RK_(1.3)}/>${t.trim ? `<path d="M0 -38 L0 -2" stroke="${t.trim}" stroke-width="1.6"/>` : ""}`
      : `${leg(-2, -o)}${leg(2, o)}<path d="M-7 -38 Q0 -41 7 -38 L7 -18 L-7 -18 Z" fill="${t.c}" ${RK_(1.3)}/><path d="M-7 -21 L7 -21" stroke="#4a3018" stroke-width="2"/>${t.metal ? `<path d="M-5 -34 L5 -34 M-5 -28 L5 -28" stroke="${ishade(t.c, -0.4)}" stroke-width=".8"/>` : ""}${t.trim ? `<path d="M0 -38 L0 -21" stroke="${t.trim}" stroke-width="1.4"/>` : ""}`,
    l = t.cape ? `<path d="M-6 -37 Q-14 -20 -12 -4 L-4 -6 Z" fill="${t.cape}" ${RK_(1)}/>` : "",
    h = t.nopurse
      ? ""
      : `<g id="thv-purse"><path d="M-9 -22 q-3 0 -3 4 q0 4 4 4 q4 0 4 -4 q0 -4 -3 -4 Z" fill="#a8743a" ${RK_(1)}/><path d="M-10 -22 l3 0" stroke="#e8c050" stroke-width="1.2"/></g>`,
    d = `<path d="M0 -36 L${0.6 * -o} -24" stroke="${r}" stroke-width="5" stroke-linecap="round"/><path d="M0 -36 L${0.6 * -o} -24" stroke="${t.c}" stroke-width="3" stroke-linecap="round"/>`,
    f = a
      ? `<circle cx="3" cy="-47" r="1.2" fill="${r}"/><path d="M1 -50 l4 -1" stroke="${r}" stroke-width=".9"/>`
      : `<circle cx="3" cy="-47" r="1" fill="${r}"/>`,
    m =
      "helm" === t.hat
        ? `<path d="M-6 -46 Q-6 -55 0 -55 Q6 -55 6 -47 L-6 -47 Z" fill="#8a8a92" ${RK_(1)}/>`
        : "plume" === t.hat || "helmgold" === t.hat
          ? `<path d="M-6 -44 Q-6 -55 0 -55 Q6 -55 6 -44 Z" fill="${"plume" === t.hat ? "#b8c0d0" : "#e0b840"}" ${RK_(1)}/><path d="M2 -49 L6 -49" stroke="${r}" stroke-width="1.6"/>${"plume" === t.hat ? '<path d="M-1 -55 Q-8 -62 -12 -56" stroke="#c83a2a" stroke-width="3" fill="none" stroke-linecap="round"/>' : ""}`
          : "straw" === t.hat
            ? `<path d="M-10 -49 L10 -49 L5 -52 Q0 -57 -5 -52 Z" fill="#e8c860" ${RK_(1)}/>`
            : "hood" === t.hat
              ? `<path d="M-7 -41 Q-8 -55 1 -55 Q7 -54 6 -48 L3 -49 Q-2 -48 -2 -41 Z" fill="${ishade(t.c, -0.2)}" ${RK_(1)}/>`
              : "crown" === t.hat || "circlet" === t.hat
                ? `<path d="M-5 -49 Q-5 -54 0 -54 Q5 -54 5 -50 Z" fill="${t.hair}"/><path d="M-5 -51 L-4 ${-46 - ("crown" === t.hat ? 11 : 7)} L-1 -53 L1 ${-46 - ("crown" === t.hat ? 12 : 7)} L3 -53 L5 ${-46 - ("crown" === t.hat ? 11 : 7)} L5 -51 Z" fill="#e8c040" ${RK_(0.8)}/>`
                : `<path d="M-6 -46 Q-6 -54 0 -54 Q6 -54 5 -50 Q1 -51 -2 -48 L-3 -44 Z" fill="${t.hair}" ${RK_(0.9)}/>`,
    p = t.ears ? `<path d="M-3 -47 l-5 -5 l2 6 Z" fill="${n}" ${RK_(0.7)}/>` : "",
    g = t.beard ? `<path d="M0 -43 Q4 -37 6 -45 Z" fill="${t.beard}"/>` : "",
    u = t.spear
      ? `<path d="M10 -2 L10 -62" stroke="#6a4426" stroke-width="2"/><path d="M8 -62 L10 -70 L12 -62 Z" fill="#b8b8c0" ${RK_(0.8)}/>`
      : "";
  return `<g transform="scale(${i})">${t.glow ? `<circle cx="0" cy="-30" r="22" fill="${t.glow}" opacity=".25"/>` : ""}${l}${u}${s}${h}${d}<circle cx="0" cy="-46" r="6" fill="${n}" ${RK_(1.2)}/>${p}${f}${g}${m}</g>`;
}
function thvStall(t, e, a, r, o) {
  const n = (t.thieve?.loot || []).map((t) => t[0]).find((t) => ITEMS[t]) || "coins",
    i = /silk/.test(t.id) ? "#7a4ac8" : /silver/.test(t.id) ? "#8a96aa" : /gem/.test(t.id) ? "#2a8ac8" : "#c84a3a",
    d = a - 22,
    c = Array.from({ length: 6 }, (t, e) => `<path d="M${22 + 13 * e} 3 l13 0 l-1 10 l-11 0 Z" fill="${e % 2 ? "#f4ecd8" : i}"/>`).join(""),
    p = `<g transform="translate(82 ${a - 3}) scale(${r ? -0.85 : 0.85} .85)">${thvNPC({ c: "#6a5a8a", skin: "#e6b58c", hair: "#3a2a1a", nopurse: 1 }, 0, r)}</g>`,
    g = [0, 1, 2].map((t) => RIC(n, 40 + 12 * t, d - 6, 10)).join("");
  return (
    `<path d="M26 ${a} L26 3 M100 ${a} L100 3" stroke="#5a3a1e" stroke-width="3"/>${p}<path d="M22 3 L104 3 L104 13 L22 13 Z" fill="${i}" ${RK_(1.2)}/>${c}<rect x="24" y="${d}" width="78" height="${a - d}" fill="#8a5a32" ${RK_(1.3)}/><path d="M24 ${d + 6} L102 ${d + 6}" stroke="#6a4426" stroke-width="1"/><g id="thv-tgt">${g}</g>` +
    (o
      ? `<text x="91" y="25" font-size="12" font-weight="900" fill="#ffd040" stroke="${RO_}" stroke-width="2" paint-order="stroke">!</text>`
      : "")
  );
}
(Object.assign(THV, { nx: 0.35, dir: 1, mode: "walk", mt: 1.5, watch: !1, warn: !1, ph: 0 }),
  (DRAW2.thieve = function (t, e, a, r) {
    if (isStall(t)) return thvStall(t, a, r, THV.watch, THV.warn);
    const o = thvLook(t),
      n = 30 + THV.nx * (a - 46),
      i = THV.watch,
      s = THV.watch ? -1 : THV.dir;
    return (
      `<ellipse cx="${n.toFixed(1)}" cy="${r - 1}" rx="9" ry="2" fill="#000" opacity=".3"/><g id="thv-npc" transform="translate(${n.toFixed(1)} ${r - 1}) scale(${s} 1)">${thvNPC(o, THV.ph, i)}</g>` +
      (THV.warn
        ? `<text x="${(n + 2).toFixed(1)}" y="${r - 60}" font-size="12" font-weight="900" fill="#ffd040" stroke="${RO_}" stroke-width="2" paint-order="stroke">!</text>`
        : "")
    );
  }),
  (RES_DRAW.thieve = DRAW2.thieve));
const thvWatching = () => !!THV.watch;
((thvLoop = function (t) {
  const e = document.getElementById("thv-dot");
  if (!e) return void (THV.run = !1);
  const a = Math.min(0.05, THV.last ? (t - THV.last) / 1e3 : 0.016);
  THV.last = t;
  const r = ACTIONS[S.target.thieve],
    o = 1 + Math.min(1.5, (r?.lvl || 1) / 80);
  ((THV.mt -= a),
    THV.mt <= 0 &&
      (THV.watch
        ? ((THV.watch = !1), (THV.warn = !1), (THV.mt = (2.5 + 2.5 * Math.random()) / Math.sqrt(o)))
        : THV.warn
          ? ((THV.watch = !0), (THV.warn = !1), (THV.mt = 0.8 + 0.8 * Math.random()))
          : ((THV.warn = !0), (THV.mt = 1))),
    isStall(r) ||
      THV.watch ||
      ((THV.nx += THV.dir * a * 0.16 * o),
      (THV.ph += 9 * a * o),
      THV.nx > 1 && ((THV.nx = 1), (THV.dir = -1)),
      THV.nx < 0 && ((THV.nx = 0), (THV.dir = 1)),
      Math.random() < 0.25 * a && (THV.dir *= -1)));
  const n = document.querySelector("#skscene .res2box");
  if (n)
    try {
      n.innerHTML = resSVG2("thieve", r, RES.ph.thieve || 0);
    } catch (t) {}
  const i = document.querySelector(isStall(r) ? "#thv-tgt" : "#thv-purse"),
    s = e.parentElement;
  if (i && s) {
    const t = i.getBoundingClientRect(),
      a = s.getBoundingClientRect();
    ((e.style.left = t.left + t.width / 2 - a.left + "px"), (e.style.top = t.top + t.height / 2 - a.top + "px"));
  }
  const l = Date.now() < (UI.stunUntil || 0);
  (e.classList.toggle("stun", l), e.classList.toggle("watch", thvWatching()), e.classList.toggle("warn", !!THV.warn));
  {
    const t = e.closest(".stage"),
      a = l ? "stun" : thvWatching() ? "watch" : THV.warn ? "warn" : "safe";
    if (t && t.dataset.thv !== a) {
      t.dataset.thv = a;
      let r = t.querySelector(".thv-pill");
      (r || ((r = document.createElement("div")), (r.className = "thv-pill"), e.parentElement.appendChild(r)),
        (r.textContent = { safe: "🟢 Safe", warn: "🟠 Careful…", watch: "🔴 Watching!", stun: "💫 Stunned" }[a]));
    }
  }
  requestAnimationFrame(thvLoop);
}),
  (tapStation = ((t) =>
    function (e, a, r) {
      if ("thieve" !== e || !document.getElementById("thv-dot")) return t.apply(this, arguments);
      if (Date.now() < (UI.stunUntil || 0)) return void floater(a, r, "Stunned!", "bad");
      if (thvWatching()) {
        ((UI.stunUntil = Date.now() + 1400),
          floater(a, r, isStall(ACTIONS[S.target.thieve]) ? "Spotted! Stunned…" : "Caught red-handed!", "bad"));
        try {
          SFX.play("hurt");
        } catch (t) {}
        return;
      }
      const n = document.getElementById("thv-dot").getBoundingClientRect();
      if (!(Math.hypot(a - (n.left + n.width / 2), r - (n.top + n.height / 2)) <= n.width / 2 + 6))
        return void floater(a, r, "Missed the grab", "bad");
      const s = t.apply(this, arguments);
      try {
        const t = document.querySelector("#skhero .h-arm");
        t && (t.classList.remove("act"), t.getBoundingClientRect(), t.classList.add("act"));
      } catch (t) {}
      return s;
    })(tapStation)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      if ("thieve" !== UI.curStation || e.indexOf("thv-dot") < 0) return e;
      const a = isStall(ACTIONS[S.target.thieve]);
      return (
        (e = e.replace(/<i id="thv-dot"([^>]*)><b>👛<\/b><\/i>/, '<i id="thv-dot"$1></i>')),
        (e = e.replace(
          /Tap the 👛 to pick a pocket · miss it and you're caught/,
          a ? "Grab the goods while it says Safe or Careful" : "Dip the purse while it says Safe or Careful",
        )),
        e
      );
    })(VIEWS.skill)),
  Object.assign(LAYOUT.mine.res, [30, 0, 42, 32]),
  (LAYOUT.forest.res[0] = 20),
  (LAYOUT.anvil.res[0] = 16),
  (LAYOUT.furnace.res[0] = 20),
  (LAYOUT.hunt.res[0] = 0),
  (LAYOUT.field.res[0] = 30));
for (const [t, e] of Object.entries({
  fletch: 24,
  craft: 24,
  herb: 24,
  range: 24,
  workbench: 24,
  sawmill: 26,
  altar: 28,
  runealtar: 30,
  pasture: 22,
  fire: 26,
}))
  LAYOUT[t] && (LAYOUT[t].res[0] = e);
toolSVG = ((t) =>
  function (e, a) {
    const r = RO_;
    return "hoe" === e
      ? `<rect x="-2" y="-34" width="4" height="42" rx="2" fill="#6a4426" stroke="${r}" stroke-width="1.2"/><path d="M-2 -34 L12 -32 L12 -26 L-2 -30 Z" fill="${a || "#8a8a92"}" stroke="${r}" stroke-width="1.2"/>`
      : "bigpan" === e
        ? `<rect x="-2" y="-4" width="4" height="16" rx="2" fill="#3a2a1a" stroke="${r}"/><path d="M-12 -6 Q0 -2 12 -6 L10 -10 Q0 -7 -10 -10 Z" fill="#3a3a40" stroke="${r}" stroke-width="1.2"/>`
        : t(e, a);
  })(toolSVG);
const POSE2 = {
  forest: { tool: "hatchet", two: 1, hand: [82, 86], tr: 82, a: "axe" },
  mine: { tool: "pickaxe", two: 1, hand: [80, 86], tr: 112, a: "pick" },
  dig: { tool: "mattock", two: 1, hand: [80, 88], tr: 120, a: "pick" },
  anvil: { tool: "hammer", hand: [86, 80], tr: 118, a: "ham" },
  workbench: { tool: "hammer", hand: [84, 84], tr: 100, a: "ham" },
  furnace: { tool: "shovel", two: 1, hand: [80, 88], tr: 78, a: "shovel" },
  range: { tool: "pan", hand: [84, 78], tr: 96, a: "shake" },
  hunt: { tool: "net", two: 1, hand: [80, 84], tr: 128, a: "net" },
  fish: { tool: "rod", hand: [82, 66], tr: 40, a: "reel" },
  fletch: { tool: "knife", hand: [84, 84], tr: 70, a: "whittle" },
  craft: { tool: "needle", hand: [86, 80], tr: 60, a: "sew" },
  herb: { tool: "pestle", hand: [86, 80], tr: 160, a: "grind" },
  runealtar: { tool: "volcanic", hand: [80, 46], tr: 0, a: "raise" },
  altar: { tool: "hand", hand: [72, 52], tr: 0, a: "bow" },
  sawmill: { tool: "hand", two: 1, hand: [86, 86], tr: 0, a: "push" },
  field: { tool: "hoe", two: 1, hand: [80, 84], tr: 120, a: "pick" },
  pasture: { tool: "hand", hand: [84, 92], tr: 0, a: "reach" },
  fire: { tool: "tinder", hand: [84, 100], tr: 0, a: "strike" },
  thieve: { tool: "hand", hand: [84, 86], tr: 0, a: "reach" },
};
function armIK(t, e, a, r, o) {
  const n = 17.5;
  let i = a - t,
    s = r - e,
    l = Math.hypot(i, s);
  if (l > 34.5) {
    const t = 34.5 / l;
    ((i *= t), (s *= t), (l = 34.5));
  }
  const h = Math.atan2(s, i),
    d = Math.acos(l / 35),
    c = [t + n * Math.cos(h + d), e + n * Math.sin(h + d)],
    f = [t + n * Math.cos(h - d), e + n * Math.sin(h - d)];
  return { e: o ? (c[0] > f[0] ? c : f) : c[1] > f[1] ? c : f, h: [t + i, e + s] };
}
skillHeroSVG = ((t) =>
  function (e) {
    const a = t(e),
      r = POSE2[e];
    if (!r) return a;
    try {
      const t = RO_,
        o = (a.match(/<g class="h-arm[^>]*>[\s\S]*?stroke="([^"]+)" stroke-width="9"/) || [])[1] || "#e6b58c",
        n = "#e6b58c",
        i = STATIONS[e]?.tool && ITEMS[S.equip[STATIONS[e].tool]],
        s = toolSVG(r.tool, i?.tint),
        l = r.hand[1] < 60,
        h = armIK(58, 58, r.hand[0], r.hand[1], l),
        d = h.h[0],
        c = h.h[1],
        lim = (e, a, r, o, n) => {
          const i = `M${e[0]} ${e[1]} L${a[0].toFixed(1)} ${a[1].toFixed(1)} L${r[0].toFixed(1)} ${r[1].toFixed(1)}`;
          return `<path d="${i}" stroke="${t}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${i}" stroke="${o}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${n ? `<path d="${i}" stroke="#000" stroke-opacity=".28" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`;
        };
      let f = "";
      if (r.two) {
        const e = (r.tr * Math.PI) / 180,
          a = [d - 9 * Math.sin(e), c + 9 * Math.cos(e)],
          i = armIK(56, 60, a[0], a[1], l);
        f =
          lim([56, 60], i.e, i.h, o, 1) +
          `<circle cx="${i.h[0].toFixed(1)}" cy="${i.h[1].toFixed(1)}" r="4.3" fill="${n}" stroke="${t}" stroke-width="1.5"/>`;
      }
      const m =
          "bow" === r.a
            ? `<circle cx="${(d - 3).toFixed(1)}" cy="${(c + 2).toFixed(1)}" r="4.3" fill="${n}" stroke="${t}" stroke-width="1.5"/>`
            : "",
        p = `<g class="h-arm p-${r.a}" style="transform-origin:58px 58px">${f}${lim([58, 58], h.e, h.h, o)}<g transform="translate(${d.toFixed(1)} ${c.toFixed(1)}) rotate(${r.tr})">${s}</g>${m}<circle cx="${d.toFixed(1)}" cy="${c.toFixed(1)}" r="4.5" fill="${n}" stroke="${t}" stroke-width="1.5"/></g>`;
      let g = a.replace(/<g class="h-arm[\s\S]*<\/g><\/svg>$/, p + "</svg>");
      return (
        (r.two || "bow" === r.a) && (g = g.replace(/<path d="M56 58 L64 76 L72 84"[^>]*\/>/g, "")),
        (g = g
          .replace(/(<ellipse cx="58" cy="134"[^>]*\/>)/, `$1<g class="h-body b-${r.a}" style="transform-origin:58px 132px">`)
          .replace(/<\/svg>$/, "</g></svg>")),
        g
      );
    } catch (t) {
      return a;
    }
  })(skillHeroSVG);
{
  const t = document.createElement("style");
  ((t.textContent =
    '\n.sk-scene.busy .h-arm[class*=" p-"]{animation:none}\n.sk-scene.busy .h-body{animation:pBreath 2.4s ease-in-out infinite}\n@keyframes pBreath{50%{transform:translateY(.8px)}}\n.h-arm.act.p-axe{animation:pAxe .46s cubic-bezier(.4,0,.3,1)} @keyframes pAxe{0%{transform:none}40%{transform:rotate(-70deg)}62%{transform:rotate(8deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-axe) .h-body{animation:bAxe .46s ease} @keyframes bAxe{40%{transform:rotate(-6deg)}62%{transform:rotate(5deg)}}\n.h-arm.act.p-pick{animation:pPick .5s cubic-bezier(.5,0,.3,1)} @keyframes pPick{0%{transform:none}45%{transform:rotate(-125deg)}72%{transform:rotate(6deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-pick) .h-body{animation:bPick .5s ease} @keyframes bPick{45%{transform:rotate(-6deg) translateY(-1px)}72%{transform:rotate(7deg) translateY(1px)}}\n.h-arm.act.p-ham{animation:pHam .36s cubic-bezier(.5,0,.3,1)} @keyframes pHam{0%{transform:none}45%{transform:rotate(-75deg)}70%{transform:rotate(5deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-ham) .h-body{animation:bHam .36s ease} @keyframes bHam{70%{transform:rotate(3deg)}}\n.h-arm.act.p-shovel{animation:pShovel .55s ease} @keyframes pShovel{0%{transform:none}35%{transform:translate(-6px,3px) rotate(10deg)}70%{transform:translate(6px,-6px) rotate(-22deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-shovel) .h-body{animation:bShovel .55s ease} @keyframes bShovel{35%{transform:rotate(7deg)}70%{transform:rotate(-3deg)}}\n.h-arm.act.p-shake{animation:pShake .4s ease} @keyframes pShake{25%{transform:translateX(4px)}50%{transform:translate(-3px,-2px) rotate(-6deg)}75%{transform:translateX(3px)}}\n.h-arm.act.p-net{animation:pNet .5s cubic-bezier(.5,0,.3,1)} @keyframes pNet{0%{transform:none}40%{transform:rotate(-110deg)}72%{transform:rotate(6deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-net) .h-body{animation:bNet .5s ease} @keyframes bNet{40%{transform:rotate(-4deg)}72%{transform:rotate(9deg) translateX(4px)}}\n.h-arm.act.p-reel{animation:pReel .45s ease} @keyframes pReel{35%{transform:rotate(-22deg)}70%{transform:rotate(5deg)}}\n.h-arm.act.p-whittle{animation:pWhittle .3s ease} @keyframes pWhittle{45%{transform:translate(-4px,3px) rotate(12deg)}}\n.h-arm.act.p-sew{animation:pSew .32s ease} @keyframes pSew{45%{transform:translateY(-6px) rotate(-8deg)}}\n.h-arm.act.p-grind{animation:pGrind .4s linear} @keyframes pGrind{25%{transform:translate(3px,1px)}50%{transform:translate(0,3px)}75%{transform:translate(-3px,1px)}}\n.h-arm.act.p-raise{animation:skRaise .45s ease}\n.h-arm.act.p-bow{animation:pBow .6s ease} @keyframes pBow{50%{transform:rotate(14deg)}}\n.hero-svg:has(.h-arm.act.p-bow) .h-body{animation:bBow .6s ease} @keyframes bBow{50%{transform:rotate(12deg) translateY(2px)}}\n.h-arm.act.p-push{animation:pPush .5s ease} @keyframes pPush{50%{transform:translateX(6px)}}\n.hero-svg:has(.h-arm.act.p-push) .h-body{animation:bPush .5s ease} @keyframes bPush{50%{transform:translateX(4px) rotate(5deg)}}\n.h-arm.act.p-reach{animation:pReach .4s ease} @keyframes pReach{45%{transform:translate(7px,2px) rotate(-8deg)}}\n.hero-svg:has(.h-arm.act.p-reach) .h-body{animation:bReach .4s ease} @keyframes bReach{45%{transform:rotate(6deg)}}\n.h-arm.act.p-strike{animation:pStrike .26s ease} @keyframes pStrike{50%{transform:rotate(-28deg)}}\n.h-body.b-reach{transform:rotate(4deg)} .h-body.b-strike{transform:translateY(3px) rotate(8deg)}\n.stage .thv-zone #thv-dot{background:radial-gradient(circle,rgba(255,230,120,.0) 45%,rgba(255,220,90,.55) 62%,rgba(255,220,90,0) 72%);box-shadow:none;animation:thvRing 1.1s ease-in-out infinite;width:60px !important;height:60px !important}\n.stage .thv-zone #thv-dot.watch{background:radial-gradient(circle,rgba(255,80,60,0) 45%,rgba(255,80,60,.55) 62%,rgba(255,80,60,0) 72%)}\n.stage:has(#agi-run) #skscene{display:none}\n\n.stage .thv-zone #thv-dot.warn{background:radial-gradient(circle,rgba(255,160,40,0) 45%,rgba(255,160,40,.75) 62%,rgba(255,160,40,0) 72%);animation:thvRing .25s ease-in-out infinite}\n\n.stage .thv-zone #thv-dot{border:3px solid rgba(255,220,90,.85)}\n.stage .thv-zone #thv-dot.warn{border-color:#ffa030} .stage .thv-zone #thv-dot.watch{border-color:#ff5040}\n.stage[data-thv="safe"]{box-shadow:inset 0 0 0 3px rgba(90,220,90,.55)}\n.stage[data-thv="warn"]{box-shadow:inset 0 0 0 3px rgba(255,160,40,.9);animation:thvWarnGlow .3s ease-in-out infinite alternate}\n.stage[data-thv="watch"]{box-shadow:inset 0 0 0 4px rgba(255,60,50,.95),inset 0 0 24px rgba(255,40,30,.35)}\n@keyframes thvWarnGlow{to{box-shadow:inset 0 0 0 3px rgba(255,160,40,.3)}}\n.thv-pill{position:absolute;top:6px;left:6px;padding:2px 9px;border-radius:999px;background:rgba(0,0,0,.6);font-size:.78rem;font-weight:800;pointer-events:none}\n@keyframes thvRing{50%{transform:translate(-50%,-50%) scale(1.15)}}'),
    document.head.appendChild(t));
}
try {
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext138.js
