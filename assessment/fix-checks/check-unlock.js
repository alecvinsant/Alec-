const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{closeAll();openProgress('u');const t=document.querySelector('#shB').innerText;const i=t.indexOf('26');return {lvl:G.lvl,chapLv:CHAP_LV,chapCur:!!chapCur(),card:!!document.querySelector('.order.chap'),snippet:t.slice(i,i+170)}});
console.log(JSON.stringify(r),errs);await b.close()})();
