"use strict";
const H_ASPECT = 100 / 146,
  LAYOUT = {
    forest: { hero: [0, 58], res: [28, 0, 66, 84], k: 6 },
    mine: { hero: [0, 58], res: [34, 0, 42, 32], k: 6 },
    fish: { hero: [0, 56], res: [38, 2, 96, 44], k: 4 },
    range: { hero: [0, 58], res: [36, 0, 58, 40], k: 5 },
    altar: { hero: [0, 58], res: [40, 0, 54, 46], k: 4 },
    furnace: { hero: [0, 58], res: [38, 0, 64, 62], k: 4 },
    anvil: { hero: [0, 58], res: [36, 0, 52, 40], k: 6 },
    hunt: { hero: [0, 58], res: [36, 0, 96, 50], k: 3 },
    fletch: { hero: [0, 58], res: [36, 0, 60, 36], k: 6 },
    craft: { hero: [0, 58], res: [36, 0, 62, 40], k: 5 },
    herb: { hero: [0, 58], res: [36, 0, 54, 36], k: 6 },
    runealtar: { hero: [0, 58], res: [40, 0, 44, 50], k: 4 },
    sawmill: { hero: [0, 58], res: [36, 0, 92, 36], k: 6 },
    workbench: { hero: [0, 58], res: [36, 0, 64, 40], k: 5 },
    field: { hero: [0, 58], res: [34, 0, 100, 30], k: 4 },
    pasture: { hero: [0, 58], res: [36, 0, 96, 36], k: 3 },
    fire: { hero: [0, 58], res: [38, 0, 44, 40], k: 5 },
  },
  RIC = (t, e, r, i, a = 1) => {
    if (!t || !ITEMS[t]) return "";
    const s = itemIcon(t);
    if (!/^\s*<svg/.test(s)) {
      const t = s.replace(/<[^>]+>/g, "").trim();
      return `<text x="${e}" y="${r + 0.35 * i}" font-size="${i}" text-anchor="middle" opacity="${Math.max(0, Math.min(1, a)).toFixed(2)}">${t}</text>`;
    }
    return s
      .trim()
      .replace(
        /^<svg([^>]*)>/,
        (t, s) =>
          `<svg${s.replace(/\s(class|width|height|style|x|y)="[^"]*"/g, "")} x="${(e - i / 2).toFixed(1)}" y="${(r - i / 2).toFixed(1)}" width="${i}" height="${i}" opacity="${Math.max(0, Math.min(1, a)).toFixed(2)}" overflow="visible">`,
      );
  },
  RO_ = "#120d08",
  RK_ = (t) => `stroke="${RO_}" stroke-width="${t}" stroke-linejoin="round"`,
  stepq = (t, e) => Math.floor(t * e) / e,
  outId = (t) => Object.keys(t.out || {}).find((t) => "coal" !== t) || Object.keys(t.out || {})[0],
  inId = (t) => Object.keys(t.inp || {})[0],
  ishade = (t, e) => lerpHex(t, e > 0 ? "#ffffff" : "#000000", Math.abs(e)),
  DRAW2 = {
    forest(t, e, r, i) {
      const a = outId(t) || "logs",
        s = TREE_LOOK.find(([t]) => t.test(a)) || [0, "#3a7a2e", "round", "#6a4426"],
        [, o, n, l] = s,
        c = LAYOUT.forest.k,
        $ = stepq(e, c),
        h = e > (c - 1) / c ? (e - (c - 1) / c) * c : 0,
        f = i - 4,
        p = 9 * Math.min(1, $ / ((c - 1) / c)),
        k =
          "cone" === n
            ? `<path d="M18 4 L40 46 L-4 46 Z" fill="${o}" ${RK_(1.3)}/><path d="M18 0 L34 28 L2 28 Z" fill="${ishade(o, 0.12)}" ${RK_(1.3)}/>`
            : "droop" === n
              ? `<ellipse cx="18" cy="26" rx="24" ry="18" fill="${o}" ${RK_(1.3)}/><path d="M0 30 Q-2 50 3 56 M11 34 Q10 52 14 58 M26 34 Q27 52 23 58 M36 30 Q38 50 33 56" stroke="${ishade(o, -0.2)}" stroke-width="3" fill="none"/>`
              : `<circle cx="8" cy="30" r="15" fill="${o}" ${RK_(1.3)}/><circle cx="28" cy="28" r="16" fill="${o}" ${RK_(1.3)}/><circle cx="18" cy="15" r="15" fill="${ishade(o, 0.1)}" ${RK_(1.3)}/>${/magic/.test(a) ? '<circle cx="14" cy="20" r="1.8" fill="#e8ffff"/><circle cx="28" cy="32" r="1.5" fill="#e8ffff"/>' : ""}`,
        M = h > 0.8 ? 1 - (h - 0.8) / 0.2 : 1;
      return (
        `<ellipse cx="18" cy="${i - 2}" rx="22" ry="3" fill="#000" opacity=".3"/><rect x="13" y="${f - 10}" width="11" height="12" fill="${l}" ${RK_(1.3)}/><g style="transform-origin:23px ${f - 10}px;transform:rotate(${(86 * h).toFixed(1)}deg)" opacity="${M.toFixed(2)}"><rect x="13" y="38" width="11" height="${f - 47}" fill="${l}" ${RK_(1.3)}/><path d="M16 46 L16 ${f - 14} M20 52 L20 ${f - 16}" stroke="${ishade(l, -0.3)}" stroke-width="1"/>${k}</g>` +
        (p > 0.5 && 0 === h
          ? `<path d="M13 ${f - 10 - p / 2} L${13 + p} ${f - 10} L13 ${f - 10 + p / 3} Z" fill="#e8c890" ${RK_(0.8)}/>`
          : "")
      );
    },
    mine(t, e, r, i) {
      const a = outId(t),
        s = ITEMS[a]?.tint || "#8a8a8a",
        o = LAYOUT.mine.k,
        n = stepq(e, o),
        l = 1 - 0.45 * n,
        c = e > (o - 1) / o ? (e - (o - 1) / o) * o : 0,
        $ = [
          [30, 12],
          [8, 18],
          [24, 6],
          [34, 20],
        ]
          .map(([t, e], r) => (n > (r + 1) / o ? "" : `<path d="M${t} ${e} l5 -3 l3 4 l-3 3 Z" fill="#6e6152" ${RK_(0.8)}/>`))
          .join("");
      return `<ellipse cx="22" cy="${i - 2}" rx="${20 * l}" ry="3" fill="#000" opacity=".3"/><g style="transform-origin:22px ${i}px;transform:scale(${l.toFixed(3)})" opacity="${(1 - c).toFixed(2)}"><g transform="translate(0 ${i - 30})"><path d="M2 30 L5 13 L17 4 L32 6 L40 18 L38 30 Z" fill="#6e6152" ${RK_(1.6)}/><path d="M5 13 L17 4 L32 6 L22 13 Z" fill="#8a7b69"/><circle cx="14" cy="20" r="3.4" fill="${s}" ${RK_(1)}/><circle cx="27" cy="22" r="2.8" fill="${s}" ${RK_(1)}/><circle cx="24" cy="12" r="2.2" fill="${s}" ${RK_(1)}/>${$}</g></g>`;
    },
    fish(t, e, r, i) {
      const a = t.spot?.[0]?.[0] || outId(t) || "raw_shrimp",
        s = performance.now() / 1e3,
        o = LAYOUT.fish.k,
        n = stepq(e, o),
        l = e > (o - 1) / o ? (e - (o - 1) / o) * o : -1,
        $ = i - 8,
        h =
          l < 0
            ? [0, 1, 2]
                .map(
                  (t) =>
                    `<circle cx="${70 + 4 * Math.sin(2 * s + 2 * t)}" cy="${$ - ((8 * s + 5 * t) % 12)}" r="${(0.8 + 2 * n).toFixed(1)}" fill="none" stroke="#cfefff" stroke-width=".9" opacity="${(0.4 + 0.6 * n).toFixed(2)}"/>`,
                )
                .join("")
            : "",
        d = `<path d="M0 ${i - 40} Q42 ${i - 30} 70 ${$}" stroke="#e8e0d0" stroke-width=".7" fill="none" opacity=".8"/>`,
        f = l >= 0 ? 70 - 62 * l : 0,
        p = l >= 0 ? $ - 26 * Math.sin(l * Math.PI) : 0;
      return (
        `${l < 0 ? d : ""}<ellipse cx="70" cy="${$ + 2}" rx="${6 + 6 * n}" ry="${1.6 + n}" fill="none" stroke="#bfeaff" stroke-width="1" opacity=".7"/>${h}<g transform="translate(2 ${i - 14})"><path d="M0 4 Q6 -1 12 4 L11 14 Q6 15 1 14 Z" fill="#a8783a" ${RK_(1.1)}/><path d="M2 4 Q6 1 10 4" fill="none" stroke="#5a3a1e" stroke-width="1"/></g>` +
        (l >= 0 ? RIC(a, f, p, 12, l > 0.9 ? 10 * (1 - l) : 1) : "")
      );
    },
    range(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = performance.now() / 1e3,
        n = stepq(e, LAYOUT.range.k),
        l = [0, 1, 2]
          .map((t) => {
            const e = (0.6 * o + t / 3) % 1;
            return `<circle cx="${24 + 6 * t + 2 * Math.sin(o + t)}" cy="${i - 26 - 16 * e}" r="${1.6 + 2.4 * e}" fill="#fff" opacity="${(0.35 * (1 - e) * (0.3 + n)).toFixed(2)}"/>`;
          })
          .join("");
      return (
        `<rect x="4" y="${i - 22}" width="50" height="22" rx="2" fill="#3a3432" ${RK_(1.4)}/><rect x="10" y="${i - 15}" width="38" height="11" rx="1" fill="#1a1412" ${RK_(1)}/><path d="M12 ${i - 6} q4 -4 8 0 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0" stroke="#ff8a2a" stroke-width="1.6" fill="none" opacity=".9"/><path d="M6 ${i - 24} L52 ${i - 24}" stroke="#8a8a92" stroke-width="2"/><path d="M10 ${i - 24} L10 ${i - 22} M48 ${i - 24} L48 ${i - 22}" stroke="#5a5a62" stroke-width="1.6"/>` +
        RIC(a, 29, i - 30, 16, 1 - n) +
        RIC(s, 29, i - 30, 16, n) +
        l
      );
    },
    altar(t, e, r, i) {
      const a = inId(t),
        s = LAYOUT.altar.k,
        o = 14 * Math.min(1, e / ((s - 1) / s)),
        n = e > (s - 1) / s ? (e - (s - 1) / s) * s : 0;
      return (
        `<rect x="8" y="${i - 16}" width="40" height="16" fill="#8a8478" ${RK_(1.4)}/><rect x="5" y="${i - 20}" width="46" height="5" fill="#a8a294" ${RK_(1)}/>` +
        [10, 46]
          .map(
            (t) =>
              `<rect x="${t - 1.5}" y="${i - 28}" width="3" height="8" fill="#f0e8d0"/><path d="M${t} ${i - 28} q-2 -4 0 -7 q2 3 0 7 Z" fill="#ffd040"/>`,
          )
          .join("") +
        `<ellipse cx="28" cy="${i - 26 - o}" rx="${7 + 6 * e}" ry="${4 + 4 * e}" fill="#fff4b0" opacity="${((0.15 + 0.45 * e) * (1 - n)).toFixed(2)}"/>` +
        RIC(a, 28, i - 26 - o, 14 * (1 - 0.7 * n), 1 - n) +
        (n
          ? `<circle cx="28" cy="${i - 42}" r="${2 + 8 * n}" fill="none" stroke="#fff4b0" stroke-width="1.2" opacity="${(1 - n).toFixed(2)}"/>`
          : "")
      );
    },
    furnace(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = LAYOUT.furnace.k,
        n = stepq(e, o),
        l = 0.3 + 0.25 * Math.sin(performance.now() / 260) + 0.3 * n,
        c = e > (o - 1) / o ? (e - (o - 1) / o) * o : 0;
      return (
        `<path d="M4 ${i} L4 22 Q30 2 56 22 L56 ${i} Z" fill="#6a3a28" ${RK_(1.6)}/><path d="M4 32 L56 32 M4 44 L56 44 M14 22 L14 32 M44 22 L44 32 M10 32 L10 44 M30 32 L30 44 M50 32 L50 44" stroke="#3a1e14" stroke-width="1"/><path d="M17 ${i} L17 ${i - 18} Q30 ${i - 28} 43 ${i - 18} L43 ${i} Z" fill="#ffb02a"/><path d="M17 ${i} L17 ${i - 18} Q30 ${i - 28} 43 ${i - 18} L43 ${i} Z" fill="#fff0a0" opacity="${Math.max(0, l).toFixed(2)}"/><rect x="46" y="${i - 6}" width="18" height="6" fill="#4a4a52" ${RK_(1)}/>` +
        RIC(a, 30, i - 8, 10, 1 - 1.1 * n) +
        (c ? RIC(s, 30 + 26 * c, i - 9, 10, Math.min(1, 3 * c)) : "")
      );
    },
    anvil(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = LAYOUT.anvil.k,
        n = stepq(e, o),
        l = e > (o - 1) / o;
      return (
        `<path d="M2 ${i - 24} L50 ${i - 24} L46 ${i - 18} L34 ${i - 16} L34 ${i - 6} L42 ${i} L12 ${i} L20 ${i - 6} L20 ${i - 16} L10 ${i - 18} Z" fill="#4a4a52" ${RK_(1.6)}/><path d="M2 ${i - 24} L50 ${i - 24}" stroke="#8a8a92" stroke-width="1.4"/>` +
        (l
          ? RIC(s, 26, i - 33, 18)
          : RIC(a, 26, i - 28, 12) +
            `<rect x="20" y="${i - 30}" width="12" height="4" rx="1" fill="#ff8a2a" opacity="${(0.8 - 0.8 * n).toFixed(2)}"/>`)
      );
    },
    hunt(t, e, r, i) {
      const a = outId(t),
        s = LAYOUT.hunt.k,
        o = stepq(e, s),
        n = performance.now() / 1e3,
        l = e > (s - 1) / s ? (e - (s - 1) / s) * s : -1,
        c = /nestling/.test(a || ""),
        $ = ITEMS[a]?.tint || "#c83a2a",
        h = 44 + 10 * Math.sin(1.3 * n) * (1 - o),
        d = Math.abs(Math.sin(5 * n)) * (c ? 0 : 3),
        f = c ? i - 22 + 4 * Math.sin(3 * n) : i - 4 - d,
        p = c
          ? `<g transform="translate(${h} ${f})"><circle r="4" fill="#8ad86a" ${RK_(1)}/><path d="M-3 -1 l-6 -5 l2 7 Z M3 -1 l6 -5 l-2 7 Z" fill="#e8f8ff" opacity=".8"/><circle cx="-1.4" cy="-1" r=".8" fill="#120d08"/><circle cx="1.4" cy="-1" r=".8" fill="#120d08"/></g>`
          : `<g transform="translate(${h} ${f})"><ellipse rx="5.5" ry="4" fill="${$}" ${RK_(1)}/><circle cx="4.6" cy="-3" r="2.6" fill="${$}" ${RK_(0.9)}/><path d="M7 -3 l2.2 .6 l-2.2 .6 Z" fill="#e8a020"/><path d="M-5 -1 l-4 -2 l1 4 Z" fill="${ishade($, -0.25)}"/><path d="M-1 4 L-1 6 M2 4 L2 6" stroke="#2a2018" stroke-width="1"/></g>`;
      return (
        `<path d="M0 ${i} q20 -4 40 0 t56 0" fill="none" stroke="#3a6a2a" stroke-width="2"/>${l < 0 ? p : ""}` +
        (l >= 0 ? RIC(a, h - 30 * l, f - 18 * Math.sin(l * Math.PI), 10, l > 0.85 ? 6 * (1 - l) : 1) : "")
      );
    },
    fletch(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = LAYOUT.fletch.k,
        n = stepq(e, o),
        l = e > (o - 1) / o;
      return (
        `<rect x="4" y="${i - 16}" width="52" height="5" fill="#8a5a32" ${RK_(1.2)}/><path d="M10 ${i - 11} L10 ${i} M50 ${i - 11} L50 ${i}" stroke="#6a4426" stroke-width="3"/>` +
        (l ? RIC(s, 30, i - 22, 14) : RIC(a, 30, i - 22, 16 * (1 - 0.4 * n))) +
        Array.from(
          { length: Math.round(n * o) },
          (t, e) => `<path d="M${16 + 5 * e} ${i - 3} q2 -2 4 0" stroke="#e8c890" stroke-width="1.2" fill="none"/>`,
        ).join("")
      );
    },
    craft(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = stepq(e, LAYOUT.craft.k);
      return (
        `<rect x="4" y="${i - 18}" width="54" height="5" fill="#7a5a3a" ${RK_(1.2)}/><path d="M10 ${i - 13} L10 ${i} M52 ${i - 13} L52 ${i}" stroke="#5a3a1e" stroke-width="3"/>` +
        RIC(a, 30, i - 26, 16, 1 - o) +
        RIC(s, 30, i - 26, 16, o) +
        (o > 0 && o < 1
          ? `<path d="M${36 + 4 * o} ${i - 32} l3 -3 M${24 - 4 * o} ${i - 32} l-3 -3" stroke="#fff6a0" stroke-width="1.2"/>`
          : "")
      );
    },
    herb(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = stepq(e, LAYOUT.herb.k),
        n = e > 0.84;
      return (
        `<rect x="2" y="${i - 14}" width="50" height="5" fill="#7a5a3a" ${RK_(1.2)}/><path d="M8 ${i - 9} L8 ${i} M46 ${i - 9} L46 ${i}" stroke="#5a3a1e" stroke-width="3"/><path d="M16 ${i - 14} Q16 ${i - 24} 26 ${i - 24} Q36 ${i - 24} 36 ${i - 14} Z" fill="#8a8a92" ${RK_(1.2)}/><path d="M30 ${i - 30} L24 ${i - 19}" stroke="#6a6a72" stroke-width="3" stroke-linecap="round"/>` +
        (n ? RIC(s, 42, i - 21, 12) : RIC(Object.keys(t.inp || {})[1] || a, 26, i - 26, 10, 1 - 0.7 * o))
      );
    },
    runealtar(t, e, r, i) {
      const a = outId(t),
        s = stepq(e, LAYOUT.runealtar.k),
        o = performance.now() / 600;
      return (
        `<path d="M16 ${i} L20 ${i - 26} L28 ${i - 26} L32 ${i} Z" fill="#5a3a1e" ${RK_(1.2)}/><path d="M6 ${i - 26} L42 ${i - 34} L44 ${i - 28} L8 ${i - 20} Z" fill="#7a5a3a" ${RK_(1.2)}/>` +
        RIC(a, 25, i - 32, 14) +
        `<circle cx="25" cy="${i - 34}" r="${6 + 6 * s}" fill="#b48aff" opacity="${(0.15 + 0.35 * s + 0.05 * Math.sin(o)).toFixed(2)}"/>`
      );
    },
    sawmill(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = stepq(e, LAYOUT.sawmill.k),
        n = (performance.now() / 4) % 360;
      return (
        `<rect x="2" y="${i - 14}" width="88" height="6" fill="#6a4426" ${RK_(1.2)}/><path d="M10 ${i - 8} L10 ${i} M82 ${i - 8} L82 ${i}" stroke="#5a3a1e" stroke-width="3"/><g transform="translate(52 ${i - 20}) rotate(${n.toFixed(0)})"><circle r="10" fill="#c8ccd4" ${RK_(1.2)}/>${Array.from(
          { length: 10 },
          (t, e) => {
            const r = (e * Math.PI) / 5;
            return `<path d="M${(10 * Math.cos(r)).toFixed(1)} ${(10 * Math.sin(r)).toFixed(1)} l${(3 * Math.cos(r + 0.6)).toFixed(1)} ${(3 * Math.sin(r + 0.6)).toFixed(1)}" stroke="#8a8e96" stroke-width="1.6"/>`;
          },
        ).join("")}<circle r="2" fill="#5a5e66"/></g>` +
        RIC(a, 20 + 30 * o, i - 20, 14, 1 - 2.5 * Math.max(0, o - 0.6)) +
        RIC(s, 74, i - 20, 12, 1.7 * Math.max(0, o - 0.4))
      );
    },
    workbench(t, e, r, i) {
      const a = inId(t),
        s = outId(t),
        o = stepq(e, LAYOUT.workbench.k);
      return (
        `<rect x="4" y="${i - 16}" width="56" height="5" fill="#8a5a32" ${RK_(1.2)}/><path d="M10 ${i - 11} L10 ${i} M54 ${i - 11} L54 ${i}" stroke="#6a4426" stroke-width="3"/>` +
        RIC(a, 22, i - 22, 12, 1 - o) +
        RIC(s, 36, i - 28, 22 * (0.6 + 0.4 * o), Math.max(0.15, o))
      );
    },
    field(t, e, r, i) {
      const a = outId(t),
        s = stepq(e, LAYOUT.field.k),
        o = e > 0.75;
      return (
        `<rect x="2" y="${i - 8}" width="96" height="8" fill="#5a3a1e" ${RK_(1)}/>` +
        Array.from({ length: 6 }, (t, e) => {
          const r = 10 + 15 * e,
            n = 14 * s;
          return o
            ? RIC(a, r, i - 12, 11)
            : `<path d="M${r} ${i - 8} L${r} ${i - 8 - n}" stroke="#3a8a2a" stroke-width="1.8"/><path d="M${r} ${i - 8 - 0.6 * n} q-4 -3 -5 -6 q4 1 5 6 M${r} ${i - 8 - 0.8 * n} q4 -3 5 -6 q-4 1 -5 6" fill="#5ab83a"/>`;
        }).join("")
      );
    },
    pasture(t, e, r, i) {
      const a = outId(t),
        o = (stepq(e, LAYOUT.pasture.k), performance.now() / 1e3),
        n = /cow|beef|hide/.test(Object.keys(t.out || {}).join());
      return (
        `<path d="M2 ${i} L2 ${i - 14} M94 ${i} L94 ${i - 14} M2 ${i - 12} L94 ${i - 12} M2 ${i - 5} L94 ${i - 5}" stroke="#8a6a4a" stroke-width="1.6"/>` +
        [24, 50, 74]
          .map((t, e) => {
            const r = 1.5 * Math.abs(Math.sin(2 * o + e));
            return n
              ? `<g transform="translate(${t} ${i - 8 - r})"><ellipse rx="9" ry="5.5" fill="#f2f0ea" ${RK_(1)}/><path d="M-3 -2 l3 2 l-2 3 Z M3 1 l3 -1 l0 3 Z" fill="#2a2420"/><circle cx="-9" cy="-2" r="3.4" fill="#f2f0ea" ${RK_(0.9)}/><path d="M-6 5 L-6 8 M6 5 L6 8" stroke="#2a2420" stroke-width="1.4"/></g>`
              : `<g transform="translate(${t} ${i - 5 - r})"><ellipse rx="4.6" ry="3.6" fill="#f0e6d0" ${RK_(1)}/><circle cx="-4" cy="-3" r="2.2" fill="#f0e6d0" ${RK_(0.8)}/><path d="M-6.2 -3 l-1.6 .6 l1.6 .6 Z" fill="#e8a020"/><path d="M-4 -5.6 l.8 -1.4 l.8 1.4" fill="#c83a2a"/></g>`;
          })
          .join("") +
        (e > 0.66 ? RIC(a, 48, i - 24, 11, 3 * (e - 0.66)) : "")
      );
    },
    fire(t, e, r, i) {
      const s = 1 - 0.6 * stepq(e, LAYOUT.fire.k),
        o = performance.now() / 120;
      return `<ellipse cx="22" cy="${i - 2}" rx="18" ry="3" fill="#000" opacity=".3"/><g transform="translate(22 ${i - 4}) scale(${s.toFixed(2)})"><path d="M-14 0 L14 -6 M-14 -6 L14 0" stroke="#4a2c14" stroke-width="5" stroke-linecap="round"/><path d="M-8 -3 Q-9 -20 0 ${-28 - 2 * Math.sin(o)} Q9 -20 8 -3 Z" fill="#ff7a1a"/><path d="M-4 -3 Q-4 -12 0 ${-19 - 2 * Math.sin(1.3 * o)} Q4 -12 4 -3 Z" fill="#ffd040"/></g><circle cx="22" cy="${i - 16}" r="${18 * s}" fill="#ff9a40" opacity=".18"/>`;
    },
  };
