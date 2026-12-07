"""R5 pilot: the branch line to Silver Lake, a sixth street of eight buildings (BLD[40..47]).

Opens once Larkspur's forty buildings stand, the Express engine is built and the player is level 25.
Placeholder art: each Silver Lake building reuses a Larkspur sprite (BR_SRC) with a cool tint, and the
street reuses the Harbor Row backdrop. Replace CODE entries 40..47 and STREETS[5].sc with real art.
Run from the repository root: python3 tools/patches/p2_branch.py
"""
import sys
P = 'www/index.html'
s = open(P).read()


def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d of %r, found %d' % (n, old[:80], c))
    s = s.replace(old, new)


# 1. data: the buildings, right after BLD (so norm() sizes G.done to 48)
rep("];\nconst LINES=['tool',", """];
/* The branch line (R5 pilot). Larkspur is BLD[0..TOWN-1]; Silver Lake is the sixth street. */
const TOWN=40,BR_LV=25,BR_SRC=[1,24,5,26,27,8,33,29]; /* BR_SRC: the Larkspur sprite each one borrows until it has its own art */
BLD.push(
 {n:'Silver Lake Halt',c:'#6f8fa8',st:[[['river',6],['wood',6]],[['post',6],['tool',7]]]},
 {n:'Boat Rental',c:'#2f8f9a',st:[[['river',6],['cloth',6]],[['river',7],['wood',7]]]},
 {n:'Lakeside Inn',c:'#7d6aa8',st:[[['bake',6],['lamp',6]],[['bake',7],['cloth',7],['wood',6]]]},
 {n:'Bait and Tackle',c:'#c9803f',st:[[['river',7],['tool',6]],[['river',7],['farm',7]]]},
 {n:'Bathhouse',c:'#a9cfe0',st:[[['river',7],['wood',7]],[['cloth',7],['lamp',7]]]},
 {n:'Lake Pavilion',c:'#e0b84a',st:[[['cloth',7],['lamp',7]],[['cloth',8],['bake',7]]]},
 {n:'Reading Room',c:'#b5532f',st:[[['post',7],['seed',7]],[['post',8],['lamp',7]]]},
 {n:'Lake Beacon',c:'#c44536',st:[[['lamp',7],['river',7]],[['lamp',8],['river',8]]]});
const LINES=['tool',""")

rep("const STREET_COST=[1,1.35,1.75,2.2,2.7];", "const STREET_COST=[1,1.35,1.75,2.2,2.7,3.1];")

rep("const STREETS=[{n:'Front Street',sc:'front-street'},{n:'Fairground Row',sc:'fairground'},{n:'Orchard Lane',sc:'orchard-lane'},{n:'Harbor Row',sc:'harbor-row'},{n:'Summit Road',sc:'summit-road'}];",
    "const STREETS=[{n:'Front Street',sc:'front-street'},{n:'Fairground Row',sc:'fairground'},{n:'Orchard Lane',sc:'orchard-lane'},{n:'Harbor Row',sc:'harbor-row'},{n:'Summit Road',sc:'summit-road'},{n:'Silver Lake',sc:'harbor-row',br:1}]; /* Silver Lake borrows the harbor backdrop, tinted, until it has its own */")

rep("const streetOpen=k=>k===0||streetDone(k-1);",
    "const townDone=()=>!!G&&G.done.slice(0,TOWN).every(d=>d===2); /* Larkspur itself, without the branch line */\n"
    "const branchOpen=()=>townDone()&&G.lvl>=BR_LV&&expHas(0); /* the Express engine carries you there */\n"
    "const streetOpen=k=>k===0||(STREETS[k]&&STREETS[k].br?branchOpen():streetDone(k-1));")
rep("const curStreet=()=>{for(let k=0;k<NS;k++)if(!streetDone(k))return k;return NS-1};",
    "const curStreet=()=>{for(let k=0;k<NS;k++)if(!streetDone(k)&&streetOpen(k))return k;return townDone()?(branchOpen()?NS-1:NS-2):0};")

# 2. every "the whole town" check means Larkspur's forty
rep("G.done.every(d=>d===2)", "townDone()", 8)
rep("if(BLD.every((_,i)=>isOpen(i)))play('open40')", "if(BLD.slice(0,TOWN).every((_,i)=>isOpen(i)))play('open40')")
rep("all=townDone(),st=streetDone(k);G.rvN", "all=bi<TOWN&&townDone(),st=streetDone(k);G.rvN")
rep("const k=Math.floor(bi/8),all=townDone(),st=streetDone(k);", "const k=Math.floor(bi/8),all=bi<TOWN&&townDone(),st=streetDone(k);")
rep("setH(pg,G.done.filter(d=>d===2).length+' of '+BLD.length+' restored')",
    "setH(pg,branchOpen()&&!streetDone(NS-1)?G.done.slice(TOWN).filter(d=>d===2).length+' of 8 at Silver Lake':G.done.slice(0,TOWN).filter(d=>d===2).length+' of '+TOWN+' restored')")

# 3. building orders: the branch only once it is open
rep("function activeOrders(){const a=[],have=chainsIn(G);for(let i=0;i<BLD.length&&a.length<2;i++){if(G.done[i]>=2)continue;",
    "function activeOrders(){const a=[],have=chainsIn(G);for(let i=0;i<BLD.length&&a.length<2;i++){if(i>=TOWN&&(!branchOpen()||a.length))break;if(G.done[i]>=2)continue; /* Silver Lake is a county town: one of its buildings at a time, in the county order's place */")
