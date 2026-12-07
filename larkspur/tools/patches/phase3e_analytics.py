import sys;sys.path.insert(0,'tools/patches');from lib import *
s=open('www/index.html').read()
def r(o,n,c=1):
  global s;assert s.count(o)==c,(o,s.count(o));s=s.replace(o,n)
# R0: local-only event log; the native shell can forward it (NATIVE.track) once a backend exists
r("function load(){try{","""/* R0: local event log for funnel/retention analysis. No network here; NATIVE.track forwards when the app shell provides it. */
function track(ev,d){try{const e=Object.assign({t:Date.now(),ev,lvl:G?G.lvl:0},d||{});const a=JSON.parse(localStorage.getItem('larkspur-events')||'[]');a.push(e);if(a.length>600)a.splice(0,a.length-600);localStorage.setItem('larkspur-events',JSON.stringify(a));if(NATIVE&&NATIVE.track)NATIVE.track(e)}catch(x){}}
function load(){try{""")
r("G=load();view=curStreet();","G=load();track('session',{gap:G.ts?Math.round((Date.now()-G.ts)/60000):-1,built:G.done.filter(d=>d===2).length});view=curStreet();")
r("G.done[bi]++;sel=-1;","G.done[bi]++;track('build',{b:bi,st:G.done[bi]});sel=-1;")
r("ulk(G.lvl).forEach(k=>{up.unlocks.push(k","track('level');ulk(G.lvl).forEach(k=>{up.unlocks.push(k")
r("function showAd(done){\n","function showAd(done){track('ad');\n")
r("function buy(id){\n","function buy(id){track('buy',{id});\n")
open('www/index.html','w').write(s)
