# R8: a story thread for the second half of the game. "The agent's report": the railway board asks the agent who was
# sent to close Larkspur for a report, and the whole town helps write it. One beat every three levels from 34 to 61,
# ending with the board's reply. Existing characters and portraits only.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'www/index.html'
s = open(p).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a))
    s = s.replace(a, b)

rep(" b39:[['cornelius',",
""" rp34:[['hattie',"Something came on the morning mail, addressed to you, care of the station."],['hattie',"The railway board wants the agent's report on Larkspur Junction. Due by the end of the year."],['gus',"Report? Tell 'em we're busy."]],
 rp37:[['abel',"I gather you have a report to write. I have opinions about reports."],['abel',"Start with the facts. Forty buildings. Then the people. Then, if you must, the numbers."]],
 rp40:[['rosa',"I went through the old store ledgers for you. Takings in the last year before we closed: almost nothing."],['rosa',"Takings this month: don't faint. Put that in your report.",'happy']],
 rp43:[['pearl',"The board's man came through on the five-fifteen. Ate two slices of pie and asked how many people live here."],['pearl',"I told him to count the plates.",'happy']],
 rp46:[['ida',"Your report. Put the river in it. The railway forgets the river was here first."],['ida',"And tell them the landing paid its way this year. Don't make a fuss of it."]],
 rp49:[['cornelius',"I've drafted a few small paragraphs for your report. Forty pages. Mostly about me.",'happy'],['hattie',"Cornelius."],['cornelius',"Thirty pages, then."]],
 rp52:[['hattie',"I found it in the depot safe. The order you were sent here with. 'Close Larkspur Junction. Remove the signal. Sell the land.'"],['hattie',"I've kept it all this time. I thought you should be the one to decide what to do with it."]],
 rp55:[['otis',"Kid, a report needs a finale! I'll lend you the band.",'happy'],['abel',"A report needs a conclusion, Otis, not a brass section."],['otis',"Same thing, if you do it right.",'happy']],
 rp58:[['tomas',"I read your report. Abel lent it to me. Don't be cross with him."],['tomas',"You wrote about my trees. Nobody ever wrote about my trees.",'happy']],
 rp61:[['hattie',"The board's reply came in on the evening run.",'surprised'],['hattie',"'Larkspur Junction is to remain open. Its agent is to remain with it.'",'happy'],['gus',"Well. Guess you're one of us now, desk type.",'happy']],
 b39:[['cornelius',""")

rep("function play(key){",
"""/* the agent's report: one beat when the player has reached its level, nothing else is on screen, and the last beat was a while ago */
const RP_LV=Object.keys(SCENES).filter(k=>/^rp\\d+$/.test(k)).map(k=>+k.slice(2)).sort((a,b)=>a-b);
function storyTick(){if(!G||G.tut<9||drag||uiBusy()||lvPend||Date.now()-lastAct<1500||Date.now()-(G.rpT||0)<600000)return;
  const lv=RP_LV.find(l=>l<=G.lvl&&!G.told['rp'+l]);if(lv===undefined)return;G.rpT=Date.now();play('rp'+lv)}
function play(key){""")
rep("  if(lvPend)showLevel();if(!drag)tillTick();", "  if(lvPend)showLevel();if(!drag)tillTick();storyTick();")
open(p, 'w').write(s)
print('ok')
