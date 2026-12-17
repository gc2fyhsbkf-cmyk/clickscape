const GA_CACHE = {};
itemIcon = ((o) =>
  function (id) {
    try {
      if (GA_CACHE[id]) return GA_CACHE[id];
      const m = /^rm_([a-z]+)_(.+)$/.exec(id || "");
      if (m && "bronze" !== m[1] && !ITEM_ART?.[id]) {
        const b = `rm_bronze_${m[2]}`,
          i = MTX_METALS.indexOf(m[1]);
        if (i > 0 && ITEMS[b] && ITEM_ART?.[b]) {
          const h = o.call(this, b);
          if (/<image /.test(h)) return (GA_CACHE[id] = h.replace("<svg ", `<svg style="filter:grayscale(1) ${shedTint(i)}" `));
        }
      }
    } catch (e) {}
    return o.apply(this, arguments);
  })(itemIcon);
{
  const thReset = () => {
    try {
      for (const k in TH_SRC) delete TH_SRC[k];
      for (const k in TH_POOL) delete TH_POOL[k];
    } catch (e) {}
  };
  (thReset(), setTimeout(thReset, 0));
}
//# sourceURL=gearart.js
