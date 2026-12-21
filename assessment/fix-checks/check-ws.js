const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const ord=()=>[...document.querySelectorAll('#shB .wk b')].map(x=>x.textContent.split(' ·')[0]).join(',');
 G.coins=1e6;closeAll();openWorkshop();const a=ord();const btns=[...document.querySelectorAll('#shB [data-up]')];const c=btns[btns.length-1].dataset.up;upgrade(c);const bb=ord();
 closeAll();openWorkshop(c);const cc=ord();const c2=[...document.querySelectorAll('#shB [data-up]')].pop().dataset.up;upgrade(c2);return {a,bb,fromCrate:cc,afterUp2:ord()}});
console.log(JSON.stringify(r,null,1),errs);await b.close()})();
