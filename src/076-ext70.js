"use strict";
function cbTopHTML() {
  const t = S.bosshunter,
    a = [];
  try {
    if ("function" == typeof wbState) {
      const t = wbState();
      t.dmg < t.max &&
        a.push(
          `<button class="cb-tb" data-act="hub" data-id="worldboss"><span class="emo">${wbBoss().icon}</span><span>World boss<small>${t.on ? "your fighter is on it" : `${wbBoss().name} · ${fmt((100 * t.dmg) / Math.max(1, t.max))}%`}</small></span></button>`,
        );
    }
  } catch (t) {}
  if (!t.mon || t.left <= 0)
    a.push(
      '<button class="cb-tb" data-act="area" data-id="bosshunter"><span class="emo">💀</span><span>Slayer<small>No task · get one</small></span></button>',
    );
  else {
    const s = MONSTER_BY_ID[t.mon],
      e = S.combat.mon === s.id && S.combat.fighting;
    a.push(
      `<button class="cb-tb ${e ? "on" : ""}" ${e ? "" : 'data-act="fighttask"'}><span class="emo">💀</span><span>Slayer: ${s.name}<small><b class="y" data-live="taskleft">${t.left}</b> / ${t.total} left${e ? " · on task" : " · tap to fight"}</small></span></button>`,
    );
  }
  return `<div class="cb-top">${a.join("")}</div>`;
}
const tipShort = (t) => {
  const s = t
    .replace(/<[^>]+>/g, "")
    .split(/[:(]/)[0]
    .trim();
  return s.length > 34 ? s.slice(0, 32) + "…" : s;
};
function tidyItemModal() {
  const t = $("#modal .item-modal");
  if (!t || t._tidy || t.classList.contains("act-info") || t.classList.contains("vault")) return;
  t._tidy = !0;
  const a = t.querySelector(".im-btns");
  if (!a) return;
  const s = [...t.children],
    e = s.indexOf(a),
    n = s.slice(0, e).find((t) => "P" === t.tagName && t.classList.contains("small") && !t.classList.contains("muted"));
  if (n) {
    const t = n.innerHTML
      .split(/<br\s*\/?>/i)
      .flatMap((t) => t.split(" · "))
      .map((t) => t.trim())
      .filter((t) => t.replace(/<[^>]+>/g, "").trim());
    if (t.length >= 2) {
      const a = document.createElement("div");
      ((a.className = "im-grid"),
        (a.innerHTML = t.map((t) => `<div class="${t.replace(/<[^>]+>/g, "").length > 22 ? "wide" : ""}">${t}</div>`).join("")),
        n.replaceWith(a));
    }
  }
  const i = s.slice(e + 1),
    l = document.createElement("div");
  l.className = "im-chiprow";
  for (const a of i)
    if (a.classList?.contains("row-btns") && !a.classList.contains("destroy-row")) {
      const s = [...a.querySelectorAll("button")];
      if (!s.length) continue;
      (s.forEach((t) => {
        (t.classList.add("im-chip"), l.appendChild(t));
      }),
        [...a.querySelectorAll("p")].forEach((a) => t.appendChild(a)),
        a.remove());
    }
  l.children.length && a.after(l);
  const c = [...t.children].slice([...t.children].indexOf(l.isConnected ? l : a) + 1);
  let o = null;
  for (const t of c)
    if ("H3" !== t.tagName)
      if (t.matches(".reforge")) {
        const a = document.createElement("details");
        a.className = "im-acc";
        const s = (t.querySelector("button")?.textContent || "").replace(/^🔨\s*Reforge\s*·\s*/, "");
        ((a.innerHTML = `<summary>🔨 Reforge<small>${s}</small></summary>`), t.replaceWith(a), a.appendChild(t), (o = null));
      } else !o || t.matches(".row-btns,.sig-line,.ledger,.destroy-row,.btab-add,.bm-info") ? (o = null) : o.appendChild(t);
    else {
      const a = document.createElement("details");
      ((a.className = "im-acc"), (a.innerHTML = `<summary>${t.innerHTML}<small></small></summary>`), t.replaceWith(a), (o = a));
    }
  t.querySelectorAll("details.im-acc").forEach((t) => {
    const a = t.querySelector("summary small");
    a &&
      !a.textContent &&
      (a.textContent = [...t.children]
        .filter((t) => "SUMMARY" !== t.tagName)
        .map((t) => t.textContent.trim())
        .join(" ")
        .replace(/\s+/g, " ")
        .replace(/^•\s*/, "")
        .slice(0, 44));
  });
}
function boot70() {
  (boot69(), (UI.force = !0), render());
}
((fightStripHTML = function () {
  const t = curMon(),
    a = fightCalc(t),
    [s, e, n] = riskOf(a),
    i = fightTip(a, t).filter((t) => !/Weak to|dragonfire|anti-dragon/i.test(t)),
    l = String(n)
      .replace(/^Food lasts\s*/i, "food ")
      .replace(/\.$/, "");
  return `<div class="cb-hud"><div><b>${hpD(a.max)}</b><small>hit · ${Math.round(100 * a.hc)}%</small></div><div><b>${fmtD(10 * a.dps)}</b><small>dps</small></div><div><b>~${fmtTime(Math.max(1, a.ttk))}</b><small>per kill</small></div><div><b class="cb-red">${hpD(a.emh)}</b><small>their hit</small></div><div><b>${fmtD(10 * a.inc)}</b><small>taken/s</small></div></div>\n    <div class="cb-chips"><span class="cb-chip risk ${s}" data-act="cbtip" data-t="${esc(`${e} ${n} · ~${fmt(a.kph)} kills/h · ~${fmt(a.xph)} XP/h`)}">${e} · ${l}</span><span class="cb-chip" data-act="cbtip" data-t="${esc(`~${fmt(a.kph)} kills/h · ~${fmt(a.xph)} XP/h`)}">~${fmt(a.xph)} XP/h</span>${i.map((t) => `<span class="cb-chip tip" data-act="cbtip" data-t="${esc(t.replace(/<[^>]+>/g, ""))}">${tipShort(t)}</span>`).join("")}</div>`;
}),
  (viewCombat = ((t) =>
    function () {
      let a = t();
      const s = cbTopHTML();
      return (
        (a = a.replace(/<div class="panel row-between"><div><b>[^<]*World boss<\/b>[\s\S]*?data-id="worldboss">Open<\/button><\/div>/, "")),
        (a = a.replace(/<div class="panel task[^"]*">[\s\S]*?<\/div>/, s)),
        a.includes('class="cb-top"') || (a = s + a),
        (a = a.replace(/<div class="muted small">(Tap to (?:strike|attack)[\s\S]*?)<\/div>/, () => {
          const t = curMon(),
            a = S.combat,
            s = [];
          return (
            s.push(`<span class="cb-chip">${a.fighting ? `⚔️ Auto every ${fmtD(attackInterval())}s` : "👆 Tap to attack"}</span>`),
            t.weak && s.push(`<span class="cb-chip blue">🎯 Weak to ${t.weak}</span>`),
            fireMult(t) > 1 &&
              s.push(
                `<span class="cb-chip red" data-act="cbtip" data-t="${fireTip(t)}">🔥 ${t.dragon ? "Dragonfire" : "Hellfire"} ×${fireMult(t)}</span>`,
              ),
            `<div class="cb-chips mon">${s.join("")}</div>`
          );
        })),
        a
      );
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest('[data-act="cbtip"]');
      a && (t.stopImmediatePropagation(), toast(rebrand(a.dataset.t), "", 4500));
    },
    !0,
  ),
  (openItemModal = ((t) =>
    function () {
      const a = t.apply(this, arguments);
      try {
        tidyItemModal();
      } catch (t) {
        console.warn(t);
      }
      return a;
    })(openItemModal)));
//# sourceURL=ext70.js
