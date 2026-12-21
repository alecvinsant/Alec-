# R4: the savings jar. Coin-heavy projects (Express stages, route legs, civic projects) take their parts as soon as they
# are ready; the coins can follow. The project leaves the order row for a progress strip, the till pays into it, and a
# Top up button puts coins in. When it is paid in full the stage completes exactly as before.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'www/index.html'
s = open(p).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a))
    s = s.replace(a, b)

# --- the three projects: parts now, coins later ---
rep("function buildExp(btn){\n  const x=expCur();if(!x||!x.open)return;const found=findReq(x.req);if(found.some(f=>f<0))return;const cost=expCost(x.k,x.s);\n  if(G.coins<cost){note='This stage of the '+x.car.n.toLowerCase()+' costs '+fmtN(cost)+' coins, and you have '+fmtN(G.coins)+'. The town till, county orders and freight trains all pay.';sel=-1;sfx('no');render();return}\n  const card=btn&&btn.closest('.order'),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found),gb=goldBonus(found,2);\n  found.forEach(f=>G.board[f]=null);G.coins+=gb-cost;",
    "function buildExp(btn,paid){\n  const x=expCur();if(!x||!x.open)return;const cost=expCost(x.k,x.s);let found=[],gb=0;\n  if(!paid){found=findReq(x.req);if(found.some(f=>f<0))return;\n    if(G.coins<cost){fundStart('exp',cost,found,btn,'The '+x.car.n.toLowerCase()+', stage '+(x.s+1));return}}\n  btn=btn||$('#fund');const card=btn&&(btn.closest('.order')||btn),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found);gb=paid?0:goldBonus(found,2);\n  if(!paid){found.forEach(f=>G.board[f]=null);G.coins+=gb-cost}")
rep("function runLeg(btn){\n  const x=routeCur();if(!x)return;const found=findReq(x.req);if(found.some(f=>f<0))return;\n  if(G.coins<x.cost){note='This leg of the route to '+x.dest.n+' costs '+fmtN(x.cost)+' coins, and you have '+fmtN(G.coins)+'.';sel=-1;sfx('no');render();return}\n  const card=btn&&btn.closest('.order'),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found),gb=goldBonus(found,2);\n  found.forEach(f=>G.board[f]=null);G.coins+=gb-x.cost;",
    "function runLeg(btn,paid){\n  const x=routeCur();if(!x)return;let found=[],gb=0;\n  if(!paid){found=findReq(x.req);if(found.some(f=>f<0))return;\n    if(G.coins<x.cost){fundStart('route',x.cost,found,btn,LEG_N[x.leg]+' to '+x.dest.n);return}}\n  btn=btn||$('#fund');const card=btn&&(btn.closest('.order')||btn),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found);gb=paid?0:goldBonus(found,2);\n  if(!paid){found.forEach(f=>G.board[f]=null);G.coins+=gb-x.cost}")
rep("function buildCivic(btn){const x=civicCur();if(!x)return;const found=findReq(x.req);if(found.some(f=>f<0))return;\n  if(G.coins<x.cost){note=x.p.n+' needs '+fmtN(x.cost)+' coins, and you have '+fmtN(G.coins)+'.';sel=-1;sfx('no');render();return}\n  const card=btn&&btn.closest('.order'),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found),gb=goldBonus(found,2);\n  found.forEach(f=>G.board[f]=null);G.coins+=gb-x.cost;",
    "function buildCivic(btn,paid){const x=civicCur();if(!x)return;let found=[],gb=0;\n  if(!paid){found=findReq(x.req);if(found.some(f=>f<0))return;\n    if(G.coins<x.cost){fundStart('civic',x.cost,found,btn,x.p.n+(x.s?', second stage':''));return}}\n  btn=btn||$('#fund');const card=btn&&(btn.closest('.order')||btn),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found);gb=paid?0:goldBonus(found,2);\n  if(!paid){found.forEach(f=>G.board[f]=null);G.coins+=gb-x.cost}")

