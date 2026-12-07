// Coin scarcity and coin-pack incentives: first-buy double, pack tags, short-of-coins offers for the savings jar and energy.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,pre]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup'])document.querySelector(id).hidden=true;G.fund=null;G.buys=0;G.owned={};render();
  const o={lvl:G.lvl,payMul:payMul(),costMul:costMul(),needNow:need(G.lvl),need30:need(30),need40:need(40),pouch:PRODUCTS.coins1.coins,chest:PRODUCTS.coins2.coins,wagon:PRODUCTS.coins3.coins,ePrice:ePrice()};
  openShop();o.shopText=document.querySelector('#sheet').innerText.slice(-700).replace(/\n+/g,' | ');return o});
console.log(JSON.stringify(r,null,1));
await pg.waitForTimeout(600);await pg.screenshot({path:pre+'-shop.png'});
// energy short: coins below price
const e=await pg.evaluate(()=>{G.coins=5;render();document.querySelector('#sheet').hidden=true;coinEnergy();return{kind:sheetKind,text:document.querySelector('#sheet').innerText.slice(0,300).replace(/\n+/g,' | ')}});
console.log('energy short',JSON.stringify(e));
await pg.screenshot({path:pre+'-short.png'});
await pg.click('#sheet [data-buy="coins1"]');await pg.waitForTimeout(200);await pg.click('#payYes');await pg.waitForTimeout(300);
const e2=await pg.evaluate(()=>({coins:G.coins,energy:G.energy,buys:G.buys,note,sheet:!document.querySelector('#sheet').hidden}));
console.log('after first buy (pouch, doubled) then energy bought',JSON.stringify(e2));
// savings jar: no coins -> Get coins -> buy chest -> jar topped up
const f=await pg.evaluate(()=>{G.coins=0;G.fund={k:'chap',need:20000,paid:1000,n:'Raise the masts'};render();fundBar();const btn=document.querySelector('#fundBuy');return{btn:btn&&btn.textContent}});
console.log('jar',JSON.stringify(f));
await pg.evaluate(()=>{document.querySelector('#sheet').hidden=true});await pg.click('#fundBuy');await pg.waitForTimeout(200);
const f1=await pg.evaluate(()=>document.querySelector('#sheet').innerText.slice(0,260).replace(/\n+/g,' | '));console.log('jar offer',f1);
await pg.screenshot({path:pre+'-jar.png'});
await pg.click('#sheet [data-buy="coins2"]');await pg.waitForTimeout(200);await pg.click('#payYes');await pg.waitForTimeout(300);
const f2=await pg.evaluate(()=>({coins:G.coins,fund:JSON.stringify(G.fund),note}));console.log('after chest',JSON.stringify(f2));
console.log('errors',errs);await b.close()})();
