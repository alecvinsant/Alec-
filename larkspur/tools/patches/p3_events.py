"""R9: each seasonal event brings a temporary part line and an exclusive street decoration.

- When an event starts its crate rolls into the yard; when it ends the crate leaves and any of its parts still
  in the yard, the shed or the pending row are bought back for coins.
- One of the stall's three daily orders asks for the event line, for double ribbons.
- The top prize of each event is its own decoration (placed free; never sold in the shop).
- County orders, trains, requests and the workshop never see the event line (chainsIn() skips it).
Art: tools/art/make_event_art.py (placeholders, final file names).
Run from the repository root: python3 tools/patches/p3_events.py
"""
import sys
P = 'www/index.html'
s = open(P).read()


def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d of %r, found %d' % (n, old[:80], c))
    s = s.replace(old, new)


# 1. the lines and decorations, right after FAIRS
rep("const FAIR_PRIZE=[", """/* each event's own part line (R9): borrowed until painted, see tools/art/make_event_art.py */
const EVL={
 blossom:{crate:'Blossom basket',names:['Sprout','Potted herb','Daisy','Pink bow','Sunflower','Bunting','May apple','Flower basket'],icons:['🌱','🪴','🌼','🎀','🌻','🎏','🍎','🧺'],deco:{k:'blossom-cart',n:'Blossom cart',w:36,h:34}},
 regatta:{crate:'Regatta crate',names:['Mooring rope','Sail thread','Racing oar','Marker buoy','Club bunting','Racing skiff','Helm wheel','Regatta steamer'],icons:['🪢','🧵','🛶','🔴','🎏','🚣','☸️','🚢'],deco:{k:'regatta-mast',n:'Regatta mast',w:30,h:64}},
 harvest:{crate:'Harvest jar',names:['Wheat sheaf','Hay bale','Harvest loaf','Cider churn','Harvest pie','Cart wheel','Supper cake','Harvest feast'],icons:['🌾','🌾','🍞','🥛','🥧','🛞','🎂','🍽️'],deco:{k:'harvest-wagon',n:'Harvest wagon',w:56,h:34}},
 lights:{crate:'Lights drum',names:['Tea light','Glass bulb','Red bow','Tin lantern','Sleigh bell','Light bunting','Frosted fir','Starburst'],icons:['🕯️','💡','🎀','🏮','🔔','🎏','🌲','🎆'],deco:{k:'frost-fountain',n:'Frost fountain',w:32,h:44}}};
FAIRS.forEach(F=>{const L=EVL[F.k];CH['ev'+F.k]={label:F.n,gen:'🎁',genName:L.crate,icons:L.icons,names:L.names,ev:F.k};
  DECOR.push(Object.assign({p:0,ex:F.k},L.deco))});
const evLine=c=>!!(c&&CH[c]&&CH[c].ev),evKeyOf=it=>it&&(it.g||it.c);
const stallRibO=o=>stallRib(o.l)*(evLine(o.c)?2:1); /* the event's own line pays double ribbons */
/* the event line leaves with its event: anything of a line other than `keep` is bought back */
function evSweep(keep){let n=0,pay=0;const gone=it=>{const c=evKeyOf(it);if(!evLine(c)||c===keep)return false;n++;if(it.c)pay+=3*it.l*it.l+10;return true};
  G.board=G.board.map(it=>it&&typeof it==='object'&&gone(it)?null:it);if(G.shed)G.shed=G.shed.map(it=>it&&gone(it)?null:it);
  G.pending=G.pending.filter(p=>!(typeof p==='string'?(evLine(p)&&p!==keep&&++n):p&&typeof p==='object'&&gone(p)));
  if(n){G.coins+=pay;persist(true)}return{n,pay}}
const FAIR_PRIZE=[""")

