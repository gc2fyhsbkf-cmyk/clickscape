# tools/prices.py econ.json -> src/422-prices.js
# v14.80: fixed item prices (Daniel 19 Dec). Run once from a snapshot of the live recipes; the output is a literal table.
#  raw (gathered, no inputs): work per item x rate(level, star)          rarer = more work per item = dearer
#  made: sum of inputs + its own work x rate(level, star)                work counts more at higher levels
#  rate(L, s) = 0.5 x 1.035^(L-1) x 2^s
#  no recipe (drops, rewards): the old price
#  above 50,000 a price is compressed (50,000 x (v/50,000)^a) so the top of the game is about 3B, not 10^19
import json, sys, math, collections
E = json.load(open(sys.argv[1])); A, I = E['A'], E['I']
CB = {'attack','strength','defence','ranged','magic','health','hitpoints'}
def rate(L, s): return 0.5 * 1.035 ** (max(1, min(L or 1, 99)) - 1) * 2 ** min(s or 0, 17)
raw, made = collections.defaultdict(list), collections.defaultdict(list)
for k, a in A.items():
    if a['ret'] or a['crate'] or a['star'] or not (a['hp'] and a['hp'] > 0): continue
    if not a['sk'] or a['sk'] in CB or k.startswith('hx_'): continue
    s = a['s'] or 0
    if a['lvl'] >= 9999 and not s: continue   # switched-off recipe (star recipes are locked at 9999 until their star)
    L = a['L'] or (a['lvl'] if a['lvl'] < 9999 else 1)
    r = rate(L, s)
    if a['spot']:
        tw = sum(x[1] for x in a['spot'])
        for x in a['spot']: raw[x[0]].append(a['hp'] / (x[1] / tw) * r)
        continue
    if a['th']:
        for t, p, lo, hi in a['th']:
            if t in I and p > 0: raw[t].append(a['hp'] / (p * ((lo or 1) + (hi or lo or 1)) / 2) * r)
        continue
    inp = a['inp'] if a['inp'] and a['st'] not in ('field', 'pasture') else None
    for o, q in (a['out'] or {}).items():
        if o not in I: continue
        if inp: made[o].append((inp, q or 1, a['hp'] * r))
        else: raw[o].append(a['hp'] / (q or 1) * r)
V = {}
for o, xs in raw.items():
    if o not in made: V[o] = min(xs)
old = {k: (it['v'] or 0) for k, it in I.items()}
for _ in range(14):
    for o, rs in made.items():
        best = None
        for inp, q, w in rs:
            tot, ok = w, True
            for i, n in inp.items():
                vi = V.get(i, old.get(i))
                if vi is None: ok = False; break
                tot += vi * n
            if ok: best = tot / q if best is None else min(best, tot / q)
        if best is not None: V[o] = best
out = {}
for k, it in I.items():
    if it['u'] or it['cos']: continue
    v = V.get(k, old[k])
    if old[k] <= 0 and k not in V: continue
    out[k] = v
T = 5e4; top = max(out.values()); a = math.log(3e9 / T) / math.log(top / T) if top > 3e9 else 1
fin = {}
for k, v in out.items():
    # v14.83: drops and rewards with a designed price up to 100M keep it (rare = dear: Ancient Relic 16M)
    if v > T and not (k not in V and v <= 1e8): v = T * (v / T) ** a
    fin[k] = 0 if v < 0.5 else max(1, int(round(v)))
# hand-set prices (v14.82, v14.83)
plankOf = {}
for k, r in A.items():
    if r['st'] == 'sawmill' and not r['ret'] and r['inp'] and len(r['inp']) == 1:
        plankOf.setdefault(list(r['inp'])[0], list(r['out'])[0])
for k in list(fin):
    if k.startswith('totem_') and plankOf.get(k[6:]) in fin: fin[k] = max(2, round(2.6 * fin[plankOf[k[6:]]]))  # 2 planks + carving
for k in ('mysterious_pickaxe', 'mysterious_rod', 'mysterious_hatchet'): fin[k] = 3000000000
fin['golden_riddle_box'] = 1000000
fin.update({"camp_bed_4": 880, "camp_bed_5": 2086, "camp_bed_6": 5696})  # v14.83 Fox / Otter / Bear Camp Beds: inputs + work x rate
print('items', len(fin), 'from recipes', sum(1 for k in fin if k in V), 'compress a=%.4f' % a, 'top', max(fin.values()), file=sys.stderr)
js = ('// v14.80: fixed item prices, generated once by tools/prices.py from the recipes (see that file for the rules).\n'
      '// Daniel: prices are hard-coded, never worked out at load. Change a price here, or rerun the tool on purpose.\n'
      'const PRICE = ' + json.dumps(fin, separators=(',', ':'), sort_keys=True) + ';\n')
open(sys.argv[2], 'w').write(js)
