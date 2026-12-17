{
  const VERB = {
      cooking: "Cook",
      fletching: "Fletch",
      smithing: "Smith",
      crafting: "Craft",
      brewing: "Brew",
      construction: "Make",
      spellcraft: "Scribe",
      darkmagic: "Make",
      farming: "Grow",
    },
    GATHER_ST = ["mine", "forest", "fish", "hunt"],
    foodStock = () => {
      let n = 0;
      for (const [id, q] of Object.entries(S.bank || {})) q > 0 && ITEMS[id]?.heal > 0 && (n += q);
      return n;
    },
    okAct = (a, L) =>
      a &&
      !a.retired &&
      !a.hx &&
      a.lvl <= L &&
      a.lvl < 9999 &&
      0 === (a._s0 ?? a._s ?? 0) &&
      !("function" == typeof profIsVar && profIsVar(a)) &&
      !/^(bind_|work_)/.test(a.id);
  chPool = ((o) =>
    function () {
      const X = CHX(),
        key = (c) => c.k + ":" + c.id + ":" + (c.n || "");
      let P = o.apply(this, arguments).filter((c) => "shed" !== c.k);
      const push = (c) => {
        X.list.some((x) => key(x) === key(c)) || X.seen[key(c)] || P.some((x) => key(x) === key(c)) || P.push(c);
      };
      try {
        const tiers = AC_SHEDS.map(([sk]) => [sk, (acShed(sk) ?? -1) + 1]).filter(([sk, n]) => AC_TIERS[sk]?.[n] && n <= 1),
          low = Math.min(...tiers.map(([, n]) => n));
        for (const [sk, n] of tiers)
          n === low && (0 === n || (LV[sk] || 1) >= 5) && push({ k: "shed", id: sk, n: n, w: 0.6 + (LV[sk] || 1) / 40 });
      } catch (e) {}
      const low = foodStock() < 40;
      for (const sk of SKILL_ORDER) {
        if (PACE_CB.has(sk)) continue;
        const L = LV[sk] || 1;
        for (const st of SKILL_STATIONS[sk] || []) {
          const acts = (STATION_ACTIONS[st] || []).filter((a) => okAct(a, L));
          if (GATHER_ST.includes(st)) {
            const raw = acts
              .filter((a) => !Object.keys(a.inp || {}).length)
              .map((a) => Object.keys(a.out || {})[0] || a.spot?.[0]?.[0])
              .filter((id) => ITEMS[id]);
            if (raw.length > 1) {
              push({
                k: "gather",
                id: raw[Math.floor(Math.random() * (raw.length - 1))],
                n: [100, 200, 300, 500][Math.min(3, Math.floor(L / 25))],
                sk: sk,
                bulk: 1,
                w: 0.7,
              });
            }
            if (low && "fish" === st) {
              const id = raw[raw.length - 1];
              id && push({ k: "gather", id: id, n: 50, sk: sk, food: 1, w: 3 });
            }
          } else {
            const proc = acts
              .filter((a) => Object.keys(a.inp || {}).length)
              .map((a) => [a, Object.keys(a.out || {})[0]])
              .filter(([a, id]) => ITEMS[id] && !ITEMS[id].slot && !/burnt/.test(id))
              .filter(([, id]) => {
                try {
                  const ch = chChain(id);
                  return ch.length && ch.every((s) => s.ok);
                } catch (e) {
                  return !1;
                }
              })
              .sort((x, y) => y[0].lvl - x[0].lvl)
              .slice(0, 2);
            for (const [a, id] of proc) {
              const n = [25, 40, 60, 80, 100][Math.min(4, Math.floor(L / 20))],
                food = ITEMS[id].heal > 0;
              push({ k: "gather", id: id, n: n, sk: sk, verb: VERB[sk] || "Make", proc: 1, w: (food && low ? 4 : 1) * (L < 10 ? 2 : 1) });
            }
          }
        }
        L < 10 && push({ k: "level", id: sk, n: L < 5 ? 5 : 10, sk: sk, w: 2.2 });
      }
      return P;
    })(chPool);
  const SHARE = { gather: 0.22, proc: 0.2, make: 0.14, shed: 0.12, level: 0.18, kill: 0.14 },
    kindOf = (c) => ("gather" === c.k && c.proc ? "proc" : c.k);
  ((chDraw = function () {
    const X = CHX(),
      pool = chPool();
    if (!pool.length) return null;
    const hist = (X.hist ||= []),
      recent = hist.slice(-3),
      onBoard = X.list.map((c) => [kindOf(c), c.sk || ("shed" === c.k ? c.id : null)]),
      tot = {};
    for (const c of pool) tot[kindOf(c)] = (tot[kindOf(c)] || 0) + c.w;
    const W = pool.map((c) => {
      const k = kindOf(c),
        sk = c.sk || ("shed" === c.k ? c.id : null);
      let w = (c.w / tot[k]) * (SHARE[k] || 0.1);
      return (
        recent.some((h) => h[0] === k) && (w *= recent[recent.length - 1]?.[0] === k ? 0.15 : 0.5),
        sk && (recent.some((h) => h[1] === sk) || onBoard.some((h) => h[1] === sk)) && (w *= 0.25),
        onBoard.some((h) => h[0] === k) && (w *= 0.4),
        w
      );
    });
    let r = Math.random() * W.reduce((s, x) => s + x, 0),
      pick = pool[pool.length - 1];
    for (let i = 0; i < pool.length; i++)
      if ((r -= W[i]) <= 0) {
        pick = pool[i];
        break;
      }
    return (hist.push([kindOf(pick), pick.sk || ("shed" === pick.k ? pick.id : null)]), hist.length > 8 && hist.shift(), pick);
  }),
    (chTitle = ((o) =>
      function (c) {
        return "gather" === c?.k && c.verb ? `${itemIcon(c.id)} ${c.verb} ${fmt(c.n)} ${ITEMS[c.id].name}` : o.apply(this, arguments);
      })(chTitle)));
  try {
    const X = CHX();
    AC_SHEDS.some(([sk]) => (acShed(sk) ?? -1) < 0 && AC_TIERS[sk]?.[0]) &&
      (X.list = (X.list || []).filter((c) => !("shed" === c.k && c.n >= 1)));
  } catch (e) {}
}
//# sourceURL=goals.js
