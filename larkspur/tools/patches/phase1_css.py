exec(open('tools/patches/lib.py').read())
css = """
/* touch targets (R3): every control answers to at least 44 x 44 px; the visuals stay small where space is tight */
.bar .pill{height:38px}
.bar>.pill,.bar>button{position:relative}
.bar>.pill::before,.bar>button::before{content:'';position:absolute;inset:-4px -2px}
.bar .pill.ib{min-width:41px}
.lvrow{min-height:32px}
.lvb{width:34px;height:34px}
#lvBtn::before{inset:-6px -6px}
#nextBtn,#taskBtn,#festBtn,#conBtn{height:30px}
#nextBtn::before{content:'';position:absolute;inset:-8px -3px}
#stPrev::before,#stNext::before{inset:-12px -12px}
#prog::before{inset:-12px -4px}
#tvBtn{position:relative}#tvBtn::before{content:'';position:absolute;inset:-8px}
.order .btn{position:relative;min-height:30px}
.order .btn::before{content:'';position:absolute;inset:-7px -6px -10px}
.who .x{width:26px;height:26px;line-height:22px}.who .x::before{inset:-10px}
@media(max-height:720px){.bar .pill{height:36px}.bar>.pill::before,.bar>button::before{inset:-5px -2px}.lvrow{min-height:30px}.lvb{width:32px;height:32px}.order .btn{min-height:28px}}
@media(max-width:380px){.bar .pill.ib{min-width:40px;padding:0 4px}.bar{gap:2px}}
</style>"""
rep("</style>", css + "", 1) if s.count("</style>")==1 else None
save()
