const {chromium}=require('playwright');const fs=require('fs');
const S=process.argv[2],WWW='file:///home/user/Alec-/www/index.html';
const save=fs.readFileSync(`${S}/runs/v2/saves/L20.json`,'utf8');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
await c.addInitScript(s=>{if(!localStorage.getItem('pz')){localStorage.setItem('larkspur-save',s);localStorage.setItem('pz','1')}},save);
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(WWW);await p.waitForTimeout(1500);
const x=await p.$('#shX:visible');if(x){await x.tap();await p.waitForTimeout(400)}
await p.tap('#menuBtn');await p.waitForTimeout(400);await p.tap('#bigTxt');await p.waitForTimeout(300);await p.tap('#symBtn');await p.waitForTimeout(300);await p.screenshot({path:S+'/probe/a11y-menu.png'});await p.keyboard.press('Escape');await p.waitForTimeout(300);if(await p.$('#menu:visible'))await p.mouse.click(5,600);await p.waitForTimeout(400);console.log('menu open after close?',!!(await p.$('#menu:visible')));
await p.screenshot({path:S+'/probe/a11y-se.png'});
const m=await p.evaluate(()=>{const de=document.documentElement;const btns=[...document.querySelectorAll('button,.btn')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0});
 const clipped=[...document.querySelectorAll('#orders .order *')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible').length;
 const imgs=[...document.querySelectorAll('img')].filter(i=>i.offsetWidth&&!i.hasAttribute('alt')).length;
 return {scrollH:de.scrollHeight,vh:innerHeight,clipped,imgNoAlt:imgs,cellsAria:document.querySelectorAll('.cell[aria-label]').length,cells:document.querySelectorAll('.cell').length}});
console.log(JSON.stringify(m),errs);await b.close()})();
