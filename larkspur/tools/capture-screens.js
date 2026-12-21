#!/usr/bin/env node
/*
 * Step 1 of 2 for the store screenshots: captures the scenes from the real game into store-assets/screenshots/:
 * phone screens (443 x 986 CSS px at 3x) and art scenes (art-*.png: the street alone, 1688 x 400 at 3x, for the
 * before-and-after and the art slides). Needs Playwright with Chromium. From the project folder, either serve www/
 *   (cd www && python3 -m http.server 8765) &   node tools/capture-screens.js store-assets/screenshots
 * or point it at the file:   LJ_URL="file://$PWD/www/index.html" node tools/capture-screens.js store-assets/screenshots
 * Add a scene name to capture just that one. Step 2: node tools/make-store-slides.js builds the store images.
 * Each scene's town is set up below.
 * The date is fixed to an autumn day (and evening for Harbor Row), so the sky and season match every time.
 */
const {chromium}=require('playwright');
const OUT=process.argv[2];
const AUTUMN_DAY='2026-10-14T13:30:00',AUTUMN_NIGHT='2026-10-14T21:40:00'; // a Wednesday in autumn, local time
function dateShim(iso){return `(()=>{const D=Date,target=new D('${iso}').getTime(),off=target-D.now();
  class FD extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off)}static now(){return D.now()+off}}
  window.Date=FD})()`}
// the town every scene starts from; each scene then changes what it needs
const BASE=`(()=>{const now=Date.now(),t=dayStr(new Date()),y=new Date();y.setDate(y.getDate()-1);
  dayHold=false;ambPhase='';document.querySelectorAll('.modal').forEach(m=>m.hidden=true);sceneQ=[];$('#scene').hidden=true;$('#title').hidden=true;
  Object.assign(G,{tut:9,guided:1,lvl:16,xp:420,energy:83,last:now,coins:2480,ts:now,act:now,festIntro:1,pending:[],train:null,nextTrain:now+900000,
   friend:{hattie:6,gus:5,rosa:4,pearl:3,abel:2,otis:1},till:0,tillT:now,shed:[],shedCap:6,dmg:{},ev:null,evT:0,
   gift:{next:2,last:dayStr(y)},hello:{d:'',g:{}},shift:{c:'tool',t:now,n:5},fest:{wk:weekStr(new Date()),t:640,got:[0,1,2,3,4]},market:null,con:null,
   story:{},spruce:{0:5,1:4,2:5,3:4,4:4,5:5,6:3,7:4},rod:{1:1,6:1},fund:null,decoOwn:{},gtip:{bench:1,steam:1},chap:{k:0,s:0,told:0}});
  G.tasks={d:t,list:[{k:'merge',n:45,got:45,claimed:1,coins:63},{k:'train',n:1,got:1,claimed:0,coins:63},{k:'high',n:5,got:1,claimed:0,coins:63},{k:'req',n:3,got:1,claimed:0,coins:63}],chest:0};
  G.seen={};['tool','wood','seed','lamp','cloth','bake','farm','river'].forEach(c=>{for(let l=1;l<=7;l++)G.seen[c+l]=1});G.seen.tool8=1;G.paid={tool:1};G.gseen={tool5:1,wood6:1,seed4:1,lamp3:1,river6:1};
  lvPend=null;note='';sel=-1;achTold={};ACH.forEach(a=>{if(achReadyOne(a))achTold[a.k+achAt(a)]=1});dogT=Date.now()+600000;lifeT=0;G.rule=null;ruleNow();if(G.rule)G.rule.told=1})()`;
const board=a=>{const B=Array(42).fill(null);a.forEach(([i,o])=>{B[i]=o});return JSON.stringify(B)};
const YARD1=board([[0,{c:'tool',l:1}],[1,{c:'tool',l:2}],[2,{c:'tool',l:3}],[5,{bin:1}],[6,{c:'wood',l:1}],[7,{c:'tool',l:4}],[8,{c:'tool',l:2}],[9,{g:'seed'}],[13,{c:'wood',l:2}],
 [14,{g:'tool'}],[15,{c:'wood',l:3}],[16,{c:'wood',l:3}],[19,{c:'seed',l:3}],[20,{c:'wood',l:2}],[21,{c:'tool',l:5,gold:1}],[22,{g:'lamp'}],[23,{c:'seed',l:2}],[27,{g:'wood'}],
 [28,{c:'seed',l:3}],[29,{c:'seed',l:2}],[32,{c:'wood',l:4}],[33,{c:'lamp',l:1}],[34,{c:'wood',l:5}],[35,{c:'lamp',l:2}],[39,{c:'seed',l:4}],[40,{c:'tool',l:3}],[41,{c:'seed',l:5}]]);