# --- the jar itself ---
rep("const CIVIC=[",
"""/* The savings jar. G.fund={k,need,paid,n}: the parts are delivered, the coins are still coming. */
const FUND_DO={exp:(b,p)=>buildExp(b,p),route:(b,p)=>runLeg(b,p),civic:(b,p)=>buildCivic(b,p)};
function fundStart(k,cost,found,btn,label){
  const card=btn&&btn.closest('.order'),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found),gb=goldBonus(found,2);
  found.forEach(f=>G.board[f]=null);const put=Math.min(G.coins+gb,cost);G.coins+=gb-put;G.fund={k,need:cost,paid:put,n:label};
  sel=-1;lastGen=-1;lastAct=G.act=Date.now();
  note=label+': the parts are in. '+fmtN(cost-put)+' coins to go. The town till pays into it, or top it up any time.';
  taskEvent('deliver');buzz('success');sfx('build');if(put)rise('−'+fmtN(put)+' coins',btn);placePending();persist();render();flyImgs(flyIt,cR);
}
function fundPay(n){if(!G.fund||n<=0)return 0;const a=Math.min(Math.floor(n),G.fund.need-G.fund.paid);G.fund.paid+=a;return a}
function fundCheck(){if(!G.fund||G.fund.paid<G.fund.need)return false;const k=G.fund.k;G.fund=null;if(FUND_DO[k])FUND_DO[k](null,true);return true}
function fundTopUp(){if(!G.fund)return;const a=fundPay(G.coins);if(!a){note='You have no coins to put in yet. The town till and your orders will bring more.';sfx('no');render();return}
  G.coins-=a;lastAct=G.act=Date.now();rise('−'+fmtN(a)+' coins',$('#fund'));sfx('coin');
  if(!fundCheck()){note=G.fund.n+': '+fmtN(G.fund.need-G.fund.paid)+' coins to go.';persist();render()}}
function fundBar(){const f=$('#fund');if(!f)return;const x=G&&G.fund;if(!x){if(!f.hidden){f.hidden=true;if(typeof fit==='function')fit()}return}
  const pc=Math.min(100,Math.round(x.paid/x.need*100)),sig=x.n+'|'+x.paid+'|'+(G.coins>0);if(f.dataset.sig===sig&&!f.hidden)return;f.dataset.sig=sig;const was=f.hidden;
  f.innerHTML='<div class="fdT"><b>'+x.n+'</b><small>Saving up · '+fmtN(x.paid)+' of '+fmtN(x.need)+' coins</small><i class="fdBar"><i style="width:'+pc+'%"></i></i></div><button class="btn" id="fundUp"'+(G.coins>0?'':' disabled')+'>Top up</button>';
  f.setAttribute('aria-label',x.n+': '+fmtN(x.paid)+' of '+fmtN(x.need)+' coins saved');f.hidden=false;$('#fundUp').onclick=fundTopUp;if(was&&typeof fit==='function')fit()}
const CIVIC=[""")

# the project leaves the order row while it is being funded, and a county order takes its slot
rep("  {const x=expCur();if(x){const el=document.createElement('div');el.className='order exp';",
    "  {const x=!G.fund&&expCur();if(x){const el=document.createElement('div');el.className='order exp';")
rep("  {const x=routeCur();if(x){const found=findReq(x.req,used),el=document.createElement('div');el.className='order exp route';",
    "  {const x=!G.fund&&routeCur();if(x){const found=findReq(x.req,used),el=document.createElement('div');el.className='order exp route';")
rep("  {const x=civicCur();if(x){const found=findReq(x.req,used),el=document.createElement('div');el.className='order exp civic';",
    "  {const x=!G.fund&&civicCur();if(x){const found=findReq(x.req,used),el=document.createElement('div');el.className='order exp civic';")
rep("-(expCur()||routeCur()||civicCur()?1:0));", "-(!G.fund&&(expCur()||routeCur()||civicCur())?1:0));")
rep("  $('#done').hidden=G.done.some(d=>d<2);", "  $('#done').hidden=G.done.some(d=>d<2);fundBar();")

