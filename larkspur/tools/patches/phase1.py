exec(open('tools/patches/lib.py').read())
# B7: no pre-placed wrench; the player's first merge makes it
rep("b[15]={c:'tool',l:1};b[22]={c:'tool',l:1};b[17]={c:'tool',l:2};","b[15]={c:'tool',l:1};b[22]={c:'tool',l:1};")
# R1/B1: the tutorial finishes itself when the first Build is pressed
rep("tillUpdate();G.coins+=gb-cost;G.done[bi]++;sel=-1;lastGen=-1;freshB=bi;if(G.tut===2)G.tut=3;",
    "tillUpdate();G.coins+=gb-cost;G.done[bi]++;sel=-1;lastGen=-1;freshB=bi;if(G.tut>=2&&G.tut<9){G.tut=9;G.guided=1;setTimeout(()=>toast('Well done! That is the game: make parts, merge, build. How to play is always in the menu.',5200),1400)}")
rep("if(s.tut===undefined)s.tut=s.done.some(d=>d>0)?9:0;","if(s.tut===undefined)s.tut=s.done.some(d=>d>0)?9:0;if(s.tut>=3&&s.tut<9)s.tut=9;")
# B2: a tap on a building opens it; only the coin bubbles (or the chip) collect the till
rep("function townTap(e){const wk=e.target.closest('.wk');if(wk){hello(wk);return}if(Math.floor(G.till||0)>=TILL_MIN){collectTill();return}",
    "function townTap(e){const wk=e.target.closest('.wk');if(wk){hello(wk);return}if(e.target.closest('.tillc')&&Math.floor(G.till||0)>=TILL_MIN){collectTill();return}")
# contextual guide cards instead of a five-card guide right after the tutorial
rep("let gIdx=0,gThen=null;","let gIdx=0,gThen=null,gOnly=false;\nfunction guideOnce(k){if(!G||G.tut<9||(G.gtip&&G.gtip[k]))return;const i=GUIDE.findIndex(g=>g.k===k);if(i<0)return;G.gtip=G.gtip||{};G.gtip[k]=1;persist();\n  const go=()=>{if(uiBusy()||drag){setTimeout(go,1500);return}gOnly=true;openGuide(null,i)};setTimeout(go,600)}")
rep("{t:'Yard full?',","{k:'yard',t:'Yard full?',")
rep("{t:'Energy',p:","{k:'energy',t:'Energy',p:")
rep("$('#gDots').innerHTML=GUIDE.map((_,k)=>'<i'+(k===gIdx?' class=\"on\"':'')+'></i>').join('');$('#gBack').disabled=gIdx===0;\n  $('#gNext').textContent=gIdx===GUIDE.length-1?(gThen?'Let\\'s play':'Back to the yard'):'Next';$('#gSkip').hidden=gIdx===GUIDE.length-1;",
    "$('#gDots').innerHTML=gOnly?'':GUIDE.map((_,k)=>'<i'+(k===gIdx?' class=\"on\"':'')+'></i>').join('');$('#gBack').disabled=gIdx===0;$('#gBack').hidden=gOnly;\n  $('#gNext').textContent=gOnly?'Got it':gIdx===GUIDE.length-1?(gThen?'Let\\'s play':'Back to the yard'):'Next';$('#gSkip').hidden=gOnly||gIdx===GUIDE.length-1;")
rep("function guideClose(){$('#guide').hidden=true;","function guideClose(){$('#guide').hidden=true;gOnly=false;")
rep("$('#gNext').onclick=()=>{if(gIdx<GUIDE.length-1){","$('#gNext').onclick=()=>{if(!gOnly&&gIdx<GUIDE.length-1){")
rep("$('#gBack').onclick=()=>{if(gIdx>0){","$('#gBack').onclick=()=>{if(!gOnly&&gIdx>0){")
rep("$('#helpBtn').onclick=()=>{$('#menu').hidden=true;openGuide()};","$('#helpBtn').onclick=()=>{$('#menu').hidden=true;gOnly=false;openGuide()};")
rep("const to=emptyNear(idx);if(to<0){note='The yard is full. Merge two matching parts or sell one.';sfx('no');render();return}",
    "const to=emptyNear(idx);if(to<0){note='The yard is full. Merge two matching parts or sell one.';sfx('no');render();guideOnce('yard');return}",2)
save()
