import sys
s=open('www/index.html').read()
def r(o,n,c=1):
  global s;assert s.count(o)==c,(o[:60],s.count(o));s=s.replace(o,n)
# Express cars: a car opens at its listed level, or two levels after the previous car was finished, whichever is first.
r("const expHas=k=>","const EXP_GAP=2,carLv=k=>{if(!k)return 1;const L=CARS[k].lv,a=G&&G.exp&&G.exp.at,d=a&&a[k-1];return d?Math.min(L,d+EXP_GAP):L}; /* finish a car, and the next follows soon after */\nconst expHas=k=>")
r("req:car.st[e.s],open:G.lvl>=car.lv}}","req:car.st[e.s],open:G.lvl>=carLv(e.c)}}")
r("btn.textContent='Level '+x.car.lv;","btn.textContent='Level '+carLv(x.k);")
r("CARS.forEach((c,k)=>{const done=e.c>k,cur=on&&e.c===k,open=G.lvl>=c.lv;","CARS.forEach((c,k)=>{const done=e.c>k,cur=on&&e.c===k,open=G.lvl>=carLv(k);")
r("(open?(cur?'Building':'Next'):'Level '+c.lv)","(open?(cur?'Building':'Next'):'Level '+carLv(k))")
r("(G.lvl<CARS[e.c].lv?', from level '+CARS[e.c].lv:'')","(G.lvl<carLv(e.c)?', from level '+carLv(e.c):'')")
r("if(e.s>=EXP_STAGES){e.c++;e.s=0;","if(e.s>=EXP_STAGES){e.at=e.at||{};e.at[e.c]=G.lvl;e.c++;e.s=0;")
# the level card: announce a car on the level it really opens, and drop its old fixed-level card
r("if(k==='mayor')play('mayor')})}","if(k==='mayor')play('mayor')});if(expOn())for(let c=1;c<CARS.length;c++)if(carLv(c)===G.lvl&&carLv(c)<CARS[c].lv&&!up.unlocks.includes('xp'+c))up.unlocks.push('xp'+c)}")
r("u.unlocks=u.unlocks.filter(k=>!((k==='xp0'&&expOn())||","u.unlocks=u.unlocks.filter(k=>!((k==='xp0'&&expOn())||(/^xp[1-7]$/.test(k)&&carLv(+k[2])<CARS[+k[2]].lv&&G.lvl!==carLv(+k[2]))||")
open('www/index.html','w').write(s)
