#!/usr/bin/env node
/*
 * Balance check: a sensible-player bot plays from a fresh install on a simulated clock and prints when each
 * level arrives: minutes actually played, minutes spent waiting for energy, coins, energy, ads and coin-energy buys.
 * Needs Playwright with Chromium. From the project folder:
 *   (cd www && python3 -m http.server 8765) &
 *   node tools/playtest.js 12        # 12 hours of real time, waits included (takes about 20 minutes)
 * Run it after changing energy, prices or building costs, and compare with the numbers in APP_STORE_READINESS.md.
 */
/* A sensible-player bot on a simulated clock, from a fresh install. Prints pacing milestones. */
const {chromium}=require('playwright');
const HOURS=+process.argv[2]||6;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:932}});
 await ctx.addInitScript(()=>{const D=Date;let off=0;window.__adv=ms=>{off+=ms};
  class FD extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off)}static now(){return D.now()+off}};window.Date=FD;
  window.__noAnim=1});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:8765/index.html');await p.waitForTimeout(800);
 const r=await p.evaluate(async(HOURS)=>{
  const out=[],T0=Date.now(),mins=()=>((Date.now()-T0)/60000);let coinE=0,play=0,wait=0,outs=0,lastL=1,lastB=0,sold=0,stuck=0,ads=0;
  const hide=()=>{document.querySelectorAll('.modal').forEach(m=>m.hidden=true);sceneQ=[];$('#scene').hidden=true;$('#title').hidden=true;lvPend=null;offer=null};
  const step=ms=>{__adv(ms);play+=ms};
  const ok=req=>findReq(req).every(f=>f>=0);
  hide();G.tut=0;
  for(let n=0;n<200000&&mins()<HOURS*60;n++){
   hide();lastAct=Date.now();
   const nb=G.done.filter(d=>d===2).length;if(G.lvl!==lastL||nb!==lastB){if(G.lvl!==lastL||nb%4===0)out.push([G.lvl,nb,+(play/60000).toFixed(1),+(wait/60000).toFixed(0),+mins().toFixed(0),G.coins,G.energy,maxE(),outs,ads,coinE]);lastL=G.lvl;lastB=nb}
   trainTick();conTick();shiftTick();
   if(evTick()){} if(G.ev&&G.ev.k==='storm'&&!G.ev.safe&&!G.ev.done)batten();
   const bad=G.board.findIndex(x=>x&&(x.crow||x.fire));if(bad>=0){tap(bad);step(1000);continue}
   if(G.lvl>=EV_LV&&G.ev&&G.ev.k==='peddler'){}
   // housekeeping a player does
   if(giftInfo().ready){claimGift(false);step(3000)}
   const t=tasksToday();if(t){t.list.forEach((x,k)=>{if(taskDone(x)&&!x.claimed)claimTask(k)});if(!t.chest&&t.list.every(x=>x.claimed))claimChest()}
   if(wheelReady()){spinWheel(false);wheelBusy=false;step(4000)}
   ACH.forEach(a=>{if(achReadyOne(a))claimAch(a.k)});
   const f=festNow();if(f)festAt().forEach((a,k)=>{if(f.t>=a&&!f.got.includes(k))claimFest(k)});
   if(Math.floor(G.till||0)>=Math.max(TILL_MIN,20)){collectTill();step(1500)}
   if(G.vouch>0){const c=chainsIn(G).find(c=>crateLv(c)<crateMax());if(c)upgrade(c,true)}
   if(G.lvl>=5){const c=['tool','wood','seed','lamp','cloth','bake','farm','river','post'].filter(c=>chainsIn(G).includes(c)).sort((a,b)=>crateLv(a)-crateLv(b))[0];
     const reserve=activeOrders().length?bCost(activeOrders()[0]):0;if(c&&crateLv(c)<crateMax()&&G.coins-CRATE_COST[crateLv(c)]>=reserve+150){upgrade(c);step(2000)}}
   const pi=G.board.findIndex(x=>x&&x.p);if(pi>=0){openParcel(pi);step(1500);continue}
   // deliveries
   let did=false;
   for(const bi of activeOrders()){if(ok(BLD[bi].st[G.done[bi]])&&G.coins>=bCost(bi)){deliver(bi);step(3000);did=true;break}}
   if(did)continue;
   if(G.train&&ok(G.train.req)){deliverTrain();step(2500);continue}
   if(G.req&&ok([[G.req.c,G.req.l]])){giveReq();step(2500);continue}
   if(G.county&&G.county.length){const k=G.county.findIndex(o=>ok(o.req));if(k>=0){deliverCounty(k);step(2500);continue}}
   if(Object.keys(G.dmg||{}).length){const bi=+Object.keys(G.dmg)[0];if(ok(G.dmg[bi].req)&&G.coins>=G.dmg[bi].cost){repair(bi);step(2500);continue}}
   // spend spare coins on earning upgrades, like a player would
   if(G.lvl>=SPRUCE_LV){const i=G.done.findIndex((d,i)=>d===2&&sprLv(i)<3&&G.coins>bRate(i)*SPRUCE[sprLv(i)].k+bCost(activeOrders()[0]||0)*1.5);if(i>=0){spruce(i);step(2000)}}
   // merge: prefer a pair whose result is wanted, else the lowest pair
   const w=wanted(),by={},reqN={};
   const addR=req=>req.forEach(r=>{reqN[r[0]+r[1]]=(reqN[r[0]+r[1]]||0)+1});
   activeOrders().forEach(bi=>addR(BLD[bi].st[G.done[bi]]));if(G.train)addR(G.train.req);if(G.req)addR([[G.req.c,G.req.l]]);(G.county||[]).forEach(o=>addR(o.req));
   G.board.forEach((it,i)=>{if(it&&it.c&&it.l<8&&!it.crow&&!it.fire)(by[it.c+it.l]=by[it.c+it.l]||[]).push(i)});
   let best=null,bs=-1e9;for(const k in by){const a=by[k];if(a.length-(reqN[k]||0)<2)continue;
     const it=G.board[a[0]],sc=(w.has(it.c+(it.l+1))?100:0)-it.l;if(sc>bs){bs=sc;best=a}}
   if(best){act(best[0],best[1]);step(1800);continue}
   // spawn from the crate whose line is most needed
   const gens=G.board.map((it,i)=>it&&it.g?i:-1).filter(i=>i>=0);
   const needC={};[...w].forEach(k=>{const c=k.replace(/\d+$/,'');needC[c]=(needC[c]||0)+1});
   gens.sort((a,b2)=>(needC[G.board[b2].g]||0)-(needC[G.board[a].g]||0));
   tickEnergy();
   if(G.board.includes(null)&&G.energy>=1&&gens.length){spawn(gens[n%Math.min(2,gens.length)]);step(1200);continue}
   if(!G.board.includes(null)){ // full yard: sell the least useful part
     let si=-1,sl=99;G.board.forEach((it,i)=>{if(it&&it.c&&!w.has(it.c+it.l)&&it.l<sl){sl=it.l;si=i}});
     if(si>=0){sel=si;G.coins+=G.board[si].l;G.board[si]=null;sel=-1;sold++;step(1500);continue}
     if(G.shed.length<G.shedCap){const i=G.board.findIndex(it=>it&&it.c);if(i>=0){store(i);continue}}
     stuck++;
   }
   if(G.energy<1){const reserve=activeOrders().length?bCost(activeOrders()[0]):0;
     if(G.coins-ePrice()>=reserve&&ePrice()<=200){coinEnergy();coinE++;step(2000);continue}
     outs++;if(adsLeft()>0){G.adDay.n++;addEnergy(20);ads++;step(35000);continue}
     const need=REGEN-(Date.now()-G.last);const k=Math.max(need,10*REGEN);__adv(k);wait+=k;continue} // a player comes back ~20 min later
   __adv(60000);wait+=60000; // nothing to do: wait for a train or request
   if(G.lvl!==lastL||G.done.filter(d=>d===2).length!==lastB){}
   }
  return {log:out,stuck,final:[G.lvl,G.done.filter(d=>d===2).length,+(play/60000).toFixed(0),+(wait/60000).toFixed(0)]};
 },HOURS).catch(e=>({err:e.message}));
 if(r.log){console.log('lvl bld playMin waitMin totalMin coins energy max outs ads coinE');r.log.forEach(x=>console.log(x.join('\t')));console.log('final',r.final,'stuck',r.stuck)}else console.log(r);console.log('errors',errs.slice(0,5));await b.close()})();
