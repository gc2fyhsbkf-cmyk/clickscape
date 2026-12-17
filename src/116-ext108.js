"use strict";
const msWord = (e) => `Star milestone ${e}`,
  starsToMs = () => {
    const e = ranksPerLvl(),
      s = (S.asc?.count || 0) + 1;
    return Math.max(0, Math.ceil(s * e - totalRanks()));
  };
toast = ((e) =>
  function (s, n, a) {
    return (
      "string" == typeof s &&
        s.includes(String(LOCK)) &&
        (s = s
          .replace(/You need ([A-Z][\w ]*?) level 9999 for that\./g, (e, s) => `🔒 That needs a higher ${s} star: ascend ${s} first.`)
          .replace(/(\b[A-Z][\w ]*?) level 9999/g, "$1 at a higher ★ (ascend it first)")
          .replace(/\b9999\b/g, "a higher ★")),
      e.call(this, s, n, a)
    );
  })(toast);
const ascText = (e) =>
  e
    .replace(
      /🌀 <b>Ascension level (\d+)!<\/b> Choose an ascension perk on the Ascension page\./,
      (e, s) => `⭐ <b>${msWord(s)}!</b> Choose a perk on the Ascension page.`,
    )
    .replace(/kept through ascensions/g, "kept until you Transcend")
    .replace(/you pick one each ascension/g, "you pick one at each star milestone (every 15★)")
    .replace(
      /Next ascension: <b>\+[^<]*<\/b> sigils[^<]*(<span[^>]*>[^<]*<\/span>)?( · each sigil adds a little production &amp; XP, forever until you transcend| · each sigil adds a little production & XP, forever until you transcend)?/,
      "Each skill ascension pays sigils (more at higher stars) · each sigil adds a little production & XP until you Transcend",
    )
    .replace(
      "Sigils come from ascending skills",
      "Each skill ascension pays sigils (more at higher stars) · each sigil adds a little production & XP until you Transcend",
    )
    .replace(
      /🔓 <b>Next ascension unlock<\/b> \(ascension (\d+)\): ([^<]*?)( · ⛏️ From now on your worn tools come with you)?<\/div>/,
      (e, s, n) =>
        `🔓 <b>Next ${msWord(s).toLowerCase()}</b> <small class="muted">(${starsToMs()}★ to go)</small>: ${n.replace("✨ Essence perks", "✨ Perk picks")}</div>`,
    )
    .replace(
      /🔒 ([^<]*?) unlocks? at ascension (\d+) <small>\(you have (\d+)\)<\/small>/g,
      (e, s, n, a) => `🔒 ${s} unlock at ${msWord(n).toLowerCase()} <small>(you're at ${a})</small>`,
    )
    .replace(/🔒 Ascension (\d+)</g, "🔒 Milestone $1<")
    .replace(/· new choices every ascension/g, "· new choices every Transcendence")
    .replace(/optional rules for your next run/g, "optional rules for your next Transcendence")
    .replace(
      /Pick a challenge to start your <b>next<\/b> ascension with\. Finish that run \(ascend again\)/,
      "Pick a challenge for your <b>next</b> Transcendence. Finish that Transcendence without breaking the rule",
    )
    .replace(/runes &amp; essence ×|Runes &amp; essence ×|runes & essence ×|Runes & essence ×/g, "shards ×")
    .replace(/This run:/g, "This Transcendence:")
    .replace(/\(pick one each ascension\)/g, "(pick one at each star milestone)")
    .replace(/🏆 Ascension milestones/g, "🏆 Skill ascension milestones")
    .replace(/🔮 Run <small>/, "🔮 Relics <small>")
    .replace(/relics &amp; challenges|relics & challenges/, "& challenges");
