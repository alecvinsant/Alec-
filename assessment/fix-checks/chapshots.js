const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,out,streets,stages]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1600,height:2400}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const combos=[];for(const v of streets.split(','))for(const n of stages.split(','))combos.push([+v,+n]);
await pg.evaluate((combos)=>{const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:999;background:#fff;overflow:auto';
 for(const [v,n] of combos){const j=CHAP.findIndex(p=>p.st===v);G.chap={k:n===3?j+1:j,s:n%3,told:9};view=v;drawTown();const s=document.querySelector('#town').cloneNode(true);s.removeAttribute('id');s.id='town';s.setAttribute('width',1600);s.setAttribute('height',380);s.style.display='block';box.appendChild(s)}
 document.querySelector('#town').id='townX';document.body.appendChild(box)},combos);await pg.waitForTimeout(2500);
await pg.screenshot({path:out,clip:{x:0,y:0,width:1600,height:380*combos.length}});console.log(errs);await b.close()})();