# 2. the event line is invisible to every other system
rep("function chainsIn(s){const o=new Set();s.board.concat(s.shed||[]).forEach(it=>{if(it&&it.g)o.add(it.g)});s.pending.forEach(p=>{if(typeof p==='string')o.add(p)});return[...o]}",
    "function chainsIn(s){const o=new Set();s.board.concat(s.shed||[]).forEach(it=>{if(it&&it.g&&!evLine(it.g))o.add(it.g)});s.pending.forEach(p=>{if(typeof p==='string'&&!evLine(p))o.add(p)});return[...o]} /* the seasonal line is left out: only its stall asks for it */")

# 3. start and end: the crate comes and goes with the event
rep("  if(!a||G.lvl<FAIR_LV)return null;\n  if(!G.fair){G.fair={id:a.id,day:'',stall:[],more:'',r:0,got:[]};",
    "  {const keep=a&&G.lvl>=FAIR_LV?'ev'+a.F.k:null,sw=evSweep(keep);if(sw.n)note=(note?note+' ':'')+'The seasonal crate has gone home'+(sw.pay?': its '+(sw.n>1?'parts were':'part was')+' bought back for '+fmtN(sw.pay)+' coins':'')+'.'}\n"
    "  if(!a||G.lvl<FAIR_LV)return null;\n  if(!G.fair){G.fair={id:a.id,day:'',stall:[],more:'',r:0,got:[]};G.pending.push('ev'+a.F.k);placePending();")
# saves from before this change: an event already running gets its crate once
rep("  const t=dayStr(new Date());if(G.fair.day!==t){G.fair.day=t;G.fair.stall=fairStall(a.F);persist(true)}\n  return G.fair}",
    "  if(!G.fair.ev){G.fair.ev=1;const k='ev'+a.F.k;if(!G.pending.includes(k)&&!G.board.concat(G.shed||[]).some(it=>it&&it.g===k)){G.pending.push(k);placePending()}persist(true)}\n"
    "  const t=dayStr(new Date());if(G.fair.day!==t){G.fair.day=t;G.fair.stall=fairStall(a.F);persist(true)}\n  return G.fair}")
rep("G.fair={id:a.id,day:'',stall:[],more:'',r:0,got:[]};G.pending.push('ev'+a.F.k);placePending();", "G.fair={id:a.id,day:'',stall:[],more:'',r:0,got:[],ev:1};G.pending.push('ev'+a.F.k);placePending();")

# 4. the stall: first order is the event line
rep("  [[pref[0],base],[pref[Math.min(1,pref.length-1)],base+1],[ch[Math.floor(Math.random()*ch.length)],base-1]].forEach(",
    "  [['ev'+F.k,Math.max(3,base-1)],[pref[0],base+1],[ch[Math.floor(Math.random()*ch.length)],base]].forEach(")
rep("f.r+=stallRib(o.l);G.coins+=stallPay(o.l)+gb;\n  note='Stall order delivered: +'+stallRib(o.l)+' ribbons",
    "f.r+=stallRibO(o);G.coins+=stallPay(o.l)+gb;\n  note='Stall order delivered: +'+stallRibO(o)+' ribbons")
rep("CH[o.c].label+' level '+o.l+' · +'+stallRib(o.l)+' ribbons, +'", "CH[o.c].label+' level '+o.l+' · +'+stallRibO(o)+' ribbons'+(evLine(o.c)?' (double)':'')+', +'")

# 5. the line shown on the fair sheet
rep("  let h='<div class=\"mkhead\"><img src=\"art/face-'+host+'-happy.png\" alt=\"\"><p>\"'+F.say+'\"</p></div><div class=\"festtop\">",
    "  const EV=EVL[F.k],ek='ev'+F.k;\n"
    "  let h='<div class=\"mkhead\"><img src=\"art/face-'+host+'-happy.png\" alt=\"\"><p>\"'+F.say+'\"</p></div>'\n"
    "    +'<div class=\"wk sm evline\"><img src=\"art/gen-'+ek+'.png\" alt=\"\"><div><b>This season: the '+EV.crate.toLowerCase()+'</b><small>A crate of '+F.n+' parts is in your yard until the event ends. Its orders pay double ribbons.</small><span class=\"cstrip\">'+EV.names.map((n,k)=>'<img src=\"art/'+ek+'-'+(k+1)+'.png\" alt=\"\" title=\"'+n+'\">').join('')+'</span></div></div>'\n"
    "    +'<div class=\"festtop\">")

