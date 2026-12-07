import sys
P='www/index.html'
s=open(P).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: sys.exit('MISMATCH %d!=%d for: %s'%(n,cnt,a[:120]))
    s=s.replace(a,b)
def save(): open(P,'w').write(s)
