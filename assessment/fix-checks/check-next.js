const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const items=await pg.evaluate(()=>{closeAll&&closeAll();openNext();return [...document.querySelectorAll('#shB [data-next]')].map(b=>b.closest('div').querySelector('b').textContent)});
for(let i=0;i<items.length;i++){await pg.evaluate(()=>{closeAll();openNext()});await pg.click('#shB [data-next="'+i+'"]');await pg.waitForTimeout(300);
 const t=await pg.evaluate(()=>{const s=document.querySelector('#sheet');return s.hidden?'(no sheet) '+sheetKind:sheetKind+' | '+(document.querySelector('#sheet h2')||{}).textContent});console.log(JSON.stringify(items[i]),'->',t)}
await b.close()})();
