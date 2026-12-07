const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const o={lvl:G.lvl,mul:typeof costMul==='function'?costMul():1,crate:typeof lvC==='function'?lvC(CRATE_COST[2]):CRATE_COST[2],slot:slotCost(),restock:restockCost(),mkt5:mktCost(5),energy:ePrice(),salv:typeof salvCost==='function'?salvCost():SALV_COST,fest:festAt().join(','),festMul:G.fest&&G.fest.mul};
 // open each priced sheet to ensure no errors
 openWorkshop();openMarket();openShed();openFest&&openFest();if(typeof openMuseum==='function')openMuseum();closeAll();
 // simulate a new festival week
 if(G.fest){const save=G.fest;G.fest=null;festNow&&festNow();o.newWeek=G.fest&&G.fest.mul;o.newFest=festAt().join(',');G.fest=save}
 return o});
console.log(JSON.stringify(r),errs);await b.close()})();
