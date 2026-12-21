#!/usr/bin/env python3
"""Compare automated playthroughs (tools/play.js output dirs) and print markdown tables.
usage: python3 tools/compare.py name=runDir [name=runDir ...]"""
import json, sys, os

runs = []
for a in sys.argv[1:]:
    n, d = a.split('=', 1)
    L = json.load(open(os.path.join(d, 'levels.json')))
    fin = json.load(open(os.path.join(d, 'final.json'))) if os.path.exists(os.path.join(d, 'final.json')) else None
    runs.append((n, {x['level']: x for x in L}, fin))

def first(L, f):
    for l in sorted(L):
        if f(L[l]): return l, L[l]['day']
    return None, None

def fmt(p): return '—' if p[0] is None else 'L%d · day %.1f' % p

rows = [
    ('All 40 buildings restored', lambda L: first(L, lambda x: x['built'] >= 40)),
    ('First Express car finished', lambda L: first(L, lambda x: x['exp'] >= 1)),
    ('4 Express cars finished', lambda L: first(L, lambda x: x['exp'] >= 4)),
    ('Evening Express complete (8 cars)', lambda L: first(L, lambda x: x['exp'] >= 8)),
    ('All 40 businesses open', lambda L: first(L, lambda x: x['stats'].get('open', 0) >= 40)),
    ('First civic project', lambda L: first(L, lambda x: x['stats'].get('civic', 0) >= 1)),
    ('Level 56 reached', lambda L: first(L, lambda x: x['level'] >= 56)),
]
print('| Milestone | ' + ' | '.join(n for n, _, _ in runs) + ' |')
print('|---|' + '---|' * len(runs))
for name, f in rows:
    print('| %s | %s |' % (name, ' | '.join(fmt(f(L)) for _, L, _ in runs)))

print()
print('| At level | ' + ' | '.join(n for n, _, _ in runs) + ' |')
print('|---|' + '---|' * len(runs))
for l in (10, 20, 25, 30, 40, 47, 50, 56):
    cells = []
    for _, L, _ in runs:
        x = L.get(l)
        cells.append('—' if not x else 'day %.1f · %d sess · %s coins · %d cars · %d open · %d civic' % (
            x['day'], x['sessions'], format(x['coins'], ','), x['exp'], x['stats'].get('open', 0), x['stats'].get('civic', 0)))
    print('| L%d | %s |' % (l, ' | '.join(cells)))

# levels 21-56 on which something visibly new happened: a car, a business opening, a civic stage
print()
print('| Levels 21–56 | ' + ' | '.join(n for n, _, _ in runs) + ' |')
print('|---|' + '---|' * len(runs))
def news(L):
    n = 0; quiet = []; prev = L.get(20)
    for l in range(21, 57):
        x = L.get(l)
        if not x or not prev: prev = x or prev; continue
        new = x['exp'] > prev['exp'] or x['stats'].get('open', 0) > prev['stats'].get('open', 0) or x['stats'].get('civic', 0) > prev['stats'].get('civic', 0)
        if new: n += 1
        else: quiet.append(l)
        prev = x
    return n, quiet
for label, k in (('Levels with a new car, opening or civic project', 0), ('Quiet levels', 1)):
    cells = []
    for _, L, _ in runs:
        r = news(L)
        cells.append(str(r[0]) if k == 0 else '%d (%s)' % (len(r[1]), ', '.join(map(str, r[1][:14])) + ('…' if len(r[1]) > 14 else '')))
    print('| %s | %s |' % (label, ' | '.join(cells)))

print()
keys = ['hazard', 'debris', 'rod', 'order:repair', 'sell', 'store', 'coinEnergy', 'crateUp', 'poorWait', 'order:county', 'order:express', 'order:civic', 'order:route']
print('| Counter at L56 | ' + ' | '.join(n for n, _, _ in runs) + ' |')
print('|---|' + '---|' * len(runs))
for k in keys:
    cells = []
    for _, L, _ in runs:
        x = L.get(56) or L[max(L)]
        cells.append(format(x['cnt'].get(k, 0), ','))
    print('| %s | %s |' % (k, ' | '.join(cells)))
print('| JS errors | ' + ' | '.join(str(len(f['errors'])) if f else 'running' for _, _, f in runs) + ' |')
print('| Inputs to L56 | ' + ' | '.join(format(L[56]['acts'], ',') if 56 in L else '—' for _, L, _ in runs) + ' |')
