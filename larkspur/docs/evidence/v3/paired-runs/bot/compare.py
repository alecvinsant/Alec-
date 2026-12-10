import json
import os; S=os.path.dirname(os.path.abspath(__file__))+'/../'
def days(run):
    d={}
    for l in open(S+run+'/levels.jsonl'):
        o=json.loads(l)
        if o['to']>o['lvl'] and o['to'] not in d: d[o['to']]=o['day']
    return d
o,n=days('run-c-original'),days('run-d-new')
# run A from the report evidence
import glob
print('| Level | C original | D new |')
for L in [10,15,20,22,25,30,35,40,41,45,50,53,55,56,57]: print('|',L,'|',o.get(L,'-'),'|',n.get(L,'-'),'|')
def span(d,a,b): return (d[b]-d[a])/(b-a) if a in d and b in d else None
for a,b in [(20,30),(30,40),(40,50),(50,56),(20,56)]: print(a,b,'old %.2f new %.2f d/level'%(span(o,a,b),span(n,a,b)))
# longest level gaps
def gaps(d):
    ks=sorted(d);return sorted(((d[k]-d[k-1],k) for k in ks if k-1 in d),reverse=True)[:5]
print('old longest',gaps(o));print('new longest',gaps(n))
