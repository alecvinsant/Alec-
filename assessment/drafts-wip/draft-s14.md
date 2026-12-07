## 14. Recommended Improvements and New Features

Ranked by expected impact. 15 items. Complexity: S = days, M = 1-3 weeks, L = a month or more, for a small team familiar with the code.

### 1. Give the town a second act after the last restoration
- **Problem [A, H]:** all 48 buildings are restored by about level 28 (day 14 of my run). From there the cards are county orders, requests and trains for coins and XP. The Evening Express adds a car every 3 levels, but the street, the emotional payoff, never changes again. That's the clearest abandonment point in the game.
- **Solution:** a post-restoration "Larkspur grows" layer that keeps the street as the payoff. For example, each finished street gets a second chapter: winter repairs after a storm (reusing the ruin art as a damaged state); a festival build-out (stalls, lights, a bandstand) whose art changes the street; or a new Silver Lake-style branch line every few levels, with the Evening Express as the vehicle that "opens" each. Gate the express cars on delivering parts, not on level.
- **Player experience:** the "grey to colour" moment continues past day 14.
- **Integration:** the reveal, the street scenes, the express, county orders (they become "build materials for the branch line") and the storm system already exist.
- **Expected impact:** this is the main lever on month-1 retention (prediction).
- **Complexity:** L (new art per chapter is the cost).
- **Risks:** content treadmill cost. Mitigate by reusing building art with state variants.
- **Measure:** retention past day 14 and day 30, sessions per day from levels 28-40.

### 2. Fix board congestion with one bulk action and an auto-store rule
- **Problem [A, H]:** the yard fills from about level 15. The bot sold 172 parts by level 20 (142 at level 19 alone). Hand checks at 17, 20 and 30 found 0-3 free cells. Selling is 2 taps per part. "Tidy" only rearranges. The shed exists but nothing points to it.
- **Solution:**
  - (a) A "Clear clutter" button when the yard is full or nearly full. It previews and then sells, in one tap, every part no current card, train or stall can use below the highest needed level, keeping golden ones optional.
  - (b) Auto-rack crates no card needs (the game already computes this: "Rack the 3 crates no order needs").
  - (c) When the yard is full, the tip line offers the shed and Clear clutter, not Tidy.
- **Player experience:** removes the biggest chore of the mid-game.
- **Integration:** reuses the shed logic and the "nothing left to build needs one" text.
- **Impact:** high on session satisfaction.
- **Complexity:** S-M.
- **Risks:** players selling things they wanted. Mitigate with the preview and a one-step undo.
- **Measure:** sells per session, % of sessions starting with fewer than 5 free cells, session length.

### 3. Protect needed parts and make luck never hurt
- **Problem [H]:**
  - Exact-level cards plus free merging let players destroy the pair a card needs, with no undo.
  - Lucky merges (+2 levels) can skip the level a card needs (wood 5+5 gave wood 7 when wood 6 was needed).
- **Solution:** any one of:
  - (a) A part that exactly matches an open card shows a small lock; merging it asks once ("Abel needs this. Merge anyway?"), with "don't ask again".
  - (b) A lucky merge never exceeds the highest level any open card needs in that line.
  - (c) A one-step undo for the last merge.
- **Player experience:** removes the two "the game cheated me" moments I hit in the first hour.
- **Complexity:** S.
- **Risks:** fewer "accidental" energy sinks, so a slight energy-sales impact.
- **Measure:** rate of a merge that destroys a needed part (log it), early-session churn.

### 4. Make restorations a bigger in-street moment, and let players choose a style
- **Problem [H]:** the restore reveal is a full-screen card. The street, the game's best asset, gets about 230 px and no construction animation. Players make no choices about their town.
- **Solution:**
  - Play the restore in the street: scaffolding drops, dust, a colour sweep, a townsperson walks out. Reuse the reveal art.
  - For the final stage of each building, offer 2-3 paint, awning or sign variants (palette swaps of the existing art).
- **Player experience:** ownership ("my Larkspur") and a stronger payoff.
- **Integration:** decorations and golden buildings could merge into this choice system (it replaces systems, not adds).
- **Impact:** high for attachment and for store video and screenshots.
- **Complexity:** M (palette swaps are cheap; animation is moderate).
- **Risks:** art pipeline cost per variant.
- **Measure:** share of players changing styles, day-7 retention, store conversion (video A/B).

### 5. Surface ready cards that are off-screen; sort ready cards first
- **Problem [H, A]:** at level 21 the repair (till income) and a request were ready but scrolled out of view, with no indicator. My automated player stalled on it for four sessions. A player would just lose income.
- **Solution:** ready cards move to the front, and an edge badge or glow shows "2 ready" when any are off-screen.
- **Complexity:** S.
- **Risk:** none notable.
- **Measure:** time from card-ready to claim.

### 6. Rebalance coins and give them a meaningful late sink
- **Problem [A]:** coins pile up from level 10 to 20 (33k at level 20) while sinks cost hundreds. The master workshop (2k-10k upgrades) and the Express absorb them later. Coin rewards in festivals and seasonal stalls (53-113 coins) are meaningless from about level 15.
- **Solution:** scale festival, achievement and stall coin rewards by level or replace them with energy or parts. Make building upgrades level-scaled. Tie item 4's style choices to coins.
- **Complexity:** S (tuning).
- **Risk:** players who saved coins feel nerfed; apply going forward.
- **Measure:** coin balance distribution by level, coins spent per day.

