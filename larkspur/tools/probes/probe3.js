const {chromium}=require('playwright');const fs=require('fs');
const S=process.argv[2], WWW='file:///home/user/Alec-/www/index.html';
const save=fs.readFileSync(S+'/runs/v2/saves/L20.json','utf8');
const seed=s=>{if(!localStorage.getItem('pz')){localStorage.setItem('larkspur-save',s);localStorage.setItem('pz','1')}};
(async()=>{const b=await chromium.launch();
// 1. network requests
let ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.addInitScript(seed,save);
const ext=[];ctx.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))ext.push(r.url())});
let p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
await p.goto(WWW);await p.waitForTimeout(3000);
console.log('external requests',ext.length,ext.slice(0,5));
// 2. second tab on same storage
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push('tab2:'+e.message));await p2.goto(WWW);await p2.waitForTimeout(2000);
const txt=await p2.evaluate(()=>document.body.innerText.slice(0,0));
const banner=await p2.evaluate(()=>[...document.querySelectorAll('.modal,#sheet,#toast,#confirm')].filter(e=>!e.hidden&&e.offsetHeight).map(e=>e.id+':'+e.innerText.slice(0,160).replace(/\n/g,' | ')));
const banner1=await p.evaluate(()=>[...document.querySelectorAll('.modal,#sheet,#toast,#confirm')].filter(e=>!e.hidden&&e.offsetHeight).map(e=>e.id+':'+e.innerText.slice(0,160).replace(/\n/g,' | ')));
console.log('tab2 visible overlays',banner);console.log('tab1 visible overlays',banner1);
// coins in both tabs, then act in tab1 and see if tab2 overwrites
const c1=()=>p.evaluate(()=>G.coins),c2=()=>p2.evaluate(()=>G.coins);
console.log('coins tab1',await c1(),'tab2',await c2());
await p.evaluate(()=>{G.coins+=0});
await p.screenshot({path:S+'/probe/tab1.png'});await p2.screenshot({path:S+'/probe/tab2.png'});
console.log('errors',errs);
await b.close()})();
