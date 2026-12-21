// Reassessment hand checks: layouts at 375/390/430 for level 20 and level 58 saves, the main sheets, overflow, and performance at 4x CPU throttle.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,fx,out]=process.argv;const b=await chromium.launch();const res={};
for(const [name,save] of [['L20',fx+'/L20.json'],['L58',fx+'/L50.json']])for(const w of [375,390,430]){
  const h=w===375?667:w===390?844:932;const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1800);
  await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;render()});await pg.waitForTimeout(600);
  const k=name+'-'+w;await pg.screenshot({path:out+'/'+k+'-main.png'});
  res[k]=await pg.evaluate(()=>{const W=innerWidth,off=[];document.querySelectorAll('header button,.top button,.lvrow button,#menuBtn,#shopBtn,#giftBtn,#shedBtn,#refill').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))off.push(e.id||e.className)});
    const lbl=[...document.querySelectorAll('#town .lbl')].map(e=>e.getBoundingClientRect());const ev=document.querySelector('#evbar');const evR=ev&&!ev.hidden?ev.getBoundingClientRect():null;
    const cover=evR?lbl.filter(r=>r.width&&!(r.bottom<evR.top||r.top>evR.bottom||r.right<evR.left||r.left>evR.right)).length:0;
    const free=G.board.filter(x=>!x).length,cards=document.querySelectorAll('#orders .order').length,ready=document.querySelectorAll('#orders .order.ready').length;
    const strip=document.querySelector('#orders');const firstReadyVisible=(()=>{const r=document.querySelector('#orders .order.ready');if(!r)return null;const a=r.getBoundingClientRect(),s=strip.getBoundingClientRect();return a.left>=s.left-1&&a.right<=s.right+1})();
    return {off,labelsUnderEvent:cover,free,cards,ready,firstReadyVisible,coins:G.coins,lvl:G.lvl,energy:G.energy+'/'+maxE()}});
  if(w===390){for(const [s,fn] of [['shop','openShop()'],['next','typeof openNext==="function"?openNext():null'],['chapters','G.lvl>=26?openChapters():null'],['earn','openEarn()']]){
      const ok=await pg.evaluate(f=>{document.querySelector('#sheet').hidden=true;try{const r=eval(f);return !document.querySelector('#sheet').hidden}catch(e){return 'err '+e.message}},fn);await pg.waitForTimeout(500);
      if(ok===true)await pg.screenshot({path:out+'/'+k+'-'+s+'.png'});res[k]['sheet_'+s]=ok}
    await pg.evaluate(()=>{document.querySelector('#sheet').hidden=true});}
  res[k].errors=errs;await pg.close()}
// performance at 4x throttle (level 20 save, 390 px)
{const pg=await b.newPage({viewport:{width:390,height:844}});const cdp=await pg.context().newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(fx+'/L20.json','utf8'));const t0=Date.now();await pg.goto('file://'+www+'/index.html',{waitUntil:'load'});const load=Date.now()-t0;await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;render()});
 const t=await pg.evaluate(async()=>{const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const out={};
   let i=G.board.findIndex(x=>x&&x.g);G.energy=200;let a=performance.now();document.querySelector('.cell[data-i="'+i+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));spawn(i);render();await fr();out.tapMs=Math.round(performance.now()-a);
   const p=(()=>{const s={};for(let k=0;k<G.board.length;k++){const x=G.board[k];if(!x||!x.c||x.l>=8)continue;const key=x.c+x.l;if(s[key]!==undefined)return[s[key],k];s[key]=k}return null})();
   if(p){a=performance.now();act(p[0],p[1]);await fr();out.mergeMs=Math.round(performance.now()-a)}
   a=performance.now();openShop();await fr();out.shopMs=Math.round(performance.now()-a);out.heapMB=performance.memory?Math.round(performance.memory.usedJSHeapSize/1e5)/10:null;return out});
 res.perf=Object.assign({loadMs:load},t);await pg.close()}
fs.writeFileSync(out+'/hand-checks.json',JSON.stringify(res,null,1));console.log(JSON.stringify(res));await b.close()})();