### 7. Scale the weekly festival to the player's level
- **Problem [H]:** at level 20 the track was 6,002 tickets against a 2,000 final prize. Everything was claimed midweek.
- **Solution:** scale ticket thresholds by level band, or add the "grand festival" extra prizes (currently level 42) earlier as repeatable tiers.
- **Complexity:** S.
- **Measure:** day of week the final prize is reached (target: day 5-6 for a daily player).

### 8. Show the title screen on cold start, and fix the iPad and HUD layouts
- **Problem [H, S]:**
  - The branded title (which the preview video opens on) is never shown.
  - At 820×1180 the tutorial coach overlaps the dialogue.
  - At 1024 width it's a letterboxed phone column.
  - The top bar clips the Menu button from about level 17.
- **Solution:**
  - Title on cold start, skippable after day 1.
  - Anchor the coach to the board.
  - Give the iPad layout a side panel for cards and the street.
  - Compact HUD numbers (energy backup as a badge).
- **Complexity:** S for the title and HUD, M for iPad.
- **Measure:** no clipped elements at the four tested sizes. iPad session length.

### 9. Merge overlapping reward ladders
- **Problem [S, H]:** daily tasks, weekly challenges, festival tickets, achievements and the What's-next list all reward the same actions. Building upgrades, decorations, vehicles, string lights and golden buildings all add till income. About 45 systems arrive at about 1 per level, from level 3 to level 50.
- **Solution:** fold daily tasks and weekly challenges into the festival track (tasks give tickets). Fold vehicles, string lights and golden buildings into item 4's style choices. Unlock the rest in fewer, bigger moments.
- **Impact:** less menu fatigue, clearer goals.
- **Complexity:** M.
- **Risks:** losing the "something new every level" feeling. Replace it with item 1's content beats.
- **Measure:** menu opens per session, feature-usage rates.

### 10. Let characters drive goals that change play
- **Problem [H]:** about 3,400 words of good dialogue, but requests are the same mechanic as trains, and hearts and stories don't change what you do.
- **Solution:**
  - At heart milestones, a townsperson gives something unique to the board: Gus's bin upgrades; Rosa's stall sells a rare line; Hattie's story unlocks the Express route.
  - Show a one-line reason on each building card ("Rosa wants the bakery open by the fair").
- **Complexity:** M (mostly writing and small mechanics).
- **Measure:** request completion rate, dialogue skip rate.

### 11. Seasonal fairs: one new mechanic each, not just a reskin
- **Problem [H]:** Blossom, Regatta, Harvest and Winter Lights share the same template (3 stall orders, the same ribbon thresholds, one exclusive decoration).
- **Solution:** keep the template and add one twist per season. For example:
  - Regatta: a timed "race" order chain.
  - Harvest: a shared town table that fills over the 3 weeks.
  - Winter: light-up streets that change the night scene.
  - Blossom: plant a garden on a finished street.
- **Complexity:** M per season.
- **Measure:** seasonal participation and completion rates.

### 12. Larger touch targets and a "left/right-hand" option
- **Problem [H]:** cells are 41 px at 375 width. 9 controls are under 32 px (street arrows 19×20, request close 26×26).
- **Solution:** a minimum 44 pt hit area (padding, not bigger art). Move occasional HUD actions into a bottom bar option.
- **Complexity:** S.
- **Measure:** mis-tap rate (taps landing between targets).

### 13. A store-page first 3 seconds that shows the core verb
- **Problem [M]:** the preview video opens on the unseen title screen, then about 10 s of a nearly static yard. The core merge is barely visible. Several screenshots show dense, hard-to-read boards.
- **Solution:** open on a close-up merge chain ending in a grey-to-colour restore. Use cleaner, less crowded boards in screenshots. Replace slides 7 and 10 with the street at night and a seasonal fair.
- **Complexity:** S.
- **Measure:** product-page conversion (App Store Connect / Play Console experiments).

### 14. Make Gold rush help instead of clutter
- **Problem [A, H]:** Gold rush floods the yard with golden level 1-3 parts (15 golden parts on the board at level 17).
- **Solution:** golden parts from Gold rush spawn at the crate's best level, or Gold rush raises the sell value of existing golden parts instead of adding more.
- **Complexity:** S.
- **Measure:** free cells after Gold rush.

### 15. Finish the release configuration and test native features on devices
- **Problem [S]:** placeholder RevenueCat keys, Google sample AdMob units, no Sentry DSN. Web "test purchase" grants items. IAP, ads, iCloud/Android backup, notifications, haptics and VoiceOver/TalkBack are untested.
- **Solution:** fill in the keys, gate test purchases on a dev flag, and run a device test pass (purchase, restore purchases, ads, backup restore, notification opt-in, VoiceOver walkthrough of the tutorial).
- **Complexity:** S-M.
- **Measure:** a passing device checklist.