rep("if(G.done[bi]===2&&streetDone(k)&&k+1<NS){view=k+1;note+=' '+STREETS[k+1].n+' is open.'}",
    "if(G.done[bi]===2&&streetDone(k)&&k+1<NS&&streetOpen(k+1)){view=k+1;note+=' '+STREETS[k+1].n+' is open.'}")
rep("if(townDone())note='The whole town is open again: all forty buildings stand.",
    "if(bi<TOWN&&townDone())note='The whole town is open again: all forty buildings stand.")
rep("if(i%8===7&&i<BLD.length-1)bits.push(STREETS[Math.floor(i/8)+1].n+' opens after this street');if(i===BLD.length-1)bits.push('the evening express returns');",
    "if(i%8===7&&i<TOWN-1)bits.push(STREETS[Math.floor(i/8)+1].n+' opens after this street');if(i===TOWN-1)bits.push('the evening express returns');if(i===BLD.length-1)bits.push('the branch line is open all the way');")

# 4. street arrows and the town view
rep("$('#stNext').title=view+1<NS&&!nx?'Opens when '+STREETS[view].n+' is finished':'';",
    "$('#stNext').title=view+1<NS&&!nx?(STREETS[view+1].br?'The branch line to Silver Lake opens at level '+BR_LV+', once the Express engine is built':'Opens when '+STREETS[view].n+' is finished'):'';")
rep("$('#tvT').textContent='Larkspur Junction';", "$('#tvT').textContent=STREETS[k].br?'Silver Lake':'Larkspur Junction';")
rep("let h=artB?'<image href=\"art/scene-'+STREETS[view].sc+'.png\" x=\"0\" y=\"0\" width=\"800\" height=\"190\" preserveAspectRatio=\"none\"/>':SCENE;",
    "let h=artB?'<image'+(STREETS[view].br?' class=\"brsc\"':'')+' href=\"art/scene-'+STREETS[view].sc+'.png\" x=\"0\" y=\"0\" width=\"800\" height=\"190\" preserveAspectRatio=\"none\"/>':SCENE;")
rep("let h='<image class=\"bimg'+(st===2&&G.gild&&G.gild[i]?' gild':'')",
    "let h='<image class=\"bimg'+(i>=TOWN?' br':'')+(st===2&&G.gild&&G.gild[i]?' gild':'')")

# 5. per-building tables: borrow from the source building, own names and lines
rep("let artB=false;",
    "BR_SRC.forEach(j=>{CODE.push(CODE[j]);ROOF.push(ROOF[j]);VEH.push(VEH[j])});\n"
    "OPEN_WHO.push('hattie','ida','rosa','ida','pearl','otis','abel','ida');\n"
    "OPEN_LINE.push(\"A halt with a name board and a lamp. The Belle stops at Silver Lake now, Tuesdays and Saturdays.\",\"Twelve rowboats, all sound. Mind the third one, she pulls left.\",\"Clean sheets and a lake view. Half of Larkspur has booked a weekend already.\",\"Worms, flies, line and gossip. The tackle shop sells all four.\",\"Hot baths after a cold swim. The doctor calls it medicinal. I call it lovely.\",\"A band on the water on a summer night. You can hear it from the far shore.\",\"Books, a stove and a window on the lake. Nobody hurries in here.\",\"The beacon's lit. Boats find their way home, and so do trains.\");\n"
    "let artB=false;")

# 6. story: the line opens, and the street is done
rep(" open40:[", """ br0:[['hattie',"The Belle can make the run to Silver Lake now. There's a halt there, and a little lake town that the railway forgot long before it forgot us."],['ida',"My sister's there. She says half the street is boarded up, and the other half is waiting to see if anyone comes."],['hattie',"Then we go. Silver Lake is on your work orders, and the arrow on the street takes you there."]],
 b40:[['ida',"A train stopped at Silver Lake today. My sister cried. She'll deny it.",'happy']],
 st5:[['hattie',"Eight buildings at Silver Lake, every one of them lit. That's two towns the railway can't close now.",'happy'],['ida',"My sister says thank you. She also says the Pavilion band is better than ours. It isn't."]],
 open40:[""")
rep("function storyTick(){if(!G||G.tut<9||drag||uiBusy()||lvPend||Date.now()-lastAct<1500||Date.now()-(G.rpT||0)<600000)return;",
    "function storyTick(){if(!G||G.tut<9||drag||uiBusy()||lvPend||Date.now()-lastAct<1500)return;\n"
    "  if(branchOpen()&&!G.told.br0){funnel('branch');note='The branch line is open: Silver Lake is on your work orders.';play('br0');render();return}\n"
    "  if(Date.now()-(G.rpT||0)<600000)return;")

# 7. CSS: the borrowed art is tinted so Silver Lake reads as its own place
rep("</style>", ".bimg.br{filter:hue-rotate(-20deg) saturate(.78) brightness(1.06)}.brsc{filter:hue-rotate(28deg) saturate(.7) brightness(1.08)}\n</style>")

open(P, 'w').write(s)
print('branch line applied')
