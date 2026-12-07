exec(open('tools/patches/lib.py').read())
# ---- R17: accessibility options: larger text, and line symbols so lines are told apart without colour ----
rep('<button class="btn alt" id="music"><img class="ui" src="art/ui-sound.png" alt=""><span id="musicT"></span></button>',
    '<button class="btn alt" id="music"><img class="ui" src="art/ui-sound.png" alt=""><span id="musicT"></span></button>\n    <button class="btn alt" id="bigTxt"><img class="ui" src="art/ui-menu.png" alt=""><span id="bigT"></span></button>\n    <button class="btn alt" id="symBtn"><img class="ui" src="art/ui-star.png" alt=""><span id="symT"></span></button>')
rep("setT('#musicT',G.music===false?'Music is off':'Music is on');",
    "setT('#musicT',G.music===false?'Music is off':'Music is on');setT('#bigT',G.bigText?'Larger text is on':'Larger text is off');setT('#symT',G.sym?'Line symbols are on':'Line symbols are off');document.documentElement.classList.toggle('bigtxt',!!G.bigText);document.documentElement.classList.toggle('sym',!!G.sym);")
rep("$('#music').onclick=","$('#bigTxt').onclick=()=>{G.bigText=!G.bigText;persist();render();fit()};$('#symBtn').onclick=()=>{G.sym=!G.sym;persist();ordSig='';render()};\n$('#music').onclick=")
rep("const keep={muted:G.muted,music:G.music,","const keep={bigText:G.bigText,sym:G.sym,muted:G.muted,music:G.music,")
sym={'tool':'▲','wood':'■','seed':'●','lamp':'★','cloth':'◆','bake':'♥','farm':'✚','river':'≈','post':'✉'}
css="\n/* accessibility options */\n"+"".join("html.sym .c-%s .lv::before,html.sym .need.c-%s .n::before{content:'%s';margin-right:2px;font-size:.9em}"%(k,k,v) for k,v in sym.items())
css+="\nhtml.bigtxt .cell .lv{font-size:12.5px;line-height:17px;padding:0 5px}html.bigtxt #info p{font-size:15px;line-height:1.35}html.bigtxt .order b{font-size:13.5px}html.bigtxt .order small{font-size:12px}html.bigtxt .need .n{font-size:12px}html.bigtxt #shB{font-size:16px}html.bigtxt #shB small,html.bigtxt .hintline{font-size:13.5px}html.bigtxt .sc-box{font-size:17px}html.bigtxt .pill.prog,html.bigtxt .chip{font-size:13px}\n</style>"
rep("</style>",css)
save()
