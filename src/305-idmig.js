const chValid = (c) =>
  c &&
  ("gather" === c.k || "make" === c.k
    ? !!ITEMS[c.id]
    : "kill" === c.k
      ? !!MONSTER_BY_ID[c.id]
      : "level" === c.k || "shed" === c.k
        ? !!SKILLS[c.id]
        : "equip" === c.k
          ? !!ITEMS[c.id]
          : ["house", "feat", "vreq"].includes(c.k)); // v14.80: later goal kinds were dropped and redrawn every tick
chFill = ((o) =>
  function () {
    try {
      const X = CHX();
      X.list = (X.list || []).filter(chValid);
    } catch (e) {}
    return o.apply(this, arguments);
  })(chFill);
//# sourceURL=idmig.js