# 6. top prize: the event's own decoration
rep("const fairPrize=(k,F)=>{const p=scaled(FAIR_PRIZE[k]);if(p.part&&F)p.c=fairLine(F)[0];return p};",
    "const fairPrize=(k,F)=>{const p=scaled(FAIR_PRIZE[k]);if(p.part&&F)p.c=fairLine(F)[0];if(F&&k===FAIR_PRIZE.length-1)p.deco=EVL[F.k].deco.k;return p}; /* the last prize brings the event's decoration */")
rep("  if(p.coins)G.coins+=p.coins;if(p.zap)addEnergy(p.zap);if(p.vouch)G.vouch=(G.vouch||0)+p.vouch;",
    "  if(p.coins)G.coins+=p.coins;if(p.zap)addEnergy(p.zap);if(p.vouch)G.vouch=(G.vouch||0)+p.vouch;\n"
    "  if(p.deco){G.decoOwn=G.decoOwn||{};if(!G.decoOwn[p.deco]){G.decoOwn[p.deco]=1;track('evDeco',{k:p.deco})}}")
rep("p.vouch?'a free crate upgrade':''].filter(Boolean).join(' and ');",
    "p.vouch?'a free crate upgrade':'',p.deco?'the '+(DECOR.find(D=>D.k===p.deco)||{n:'event'}).n.toLowerCase()+', a street decoration you can only win here':''].filter(Boolean).join(' and ');")

# 7. the decoration sheet: exclusives you own are free to place; the others say where to win them
rep("  h+=DECOR.map(D=>{const cur=a[decoSlot]===D.k;return '<div class=\"wk'+(cur?' done':'')+'\"><img src=\"art/deco-'+D.k+'.png\" alt=\"\"><div><b>'+D.n+'</b><small>'+(cur?'In spot '+(decoSlot+1):'+5% for the whole street')+'</small></div>'+(cur?'<span class=\"own\">Placed ✓</span>':'<button class=\"btn\" data-deco=\"'+D.k+'\"'+(G.coins<D.p?' disabled':'')+'>'+fmtN(D.p)+' coins</button>')+'</div>'}).join('');",
    "  h+=DECOR.map(D=>{const cur=a[decoSlot]===D.k,own=!D.ex||(G.decoOwn&&G.decoOwn[D.k]),F=D.ex&&FAIRS.find(x=>x.k===D.ex);return '<div class=\"wk'+(cur?' done':own?'':' off')+'\"><img src=\"art/deco-'+D.k+'.png\" alt=\"\"><div><b>'+D.n+'</b><small>'+(cur?'In spot '+(decoSlot+1):D.ex?(own?'Won at the '+F.n+' · +5% for the whole street':'Top prize of the '+F.n+' only'):'+5% for the whole street')+'</small></div>'+(cur?'<span class=\"own\">Placed ✓</span>':D.ex?(own?'<button class=\"btn\" data-deco=\"'+D.k+'\">Place</button>':''):'<button class=\"btn\" data-deco=\"'+D.k+'\"'+(G.coins<D.p?' disabled':'')+'>'+fmtN(D.p)+' coins</button>')+'</div>'}).join('');")
rep("const k=decoView,D=DECOR.find(x=>x.k===key);if(!D||G.lvl<DECOR_LV||!streetDone(k)||G.coins<D.p){sfx('no');return}",
    "const k=decoView,D=DECOR.find(x=>x.k===key);if(!D||G.lvl<DECOR_LV||!streetDone(k)||G.coins<D.p||(D.ex&&!(G.decoOwn&&G.decoOwn[D.k]))){sfx('no');return}")

rep("</style>", ".evline .cstrip{display:flex;gap:2px;margin-top:4px}.evline .cstrip img{width:24px;height:24px}\n</style>")
open(P, 'w').write(s)
print('event lines applied')