# the till pays into the jar first
rep("  G.coins+=c;G.till-=c;lastAct=G.act=Date.now();sel=-1;lastGen=-1;note='The town till paid out '+c+' coins.';",
    "  G.coins+=c;G.till-=c;lastAct=G.act=Date.now();sel=-1;lastGen=-1;note='The town till paid out '+c+' coins.';\n  if(G.fund){const lbl=G.fund.n,a=fundPay(c);G.coins-=a;if(a)note='The town till paid '+fmtN(a)+' coins into '+lbl.charAt(0).toLowerCase()+lbl.slice(1)+(a<c?', and '+fmtN(c-a)+' to you.':'.');if(fundCheck())return}")

# markup, style, layout
rep('  <section id="orders" aria-label="Work orders"></section>',
    '  <section id="orders" aria-label="Work orders"></section>\n  <div id="fund" role="group" hidden></div>')
rep("#orders{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
    "#orders{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}\n#fund{display:flex;align-items:center;gap:10px;padding:6px 8px 6px 12px;border-radius:12px;background:var(--paper);border:2px solid #b8860b;box-shadow:0 2px 0 rgba(0,0,0,.08)}#fund[hidden]{display:none}\n.app:has(#fund:not([hidden])){grid-template-rows:auto auto auto auto auto minmax(0,1fr) auto} /* the strip gets its own row above the yard */\n#fund .fdT{flex:1;min-width:0;display:grid;gap:2px}#fund .fdT b{font-size:13px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#fund .fdT small{font-size:11px;color:var(--ink2,#5a5247)}\n#fund .fdBar{display:block;height:7px;border-radius:4px;background:#eadfc8;overflow:hidden}#fund .fdBar i{display:block;height:100%;background:linear-gradient(90deg,#efc65a,var(--mustard));transition:width .5s}\n#fund .btn{min-height:44px;padding:0 14px}")
rep("-hh('.bar')-hh('.lvrow')-hh('#orders')-hh('.foot')-5*gap-2;",
    "-hh('.bar')-hh('.lvrow')-hh('#orders')-hh('#fund')-hh('.foot')-($('#fund')&&!$('#fund').hidden?6:5)*gap-2;")
rep("  if(r.wk!==wk){r.wk=wk;r.leg=0;r.done=0;r.n=r.runs||0}", "  if(r.wk!==wk&&!(G.fund&&G.fund.k==='route')){r.wk=wk;r.leg=0;r.done=0;r.n=r.runs||0} /* a leg being paid for finishes before the week turns over */")

# the three coin-sink cards are never grey: with the parts ready, Build delivers them and starts the jar
rep("btn.disabled=found.some(f=>f<0);if(G.coins<cost)btn.classList.add('poor');else if(!btn.disabled)el.classList.add('ready');btn.onclick=()=>buildExp(btn)}",
    "btn.disabled=found.some(f=>f<0);if(!btn.disabled)el.classList.add('ready');if(G.coins<cost)btn.setAttribute('aria-label','Deliver the parts now and save up the '+cost+' coins');btn.onclick=()=>buildExp(btn)}")
rep("btn.disabled=found.some(f=>f<0);if(G.coins<x.cost)btn.classList.add('poor');else if(!btn.disabled)el.classList.add('ready');btn.onclick=()=>runLeg(btn);",
    "btn.disabled=found.some(f=>f<0);if(!btn.disabled)el.classList.add('ready');if(G.coins<x.cost)btn.setAttribute('aria-label','Deliver the parts now and save up the '+x.cost+' coins');btn.onclick=()=>runLeg(btn);")
rep("btn.disabled=found.some(f=>f<0);if(G.coins<x.cost)btn.classList.add('poor');else if(!btn.disabled)el.classList.add('ready');btn.onclick=()=>buildCivic(btn);",
    "btn.disabled=found.some(f=>f<0);if(!btn.disabled)el.classList.add('ready');if(G.coins<x.cost)btn.setAttribute('aria-label','Deliver the parts now and save up the '+x.cost+' coins');btn.onclick=()=>buildCivic(btn);")
open(p, 'w').write(s)
print('ok')
