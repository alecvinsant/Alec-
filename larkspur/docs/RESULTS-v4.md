# Results: the fixes from reassessment v4

*20 December 2026. These are the changes the owner chose from the v4 report's top-10 list (items 4 and 6–10), plus removing the crossword, which replaced item 5. Items 1–3 (release settings, the device test and safe cloud saves) were not part of this round and are still open.*

Screenshots are in `docs/evidence/v4-fixes/`. Short music samples (45 s each, music only, rendered through the game's own audio chain) are in `docs/evidence/v4-fixes/music/`.

## What changed

| # | Report item | What was done | Check |
|---|---|---|---|
| — | Remove the crossword | The daily and weekly crosswords are gone: their code, their Town Board row, their styles and their test. An old save that holds crossword progress still loads, and that data is dropped. The store listing no longer mentions crosswords and gains a line about Biscuit. | `p5-rewards`, `p6-polish`: no crossword functions, no crossword data in the save, the word "crossword" appears nowhere on the page |
| 4 | Something to see from level 35 to 57 | The finished civic projects are now drawn at a size that reads on a phone: tall gas lamps with a glow and flower beds on Front Street; arcs of bulbs across the whole of Fairground Row (before, they appeared only over buildings that were not yet fully spruced, so a finished street showed nothing); blossoming apple trees on Orchard Lane; pennants with bunting on Harbor Row; a larger statue on a plinth and a bigger banner on Summit Road. The town view now opens with a view of the County Line: all eight county towns on the hills above the street, flags on the linked ones, joined by the railway. | `06-civic-projects-on-streets.jpg`, `07-town-view-county-vista.jpg`; `p6-polish` checks each street draws its project and the view is there |
| 6 | Give Biscuit a real place | Biscuit, the dog on the icon, is now in the story and on screen. He appears in the opening scene ("That's Biscuit. He's decided you're staying…"). After the tutorial he sits at the corner of the street with a dot when he has something for you. Tap him once a day and he fetches something useful: his first fetch, and most later ones, is a part one level below what an open order needs; otherwise a pouch of coins or a little energy. He jumps for joy when you finish a building. Tapping the dog walking in the street does the same. | `01-biscuit-intro.jpg`, `02-biscuit-by-the-street.jpg`; `p6-polish` checks the intro line, that he is hidden during the tutorial, and that his first fetch is a part for an order |
| 7 | A calmer first day | Five smaller unlocks (festival tickets, seasons, the bank, events and salvage) now arrive in the short level-up banner with a line of explanation, not as a full card. **Unlock cards before level 14: 11 before, 7 now.** The line under the yard shows one tip a session (no longer a new one every few minutes); a new session starts after 20 minutes away. A crate's level line shows on the first tap of that crate in a session, not on every tap. Level-up text is shorter. The wheel comes with a free first spin. | `03-level8-banner-not-card.jpg`; `p6-polish` checks that level 8 is a banner and the tip stays put |
| 8 | Small fixes | **Text:** "1 coin" (not "1 coins") everywhere, including sheets; reveal rates rounded ("earns 7 coins an hour"); the achievements row counts tiers reached and says how many rewards are waiting. **Seam:** Silver Lake's painting now fades into the sky in the town view (the street strip is unchanged). **Name clash:** the county town "Silver Lake" is now **Ashford**; saves move across. **One-tap collecting:** on the Town Board, the daily gift, the till, every ready achievement and everything ready on This week are collected straight from the row's button, and the board stays open with a summary of what you got. Rows with nothing ready still open their page. | `04-town-board-one-tap.jpg`, `05-silver-lake-no-seam.jpg`; `p6-polish` checks all of these |
| 9 | Draw the county towns | Each of the eight county towns has its own drawing: its own sky and ground, a landmark that fits its name (the mill at Millbrook, the falls at Cedar Falls, pines, a bridge, a silo, a mine head, a creek, a church spire) and five buildings that go from ruin to scaffolding to restored as you deliver. The same drawings, smaller, make up the County Line view in the town view. | `08-county-towns-drawn.jpg` |
| 10 | Warmer music, with volume sliders | The music has new instruments: a fiddle with a slow vibrato leads the town theme, over an upright bass and soft electric-piano chords. The evening waltz starts on electric piano, and the morning flute breathes and has vibrato. All music goes through a warm stage (a little more body below 200 Hz, the top rolled off above 4.2 kHz). The fairground march keeps its steam organ. The town's own sounds have their own channel. **Settings now has three sliders: Music, Effects and Town sounds.** They are saved, and a slider at zero stops that sound from being made at all. The Music and Sound switches still work. | `09-volume-sliders.jpg`; samples in `music/`; `p6-polish` checks the sliders, the save and that a bad value in a save is corrected |

## Loudness

Measured with `tools/measure-loudness.js` (60 s, EBU R128). The new instruments hold their notes where the old ones faded at once, so each tune's level was trimmed to keep the mix where it was.

| Song | Music only, before | Music only, after | With effects, after |
|---|---|---|---|
| Town theme (day) | −17.4 LUFS | −17.1 LUFS | −15.5 LUFS, peak −2.3 dBFS |
| Evening waltz | −17.2 LUFS | −17.1 LUFS | −15.6 LUFS, peak −1.7 dBFS |
| Morning song | −16.8 LUFS | −16.9 LUFS | — |
| Fairground march | −19.8 LUFS | −19.2 LUFS | — |

I measured the music but have not listened to it. Please listen to the four samples in `music/` on a phone speaker and headphones before release.

## Tests

- All 15 test suites pass (`tools/tests/*.test.js`). `p3-daily-crossword` was removed with the crossword; the new `p6-polish` covers this round.
- Frame times during rapid taps on a level 57 save at 4× CPU slowdown (`tools/perf-taps.js`, 3 runs): median 16.7 ms, 95th percentile 16.8 ms, no lite-mode switch. The same as before this round.
- `tools/check-release.js` reports the same open items as before, all on the owner's side: payment and ad keys, `npm run sync` to copy the game into the iOS and Android projects, and choosing a signing team.

## Still open

- **Items 1–3 of the v4 list:** release settings (payment key, ad ids, signing), a test on real phones (`docs/DEVICE-TEST-CHECKLIST.md`), and safe cloud saves on a new phone.
- **Recorded music.** The report's first choice was two or three recorded tracks (fiddle, piano, harmonica). These synthesized instruments are a step in that direction, not a replacement. If you license tracks, the volume sliders and the music channel are ready for them.
- **Run `npm run sync`** after pulling these changes, so the iOS and Android projects get the new game file.

## Added after reassessment v5: safe saves (launch item 3)

*21 December 2026.* Before this change, a save the game could not read was silently replaced by a new game at level 1, with no copy kept. Now:

- **A second copy.** Each launch with a good save copies it to `larkspur-save-prev`, and the copy is refreshed after every 10 minutes of play, but only with a save that reads back correctly. A new game refreshes it at once, so a later problem cannot bring back a town the player chose to abandon.
- **Nothing unreadable is overwritten.** A save that cannot be read (broken JSON, or data this version cannot use) is moved to `larkspur-save-bad-<time>` before anything can write over it. The newest three are kept.
- **The best copy opens.** The game opens the earlier copy, or a kept save that this version can read after all (for example after an update fixes the problem), whichever is newer. In the store app, the app's own copy of the save is still read at launch and wins if it is newer and readable.
- **The player is told.** A "Your save" card says what happened: "Your last save could not be read, so the game opened the copy saved 8 minutes ago. Anything you did after that is not in it.", or that the town was recovered, or, if nothing could be read, that a new town has started and the old save is kept. It comes before the daily gift. No card appears when the app's own copy was newer and opened cleanly.
- **Storage full.** If the save cannot be written because storage is full, the game clears its local event log and tries again.

**Tests:** new suite `tools/tests/p7-safe-saves.test.js` covers nine cases:
- a copy kept at launch;
- broken JSON;
- data in the wrong shape;
- no readable copy at all;
- recovery of a kept save;
- the 10-minute refresh and the new-game refresh;
- the three-copy limit;
- a newer app copy;
- an unreadable app copy.

All 16 suites pass. `docs/DEVICE-TEST-CHECKLIST.md` has a new row to try this on a phone.

## Final bug sweep before launch

*21 December 2026.* A last check of the whole game for bugs, crashes and slowdowns.

- **Code checks.** The game script parses cleanly. A lint pass found no real errors, only a few unused leftovers that do no harm. All 51 pictures and sounds the game refers to exist.
- **Random play.** An automated player made 6,000 random moves over four runs, two from a new town and two from a level 57 town. The moves were taps, drags, menu buttons, the clock jumping ahead by up to a day, reloads, the app going to the background and different screen sizes. After every ten moves it checked for errors, numbers that had gone wrong (negative coins, energy over the limit, broken board pieces), placeholder text and missing pictures. It found no problems.
- **Long sessions.** 800 rounds of menus, screen changes and taps. Memory levelled off at about 3.8 MB and the number of page elements and listeners stayed steady, so nothing builds up over a long session.
- **Speed.** Rapid tapping holds 60 frames a second at the median.
- **One safety fix.** The Town Board's one-tap Collect now stops if a claim changes nothing, so a refused claim can never repeat. No case was found where this happened; this only rules it out.
- **Two tests brought up to date.** The Town Board test still expected a ready till to open its page, but since one-tap collect it collects in place. The test now checks both: a ready till collects, an empty till opens. Another test sometimes failed when a level-up card appeared during a step that sets the level directly; it now clears the card first. Neither was a bug in the game.
- **Web test shop.** Copies run from this computer (or with `?testshop`) have a test shop that gives purchases for free. It is off in a hosted web copy, and the store apps only sell through the real store.

All 16 suites pass. Before uploading, the release checker still lists the owner's steps: the purchase and ad account ids, `npm run sync`, and choosing a signing team.
