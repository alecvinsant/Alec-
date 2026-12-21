// Batch 5: stall shortcut with a yard full of seasonal parts, exact-parts guide, big-number top bar, long countdowns.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;const o={};
  const ek=Object.keys(CH).find(k=>k.startsWith('ev'))||'evblossom';o.ek=ek;fairOn=()=>({id:'x',stall:[],got:[],r:0});evSweep=()=>({n:0});openFair=()=>{o.fairOpened=1};
  G.board=G.board.map((x,n)=>x&&x.g?x:n%3===0?{c:ek,l:1+(n%4)}:{c:LINES[n%9],l:1+(n%5)});sel=-1;render();
  o.evParts=evParts();o.note=yardFullNote();const sb=document.querySelector('#stallBtn');o.stallBtn=sb?sb.textContent:null;o.clutBtn=!!document.querySelector('#clutBtn');if(sb)sb.click();
  o.clock=[clock(65e3),clock(3*3600e3+5*60e3),clock(3*86400e3+7200e3)];
  G.coins=12345678;render();o.coins=document.querySelector('#coins').textContent;G.coins=234567;render();o.coins2=document.querySelector('#coins').textContent;
  o.guide=GUIDE.map(g=>g.k||g.t);G.gtip={};mGuard=null;
  const W=wanted();const w=[...W].find(k=>/^[a-z]+\d$/.test(k)&&!W.has(k.slice(0,-1)+(+k.slice(-1)+1))&&+k.slice(-1)<8);o.w=w;o.tut=G.tut;if(w){const c=w.replace(/\d$/,''),l=+w.slice(-1);G.board=G.board.map(x=>x&&x.c===c&&x.l===l?null:x);for(let q=0,m=0;q<G.board.length&&m<3;q++)if(G.board[q]&&!G.board[q].g){G.board[q]=null;m++}const e=G.board.map((x,n)=>x?-1:n).filter(n=>n>=0);
    G.board[e[0]]={c,l};G.board[e[1]]={c,l};act(e[0],e[1]);o.guardNote=note;o.gtip=!!(G.gtip&&G.gtip.exact)}
  o.tips=TIPS.filter(t=>/exact|one card/i.test(t[1])).length;return o});
await pg.waitForTimeout(800);r.guideOpen=await pg.evaluate(()=>!document.querySelector('#guide').hidden&&document.querySelector('#gT').textContent);
if(shot)await pg.screenshot({path:shot});
console.log(JSON.stringify(r,null,1));console.log('errors',errs);await b.close()})();
