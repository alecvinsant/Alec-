const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot,w]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:+(w||390),height:844}});
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#scene','#lvlup'])document.querySelector(id).hidden=true;G.ev={k:'luck',until:Date.now()+170000};render();evBar();
 const bar=document.querySelector('#evbar');
 const bb=bar&&bar.getBoundingClientRect();const labels=[...document.querySelectorAll('.townbox *')].filter(e=>e.children.length===0&&/^[A-Z][a-z]+( [A-Z][a-z]+)*$/.test(e.textContent.trim())).map(e=>{const r=e.getBoundingClientRect();return {t:e.textContent.trim(),y:r.top,b:r.bottom,x:r.left,r:r.right,cls:e.className}});
 return {bar:bar&&{cls:bar.className,id:bar.id,top:bb.top,bottom:bb.bottom,left:bb.left,right:bb.right},labels:labels.slice(0,8)}});
console.log(JSON.stringify(r).slice(0,120));await pg.waitForTimeout(1200);await pg.screenshot({path:shot,clip:{x:0,y:80,width:+(w||390),height:280}});await b.close()})();
