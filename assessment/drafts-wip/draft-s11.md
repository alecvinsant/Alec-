## 11. Apple App Store and Commercial Potential

*Verified findings are marked [H], [A], [S] or [M] (store material reviewed). Everything labelled "prediction" is opinion; no download or revenue figures are invented.*

**Store page [M].**
- **Name and subtitle:** "Larkspur Junction / Merge parts, rebuild a town" is clear and searchable. The name alone doesn't say "game" or "merge", so the subtitle does the work. Good.
- **Icon:** the dog (Biscuit) with the water tower reads cleanly at 40–60 px and is the most distinctive of the three. The station and train alternatives get muddy at small sizes. Keep the dog; A/B the train only if the data asks for it.
- **Screenshots (10 at 1290×2796):** real gameplay with consistent teal frames and short captions. Slide 1 (before/after) is the strongest and correctly placed. Slides 2, 4, 5, 6 and 9 show very dense boards, which reads as "busy" at search-result size. Slide 7 ("Meet the townsfolk") shows a small dialogue box rather than a character. Slide 10 is a menu. Slide 1's caption "Two towns · forty-eight buildings · nine friends" uses "two towns" where the game has one town plus a branch-line lake.
- **Preview video (28 s, 886×1920, H.264/AAC) [M]:** opens on the title art (which players never see; see section 2), then about 10 seconds of a nearly static yard and building reveals. The merge action, the core verb, is barely visible, and there's no tap-to-merge close-up. The first 3 seconds should show a satisfying merge and a building turning from grey to colour.
- **Description:** accurate but feature-list heavy (about 4,000 characters listing 30+ systems). It front-loads the story well, then reads like a changelog. The keywords include "puzzle" and "relax", which match the category, but "merge" isn't in the keyword field (it's in the subtitle, which Apple indexes, so that's acceptable).
- **Claims to verify before release:** "your town is kept in iCloud" and the 9+ rating with loot-box disclosure. Both are untested here.

**Release readiness of the build [S].** `www/native-bridge.js` still has placeholder RevenueCat keys (IAP will not work), Google's sample AdMob units (test ads), and no Sentry DSN (no crash reports). These are blocking configuration items, not code defects.

**Assessment by criterion (prediction unless marked):**
- *Marketability:* moderate. The railway premise is fresh in the category; the art is appealing in stills.
- *Target audience:* adult casual merge and decorate players, plus cosy-game players who are ad-averse.
- *First-impression appeal:* good in-game [H] (fast onboarding, strong first restore). The store page is average (busy screenshots, a weak video hook).
- *Visual competitiveness:* below the category leaders in motion and spectacle; comparable in static art.
- *Retention potential:* the first week is plausible [A: daily structure, streets turn over every 1–3 days early on]. The month-1 risk is repetition: one loop with stacked reward ladders.
- *Organic and word-of-mouth potential:* low to moderate. There's nothing shareable (no social, no photo mode, no player-made content), so the premise has to carry it.
- *Review risk:* likely positives are "no forced ads", "cosy", "charming town". Likely negatives are "board gets cluttered", "merged the wrong thing and lost it", "too many menus", "repetitive after the first streets". The energy wall is less likely to draw complaints, because energy income is generous mid-game [A].
- *Monetization:* gentle. Starter pack $1.99, coins $0.99 and $4.99 (and larger), coin-bought energy with daily doubling, rewarded ads (5 a day), a no-ads product. Coins piled up in my run (5,000+ by level 14 [A]), which weakens the coin packs' value. The best-converting merge games sell energy and time; here coins buy energy at 50c for 40E, so a coin pack is an energy pack in disguise. That's honest, but low pressure.

**Current stage: late beta.** It is feature-complete, stable in about 2 in-game weeks of automated play [A], and polished in the first hour. It isn't a release candidate because of the store-config placeholders, the untested native features (IAP, ads, backup, notifications), and the design debt in board management and feature sprawl.

**What must change to compete.** A stronger first 3 seconds on the store page, more motion and spectacle in restoration, board-management relief (reserve, auto-store, a bigger board or fewer simultaneous generators), choice and ownership in the meta layer, and a narrower, deeper set of systems tied to the railway premise.
