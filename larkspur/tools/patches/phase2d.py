exec(open('tools/patches/lib.py').read())
# ---- R5: coins matter again. Building stages cost more on later streets; upgrades are a real, visible sink;
#      Rosa's special orders track the player's level so they are a choice, not a bypass ----
rep("const bCost=(bi,k)=>{const st=BLD[bi].st[k===undefined?G.done[bi]:k];return st?Math.max(10,Math.round(st.reduce((a,r)=>a+2*r[1]*r[1],0)/5)*5):0}; /* coins to build a stage */",
    "const STREET_COST=[1,1.8,2.8,4,5.5]; /* later streets cost more to build, so the till and freight pay for something that matters */\nconst bCost=(bi,k)=>{const st=BLD[bi].st[k===undefined?G.done[bi]:k];return st?Math.max(10,Math.round(st.reduce((a,r)=>a+2*r[1]*r[1],0)*STREET_COST[Math.floor(bi/8)]/5)*5):0}; /* coins to build a stage */")
rep("const SPRUCE=[{n:'Flower beds',k:30,","const SPRUCE=[{n:'Flower beds',k:45,")
rep("{n:'Street lamp',k:80,","{n:'Street lamp',k:120,")
rep("{n:'Heritage plaque',k:180,","{n:'Heritage plaque',k:270,")
rep("{n:'Vehicle',k:300,veh:1},{n:'String lights',k:450,lights:1}","{n:'Vehicle',k:450,veh:1},{n:'String lights',k:675,lights:1}")
rep("const ordCost=l=>2*mktCost(l);","const ordCost=l=>Math.round(2*mktCost(l)*(1+(G?G.lvl:1)/25)/10)*10; /* special orders follow the player's level */")
save()