((ascOfferPanel = ((e) =>
  function () {
    return ascText(e());
  })(ascOfferPanel)),
  (VIEWS.ascension = ((e) =>
    function () {
      const s = ASC_PERKS.filter((e) => ASC_RUN_ONLY.has(e.id) && !apLvl(e.id)),
        n = ASC_PERKS.slice();
      let a;
      s.length && ((ASC_PERKS.length = 0), ASC_PERKS.push(...n.filter((e) => !s.includes(e))));
      try {
        a = e();
      } finally {
        ((ASC_PERKS.length = 0), ASC_PERKS.push(...n));
      }
      ((a = ascText(a)),
        (a = a.replace(
          /🌀 Ascension level (\d+) <small class="muted">· (\d+)\/(\d+) stars to Transcendence<\/small>/,
          (e, s, n, a) =>
            `✴️ ${n}/${a} ★ to Transcendence <small class="muted">· ${msWord(s).toLowerCase()} · next in ${starsToMs()}★</small>`,
        )),
        (a = a.replace(
          /Every ([\d.,]+) stars is an ascension level \(a perk pick\); Transcendence opens at <b>(\d+)<\/b> stars \(ascension level (\d+)\)/,
          "Every $1★ is a <b>star milestone</b>: pick a perk, and new features open. Transcendence opens at <b>$2★</b>",
        )));
      const t = document.createElement("template");
      t.innerHTML = a;
      const c = t.content.querySelector(".panel.skr"),
        l = t.content.querySelector(".ctabs.asc-tabs"),
        o = t.content.querySelector(".sigil-panel") || l;
      return (c && o && o.before(c), t.innerHTML);
    })(VIEWS.ascension)),
  (VIEWS.home = ((e) =>
    function () {
      let s = e();
      const n = document.createElement("template");
      n.innerHTML = s;
      const a = n.content.querySelector(".hh-asc");
      if (a) {
        const e = SKILL_ORDER.filter(skReady).length,
          s = totalRanks(),
          n = ranksToTD();
        a.innerHTML = `<div class="hh-asc-top"><span>${e ? `🌀 <b>${e} skill${e > 1 ? "s" : ""} ready to ascend!</b>` : `✴️ Transcendence <small class="muted">· ${msWord(S.asc.count || 0).toLowerCase()}</small>`}</span><span><b>${s}</b> / ${n} ★</span></div><div class="hh-bar"><i style="width:${Math.min(100, (100 * s) / n)}%"></i></div>`;
      }
      return (
        (s = n.innerHTML.replace("<i>⭐</i><b>", "<i>📈</i><b>").replace("<small>Total</small>", "<small>Total level</small>")),
        s.replace(
          /<span>🌀 <b class="y">[\d,.]+<\/b><\/span>/,
          `<span title="Stars from ascending skills">★ <b class="y">${totalRanks()}</b></span>`,
        )
      );
    })(VIEWS.home)));
for (const e of ["skills", "stats", "character"])
  VIEWS[e] &&
    (VIEWS[e] = ((e) =>
      function () {
        return e().replace(
          /<span>🌀 <b class="y">[\d,.]+<\/b><\/span>/,
          `<span title="Stars from ascending skills">★ <b class="y">${totalRanks()}</b></span>`,
        );
      })(VIEWS[e]));
