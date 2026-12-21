const {chromium}=require('playwright');const fs=require('fs');
const S=process.argv[2], WWW='file:///home/user/Alec-/www/index.html';
const save=fs.readFileSync(S+'/runs/v2/saves/L20.json','utf8');
const seed=s=>{if(!localStorage.getItem('pz')){localStorage.setItem('larkspur-save',s);localStorage.setItem('pz','1')}};
(async()=>{const b=await chromium.launch();
const sizes=[['se',375,667],['promax',430,932],['ipad',820,1180],['land',844,390],['small',320,568]];
for(const [n,w,h] of sizes){for(const st of ['fresh','L20']){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:n!=='ipad'});
 if(st==='L20')await ctx.addInitScript(seed,save);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(WWW);await p.waitForTimeout(1500);
 const m=await p.evaluate(()=>{const de=document.documentElement;const r=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]};
  const vis=e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0&&getComputedStyle(e).visibility!=='hidden'};
  const btns=[...document.querySelectorAll('button,.btn')].filter(vis);
  const offs=btns.filter(e=>{const b=e.getBoundingClientRect();return b.right>innerWidth+1||b.bottom>innerHeight+1}).map(e=>(e.id||e.className||'').slice(0,18));
  const small=btns.filter(e=>{const b=e.getBoundingClientRect();return b.width<36||b.height<36}).map(e=>(e.id||e.className||'').slice(0,18)+':'+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));
  return {scrollH:de.scrollHeight,vh:innerHeight,scrollW:de.scrollWidth,vw:innerWidth,cell:r('.cell'),orders:r('#orders'),offscreen:offs.slice(0,6),nOff:offs.length,small:small.slice(0,6),nSmall:small.length}});
 await p.screenshot({path:`${S}/probe/sz/${n}-${st}.png`});
 console.log(n,st,JSON.stringify(m),errs.length?errs:'');await ctx.close();}}
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
await ctx.addInitScript(seed,save);
const p=await ctx.newPage();const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
const t0=Date.now();await p.goto(WWW);await p.waitForLoadState('load');const load=Date.now()-t0;
await p.waitForTimeout(2000);
await p.evaluate(()=>{window.__f=[];let l=performance.now();const f=t=>{window.__f.push(t-l);l=t;if(window.__f.length<500)requestAnimationFrame(f)};requestAnimationFrame(f)});
for(let k=0;k<30;k++){const cells=await p.$$('.cell');const el=cells[(k*7)%cells.length];const bb=await el.boundingBox();if(bb)await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(120)}
await p.waitForTimeout(1500);
const f=await p.evaluate(()=>window.__f);const s=[...f].sort((a,b)=>a-b);
const mem=await p.evaluate(()=>performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):null);
console.log('PERF4x load',load,'ms frames',f.length,'median',s[s.length>>1].toFixed(1),'p95',s[Math.floor(s.length*.95)].toFixed(1),'max',s[s.length-1].toFixed(1),'>50ms',f.filter(x=>x>50).length,'heapMB',mem);
await b.close()})();