Object.assign(RES_DRAW, DRAW2);
const resSVG2 = (t, e, r) => {
  const i = LAYOUT[t],
    [, , a, s] = i.res;
  return `<svg class="res2" viewBox="0 0 ${a} ${s}" width="${a}" height="${s}" overflow="visible" aria-hidden="true">${DRAW2[t](e, r, a, s) || ""}</svg>`;
};
function iscene(t, e, r) {
  const i = LAYOUT[t],
    [a, s] = i.hero,
    [o, n, l, c] = i.res;
  return `<div class="iscene"><div class="sk-hero" id="skhero" style="left:${a}px;width:${Math.round(s * H_ASPECT)}px;height:${s}px">${e}</div><div class="stage-icon res-box res2box" data-res="${r.id}" style="left:${o}px;bottom:${n}px;width:${l}px;height:${c}px">${resSVG2(t, r, RES.ph[t] || 0)}</div></div>`;
}
VIEWS.skill = ((t) =>
  function () {
    const e = t(),
      r = UI.curStation,
      i = resAct(r);
    if (!LAYOUT[r] || !i || e.indexOf('id="skscene"') < 0 || e.indexOf('class="iscene"') >= 0) return e;
    const a = document.createElement("template");
    a.innerHTML = e;
    const s = a.content.getElementById("skscene"),
      o = a.content.getElementById("skhero");
    return s && o ? (s.classList.add("integ"), (s.innerHTML = iscene(r, o.innerHTML, i)), a.innerHTML) : e;
  })(VIEWS.skill);
