const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
await pg.evaluate(()=>{G.wheel=null;closeAll();openGift()});await pg.click('#wheelGo');await pg.waitForTimeout(4000);
const box=await pg.$('.wheelbox');await box.scrollIntoViewIfNeeded();
console.log(await pg.evaluate(()=>document.querySelector('.wheelbox').innerText.replace(/\s+/g,' ')),errs);await box.screenshot({path:shot});await b.close()})();
