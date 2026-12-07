# Art prompts for the missing and stand-in images

**Status: done.** All 57 images (73 files with the large building sizes) were delivered and are in the game. Kept for reference, for example for the next county towns.

57 images are still stand-ins: Silver Lake (8 buildings × ruined and restored, plus its backdrop), the four seasonal crates, their 32 parts and the 4 event decorations. Each section below gives a prompt to paste into ChatGPT (image generation), the file name it replaces in `www/art/`, and its final size. File names are final: drop the new files in, and the game uses them.

## How to use these

1. **Start every chat by pasting the style block**, then one prompt at a time. Attach one or two existing images from `www/art/` as a style reference (for buildings `bld-boathouse-done.png` and `bld-hotel-done.png`, for parts `lamp-6.png` and `river-4.png`): matching the existing art matters more than any wording.
2. **Ask for a transparent background** (already in the prompts) and a **square (1024×1024) or portrait (1024×1536) image**; resizing to the final size is done afterwards.
3. **Buildings: make the restored one first, then in the same chat** say "Now the ruined version of this exact building" (prompt given). That keeps the two matching, which the restore animation needs.
4. **One part line per chat** (8 parts plus its crate), so they share colours and get bigger and grander from 1 to 8.
5. Send the results back and I can resize them, put them in place, switch Silver Lake from the stand-ins to its own art, and retake the screenshots.

## Style block (paste first in every chat)

> I'm making art for a cozy mobile merge game set in a small American railway town around 1900. Match this style exactly: clean hand-drawn cartoon illustration, thick dark navy-charcoal outlines (about 3% of the image width), flat colours with soft cel shading and a light paper grain, warm saturated palette (mustard yellow, teal, brick red, lavender, cream), rounded friendly shapes, no text or lettering anywhere, no people. Front-facing or slight three-quarter view, centred, on a fully transparent background with no ground shadow, no scenery and no border. I will attach examples of the existing art: copy their outline weight, shading and colours.

---

## 1. Silver Lake buildings (16 images)

Final sizes: `www/art/bld-<name>-done.png` and `-ruin.png` at **256×320**, and the same names in `www/art/hd/` at **512×640**. Ask for portrait 1024×1536 with the building filling the width and standing on the bottom edge (a narrow plank or stone base along the bottom, like the existing buildings).

The ruin prompt, used after each restored one in the same chat:

> Now the ruined version of this exact building, same size, same position and same outline: paint faded to grey and blue-grey, boards nailed across the windows and doors, missing roof shingles, cracked and peeling siding, a broken sign board (blank), weeds at the base. Keep the shape identical so the two images line up when one fades into the other.

