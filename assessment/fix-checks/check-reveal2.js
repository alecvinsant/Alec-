// I-20 and roadmap #8: street reveal (before -> after) for a finished chapter and a civic project; the in-street restore moment after a building's reveal.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,save20,pre]=process.argv;const b=await chromium.launch();
async function page(sv){const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
 await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(sv,'utf8'));await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;G.fund=null;G.board=G.board.map((x,n)=>n>=14?null:x);G.coins=1e6;render()});return pg}
const put=()=>`(r=>{r.forEach(([c,l])=>{const i=G.board.findIndex(v=>!v);G.board[i]={c,l}});render()})`;
// chapter
let pg=await page(save);
const c=await pg.evaluate(p=>{G.chap={k:1,s:2,told:1};render();const x=chapCur();eval(p)(x.req);buildChap(document.querySelector('.order.chap .btn'));return {name:x.p.n}},put());
await pg.waitForTimeout(800);await pg.screenshot({path:pre+'-chap-a.png'});await pg.waitForTimeout(2200);await pg.screenshot({path:pre+'-chap-b.png'});
const c2=await pg.evaluate(()=>({reveal:!document.querySelector('#reveal').hidden,kick:document.querySelector('#reveal .rv-k').textContent,n:document.querySelector('#reveal .rv-n').textContent,svgs:document.querySelectorAll('#reveal .rv-street svg').length}));
console.log('chapter',JSON.stringify(Object.assign(c,c2)));
await pg.evaluate(()=>revealEnd());await pg.waitForTimeout(400);const c3=await pg.evaluate(()=>({streetCls:document.querySelector('#reveal .rv-art').className,scene:!document.querySelector('#scene').hidden}));console.log('after close',JSON.stringify(c3),pg.errs);
// civic
const v=await pg.evaluate(p=>{for(const id of ['#sheet','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;routeCur=()=>null;G.civic={k:2,s:1};const x0=civicCur();if(!x0)return {civic:'none',st:JSON.stringify(G.civic)};render();const x=civicCur();G.board=G.board.map((v,n)=>n>=14?null:v);eval(p)(x.req);buildCivic(null);return{name:x.p.n}},put());
await pg.waitForTimeout(800);await pg.screenshot({path:pre+'-civic-a.png'});await pg.waitForTimeout(2200);await pg.screenshot({path:pre+'-civic-b.png'});
const v2=await pg.evaluate(()=>({reveal:!document.querySelector('#reveal').hidden,kick:document.querySelector('#reveal .rv-k').textContent,n:document.querySelector('#reveal .rv-n').textContent}));console.log('civic',JSON.stringify(Object.assign(v,v2)),pg.errs);
await pg.close();
// restore
pg=await page(save20);
const r=await pg.evaluate(p=>{const bi=activeOrders().find(i=>G.done[i]===1);if(bi===undefined)return {none:1};view=Math.floor(bi/8);eval(p)(BLD[bi].st[1]);render();deliver(bi);return {bi,name:BLD[bi].n}},put());
await pg.waitForTimeout(1500);const r1=await pg.evaluate(()=>({reveal:!document.querySelector('#reveal').hidden,fresh:document.querySelectorAll('#town .fresh').length}));
await pg.evaluate(()=>revealEnd());await pg.waitForTimeout(250);const r2=await pg.evaluate(()=>({fresh:document.querySelectorAll('#town .fresh').length,dust:document.querySelectorAll('#town .fresh .dust circle').length}));
await pg.screenshot({path:pre+'-restore.png',clip:{x:0,y:90,width:390,height:230}});await pg.waitForTimeout(1800);await pg.evaluate(()=>render());const r3=await pg.evaluate(()=>document.querySelectorAll('#town .fresh').length);
console.log('restore',JSON.stringify(Object.assign(r,{duringReveal:r1,afterClose:r2,later:r3})),pg.errs);
await b.close()})();
