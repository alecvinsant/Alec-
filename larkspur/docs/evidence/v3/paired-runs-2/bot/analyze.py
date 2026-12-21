import json, os, re, statistics as S, sys
HERE = os.path.dirname(os.path.abspath(__file__))
EV = os.path.join(HERE, '..', '..', 'paired-runs') + '/'
R = os.path.join(HERE, '..') + '/'
RUNS = {'D (round 2 build, first driver)': EV + 'run-d-new', 'F (round 2 build)': R + 'run-f-round2', 'E (current build)': R + 'run-e-current'}
if len(sys.argv) > 1: RUNS = {k: v for k, v in RUNS.items() if k[0] in sys.argv[1]}
def rd(p):
    try: return [json.loads(l) for l in open(p) if l.strip()]
    except FileNotFoundError: return []
def num(s):
    m = re.match(r'\s*(-?[\d,.]+)\s*([kKmM]?)', str(s or ''));
    if not m: return None
    v = float(m.group(1).replace(',', '')); return int(v * (1000 if m.group(2).lower() == 'k' else 1e6 if m.group(2).lower() == 'm' else 1))
def lvnum(s): m = re.search(r'\d+', str(s)); return int(m.group()) if m else 0
def cat(w): return 'energy' if 'out of energy' in w else 'blocked' if w.startswith('blocked') else 'timers/coins'
out = {}
for name, d in RUNS.items():
    L, Ss, Sp, Dl = rd(d + '/levels.jsonl'), rd(d + '/sessions.jsonl'), rd(d + '/spend.jsonl'), rd(d + '/daily.jsonl')
    days = {}; coins = {}; free = {}
    for o in L:
        if o['to'] > o['lvl'] and o['to'] not in days: days[o['to']] = o['day']; coins[o['to']] = num(o['coins']); free[o['to']] = o.get('free')
    bands = [(1, 19), (20, 39), (40, 99)]
    end = {}
    for a, b in bands:
        ss = [s for s in Ss if a <= lvnum(s['lvl']) <= b]
        c = {}
        for s in ss: c[cat(s['why'])] = c.get(cat(s['why']), 0) + 1
        cs = [num(s['coins']) for s in ss if num(s['coins']) is not None]; fr = [s['free'] for s in ss if s.get('free') is not None]
        end['L%d-%d' % (a, b if b < 99 else 57)] = {'sessions': len(ss), 'endings': c, 'energyShare': round(c.get('energy', 0) / max(1, len(ss)), 2),
            'medianCoins': int(S.median(cs)) if cs else None, 'maxCoins': max(cs) if cs else None, 'medianFree': S.median(fr) if fr else None, 'minFree': min(fr) if fr else None}
    ebuys = [x for x in Sp if 'energy40' in x]; ups = [x for x in Sp if x.get('chose')]
    tags = {}
    for x in Dl: tags[x['tag']] = tags.get(x['tag'], 0) + 1
    span = lambda a, b: round((days[b] - days[a]) / (b - a), 2) if a in days and b in days else None
    out[name] = {'days': {k: days.get(k) for k in [10, 15, 20, 24, 30, 35, 40, 45, 50, 56, 57]}, 'daysPerLevel': {f'{a}-{b}': span(a, b) for a, b in [(1, 20), (20, 30), (30, 40), (40, 50), (50, 56)]},
        'coinsAtLevel': {k: coins.get(k) for k in [10, 20, 24, 30, 40, 50, 57]}, 'freeAtLevel': {k: free.get(k) for k in [10, 20, 24, 30, 40, 50, 57]}, 'sessionEnds': end,
        'energyBuys': len(ebuys), 'energyBuyMedianPrice': int(S.median([x['energy40'] for x in ebuys])) if ebuys else None, 'upgrades': len(ups), 'collections': tags,
        'errors': len(rd(d + '/errors.jsonl')), 'lastLevel': max(days) if days else 1, 'lastDay': max(days.values()) if days else 0}
print(json.dumps(out, indent=1))
