"use strict";
const BAK_KEY = "clickscape_backups",
  BAK_MAX = 3,
  readBaks = () => {
    try {
      return JSON.parse(localStorage.getItem(BAK_KEY) || "[]");
    } catch (e) {
      return [];
    }
  };
function backupNow(e) {
  try {
    save();
    const t = localStorage.getItem(SAVE_KEY);
    if (!t) return;
    let a = readBaks();
    if (a[0]?.data === t) return;
    for (a.unshift({ t: Date.now(), reason: e, data: t, lvl: totalLevel(), asc: lifeAsc(), td: tcount() }), a = a.slice(0, 3); a.length;)
      try {
        localStorage.setItem(BAK_KEY, JSON.stringify(a));
        break;
      } catch (e) {
        a.pop();
      }
  } catch (e) {
    console.warn("backup failed", e);
  }
}
let bakT = 0;
function boot31() {
  (boot30(), (UI.force = !0), render());
}
((tickCore = ((e) =>
  function (t) {
    (e(t), OFF || ((bakT += t), bakT >= 1800 && ((bakT = 0), backupNow("auto"))));
  })(tickCore)),
  (ascend = ((e) =>
    function () {
      return (OFF || S.trans?.perks?.autoasc || backupNow("before ascending"), e());
    })(ascend)),
  (transcend2 = ((e) =>
    function (t) {
      return (t || backupNow("before Transcendence"), e(t));
    })(transcend2)),
  (apotheosis = ((e) =>
    function () {
      return (backupNow("before Apotheosis"), e());
    })(apotheosis)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset.act;
      if ("import-go" === a) backupNow("before importing a save");
      else if ("wipe-yes" === a) backupNow("before starting a new game");
      else if ("bak-restore" === a) {
        e.stopImmediatePropagation();
        const a = readBaks()[+t.dataset.i];
        if (!a) return;
        openModal(
          `<h2>🛟 Restore this backup?</h2><p>Your current progress will be replaced by the backup from <b>${new Date(a.t).toLocaleString()}</b> (total level ${fmt(a.lvl || 0)}). A backup of your current game is made first.</p><button class="btn big danger" data-act="bak-yes" data-i="${t.dataset.i}">Restore</button><button class="btn" data-act="close">Cancel</button>`,
        );
      } else if ("bak-yes" === a) {
        e.stopImmediatePropagation();
        const a = readBaks()[+t.dataset.i];
        if (!a) return;
        const s = a.data;
        (backupNow("before restoring"),
          (SAVE_LOCK = !0),
          localStorage.setItem(SAVE_KEY, s),
          toast("🛟 Backup restored, reloading…"),
          setTimeout(() => location.reload(), 300));
      } else "bak-now" === a && (e.stopImmediatePropagation(), backupNow("manual"), toast("🛟 Backup saved."), (UI.force = !0), render());
    },
    !0,
  ),
  (viewSettings = ((e) =>
    function () {
      const a =
        readBaks()
          .map(
            (e, t) =>
              `<div class="upg"><div class="upg-icon">🛟</div><div class="upg-main"><b>${new Date(e.t).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</b><small>${e.reason} · total level ${fmt(e.lvl || 0)} · ${fmt(e.asc || 0)} ascensions${e.td ? ` · ${e.td} TD` : ""}</small></div><button class="btn" data-act="bak-restore" data-i="${t}">Restore</button></div>`,
          )
          .join("") ||
        '<p class="muted small">No backups yet. One is made every 30 minutes and before every ascension, Transcendence, import or new game.</p>';
      return e()
        .replace("Delete save &amp; restart", "Start a new game")
        .replace("Delete save & restart", "Start a new game")
        .replace(
          '<div class="panel"><h3>💾 Save</h3>',
          `<div class="panel"><h3>🛟 Backups <small class="muted">· last 3, kept on this device</small></h3><div class="list">${a}</div><button class="btn" data-act="bak-now">Back up now</button></div><div class="panel"><h3>💾 Save</h3>`,
        );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)));
//# sourceURL=ext31.js