| File name | Building | Prompt (restored) |
|---|---|---|
| `bld-silver-lake-halt` | Silver Lake Halt | A small lakeside railway halt: a single-storey board-and-batten station in slate blue (#6f8fa8) with cream trim, a long platform canopy on carved wooden brackets, a round station clock under the gable, a bench and a hand-cart of luggage on the platform, a blank sign board over the door. |
| `bld-boat-rental` | Boat Rental | A lake boat-rental shed in deep teal (#2f8f9a) on a wooden pier: open-sided with a low hipped roof, red and cream canoes and rowing boats on racks, oars leaning against a post, a life ring on the wall, a blank sign board. Clearly different from a closed boathouse: open, airy, boats on show. |
| `bld-lakeside-inn` | Lakeside Inn | A two-storey shingle-style country inn in soft lavender (#7d6aa8) with white trim: a wide wraparound porch with rocking chairs, a round turret on one corner, dormer windows, window boxes with flowers, a blank hanging sign. Cozier and lower than a city hotel. |
| `bld-bait-and-tackle` | Bait and Tackle | A small fishing shop in warm orange (#c9803f): a weathered wooden shack on short stilts, a striped awning, fishing rods in a barrel by the door, a net hung to dry, a bait cooler, a blank sign board shaped like a fish. |
| `bld-bathhouse` | Bathhouse | A Victorian lake bathhouse in pale sky blue (#a9cfe0) and white stripes: a long low pavilion with a row of little changing-cabin doors, a central arched entrance, pennant flags on the roof, striped towels on a rail. |
| `bld-lake-pavilion` | Lake Pavilion | An open octagonal lakeside pavilion in golden yellow (#e0b84a) with white posts: a bell-shaped roof topped with a weather vane, scalloped trim, strings of paper lanterns, a railed dance floor with a few chairs. |
| `bld-reading-room` | Reading Room | A small brick village reading room in rust red (#b5532f) with cream stone trim: a pediment over the door, tall arched windows with shelves of books visible inside, a reading lamp glowing in the window, a bench and a bicycle outside. |
| `bld-lake-beacon` | Lake Beacon | A small lake beacon light in red and white (#c44536): a short eight-sided wooden tower on a stone pier, a glass lantern room with a brass dome, a little keeper's door and one round window. Squat and friendly, clearly smaller and wider than a sea lighthouse. |

## 2. Silver Lake backdrop (1 image)

Final: `www/art/scene-silver-lake.png`, **3200×760**, no transparency. It sits behind the buildings, which cover the bottom half, so the interest is in the sky and the far shore. ChatGPT can't make an image this wide in one go: ask for the wide format (1536×1024) twice, left half and right half, with the prompt below, and say "continue this to the right" for the second. I'll stitch and crop them.

> A very wide panoramic background for a side-scrolling game street, same flat cartoon style but with softer outlines and no characters. A calm silver-blue mountain lake at late afternoon: pale blue sky with a few cream puffy clouds, a far shore of soft blue-green pine-covered hills with one distant snow-capped peak, a small white church steeple and a few cabins tiny on the far shore, gentle light ripples on the water. Along the very bottom, a wooden boardwalk edge in warm orange-brown planks with dark bolts, running the full width. Keep the bottom 40% simple, as buildings will stand in front of it. The left and right edges must be plain enough to tile and continue.

## 3. Seasonal crates and parts (36 images)

Final sizes: **192×192**, transparent. Crate: `www/art/gen-ev<event>.png`. Parts: `www/art/ev<event>-1.png` to `-8.png`. Parts go from small and plain (1) to large and splendid (8). In the game each part sits in a board square, so it should fill about 85% of the square.

Prompt for each part (fill in the line):

> One game item icon, square image, transparent background, the object centred and filling most of the square: **[item description]**. Part of a set for the **[event name]** event: keep the colours consistent with the previous items in this chat.

### Blossom Fair (spring; pinks, fresh greens, cream)

| File | Item description |
|---|---|
| `gen-evblossom` | A woven wicker basket overflowing with pink blossoms and green leaves, a pink ribbon on the handle (this is the crate the parts come from) |
| `evblossom-1` | A tiny green seedling sprouting from a mound of soil |
| `evblossom-2` | A herb in a small terracotta pot |
| `evblossom-3` | A single white daisy with a yellow centre and two leaves |
| `evblossom-4` | A big pink satin bow with trailing ribbons |
| `evblossom-5` | A tall sunflower in full bloom |
| `evblossom-6` | A short garland of pink, white and green pennant bunting on a string |
| `evblossom-7` | A shiny red apple with a sprig of apple blossom |
| `evblossom-8` | A grand flower basket: a large handled basket heaped with roses, daisies and sunflowers, ribbon streaming |

### River Regatta (summer; navy, white, red, brass)

| File | Item description |
|---|---|
| `gen-evregatta` | A sturdy navy-blue wooden crate with brass corners, a coil of rope and a small red-white pennant on top (the crate) |
| `evregatta-1` | A neat coil of mooring rope |
| `evregatta-2` | A wooden spool of white sail thread with a needle |
| `evregatta-3` | A single varnished wooden racing oar, diagonal |
| `evregatta-4` | A round red-and-white marker buoy |
| `evregatta-5` | A short string of navy, white and red club pennants |
| `evregatta-6` | A slim wooden racing skiff with a red stripe, shown from the side |
| `evregatta-7` | A brass-and-mahogany ship's helm wheel |
| `evregatta-8` | A small white paddle steamer with a red funnel, flags flying (the grand prize part) |

### Harvest Supper (autumn; wheat gold, pumpkin orange, barn red)

| File | Item description |
|---|---|
| `gen-evharvest` | A large glass preserve jar with a gingham cloth lid, full of golden harvest goods (the crate) |
| `evharvest-1` | A small sheaf of wheat tied with twine |
| `evharvest-2` | A rectangular golden hay bale |
| `evharvest-3` | A round crusty harvest loaf with a wheat-ear pattern |
| `evharvest-4` | A wooden cider churn with iron bands |
| `evharvest-5` | A lattice-top harvest pie in a tin dish |
| `evharvest-6` | A wooden wagon cart wheel with iron rim |
| `evharvest-7` | A two-tier supper cake with autumn leaves and berries on top |
| `evharvest-8` | A harvest feast: a laden table-top platter with a roast, pumpkins, apples, bread and a pie (the grand prize part) |

### Winter Lights (winter; deep green, red, warm candlelight gold, frost white)

| File | Item description |
|---|---|
| `gen-evlights` | A round wooden drum-shaped box painted red with gold bands, string lights spilling out of the top (the crate) |
| `evlights-1` | A small lit tea-light candle in a tin cup |
| `evlights-2` | A single glowing old-fashioned glass light bulb |
| `evlights-3` | A red velvet bow with a sprig of holly |
| `evlights-4` | A punched-tin lantern glowing warmly from inside |
| `evlights-5` | A brass sleigh bell on a red leather strap |
| `evlights-6` | A swag of glowing coloured string lights |
| `evlights-7` | A small fir tree frosted with snow and dotted with lights |
| `evlights-8` | A glowing golden starburst ornament with rays and sparkles (the grand prize part) |

## 4. Event decorations (4 images)

Street decorations are the top prize of each event, placed on the street in front of the buildings. Final: `www/art/deco-<name>.png` at **height 200 px**, transparent, standing on the bottom edge. Each should look special: it's the one thing you can only win during the event.

| File (final size) | Prompt |
|---|---|
| `deco-blossom-cart` (211×200) | A wooden flower-seller's handcart with two spoked wheels, painted cream and pink, heaped with spring blossoms and potted flowers, a little striped canopy on top. Side view, standing on the bottom edge. |
| `deco-regatta-mast` (95×200) | A tall white flagpole-mast for a regatta on a small stone base, with a crossbar strung with navy, white and red signal flags and a pennant at the top. Tall and narrow, standing on the bottom edge. |
| `deco-harvest-wagon` (335×200) | A low wooden farm wagon in barn red with big wheels, piled with pumpkins, hay, corn sheaves and apples, a harvest garland along the side. Side view, wide, standing on the bottom edge. |
| `deco-frost-fountain` (142×200) | A two-tier stone town fountain in winter: frozen water sculpted like icicles, frost on the basins, a small evergreen wreath with a red bow on the front, glowing lights wound around the column. Standing on the bottom edge. |

---

## After the art is in

- Silver Lake buildings: change `CODE[40..47]` in `www/index.html` from the borrowed Larkspur sprites (`BR_SRC`) to the new names, and set `STREETS[5].sc` to `'silver-lake'`.
- Event parts, crates and decorations: same file names, nothing to change.
- Then rerun `tools/capture-screens.js` and `tools/make-store-slides.js` (slides 6 and 8 show the new art) and `npx cap sync`.