const YARD2=board([[0,{c:'lamp',l:3}],[2,{c:'cloth',l:2}],[3,{c:'lamp',l:3}],[4,{c:'lamp',l:5}],[5,{bin:1}],[6,{c:'farm',l:3}],[7,{c:'bake',l:3}],[8,{c:'river',l:5}],[9,{g:'river'}],
 [11,{c:'bake',l:4}],[12,{c:'cloth',l:4}],[13,{c:'lamp',l:2}],[14,{g:'cloth'}],[16,{c:'lamp',l:2}],[17,{c:'cloth',l:5}],[18,{c:'cloth',l:5}],[19,{c:'river',l:3}],[20,{c:'bake',l:5}],
 [21,{c:'bake',l:5}],[22,{g:'bake'}],[23,{c:'bake',l:4}],[24,{c:'farm',l:4}],[25,{c:'farm',l:4}],[26,{c:'river',l:6,gold:1}],[27,{g:'farm'}],[28,{c:'cloth',l:5}],[30,{c:'river',l:3}],
 [31,{c:'farm',l:2}],[32,{g:'lamp'}],[33,{c:'lamp',l:4}],[36,{c:'lamp',l:3}],[37,{c:'cloth',l:3}],[39,{c:'bake',l:5}],[41,{c:'cloth',l:4}],[34,{c:'river',l:4}]]);
// phone scenes (443 x 986 CSS px at 3x) and art scenes (the street alone, rendered large, kind:'art')
const ART_CSS=`.townbox{position:fixed!important;left:0;top:0;z-index:99;width:1688px}.townbox .town{width:1688px;border:0;border-radius:0;box-shadow:none;overflow:hidden}
 .townbox .town svg{height:400px!important}.townbox .tabs,.townbox .chip,.townbox .tvbtn,#coach,#ghost{display:none!important}`;
