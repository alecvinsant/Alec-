## 6. User Interface and User Experience

**Layout [H].** It's a single screen with four stacked bands: a HUD (energy, coins, shed, gift, menu; then level, XP bar and Next), the street strip, the order cards, and the 7×6 yard, with a one-line tip bar at the bottom. Everything needed for the core loop is on one screen with no navigation, which suits the genre. The Menu sheet holds the secondary systems (achievements, workshop, festival, Rosa's market, town bank, the Today page, settings and help). The "What's next" sheet (Next button) is the best piece of UX in the build. It ranks the most useful next action and its Go button takes you there, which keeps a 45-system game navigable.

**Information hierarchy [H].** Good early, crowded late. At level 3 the player sees 3 cards and a few parts. By level 17-20 (hand checks) the HUD shows "132/132 +36" energy and "18.2k" coins, and the top bar overflows: the Menu button is clipped by 14 px on a 390-px screen (s17 notes). The street strip gains an event bar that covers building names. The card strip holds 6 cards, of which about 2.5 are visible. The board shows 30-40 parts, many golden. Each piece is individually clear, but together the late screen is busy and important state is easy to miss.

**Off-screen cards [H, A].** At level 21 two cards were ready ("Repair Ferris Wheel · Fix 40" and Abel's "Give") but scrolled out of view to the right. Nothing on the visible screen (no glow, count or arrow) said anything was waiting. My automated player got stuck on exactly this, which is how I found it. A human would lose rewards and till income (repaired buildings pay into the till) without knowing.

**Touch targets [H, measured].** At 375×667 board cells are 41 px, below Apple's 44 pt minimum. Nine visible controls are under 32 px at every phone size: street arrows (19×20), request close (26×26), the energy "+", the info "i" and others. The core drag-and-merge is forgiving. In about 900 hand merges I misdropped perhaps 1-2%, mostly at 375 width.

**Common-task cost [H].** Building a stage takes 1 tap once the parts are ready. Collecting the till takes 1 tap. Selling or storing a part takes 2 taps (select, then Sell · N or Store). Clearing a full board is the expensive one: you sell parts one at a time (2 taps each). The bot sold 142 parts at level 19 alone. "Tidy" only rearranges. There's no multi-select or "sell all golden duplicates under level N".

**Consistency and terminology [H].**
- Reward-labelled buttons ("40 coins" on achievements, "Fix 40" on repairs) mean the verb is missing. That's clear once learned but costs first-time discoverability.
- Weekly "Harvest Fair" vs seasonal "Harvest Supper" are two systems with near-identical names.
- "Lucky hour" lasts 3 minutes.
- The What's-next Go button once opened the festival instead of the achievements it named.

**Accessibility settings [H].** Settings has toggles for Music, Sound effects, Vibration, Larger text and Line symbols (a shape per part line, so colour isn't the only cue). There is no in-game reduced-motion toggle, but [S] the CSS honours the OS "Reduce motion" preference for several animations. Larger text and Line symbols both worked in my test (a11y-*.png). Cells carry aria-labels with the part name and level, which is a good base for VoiceOver, though I couldn't test with a real screen reader (untested).

**One-handed use [H].** At 390×844 and 430×932 the board sits in the lower 55% of the screen and is reachable with a thumb. The HUD (gift, menu, Next) is at the very top and is not. This is acceptable because those are occasional actions.

**Screen sizes [H].**
| Size | Result |
|---|---|
| 375×667 | Everything fits, but it's tight. Cells are 41 px and the street strip shrinks. Usable. |
| 390×844 | The reference layout. Best balance. |
| 430×932 | Good. In town view the street-name pill overlaps the building label. |
| iPad 820×1180 | The intro dialogue overlaps the tutorial coach bar, so there are two "Skip" buttons and clipped text (ipad820-dialog-crop.png). |
| iPad 1024×1366 | A letterboxed phone column with small text and large empty margins. Playable, but not an iPad layout. |

**Responsiveness [H, measured].** Very good. With 4× CPU throttling, cold load took 656 ms, taps took 44-81 ms to respond, a merge took 87 ms, the longest task was 142 ms, and the JS heap was 2.5 MB (perf-L10-4xcpu.json). No hitching during the 5 days of automated play and no page errors.

**Verdict.** The interface is clean, friendly and responsive, and its guidance (cards, gold borders, What's next) is better than average for the genre. It doesn't scale to its own late game. Card overflow, top-bar overflow, board management by single sells and small secondary targets make levels 17+ feel cluttered and fiddly. Fixing those four things would lift it to a genre-standard UI.
