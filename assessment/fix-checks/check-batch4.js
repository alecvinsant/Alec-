// I-24 shared part, I-22 Sell beside Exhibit, I-23 racked crates with a full yard, roadmap #14 Gold rush levels.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;G.fund=null;const o={};
  // shared part: the train wants one of the chapter card's parts; only one of each is on the board
  G.chap={k:1,s:0,told:1};const x=chapCur();G.board=G.board.map(v=>v&&x.req.some(q=>q[0]===v.c)?null:v);
  x.req.forEach(([c,l])=>{const i=G.board.findIndex(v=>!v);G.board[i]={c,l}});G.train={req:[x.req[0]],until:Date.now()+9e6,pay:100,zap:5,long:0,ex:0};render();
  const cards=()=>['.order.train','.order.chap'].map(q=>{const c=document.querySelector(q);return c?c.classList.contains('ready'):'absent'});o.sharedReadyBefore=cards();
  document.querySelector('.order.train .btn').click();document.querySelector('#scene').hidden=true;render();o.sharedReadyAfter=cards();o.partLeft=G.board.filter(v=>v&&v.c===x.req[0][0]&&v.l===x.req[0][1]).length;
  // Sell beside Exhibit
  o.exhOn=exhOn();if(exhOn()){const e=exhNow();const c=e.cls.find((c,k)=>!e.got[k]);const j=G.board.findIndex(x=>!x);G.board[j]={c,l:8};sel=j;render();o.exhButtons=[...document.querySelectorAll('.acts .btn')].map(b=>b.textContent)}
  // full yard, every crate racked
  o.wantedOdd=[...wanted()].filter(k=>typeof k!=='string').map(String);sel=-1;G.board=G.board.map((x,n)=>x&&x.g?{c:'wood',l:1}:x||{c:LINES[n%9],l:1+(n%3)});o.crates=G.board.filter(x=>x&&x.g).length;o.fullNote=yardFullNote();
  return o});
console.log(JSON.stringify(r,null,1));
// gold rush
const g=await pg.evaluate(()=>{G.board=G.board.map(()=>null);const crate=Object.keys(CH).find(k=>CH[k].gen)||null;const out={};
  const cr=G.shed&&G.shed.find?null:null;return {gens:Object.keys(G).filter(k=>/rack|shed/i.test(k)),crateKeys:(G.board.length)}});
console.log(JSON.stringify(g));
console.log('errors',errs);await b.close()})();
