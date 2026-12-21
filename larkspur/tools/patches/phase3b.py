exec(open('tools/patches/lib.py').read())
# ---- R12: every hazard has an upside ----
rep("  if(e.safe)m='The yard was battened down, so nothing blew away.';",
    "  if(e.safe){const ch=chainsIn(G),sl=Math.min(7,4+Math.floor(Math.random()*3)+(G.lvl>=30?1:0));G.pending.push({c:ch[Math.floor(Math.random()*ch.length)],l:sl});const b=note;placePending();note=b;m='The yard was battened down, so nothing blew away, and you found storm salvage: a level '+sl+' part.'}")
rep("    if(rod)m+=' Lightning hit the '+BLD[bi].n+'; its rod saved it.';",
    "    if(rod){G.charge=G.charge||{};G.charge[bi]=Date.now()+86400000;m+=' Lightning hit the '+BLD[bi].n+'; its rod caught the bolt and charged it: 50% more till for a day.'}")
rep("*(isOpen(i)?1.2:1);","*(isOpen(i)?1.2:1)*(G.charge&&G.charge[i]>Date.now()?1.5:1);")
rep("if(it&&it.crow){delete it.crow;sel=-1;lastAct=G.act=Date.now();sfx('crow');buzz('light');rise('Shoo!',document.querySelector('.cell[data-i=\"'+idx+'\"]'));",
    "if(it&&it.crow){delete it.crow;sel=-1;lastAct=G.act=Date.now();sfx('crow');buzz('light');{const f=2+Math.floor(G.lvl/4);G.coins+=f;festTickets(2);rise('Shoo! A feather: +'+f+' coins',document.querySelector('.cell[data-i=\"'+idx+'\"]'))}")
rep("if(it.fire<=0){delete it.fire;note='Fire out. You saved the '+nameOf(it).toLowerCase()+'.';",
    "if(it.fire<=0){delete it.fire;{const r=5+G.lvl;G.coins+=r;festTickets(3);note='Fire out. You saved the '+nameOf(it).toLowerCase()+(G.done[11]===2?', and the Fire Hall crew chipped in '+r+' coins.':'. +'+r+' coins for quick hands.')}")
rep("storms:'Get ready in time, or risk parts blowing away and a damaged building.'","storms:'Batten down in time and the storm leaves salvage parts behind. Leave the yard open and parts may blow away.'")
rep("fires:'Put out fires before they burn parts and spread.'","fires:'Put out fires fast for a reward from the Fire Hall crew, before they burn parts and spread.'")
rep("rods:'Lightning rods keep buildings safe from storms.'","rods:'Lightning rods keep buildings safe, and a caught bolt charges the building: 50% more till for a day.'")
save()
