# Merge per-level and per-session logs from all automated run segments into CSV + markdown tables.
import json, glob, sys, os, csv
root = sys.argv[1]; out = sys.argv[2]
runs = sorted(glob.glob(root + '/run-A*')) + [root + '/run']
lv, ss = [], []
for r in runs:
    seg = os.path.basename(r)
    for f, dst in (('levels.jsonl', lv), ('sessions.jsonl', ss)):
        p = os.path.join(r, f)
        if os.path.exists(p):
            for l in open(p):
                d = json.loads(l); d['segment'] = seg; dst.append(d)
import datetime
INSTALL = datetime.datetime(2026, 12, 7, 9, 0)  # first launch of the hand-played save (device time)
for d in lv:
    t = datetime.datetime.fromisoformat(d['at'][:19])
    d['daysSinceInstall'] = round((t - INSTALL).total_seconds() / 86400, 1)
    # the automated player sat idle (a bot bug) from 12 Jan 2027 17:44 to 20 Feb 2027 18:00: subtract that from later levels
    d['daysAdjusted'] = round(d['daysSinceInstall'] - (39.0 if t >= datetime.datetime(2027, 2, 20, 18, 0) else 0), 1)
lv.sort(key=lambda d: d['lvl'])
os.makedirs(out, exist_ok=True)
keys = ['lvl', 'at', 'daysSinceInstall', 'daysAdjusted', 'day', 'hoursOnLevel', 'sessions', 'gen', 'merges', 'orders', 'sells', 'stores', 'taps', 'coins', 'prog', 'street', 'segment']
with open(out + '/per-level.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, keys, extrasaction='ignore'); w.writeheader(); [w.writerow(d) for d in lv]
skeys = ['start', 'mins', 'lvl', 'xp', 'startE', 'endE', 'gen', 'merges', 'orders', 'sells', 'coins', 'prog', 'street', 'segment']
with open(out + '/per-session.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, skeys, extrasaction='ignore'); w.writeheader(); [w.writerow(d) for d in ss]
print('| Level | Reached next (device time) | Day since install | Day (stall-adjusted) | Hours on level | Sessions | Generator taps | Merges | Orders filled | Restored / street |')
print('|---|---|---|---|---|---|---|---|---|---|')
for d in lv:
    print(f"| {d['lvl']} | {d['at'][:16].replace('T',' ')} | {d['daysSinceInstall']} | {d['daysAdjusted']} | {d['hoursOnLevel']} | {d.get('sessions','')} | {d['gen']} | {d['merges']} | {d['orders']} | {d['prog']} / {d['street']} |")
