const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,pre]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup'])document.querySelector(id).hidden=true;G.fund=null;render()});
await pg.waitForTimeout(2500);
const r0=await pg.evaluate(()=>({lvl:G.lvl,chap:JSON.stringify(G.chap),cur:chapCur()&&chapCur().req,scene:!document.querySelector('#scene').hidden,sceneText:document.querySelector('#scene').innerText.slice(0,160),card:!!document.querySelector('.order.chap'),note}));
console.log('start',JSON.stringify(r0));
await pg.screenshot({path:pre+'-tell.png'});
await pg.evaluate(()=>{document.querySelector('#scene').hidden=true;sceneQ&&(sceneQ.length=0);render()});
// build all 3 stages of chapter 0 + 1 by injecting parts
const log=[];
for(let step=0;step<20;step++){
 await pg.evaluate(()=>{if(G.chap)G.chap.wait=0});
 const r=await pg.evaluate(()=>{const x=chapCur();if(!x)return {none:true};let k=0;x.req.forEach(([c,l])=>{const i=G.board.findIndex(v=>!v||(v.c&&!v.g&&!v.bin&&!v.p&&!x.req.some(q=>q[0]===v.c)));G.board[i]={c,l}});
   G.coins=Math.max(G.coins,1e6);render();const btn=document.querySelector('.order.chap .btn');const card=document.querySelector('.order.chap');const ready=card&&card.classList.contains('ready');
   const before={k:G.chap.k,s:G.chap.s,em:maxE(),coins:G.coins};btn.click();document.querySelector('#scene').hidden=true;sceneQ.length=0;
   return {before,after:{k:G.chap.k,s:G.chap.s,em:maxE()},ready,note,cost:x.cost,view}});
 log.push(r);if(r.none)break}
console.log(JSON.stringify(log,null,0));
// fund path: chapter stage with too few coins
const f=await pg.evaluate(()=>{const x=chapCur();if(!x)return 'no chap';x.req.forEach(([c,l])=>{const i=G.board.findIndex(v=>!v);G.board[i]={c,l}});G.coins=10;render();document.querySelector('.order.chap .btn').click();const a={fund:JSON.stringify(G.fund)};G.coins=1e6;fundTopUp();a.after=JSON.stringify(G.chap);a.fundAfter=G.fund;return a});
console.log('fund',JSON.stringify(f));
await pg.evaluate(()=>{document.querySelector('#scene').hidden=true;sceneQ.length=0;openChapters()});await pg.waitForTimeout(300);await pg.screenshot({path:pre+'-sheet.png'});
await pg.evaluate(()=>{closeAll();view=0;render()});await pg.waitForTimeout(800);await pg.screenshot({path:pre+'-yard.png'});
console.log(errs);await b.close()})();
