"use strict";
((VIEWS.ge = () => VIEWS.caravan()),
  (geSell = function (id, q) {
    return cvAdd(id, q);
  }));
const IP_SLOT = {
    head: "Head",
    cape: "Cape",
    neck: "Neck",
    ring: "Ring",
    hands: "Hands",
    weapon: "Weapon",
    body: "Body",
    shield: "Shield",
    legs: "Legs",
    feet: "Feet",
    pickaxe: "Pickaxe",
    hatchet: "Hatchet",
    rod: "Fishing tool",
  },
  IP_CAT = {
    ore: "Ore",
    bar: "Bar",
    log: "Logs",
    fish: "Raw fish",
    food: "Food",
    herb: "Herblore",
    potion: "Potion",
    farm: "Farming",
    gem: "Gem",
    drop: "Monster drop",
    craft: "Crafted",
    ammo: "Ammo",
    misc: "Misc",
    tool: "Tool",
    gear: "Gear",
  };
let IP_ALQ = null;
function ipAlchRatio(id) {
  try {
    const v = Math.max(1, sellPrice(id));
    return alXpItem(id) / v;
  } catch (e) {
    return 0;
  }
}
function ipAlchGreat(id) {
  if (!IP_ALQ) {
    const r = Object.values(ITEMS)
      .filter((it) => !it.hidden && !it.untradeable && it.value > 0)
      .map((it) => ipAlchRatio(it.id))
      .sort((a, b) => a - b);
    IP_ALQ = r[Math.floor(0.95 * r.length)] || 1 / 0;
  }
  return ipAlchRatio(id) >= IP_ALQ;
}
function ipRow(ic, t, s, act) {
  return `<div class="ip-row" ${act || ""}><span class="ip-ri">${ic}</span><span class="ip-rt"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span>${act ? '<span class="ip-go">›</span>' : ""}</div>`;
}
function ipExtraUses(id) {
  const it = ITEMS[id],
    R = [];
  if (!it) return R;
  (it.slot && !it.cosmetic && R.push(ipRow("🧍", `Wear it (${IP_SLOT[it.slot] || it.slot})`, it.req ? `Needs ${reqText(it.req)}` : "")),
    it.slot &&
      it.mult &&
      SKILL_OF_TOOL[it.slot] &&
      R.push(ipRow("🛠️", `${SKILLS[SKILL_OF_TOOL[it.slot]]?.name || ""} tool`, `Works ×${(+it.mult).toFixed(2)} as fast when equipped`)),
    it.ammo &&
      "ammo" === it.cat &&
      R.push(
        ipRow(
          "🏹",
          "Ammo for " + ("bolt" === it.ammo ? "crossbows" : "arrow" === it.ammo ? "bows" : it.ammo + "s"),
          (it.rstr ? `+${it.rstr} ranged strength · ` : "") + "picked in Combat → Loadout",
        ),
      ),
    "drop" === it.cat && /fuzzling/.test(id) && R.push(ipRow("💥", "Thrown ammo", "Ranged: hits several times")),
    it.scroll &&
      R.push(ipRow("📜", `Spell scroll: ${it.scroll}`, "Cast with a magic weapon" + (it.spellLvl ? ` · Magic ${it.spellLvl}` : ""))),
    it.ppRestore &&
      R.push(ipRow("🙏", `Restores ${it.ppRestore[0]} Prayer points`, "Drink it, or put it on your potion belt to auto-drink")),
    it.tonic && R.push(ipRow("⚡", "Skilling tonic", it.desc || "")),
    it.lamp && R.push(ipRow("🃏", "Draw a Chance card", "Pick 1 of 3 face-down cards for a fixed reward")),
    it.clue && R.push(ipRow("📜", `Treasure map (${it.clue})`, "Follow its steps for a treasure chest")),
    it.solves && R.push(ipRow("🗝️", `Solves a ${it.solves} map instantly`, "The map goes straight to its chest")),
    it.prayerScroll && R.push(ipRow("🙏", `Read it to unlock ${cap1(it.prayerScroll)}`, "A permanent prayer")),
    !it.open ||
      it.clue ||
      it.solves ||
      it.prayerScroll ||
      it.tonic ||
      R.push(ipRow("🎁", "Open it for loot", it.desc && !/^Loot/.test(it.desc) ? it.desc : "")),
    (it.trim || /^dye_/.test(id)) && R.push(ipRow("🎨", "Cosmetic unlock", it.desc || "A new look")),
    "oldstardust" === id && R.push(ipRow("🌠", "Spend it in the Star shop", "Found at fallen stars", 'data-act="starshop"')));
  try {
    const need = MONSTERS.filter((m) => m.needs === id);
    need.length &&
      R.push(
        ipRow(
          "🛡️",
          `Needed to fight ${need
            .slice(0, 3)
            .map((m) => m.name)
            .join(", ")}${need.length > 3 ? ` and ${need.length - 3} more` : ""}`,
          "Wear it or carry it",
        ),
      );
  } catch (e) {}
  return (it.bossUnique && R.push(ipRow("🏆", "Boss unique", "Counts toward the collection log")), R);
}
const SKILL_OF_TOOL = { pickaxe: "mining", hatchet: "woodcutting", rod: "fishing" };
function ipSources(id) {
  const R = [],
    seen = new Set();
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || !a.out?.[id]) continue;
    const st = STATIONS[a.st],
      sk = st?.skill,
      key = a.st + "|" + (a.name || "").replace(/ \(.*\)$/, "");
    if (seen.has(key)) continue;
    seen.add(key);
    const lv = a._lock || "number" != typeof a.lvl || a.lvl > 2e3 ? "🔒 later star" : `${SKILLS[sk]?.name || ""} ${a.lvl}`,
      ins = Object.entries(a.inp || {})
        .filter(([i]) => ITEMS[i])
        .map(([i, q]) => `${fmt(q)}× ${ITEMS[i].name}`)
        .join(", ");
    R.push({
      s: a._lock ? 9e9 : a.lvl || 0,
      h: ipRow(
        SKILLS[sk]?.icon || "🔨",
        `${st?.name || a.st}: ${a.name}`,
        ins ? `${lv} · needs ${ins}` : lv,
        sk ? `data-act="quick-st" data-sk="${sk}" data-st="${a.st}"` : "",
      ),
    });
  }
  try {
    for (const c of CROPS)
      c.out &&
        Object.keys(c.out).includes(id) &&
        !seen.has("crop|" + c.id) &&
        (seen.add("crop|" + c.id),
        R.push({
          s: c.lvl || 0,
          h: ipRow("🌱", `Farming: ${c.name}`, `Farming ${c.lvl > 2e3 ? "🔒 later star" : c.lvl}`, 'data-act="skill" data-id="farming"'),
        }));
  } catch (e) {}
  const mons = MONSTERS.filter((m) => !m.season && (m.drops || []).some((d) => d[0] === id))
    .map((m) => ({ m: m, d: m.drops.find((d) => d[0] === id) }))
    .sort((a, b) => b.d[1] - a.d[1] || a.m.lvl - b.m.lvl);
  for (const { m: m, d: d } of mons.slice(0, 4))
    R.push({
      s: 1e10 + m.lvl,
      h: ipRow(
        m.icon || "⚔️",
        `Drop: ${m.name}`,
        `Level ${fmt(m.lvl)} · ${d[1] >= 1 ? "always" : "1 in " + fmt(Math.round(1 / d[1]))}`,
        `data-act="mon-goto" data-id="${m.id}"`,
      ),
    });
  mons.length > 4 && R.push({ s: 2e10, h: `<small class="muted ip-more-src">…and ${mons.length - 4} more monsters</small>` });
  try {
    STAR_SHOP.some((x) => (x.id || x[0]) === id) &&
      R.push({ s: 3e10, h: ipRow("🌠", "Star shop", "Bought with stardust", 'data-act="starshop"') });
  } catch (e) {}
  try {
    const c = (SHOP.capes || []).find((x) => x.id === id);
    c &&
      R.push({
        s: 0,
        h: ipRow(
          "🧥",
          "totality_cape" === id ? "Claim it on any skill page" : "Claim it on its skill page",
          `Once earned · 🪙${fmt(c.price)}`,
        ),
      });
  } catch (e) {}
  return R.sort((a, b) => a.s - b.s).map((x) => x.h);
}
function ipAlchRow(id) {
  try {
    return alVal(id) > 0 && !ITEMS[id]?.untradeable
      ? ipRow(
          "🟣",
          "Dark Magic fodder",
          `Melt it for 🟣 ${fmtD(alVal(id) * dmRet())} Dark Animus and ✨ ${fmtD(alXpItem(id))} Dark Magic XP each`,
          'data-act="skill" data-id="darkmagic"',
        )
      : "";
  } catch (e) {
    return "";
  }
}
function ipCaravanTown(id) {
  let best = null;
  for (const t of CV_TOWNS) {
    const p = cvPrice(t.id, id);
    (!best || p > best.p) && (best = { t: t, p: p });
  }
  return best;
}
((openItemModal = ((orig) =>
  function (id) {
    const r = orig.apply(this, arguments);
    try {
      const box = document.querySelector("#modal .item-modal"),
        it = ITEMS[id];
      if (!box || !it) return r;
      const q = (sel) => box.querySelector(sel),
        qa = (sel) => [...box.querySelectorAll(sel)],
        n = have(id),
        worn = Object.values(S.equip).includes(id),
        locked = !!S.locked?.[id],
        icon = q(".im-icon")?.outerHTML || `<div class="im-icon">${itemIcon(id)}</div>`;
      let blurb = q(".im-blurb")?.textContent || it.desc || "";
      ((blurb = blurb.replace(new RegExp("^" + it.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ":\\s*"), "")),
        (blurb = blurb.charAt(0).toUpperCase() + blurb.slice(1)));
      const quality = qa("p.small.muted").find((p) => /quality/i.test(p.textContent))?.outerHTML || "";
      q(".im-grid") &&
        [...q(".im-grid").children].forEach((c) => {
          /undefined|NaN/.test(c.textContent) && c.remove();
        });
      const gear = [q(".cmp-line"), q(".im-grid")]
          .filter(Boolean)
          .map((e) => e.outerHTML)
          .join(""),
        btns = [...qa(".im-btns button, .im-btns .btn"), ...qa(".im-chiprow button")]
          .filter((b) => !/^(sell|ge-sell|ge-x)$/.test(b.dataset.act || "") && "cv-find" !== b.dataset.act)
          .map((b) => b.outerHTML),
        useAcc =
          (q('[data-act="cv-find"]'), qa("details.im-acc").find((d) => /used for/i.test(d.querySelector("summary")?.textContent || ""))),
        srcAcc = qa("details.im-acc").find((d) => /where to get/i.test(d.querySelector("summary")?.textContent || "")),
        useRows = useAcc ? [...useAcc.querySelectorAll(".use-row, .uses > button")].map((e) => e.outerHTML) : [];
      let srcHTML = q(".sources.gsrc")?.innerHTML || "";
      if (!srcHTML && srcAcc) {
        const c = srcAcc.cloneNode(!0);
        (c.querySelector("summary")?.remove(), (srcHTML = c.innerHTML));
      }
      const others = qa("details.im-acc")
          .filter((d) => d !== useAcc && d !== srcAcc)
          .map((d) => d.outerHTML),
        ledger = q("p.ledger")?.outerHTML || "",
        combos = (() => {
          const h = qa("h3").find((h) => /Combinations/.test(h.textContent));
          if (!h) return "";
          let out = "",
            e = h.nextElementSibling;
          for (; e && "H3" !== e.tagName && !e.matches("details");) ((out += e.outerHTML), (e = e.nextElementSibling));
          return out;
        })(),
        tags = [
          (() => {
            try {
              const s = itemStar(it);
              return s > 0 ? `★${s}` : "";
            } catch (e) {
              return "";
            }
          })(),
          it.slot ? IP_SLOT[it.slot] || it.slot : IP_CAT[it.cat] || "",
          it.rare ? "Rare" : "",
          it.untradeable ? "Can't be sold" : "",
          locked ? "🔒 Locked" : "",
          worn ? "✔ Wearing" : "",
        ]
          .filter(Boolean)
          .map((t) => `<span>${t}</span>`)
          .join(""),
        sp = it.untradeable ? 0 : sellPrice(id),
        best = sp ? ipCaravanTown(id) : null,
        inChest = S.cv?.chest?.[id] || 0,
        facts =
          `<span>You have <b>${fmt(n)}</b>${inChest ? ` <small>(+${fmt(inChest)} in chest)</small>` : ""}</span>` +
          (sp
            ? `<span>Sells for <b>🪙${fmt(sp)}</b></span>${best && best.p > sp ? `<span>${best.t.icon} ${best.t.name}: <b>🪙${fmt(best.p)}</b></span>` : ""}`
            : "") +
          (it.heal ? `<span>Heals <b>${fmt(it.heal)}</b></span>` : ""),
        qs = [...new Set([1, 10, n - 1, n].filter((x) => x > 0 && x <= n))],
        sellRow =
          sp && n > 0 && !locked
            ? `<div class="ip-sec ip-cv"><div class="ip-h"><b>📦 Sell by caravan</b><small>Moves it into the caravan chest. Send the chest from the 🐪 Caravan tab; the town you pick sets the price.</small></div><div class="ip-btns">${qs.map((x) => `<button class="btn small" data-act="sell" data-id="${id}" data-q="${x}">${x === n ? `All ${fmt(x)}` : x === n - 1 && n > 2 ? "All but 1" : `+${fmt(x)}`}</button>`).join("")}</div></div>`
            : sp && locked
              ? '<div class="ip-sec ip-cv"><small class="muted">🔒 Locked: unlock it to sell it by caravan.</small></div>'
              : "",
        extra = ipExtraUses(id),
        alch = ipAlchRow(id),
        fixLv = (h) => h.replace(/\b([A-Z][a-z]+) (\d{4,})\b/g, "$1 🔒 later star"),
        uses = [...useRows.filter((h) => !/Nothing uses this|undefined/.test(h)).map(fixLv), ...extra, alch].filter(Boolean),
        usesHTML = uses.length ? uses.join("") : '<small class="muted">Nothing uses it: sell it or keep it for the collection.</small>',
        mine = ipSources(id),
        tmp = document.createElement("div");
      ((tmp.innerHTML = srcHTML),
        [...tmp.children].forEach((e) => {
          /\bShop\b|Trading Post|\bGE\b/.test(e.textContent) && e.remove();
        }));
      let src = mine.length ? mine.join("") : tmp.innerHTML.trim();
      const orderTown = CV_TOWNS.find((t) => cvStock(t.id).some((x) => x.id === id));
      if (orderTown) {
        const pr = cvStock(orderTown.id).find((x) => x.id === id).price;
        src += ipRow(
          "🐪",
          `Order from ${orderTown.name}`,
          `🪙${fmt(pr)} each · arrives with the caravan`,
          `data-act="cv-find" data-id="${id}" data-town="${orderTown.id}"`,
        );
      }
      src ||
        (src = `<small class="muted">${it.untradeable || it.cosmetic ? "Not made or dropped: it comes from a reward, quest, event or shop of its own." : "Not made or dropped anywhere right now."}</small>`);
      const more = [...others, combos ? `<h4>Combinations</h4>${combos}` : "", ledger].filter(Boolean).join("");
      (box.classList.add("ip"),
        (box.innerHTML =
          `<div class="ip-top">${icon}<div class="ip-name"><h2>${it.name}</h2><div class="ip-tags">${tags}</div></div></div>` +
          (blurb ? `<p class="ip-blurb">${blurb}</p>` : "") +
          `<div class="ip-facts">${facts}</div>` +
          quality +
          gear +
          (btns.length ? `<div class="ip-btns ip-acts">${btns.join("")}</div>` : "") +
          sellRow +
          `<div class="ip-sec"><div class="ip-h"><b>Used for</b></div><div class="ip-list">${usesHTML}</div></div>` +
          `<div class="ip-sec"><div class="ip-h"><b>Where to get it</b></div><div class="ip-list ip-src">${src}</div></div>` +
          (more ? `<details class="ip-more"><summary>More</summary>${more}</details>` : "")));
    } catch (e) {
      console.warn("item page", e);
    }
    return r;
  })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest("#modal .ip-row[data-act]") &&
        setTimeout(() => {
          try {
            closeModal();
          } catch (er) {}
        }, 0);
    },
    !0,
  ));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.item-modal.ip{text-align:left;display:flex;flex-direction:column;gap:8px}\n.ip-top{display:flex;align-items:center;gap:12px}.ip-top .im-icon{flex:none;margin:0;width:60px;height:60px}.ip-top .im-icon svg{width:60px;height:60px}\n.ip-name{min-width:0}.ip-name h2{margin:0;font-size:1.25rem;line-height:1.15}\n.ip-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.ip-tags span{font-size:.66rem;font-weight:700;letter-spacing:.03em;padding:1px 7px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--muted)}\n.ip-blurb{margin:0;font-size:.82rem;font-style:italic;color:var(--muted);line-height:1.4}\n.ip-facts{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.78rem;color:var(--muted)}.ip-facts b{color:var(--yellow);font-variant-numeric:tabular-nums}\n.ip-btns{display:flex;flex-wrap:wrap;gap:6px}.ip-acts .btn,.ip-acts button{font-size:.78rem}\n.ip-sec{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.2)}\n.ip-h{display:flex;flex-direction:column}.ip-h b{font-size:.86rem;color:var(--orange)}.ip-h small{font-size:.72rem;color:var(--muted);line-height:1.35}\n.ip-list{display:flex;flex-direction:column;gap:3px}\n.ip-row,.ip-list .use-row{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:8px;background:rgba(255,255,255,.03);cursor:default}.ip-row[data-act],.ip-list .use-row[data-act]{cursor:pointer}\n.ip-ri{flex:none;width:22px;text-align:center}.ip-rt{flex:1;min-width:0;display:flex;flex-direction:column}.ip-rt b{font-size:.8rem}.ip-rt small{font-size:.7rem;color:var(--muted)}.ip-go{color:var(--orange)}\n.ip-list .use-row svg{width:22px;height:22px}.ip-list .use-row b{font-size:.8rem}.ip-list .use-row small{display:block;font-size:.7rem;color:var(--muted)}\n.ip-src>div{font-size:.78rem;padding:3px 6px}.ip-src .sources{background:none;border:0;padding:0}.ip-src svg{width:18px;height:18px;vertical-align:middle}\n.ip-more summary{cursor:pointer;font-size:.8rem;color:var(--muted)}.ip-more{font-size:.78rem}.ip-more h4{margin:8px 0 4px;font-size:.8rem}\n.ip .cmp-line,.ip .im-grid{margin:0}"),
    document.head.appendChild(st));
}
//# sourceURL=itempage.js
