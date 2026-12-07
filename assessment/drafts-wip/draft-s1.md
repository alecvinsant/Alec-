## 1. Complete Independent Playthrough

**Method (section 0 compliance).**
- I evaluated only `www/` (served locally, opened in Chromium at a 390×844 phone viewport with touch emulation).
- I didn't open `docs/` or `tools/`, any earlier assessment, or the repository's own test scripts.
- I didn't modify the game.
- Time was simulated by installing a controllable clock in the page (Playwright `clock`). The game reads normal `Date` and timers, exactly as on a device whose clock moves forward. The game's internal clock rate, save and resources were never touched.

| Phase | Levels | How | Device dates |
|---|---|---|---|
| Opening | 1-10 | **Hand**: every tap and drag mine, 4 sessions plus a morning session over 2 days, with real breaks between them | Mon 7 Dec 09:00 → Tue 8 Dec 07:35, 2026 |
| Automated | 10-[56+] | **Automated player** I wrote (source in `evidence/autoplayer/`). Taps and drags only, 4 sessions a day at about 07:30, 12:30, 18:00 and 21:30 (±20 min, 12% chance of a skipped session), sleep overnight, energy refilling on the clock | Tue 8 Dec 2026 → [end] |
| Spot-checks | 17, 20, 21, 30, 33, 40, [50+] | **Hand**, on the automated save, as a normal session | at the matching dates |
| Seasons | 20-21 | Automated day + **hand** stall check, on copies of the level 20 save with the device date moved | 24-26 Mar, 24-25 Jun, 25-26 Sep 2027 |

**The playthrough as I experienced it.**
- **Day 1, morning (levels 1-5, hand).** The game opens straight into Hattie Bell's line, "So you're the agent they sent to close us down", over a grey, ruined street. Three coached steps later I'd built the Water Tower's first stage, and at about minute 3 it turned to full colour with a reveal and Gus's line about seeing steam from the county road. That's a fast, confident opening. The first trains and requests followed. Energy ran out at level 5 after about 380 taps, with an honest "full in 3 h 36 min" timer.
- **Day 1, afternoon and evening (levels 6-8, hand).** The first wall: the Clock Tower and Grand Station each wanted two level 7 parts. I made the two mistakes the game doesn't teach. I merged a needed pair into the next level, and a lucky +2 merge skipped the wood 6 I needed. Front Street was finished at about 18:10 with bunting and a letter from Hattie. Fairground Row opened with easy needs, and the relief was palpable. The weekly festival appeared at level 8, coins started piling up, and the yard started filling with off-spec parts.
- **Day 2 morning (levels 9-10, hand).** The till (capped overnight), the daily gift, the wheel, three daily tasks and achievements with reward-labelled buttons I'd overlooked. Level 10 at 07:35.
- **Days 2-7 (levels 10-20, automated plus hand checks).** About one level per half day, with a new system nearly every level, and a new street every 2-3 days (Orchard Lane, Harbor Row, Summit Road). The automated player exposed the mid-game's real problem: board congestion. By level 17 the yard was full of crates and golden low-level parts. The shed fixes it, but nothing on screen points to it. My level 17 hand check also found the HUD overflowing. At level 20 (Sunday evening) the weekly festival was already over-complete (6,002 of 2,000 tickets). I tested the weekly reset by moving the clock to Monday 00:05: everything reset correctly, with a new festival and a new town notice.
- **Days 7-14 (levels 20-30).**
  - Summit Road's last buildings made level 24 the slowest level (1.8 days).
  - Winter Lights began on 18 Dec, on schedule.
  - Silver Lake, the sixth and last street, opened at level 25. By about level 28 (day 14) every one of the 48 buildings was restored.
  - My level 30 hand check felt the change at once: nothing left to rebuild, and the street a row of coin bubbles and upgrade arrows.
- **Days 14-28 (levels 30-40).**
  - County orders, requests, trains and the Evening Express (one car every 3 levels, bought with level 7-8 parts and 4k-14k coins).
  - My bot fell into a level 8 merging trap at level 33 (fixed in the bot; the game-side lesson is recorded).
  - At level 40 I built a Sleeping car stage for 13,300 coins and got a one-line message. It was the flattest payoff in the game, for its main late-game goal.
- **Days 28-[…] (levels 40-[56+]).** [to be completed]

**How my engagement changed.**
- High for the first day.
- Steady through the street restorations (days 2-14), dented by board chores.
- Clearly lower once the town was complete (day 14 onward).
- [Final phase: to be completed.]

The game became more repetitive and less rewarding as it went on. It never became harder in a frustrating way, except at levels 6-7 and 24.
