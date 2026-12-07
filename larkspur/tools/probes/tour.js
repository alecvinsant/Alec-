// Observation-only tour of a mid-game save: tap things a player would tap, screenshot, close. Never writes state on purpose.
const {chromium}=require('playwright');const fs=require('fs');
const S=process.argv[2],L=process.argv[3]||'L30',WWW='file:///home/user/Alec-/www/index.html';
const save=fs.readFileSync(`${S}/runs/v2/saves/${L}.json`,'utf8');const out=`${S}/probe/tour-${L}`;fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
await c.addInitScript(s=>{if(!localStorage.getItem('pz')){localStorage.setItem('larkspur-save',s);localStorage.setItem('pz','1')}},save);
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(WWW);await p.waitForTimeout(1500);
const closeAll=async()=>{for(let k=0;k<4;k++){const x=await p.$('#shX:visible');if(x){await x.tap().catch(()=>{});await p.waitForTimeout(400)}else break}};
let n=0;const shot=async t=>{await p.screenshot({path:`${out}/${String(++n).padStart(2,'0')}-${t}.png`})};
await shot('load');await closeAll();await shot('yard');
const cards=await p.$$('#orders .order');for(let k=0;k<cards.length;k++){const cs=await p.$$('#orders .order');const h=await cs[k].$('h4,b,.t');await (h||cs[k]).tap().catch(()=>{});await p.waitForTimeout(700);await shot('card'+k);await closeAll()}
for(const sel of ['#townBtn','#albumBtn','#lvBtn','#nextBtn']){const e=await p.$(sel);if(e&&await e.isVisible()){await e.tap().catch(()=>{});await p.waitForTimeout(700);await shot(sel.slice(1));await closeAll();const m=await p.$('#lvlup:visible,#guide:visible');if(m){await p.mouse.click(5,5)}}}
await p.tap('#menuBtn').catch(()=>{});await p.waitForTimeout(500);await shot('menu');
console.log(L,'shots',n,'errors',errs);await b.close()})();
