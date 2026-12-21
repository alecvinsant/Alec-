const { chromium } = require('playwright');const path=require('path');const OUT=process.argv[2];
const URL='file:///home/user/Alec-/www/index.html';
(async()=>{const b=await chromium.launch();
async function fresh(vp){const ctx=await b.newContext({viewport:vp||{width:390,height:844},hasTouch:true,isMobile:true});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(URL);await p.waitForTimeout(1200);return {ctx,p}}
const tapSel=async(p,s)=>{const e=await p.$(s);if(!e)return false;const r=await e.boundingBox();if(!r)return false;await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);return true};
const cellTap=(p,i)=>tapSel(p,'.cell[data-i="'+i+'"]');
async function drag(p,i,j){const a=await (await p.$('.cell[data-i="'+i+'"]')).boundingBox(),c=await (await p.$('.cell[data-i="'+j+'"]')).boundingBox();await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();await p.mouse.move(c.x+c.width/2,c.y+c.height/2,{steps:6});await p.mouse.up()}
async function intro(p){for(let k=0;k<6;k++){if(!(await tapSel(p,'#scene button:last-child')))break;await p.waitForTimeout(400)}}
const st=p=>p.evaluate(()=>({tut:G.tut,coach:!$('#coach').hidden?$('#coach').innerText.replace(/\s+/g,' '):'',orders:$('#orders').innerText.replace(/\s+/g,' '),board:G.board.map((x,i)=>x&&x.c?i+':'+x.c+x.l:'').filter(Boolean).join(' '),done:G.done.slice(0,3),next:!$('#nextBtn').hidden}));
// (a) Load the train at step 3
{const {ctx,p}=await fresh();await intro(p);await cellTap(p,16);await p.waitForTimeout(700);
 const bb=await p.evaluate(()=>G.board.map((x,i)=>x&&x.c==='tool'?i:-1).filter(i=>i>=0));await drag(p,bb[0],bb[1]);await p.waitForTimeout(800);
 console.log('A before',JSON.stringify(await st(p)));const ok=await tapSel(p,'#orders .order:nth-child(2) .btn');await p.waitForTimeout(1000);
 console.log('A loaded-train',ok,JSON.stringify(await st(p)));await p.screenshot({path:OUT+'/A-train-instead.png'});
 for(let k=0;k<6;k++){await cellTap(p,16);await p.waitForTimeout(350)}await p.waitForTimeout(500);console.log('A after taps',JSON.stringify(await st(p)),p.errs);await ctx.close()}
// (b) Skip at step 1
{const {ctx,p}=await fresh();await intro(p);await tapSel(p,'#coach button');await p.waitForTimeout(800);console.log('B skipped',JSON.stringify(await st(p)));await p.screenshot({path:OUT+'/B-skip.png'});await ctx.close()}
// (c) rapid taps during the first reveal
{const {ctx,p}=await fresh();await intro(p);await cellTap(p,16);await p.waitForTimeout(500);let bb=await p.evaluate(()=>G.board.map((x,i)=>x&&x.c==='tool'?i:-1).filter(i=>i>=0));await drag(p,bb[0],bb[1]);await p.waitForTimeout(600);await tapSel(p,'#orders .order .btn');await p.waitForTimeout(600);
 for(let k=0;k<14;k++){await cellTap(p,16);await p.waitForTimeout(200)}for(let k=0;k<10;k++){await cellTap(p,25);await p.waitForTimeout(200)}
 await p.waitForTimeout(500);const s=await p.evaluate(()=>({b:G.board.map((x,i)=>x&&x.c?x.c+x.l:'').filter(Boolean),done:G.done.slice(0,2)}));console.log('C board',JSON.stringify(s));
 // make tower stage 2 by merging, as a player would
 for(let r=0;r<6;r++){const pr=await p.evaluate(()=>{const m={};let out=null;G.board.forEach((x,i)=>{if(x&&x.c){const k=x.c+x.l;if(m[k]!==undefined&&!out)out=[m[k],i];else m[k]=i}});return out});if(!pr)break;await drag(p,pr[0],pr[1]);await p.waitForTimeout(300)}
 console.log('C orders',await p.evaluate(()=>$('#orders').innerText.replace(/\s+/g,' ')));
 const built=await tapSel(p,'#orders .order.ready .btn');await p.waitForTimeout(400);for(let k=0;k<12;k++){await p.touchscreen.tap(195,500);await p.waitForTimeout(120)}
 await p.waitForTimeout(3500);console.log('C after reveal mash',built,JSON.stringify(await p.evaluate(()=>({reveal:!$('#reveal').hidden,scene:!$('#scene').hidden,sheet:!$('#sheet').hidden,lvlup:!$('#lvlup').hidden,done:G.done.slice(0,2)}))),p.errs);await p.screenshot({path:OUT+'/C-after-mash.png'});await ctx.close()}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
