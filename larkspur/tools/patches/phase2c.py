exec(open('tools/patches/lib.py').read())
# ---- R15: the Express siding. Once the Express project starts, up to 8 level 7-8 parts ride in the shed without using a slot ----
rep("const shedUsed=()=>G.shed.filter(it=>!isRack(it)).length;",
    "const SIDING=8,sidingN=()=>expOn()?Math.min(SIDING,G.shed.filter(it=>it&&it.c&&it.l>=7).length):0;\nconst shedUsed=()=>G.shed.filter(it=>!isRack(it)).length-sidingN();")
rep("  const rack=[],parts=[];G.shed.forEach((it,k)=>(isRack(it)?rack:parts).push(k));",
    "  const rack=[],parts=[],side=[];let sn=sidingN();G.shed.forEach((it,k)=>{if(isRack(it))rack.push(k);else if(sn>0&&it.c&&it.l>=7){side.push(k);sn--}else parts.push(k)});")
rep("  h+='<h3 class=\"sec\">Parts · '+parts.length+' of '+G.shedCap+' slots</h3><div class=\"slots\">';",
    "  if(expOn()){h+='<h3 class=\"sec\">Express siding · '+side.length+' of '+SIDING+' · free</h3><p class=\"hintline\">Level 7 and 8 parts wait on the siding for the Express without using a slot.</p><div class=\"slots\">';for(let j=0;j<SIDING;j++)h+=j<side.length?slot(G.shed[side[j]],side[j]):'<span class=\"slot empty\"></span>';h+='</div>'}\n  h+='<h3 class=\"sec\">Parts · '+parts.length+' of '+G.shedCap+' slots</h3><div class=\"slots\">';")
rep("if(!(it.g||it.bin)&&shedUsed()>=G.shedCap){note='The shed is full.","if(!(it.g||it.bin)&&shedUsed()>=G.shedCap&&!(expOn()&&it.c&&it.l>=7&&sidingN()<SIDING)){note='The shed is full.")
save()