transcend2 = ((e) =>
  function () {
    const s = tcount(),
      n = activeChal(),
      a = n && timedOk(n),
      t = S.nextChal || null,
      c = S.trans?.shards || 0;
    if ((e.apply(this, arguments), !(tcount() <= s))) {
      if (a) {
        const e = (S.lifetime.chal ||= {});
        e[n] = (e[n] || 0) + 1;
        const s = Math.max(0, (S.trans?.shards || 0) - c),
          a = Math.floor(s * (chalDef(n).mult - 1));
        (a > 0 && (S.trans.shards += a),
          setTimeout(
            () =>
              toast(
                `${chalDef(n).icon} Challenge complete: <b>${chalDef(n).name}</b>! Permanent reward: ${chalDef(n).reward}${a ? ` · +${a} shards` : ""}.`,
                "pet",
                8e3,
              ),
            900,
          ));
      }
      ((S.chal = t ? { id: t, t: now(), failed: !1 } : null), (S.nextChal = null), rollRelicOffers(), recalc());
    }
  })(transcend2);
{
  const e = RELICS.flat().find((e) => "echo" === e.id);
  e && (e.desc = "Skill ascensions give +50% sigils");
}
{
  const e = CHALLENGES.find((e) => "speedrun" === e.id);
  e && ((e.desc = "Transcend within 40 hours of starting."), (e.reward = "+10% XP in all skills (stacks ×5)"));
}
{
  const e = CHALLENGES.find((e) => "hourglass" === e.id);
  e && (e.desc = "Transcend within 72 hours of starting.");
}
{
  const e = CHALLENGES.find((e) => "purist" === e.id);
  e && (e.desc = "No relics and no omen this Transcendence.");
}
gainXP = ((e) =>
  function (s, n) {
    const a = chalN("speedrun");
    return e.call(this, s, a ? n * (1 + 0.1 * a) : n);
  })(gainXP);
{
  const e = ASC_PERKS.find((e) => "scrolls" === e.id);
  e && ((e.desc = (e) => `Skill ascension tributes −${10 * e}%`), (SN_ID = e.id));
}
var SN_ID;
((skCost = ((e) =>
  function (s) {
    const n = e(s),
      a = 1 - 0.1 * (SN_ID ? apLvl(SN_ID) : 0) - (relicOn?.("echo"), 0);
    return (a < 1 && ((n.items = n.items.map(([e, s]) => [e, Math.max(1, Math.ceil(s * a))])), (n.coins = Math.round(n.coins * a))), n);
  })(skCost)),
  TRANS_PERKS.push({
    id: "vault",
    icon: "🔐",
    name: "The Vault",
    max: 1,
    cost: () => 1,
    desc: () => `Keep up to ${VAULT_FREE} pieces of gear through Transcendence (more slots can be bought)`,
  }));
const vaultOn = () => tperk("vault") > 0 || (S.lifetime.vault?.items?.length || 0) > 0;
function ocWorse(e) {
  const s = ITEMS[e];
  if (!s?.slot || s.cosmetic || s.outfit || s.perk) return !1;
  const n = ITEMS[S.equip?.[s.slot]];
  if (!n) return !1;
  if (s.mult || n.mult) return (s.mult || 0) < (n.mult || 0);
  const a = ocStyle(s);
  return ocStyle(n) === a && ocScore(e, a) < ocScore(n.id, a) - 0.01;
}
((viewBank = ((e) =>
  function () {
    const s = e();
    return vaultOn()
      ? s.replace(/gear kept through ascension/g, "gear kept through Transcendence")
      : s.replace(/<div class="panel row-between small vault-bar">[\s\S]*?<\/button><\/div>/, "");
  })(viewBank)),
  (VIEWS.bank = ((e) =>
    function () {
      const s = e();
      return vaultOn()
        ? s.replace(/gear kept through ascension/g, "gear kept through Transcendence")
        : s.replace(/<div class="panel row-between small vault-bar">[\s\S]*?<\/button><\/div>/, "");
    })(VIEWS.bank)),
  (vaultModal = ((e) =>
    function () {
      return vaultOn()
        ? e.apply(this, arguments)
        : openModal(
            '<div class="item-modal vault"><h2>🔐 The Vault</h2><p>Keep a few pieces of gear through Transcendence.</p><p class="y">Choose it as a Transcendence reward to open it.</p><div class="row-btns"><button class="btn big" data-act="close">OK</button></div></div>',
          );
    })(vaultModal)),
  (add = ((e) =>
    function (s, n) {
      const a = !S.bank?.[s] && !(s in (S.locked || {})),
        t = e.apply(this, arguments);
      return (a && S.locked?.[s] && ocWorse(s) && delete S.locked[s], t);
    })(add)),
  (outclassed = ((e) =>
    function () {
      const s = new Set(e());
      for (const e of Object.keys(S.bank)) {
        const n = ITEMS[e];
        !n?.rare ||
          !have(e) ||
          S.locked[e] ||
          S.fav?.[e] ||
          Object.values(S.equip).includes(e) ||
          n.untradeable ||
          ["pickaxe", "hatchet", "rod", "mattock", "ammo"].includes(n.slot) ||
          (ocWorse(e) && s.add(e));
      }
      return [...s];
    })(outclassed)));
//# sourceURL=ext108.js
