"use strict";
relicPanel = ((e) =>
  function () {
    const n = e();
    return n.includes('class="panel relics"')
      ? n
      : '<div class="panel relics"><p class="small muted">🔮 Relics unlock after your first ascension.</p></div>';
  })(relicPanel);
const transRevealed = () => tcount() > 0 || apoCount() > 0 || (S.asc?.count || 0) >= 3 || lifeAsc() >= 8,
  apoRevealed = () => apoCount() > 0 || (S.trans?.earned || 0) >= 0.25 * apoTarget(),
  teaser = (e, n, a) =>
    `<div class="panel row-between locked-feature"><div><b>${e} ${n}</b><br><small class="muted">${a}</small></div><button class="btn disabled" disabled>🔒</button></div>`;
((viewAscension = ((e) =>
  function () {
    let n = e();
    return (
      transRevealed() ||
        (n = n
          .replace(
            /<div class="panel row-between"><div><b>✴️ Transcendence<\/b>[\s\S]*?<\/button><\/div>/,
            teaser("✴️", "???", "Something stirs beyond ascension… keep gathering sigils."),
          )
          .replace(/<small class="muted">✴️ Transcendence at [^<]*<\/small>/, '<small class="muted">✴️ ??? · a deeper power awaits</small>')
          .replace(", Transcendence adds lots more", "")),
      n
    );
  })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)),
  (apoPanel = ((e) =>
    function () {
      return tcount() || apoCount()
        ? apoRevealed()
          ? e()
          : teaser("☀️", "???", "Even the Pantheon answers to something… earn more divine shards.")
        : "";
    })(apoPanel)),
  (go = ((e) =>
    function (n, ...a) {
      return "transcend" !== n || transRevealed()
        ? "apotheosis" !== n || apoRevealed()
          ? e(n, ...a)
          : toast("☀️ You are not ready for this yet.", "warn", 3500)
        : toast("✴️ Something lies beyond ascension… you are not ready yet.", "warn", 3500);
    })(go)));
const tileLock = (e) =>
  ("ge" === e && !unlocked("ge")) || ("academy" === e && !unlocked("academy"))
    ? "after your first ascension"
    : "transcend" !== e || transRevealed()
      ? null
      : "???";
function boot32() {
  (boot31(), (UI.force = !0), render());
}
((viewMenu = ((e) =>
  function () {
    return e().replace(/<button class="hub-tile" data-act="hub" data-id="([a-z]+)">([\s\S]*?)<\/button>/g, (e, n, a) => {
      const t = tileLock(n);
      return t
        ? `<button class="hub-tile locked" disabled>${a.replace(/<small>[\s\S]*?<\/small>/, `<small>🔒 Unlocks ${t}</small>`)}</button>`
        : e;
    });
  })(viewMenu)),
  (VIEWS.menu = ((e) =>
    function () {
      return rebrand(e());
    })(viewMenu)),
  (viewCombat = ((e) =>
    function () {
      const n = e();
      return unlocked("academy")
        ? n
        : n.replace(
            /<div class="panel row-between"><div><b>🎓 Combat academy<\/b>[\s\S]*?<\/button><\/div>/,
            teaser("🎓", "Combat academy", "Opens after your first ascension."),
          );
    })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (viewShop = ((e) =>
    function () {
      const n = e();
      return unlocked("ge")
        ? n
        : n
            .replace(/<button([^>]*)data-nav="ge"([^>]*)>/g, '<button$1disabled class="btn disabled"$2>🔒 ')
            .replace(/<button([^>]*)data-act="hub" data-id="ge"([^>]*)>/g, '<button$1disabled class="btn disabled"$2>🔒 ');
    })(viewShop)),
  (VIEWS.shop = ((e) =>
    function () {
      return rebrand(e());
    })(viewShop)));
//# sourceURL=ext32.js
