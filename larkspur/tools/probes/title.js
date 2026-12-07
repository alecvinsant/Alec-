const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
await c.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/Alec-/www/index.html');await p.waitForTimeout(2500);await p.screenshot({path:process.argv[2]+'/probe/title.png'});
console.log('title hidden',await p.$eval('#title',x=>x.hidden),'scene hidden',await p.$eval('#scene',x=>x.hidden));
await p.tap('#title');await p.waitForTimeout(1500);console.log('after tap title',await p.$eval('#title',x=>x.hidden),'scene',await p.$eval('#scene',x=>x.hidden),e);await b.close()})();