const RES_STEP = {};
resStep = function () {
  const t = performance.now(),
    e = Math.min(0.5, (t - (RES.last || t)) / 1e3);
  if (((RES.last = t), "skill" !== UI.view)) return;
  const r = UI.curStation;
  if (!RES_DRAW[r]) return;
  const i = resAct(r),
    a = document.querySelector("#skscene .stage-icon");
  if (!i || !a) return;
  let s = !1;
  try {
    s = (M.rate?.[r] || 0) > 0 && !S.paused?.[r] && canMakeOne(i);
  } catch (t) {}
  const o = s ? Math.min(0.38, Math.max(0.06, M.rate[r] / Math.max(1, i.hp) / RES_CYCLE)) : 0;
  let n = (RES.ph[r] || 0) + o * e;
  if ((n >= 1 && (n -= 1), (RES.ph[r] = n), LAYOUT[r] && a.classList.contains("res2box"))) {
    const t = LAYOUT[r].k,
      e = Math.floor(n * t);
    if (RES_STEP[r] !== e) {
      const t = void 0 === RES_STEP[r];
      if (((RES_STEP[r] = e), !t)) {
        const t = document.querySelector("#skhero .h-arm");
        t && (t.classList.remove("act"), t.getBoundingClientRect(), t.classList.add("act"));
      }
    }
    (a.dataset.res !== i.id && (a.dataset.res = i.id), (a.innerHTML = resSVG2(r, i, n)));
  } else a.innerHTML = resSVG(r, i, n);
};
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.sk-scene.integ{display:block}\n.sk-scene.integ .iscene{position:absolute;left:0;bottom:0;width:136px;height:84px;transform-origin:0 100%;transform:scale(calc(1 - .38 * var(--cp, 0)))}\n.sk-scene.integ .iscene .sk-hero{position:absolute;bottom:0;z-index:2}\n.sk-sticky2 .sk-scene.integ .iscene .sk-hero{width:auto;height:auto}\n.sk-scene.integ .iscene .stage-icon{position:absolute;margin:0;z-index:1}\n.sk-scene.integ .iscene .stage-icon .res2{display:block;width:100%;height:100%;overflow:visible}\n.sk-scene.integ .sk-hero .b-pet{font-size:14px}"),
    document.head.appendChild(t));
}
try {
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext135.js