const FULL=`G.spruce=Object.fromEntries(BLD.map((_,i)=>[i,5]));G.rod={};G.till=0;G.coins=0;`;
const SCENES=[
 // the before-and-after for slide 1: Front Street in ruins, then restored, from the same camera
 {n:'art-ruin',kind:'art',night:0,setup:`G.board=${YARD1};G.done=BLD.map(()=>0);G.coins=0;G.till=0;view=0;`},
 {n:'art-restored',kind:'art',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<8?2:0);${FULL}view=0;`,walk:1},
 {n:'art-harbor-night',kind:'art',night:1,setup:`G.board=${YARD2};G.lvl=24;G.done=BLD.map((_,i)=>i<32?2:0);${FULL}view=3;`,walk:1},
 {n:'1-merge-yard',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<5?2:i===5?1:0);G.till=42.6;G.tillT=Date.now();
   G.req={who:'gus',c:'tool',l:3,pay:64,rush:1,until:Date.now()+150000,bonus:{c:'wood',l:4}};view=0;sel=21;`,after:`focusTown();ambTrain()`,wait:2600},
 {n:'2-panorama',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<16?2:0);${FULL}G.hello={d:dayStr(new Date()),g:{hattie:1,rosa:1}};view=1;`,
   after:`openTownView();setTimeout(()=>{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollLeft=Math.max(0,250*k-sc.clientWidth/2);
     document.querySelectorAll('#walk .wk').forEach(w=>w.remove());
     [['otis',150,420],['pearl',330,90],['biscuit',200,520,1]].forEach(([id,a,b,d])=>{const w=addWalker(id,a,b,d?30:14,d);if(w._a){w._a.currentTime=d?1500:3500;w._a.pause()}})},300)`,wait:1800},
 {n:'3-harbor-row',night:1,setup:`G.board=${YARD2};G.lvl=22;G.xp=760;G.energy=118;G.coins=6340;G.done=BLD.map((_,i)=>i<30?2:i===30?1:0);
   G.spruce=Object.fromEntries([...Array(30)].map((_,i)=>[i,[5,4,3,4,5,2][i%6]]));G.rod={25:1,29:1};G.spruce[29]=5;G.spruce[28]=4;G.friend.ida=1;G.shed=[{c:'tool',l:4},{c:'wood',l:5},{c:'seed',l:6}];
   G.req={who:'ida',c:'river',l:4,pay:53};view=3;sel=26;`,after:`{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollLeft=Math.max(0,400*k-sc.clientWidth/2)}`,wait:1800},
 {n:'4-story',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<8?2:i===8?1:0);G.till=31.2;G.tillT=Date.now();G.story={hattie:1};
   G.req={who:'hattie',c:'lamp',l:3,pay:57,story:1};G.board[33]={c:'lamp',l:3};view=0;`,after:`document.querySelector('#townScroll').scrollLeft=0;sayLine('hattie',STORY.hattie.s[0][1],'happy')`,wait:1500},
 {n:'5-express',night:0,setup:`G.board=${YARD2};G.lvl=31;G.xp=900;G.energy=150;G.coins=18400;G.done=BLD.map(()=>2);${FULL}G.coins=18400;G.exp={c:2,s:1,run:'',runs:0};G.told.ex0=1;view=0;`,
   after:`$('#ordScroll')&&($('#ordScroll').scrollLeft=0);{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollLeft=Math.max(0,230*k-sc.clientWidth/2)}`,wait:1100},
 // the finished train, as vector art for the express slide (saved as art-train.svg)
 {n:'art-train',kind:'svg',night:0,setup:`G.board=${YARD1};G.lvl=47;G.done=BLD.map(()=>2);G.exp={c:8,s:0,run:'',runs:0};view=0;`},
 {n:'6-winter-lights',night:0,date:'2026-12-20T14:00:00',setup:`G.board=${YARD1};G.board[3]={c:'cloth',l:4};G.done=BLD.map((_,i)=>i<9?2:0);view=0;
   G.board[4]={g:'evlights'};G.board[10]={c:'evlights',l:3};G.board[11]={c:'evlights',l:4};
   G.fair={id:'lights2026',day:dayStr(new Date()),more:'',r:152,got:[0,1,2],ev:1,stall:[{c:'evlights',l:4,done:0},{c:'lamp',l:4,done:1},{c:'cloth',l:4,done:0}]};`,after:`openFair()`,wait:900},
 {n:'7-storm',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<9?2:0);G.lvl=30;G.xp=2100;G.energy=104;G.coins=5820;view=0;
   G.ev={k:'storm',hit:Date.now()+47000,until:Date.now()+53000,safe:0,t:2};`,after:`evBar();note='A tempest is coming! Parts up to level 4 can blow away: merge them up, put them in the shed, or batten down the yard.';render();document.querySelector('#townScroll').scrollLeft=0`,wait:2600},
 {n:'9-silver-lake',night:0,setup:`G.board=${YARD2};G.board[1]={c:'cloth',l:7};G.board[10]={c:'lamp',l:7};G.lvl=33;G.xp=1400;G.energy=131;G.coins=9260;
   G.done=BLD.map((_,i)=>i<TOWN||i<44?2:i===44?1:0);${FULL}G.coins=9260;G.spruce[40]=3;G.spruce[41]=2;G.spruce[42]=1;G.exp={c:3,s:0,run:'',runs:0};G.told.ex0=1;view=5;`,
   after:`{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollLeft=Math.max(0,380*k-sc.clientWidth/2)}`,wait:1500},
 {n:'8-daily',night:0,setup:`G.board=${YARD1};G.done=BLD.map((_,i)=>i<9?2:0);G.wheel=null;view=0;`,after:`openGift('today')`,wait:900}];
const URL=process.env.LJ_URL||'http://127.0.0.1:8765/index.html';
(async()=>{const b=await chromium.launch();
 for(const sc of SCENES.filter(x=>!process.argv[3]||x.n===process.argv[3])){
  const art=sc.kind==='art';
  if(sc.kind==='svg'){const ctx=await b.newContext();const p=await ctx.newPage();await p.goto(URL);await p.waitForTimeout(800);
   const svg=await p.evaluate(BASE+';'+sc.setup+';expSvg()');require('fs').writeFileSync(OUT+'/'+sc.n+'.svg',svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));console.log(sc.n,'ok');await ctx.close();continue}
  const ctx=await b.newContext(art?{viewport:{width:1688,height:400},deviceScaleFactor:3,timezoneId:'UTC',locale:'en-US'}:{viewport:{width:443,height:986},deviceScaleFactor:3,isMobile:true,hasTouch:true,timezoneId:'UTC',locale:'en-US'});
  await ctx.addInitScript(dateShim(sc.date||(sc.night?AUTUMN_NIGHT:AUTUMN_DAY)));
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL);await p.waitForTimeout(1000);
  await p.evaluate(BASE+';'+sc.setup+';G.told=toldByNow(G);G.told.intro=1;G.told.br0=1;G.rpT=Date.now();'+'if(G.exp)G.told.ex0=1;G.told.exh0=1;'+'conBoard();Math.random=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);G.market=null;persist(true);render();drawTown();ambDraw(true);');
  if(art){await p.addStyleTag({content:ART_CSS});await p.evaluate(()=>{document.querySelectorAll('.modal,#scene,#lvlup').forEach(m=>m.hidden=true);drawTown();ambDraw(true);$('#townScroll').scrollLeft=0});
   if(sc.walk)await p.evaluate(()=>{document.querySelectorAll('#walk .wk').forEach(w=>w.remove());[['hattie',120,520],['rosa',600,300],['biscuit',380,700,1]].forEach(([id,a,c,d])=>{const w=addWalker(id,a,c,d?30:14,d);if(w&&w._a){w._a.currentTime=d?1200:3000;w._a.pause()}})});
   await p.waitForTimeout(1500);await p.screenshot({path:OUT+'/'+sc.n+'.png',clip:{x:0,y:0,width:1688,height:400}})}
  else{await p.waitForTimeout(400);await p.evaluate(sc.after);await p.waitForTimeout(sc.wait);
   await p.evaluate(()=>{document.querySelectorAll('.hint').forEach(c=>c.classList.remove('hint'));const s=document.getElementById('spot');if(s)s.hidden=true});
   await p.screenshot({path:OUT+'/'+sc.n+'.png'})}
  if(process.env.DBG&&!art)console.log(await p.evaluate(()=>[dayHold,dayPhase(new Date()),ambPhase,new Date().toString()].join(' / ')));
  console.log(sc.n,errs.length?errs:'ok');await ctx.close()}
 await b.close()})();
