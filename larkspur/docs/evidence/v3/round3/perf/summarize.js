// Medians across runs per build. Usage: node summarize.js interleaved-runs-2.jsonl
const L=require("fs").readFileSync(process.argv[2],"utf8").trim().split("\n").map(JSON.parse);const by={};L.forEach(x=>(by[x.build]=by[x.build]||[]).push(x));
const med=a=>{a=[...a].sort((x,y)=>x-y);return a.length%2?a[a.length>>1]:(a[a.length/2-1]+a[a.length/2])/2};
for(const b of ["orig","before","now"]){const a=by[b];if(!a)continue;console.log(b.padEnd(7),"runs",a.length,"| p95",med(a.map(x=>x.p95)),"| p99",med(a.map(x=>x.p99)),"| >50ms median",med(a.map(x=>x.over50)),"range",Math.min(...a.map(x=>x.over50))+"-"+Math.max(...a.map(x=>x.over50)),"| worst median",med(a.map(x=>x.max)),"| render",med(a.map(x=>x.renderMedian)),"| errs",a.reduce((s,x)=>s+x.errs,0))}
