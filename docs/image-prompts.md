# Picture prompts for ChatGPT

**Status:** updated for 0.9, 2026-12-30. The scene system is built (tasks T-53 to T-56). Every scene has a base picture in `docs/scene-bases/`. Start with the test pictures in section 3 (task T-57) so the style can be settled before the rest are made.

Every prompt was checked against `src/game.js` and `src/scenes.js` at 0.9. The "Matches" line under each one names the text or data it was checked against. If the build changes, the prompt has to be checked again.

## 1. How to use

Each scene is drawn in the game as a simple diagram, like the town map (D-122). The diagram without its labels, people and plants is the base picture.

1. Start a new ChatGPT chat. Attach the scene's base picture from `docs/scene-bases/`, named `<scene>-day-base.png`. The game's Save scene picture button at the bottom of the page saves the same file for the scene on screen.
2. Paste the style block from section 2, then the scene block, then this line: "Keep the layout of the attached diagram: every door, gate, path and object stays where it is drawn."
3. Ask for one picture at a time. Save it under the file name given.
4. For the next scene, stay in the same chat, attach the next base, and paste the style block again with the next scene block. Staying in one chat keeps the look consistent.
5. If a picture has people, writing, a bright blue sky or the sun in it, ask for it again without them.

To see a picture in the game, make a folder named `pictures` beside `index.html` (or beside `the-dimming-play.html`) and put the file in it. The game shows the picture in place of the diagram and still draws the labels, people, plants and bought furniture on top. If the file is missing the diagram is shown. At night the game looks for the `-night` file first and falls back to the `-day` file.

File names are the scene's name in `src/scenes.js`, then `-day` or `-night`. Example: `home-main-day.png`.

| Scene | Picture file | Base to attach |
|---|---|---|
| Cottage, main room | `home-main-day.png` | `home-main-day-base.png` |
| Cottage, kitchen | `home-kitchen-day.png` | `home-kitchen-day-base.png` |
| Cottage, workroom | `home-work-day.png` | `home-work-day-base.png` |
| Cottage, sleeping corner | `home-sleep-day.png` | `home-sleep-day-base.png` |
| Garden | `garden-day.png` | `garden-day-base.png` |
| Asher and Fran's farm | `farm-day.png` | `farm-day-base.png` |
| Road to town | `lane-day.png` | `lane-day-base.png` |
| Market square | `town-day.png` | `town-day-base.png` |
| Woodland path | `woods-day.png` | `woods-day-base.png` |
| Mountains | `mountains-day.png` | `mountains-day-base.png` |
| Wilderness | `wilderness-day.png` | `wilderness-day-base.png` |
| Inn, tavern, supplies shop, bakehouse, workshop (inside) | `inn-day.png`, `tavern-day.png`, `supplies-day.png`, `eatery-day.png`, `workshop-day.png` | the same names with `-base` |
| Dust mill, cemetery, empty storefront | `mill-day.png`, `cemetery-day.png`, `storefront-day.png` | the same names with `-base` |
| The eight houses and the parents' home | `house-day.png` (one picture shared) | `house-day-base.png` |

## 2. Style block (paste before every scene)

```text
Paint a background picture for a cozy, text-first medieval life simulation game.

World: the sky is always dim. In the daytime it looks like a night sky above a distant city on the horizon: a muted violet-grey glow, with a few faint stars barely visible. There is no sun and no blue sky. People live normally in this light, and lamps and lanterns burn even in the day. The mood is quiet, moody and a little drab, but warm and safe, never grim or scary.

Setting: a small upland market village in medieval Europe around the year 1300. Timber-framed and wattle-and-daub buildings with thatched roofs, small windows with wooden shutters, packed-earth lanes. Hand tools, oil lamps, candles, open hearths. No electricity, no modern objects, no stoves, no clocks, no books except where the scene asks for one.

Picture rules: hand-painted storybook illustration, soft edges, muted earthy colours with warm lamplight as the accent. Landscape format, 3:2, 1536 by 1024 pixels. Fixed eye-level view, like a stage set. No people, no animals unless the scene asks for them, no writing or lettering anywhere, no interface elements, no borders. Keep doors, gates and paths clear and easy to see, because the player will click them.
```

For a night version of an outdoor scene, add this line after the scene block:

```text
Night version: the same view exactly, but the sky is full of sharp, brilliant, countless stars, like a desert night sky far from any city. The ground is darker and the lamplight is stronger.
```

## 3. The three test pictures

### Cottage, main room, day. File: `home-main-day.png`

```text
Scene: the main room of a small rustic herbalist's cottage, seen like a stage set with the back wall facing us. In the left side wall is a plain open doorway into the kitchen. On the back wall, from left to right: an open arched doorway into a dark side room; a small shuttered window with a faint grey light resting against it; a stone hearth with a low fire and an iron kettle hanging over it on a pot hook; a second open arched doorway into a sleeping corner; and a plank door that leads outside, with a small wooden box with a slot fixed beside it. A wooden rocking chair stands below the window, and a broom leans against the wall beside it. In the front of the room is a small plain wooden table with exactly two simple wooden chairs. The room is tidy and sparse. Earth floor with rushes, exposed roof timbers.
```

Matches: the doorway to `ROOMS.kitchen` in the left wall (0.12), `LOCATIONS.home.day` ("A faint grey light rests against the window. The cottage is quiet, with a few familiar belongings"), the rocking chair near the window in `LOCATIONS.home.night`, `ROOMS.main` (hearth, kettle, table, chairs, rocking chair, broom, order box), `PARTY` (small table, two chairs at the start), `ACTIVITIES.tidy`. The order box is outside the cottage (D-47); the diagram shows it at the door so it can be clicked. The big table and extra chairs are left out on purpose because the game draws them when they are bought.

### Cottage, kitchen, day. File: `home-kitchen-day.png`

```text
Scene: a small kitchen in a rustic medieval cottage, seen like a stage set with the back wall facing us. On the left of the back wall is a wide stone hearth with a low fire, and an earthenware cooking pot hanging over the fire from a pot hook. An iron gridiron leans on the floor to the right of the hearth. A long-handled iron frying pan hangs from a peg on the wall. Further right is a small shuttered window with a faint grey light. Below the window stands a plain wooden work table with a wooden cutting board, a knife beside it, and one thick handwritten book lying closed. At the far right of the back wall, an open arched doorway leads back to the main room. Earth floor, exposed roof timbers.
```

Matches: `ROOMS.kitchen` (hearth, cooking pot, frying pan, gridiron, cutting board, cookbook), `KITCHEN.tools`, `TEST_KITCHEN` (a new game holds each tool). No food is on the table because the game does not draw ingredients in the room.

### Cottage, workroom, day. File: `home-work-day.png`

```text
Scene: a small workroom in a rustic herbalist's cottage, seen like a stage set. Against the back wall on the left stands a tall wooden drying rack with three empty rails. To the right of it is a plain workbench with a stone mortar and pestle and one thick handwritten book lying closed. At the far right of the back wall, an open arched doorway leads back to the main room. Earth floor, exposed roof timbers, no window.
```

Matches: `ROOMS.work` (drying rack, mortar and pestle, family recipe book), `EQUIPMENT`. The rack is empty because the game draws the hanging herbs.

### Cottage, sleeping corner, day. File: `home-sleep-day.png`

```text
Scene: a small sleeping corner in a rustic cottage, seen like a stage set. A narrow wooden bed with a wool blanket and one pillow stands along the back wall on the left. To the right of it is a small wooden washstand with a basin and a jug. Above the washstand is a small shuttered window. At the far right of the back wall, an open arched doorway leads back to the main room. Earth floor, exposed roof timbers.
```

Matches: `ROOMS.sleep` (bed, washstand), `ACTIVITIES.wash` ("Wash and brush your teeth"), the sleep action ("Sleep in your bed").

### Garden, day. File: `garden-day.png`

```text
Scene: a kitchen garden behind a small thatched cottage, seen from the far end looking back toward the cottage's back door. Six rectangular wooden-edged garden beds of bare dark soil, laid out in two rows of three with bare earth between them. Each bed is clearly divided into four equal planting spaces by thin lines of twine. Nothing is growing in the beds. A small unlit lantern on a post stands near the cottage door, and a lidded wooden tub stands against the cottage wall. On the left, a wooden gate in a wattle fence opens toward a neighbouring farm. On the right, a second gate opens onto a lane. There is no path across the garden. The sky above is a muted violet.
```

Matches: `LOCATIONS.garden` ("The garden beds lie beneath a muted violet sky"; "A small lantern marks the path back to the cottage"), `GARDEN` (6 beds, 4 spaces each), `PLACES.gardenPlot` ("Six beds behind the cottage"). The beds are empty because the game draws the plants. The tub is the garden's Dust reserve (`GARDEN.dustDays`). There is no greenhouse because it is bought later. The gates are the exits the creator listed: cottage, neighbours, road to town.

### Market square, day. File: `town-day.png`

```text
Scene: the market square of a small medieval village. In the centre stand two larger timber-framed buildings side by side: an inn with a blank painted wooden sign hanging over its door, and a tavern with a wide doorway. Around them are a few simple wooden market stalls with cloth awnings, some holding baskets of vegetables and bread. To one side stands a wooden post with a small roofed box on it for letters. A few oil lamps on brackets are lit even though it is day. Thatched houses and workshops with open doorways line the edges of the square, a packed-earth lane leaves the square on the left toward home, and a wider road leaves at the bottom toward the south. The sky is a muted violet-grey.
```

Matches: `PLACES.market` ("Stalls around the inn and tavern, where food sellers and traders set up. The town mailbox stands here"), `LOCATIONS.town.day` ("A few lamps burn even in the day"), the inn's sign in Hale's and Maren's lines. The sign is blank because pictures must carry no writing.

## 4. Other places in the build

### Cottage, outside. File: `home-out-day.png` (no scene uses this yet)

```text
Scene: the front of a small thatched timber-framed cottage at the edge of a village. A plank front door in the centre. Beside the door, fixed to the wall, a small wooden box with a slot and a hinged lid, for written requests. A path leads from the door to a gate. To one side, a path runs around the cottage toward a garden behind it.
```

Matches: `PLACES.cottage` ("Your home, workbench and order box"); the order box is outside the cottage (design document D-47).

### Cottage, main room, night. File: `home-main-night.png`

```text
Scene: the same cottage main room as before, same furniture in the same places, at night. An oil lamp is lit on the table and the window reflects the warm lamplight. Through the window the stars are sharp and countless. The rocking chair sits near the window.
```

Matches: `LOCATIONS.home.night` ("The window reflects the warm lamplight. Beyond it the stars are sharp and countless. Your rocking chair sits near the window"). A window that reflects lamplight implies glass, which a real cottage of 1300 did not have. The prompt follows the build's text; whether to change the text is the creator's call.

### Asher and Fran's farm. File: `farm-day.png`

```text
Scene: a small family farm next to a cottage garden. A thatched farmhouse with one small shuttered window on its back wall facing a back yard. A wooden rail fence, part of it newly mended. A few hens pecking in the yard and one cat sitting in the yard. One brown milk cow standing beside the barn. Two pigs in a low wooden pen in front of the fence. Two straw bee skeps on a stand beside the farmhouse. A neat kitchen garden with rows of vegetables beside the house. A small barn behind. A gate leads back toward the neighbouring garden.
```

Matches: `PLACES.farm`; `LIVESTOCK` (hens, milk cow, pigs, bees; added 0.10); Asher's lines (mending a fence, the hens, the cow and the bee skeps), Fran's lines (the kitchen garden), Mitzie's line (the farm cat); the back window is Mitzie's (D-72). The wardbush is left out because it only exists after the quest.

### Woodland path. File: `woods-day.png`

```text
Scene: a footpath through a wood of tall trees. A clear stream runs beside the path, and the trees and undergrowth nearest the stream are noticeably taller and lusher than the rest. The path continues uphill into the distance toward rocky high ground. It feels peaceful and safe.
```

Matches: `LOCATIONS.woods.day` ("Tall trees rise above the path. Their leaves are unusually lush near the stream"); `ACTIVITIES.observe`. Use the night line for `woods-night.png`; the build says the woods are not safe after dark, so the night version can feel watchful.

### Mountains. File: `mountains-day.png`

```text
Scene: a mountain trail that has just climbed out of the trees onto bare grey rock. A thin stream comes down from higher up. In the rock face beside the trail is the dark mouth of a cave, shored with two timbers: the way into a mine. Far below, the stream runs past a small mill with a water wheel and on toward a village. Loose stones on the trail.
```

Matches: `LOCATIONS.mountains` and `ACTIVITIES.trail` ("look down on the stream and the mill").

### Wilderness. File: `wilderness-day.png`

```text
Scene: a rough cart road running through wild country and on into the distance. Dense thickets and brambles close in on both sides. Nothing is tended: no fences, no fields, no buildings. Rough ground rising in the distance.
```

Matches: `LOCATIONS.wilderness.day` ("The road grows faint and the country turns rough. Thickets close in and nothing here has been tended"); the road goes on because it leads to the larger settlement (creator, notes after 0.9, Entry 3).

### Dust mill. File: `mill-day.png`

```text
Scene: a small timber and stone water mill on a mountain stream, with a wooden water wheel turning, part way up a valley between a village below and mountains above. A cart track passes its door. Wooden channels divert part of the stream into a wide, perfectly still pond beside the mill. A pale, very fine silvery sediment lies on the bottom of the still pond. A plank door into the mill.
```

Matches: `PLACES.mill` ("A family-run mill on the stream, between the town and the mountains. Fine Dust settles in its still pond"); design document D-39 (diversions and filters); Garrick's line (the mill wheel).

### Tavern, inside. File: `tavern-day.png`

```text
Scene: the inside of a village tavern. A long wooden bar with ale barrels behind it and a small wooden puzzle box sitting on the bar top. One long trestle table with a bench, big enough for eight. A plank door to the square. Lit by oil lamps and firelight.
```

Matches: `PLACES.tavern` ("Meals, drinks and town gossip"); Bram's line (the puzzle box on the bar); `PARTY.tavernSeats` (8); Edda is the tavern cook.

### Inn, outside. File: `inn-out-day.png` (no scene uses this yet; the game's inn scene is inside)

```text
Scene: the front of a two-storey timber-framed village inn. A freshly painted blank wooden sign hangs from an iron bracket over the door. Shuttered upper windows, a lamp lit by the door.
```

Matches: `PLACES.inn` ("Rooms for travelers passing through"); Hale's and Maren's lines (the sign).

### Supplies shop, inside. File: `supplies-day.png`

```text
Scene: the inside of a small village shop. A wooden counter with clay jars on it. Shelves behind holding small cloth seed bags, sacks, and stoppered jars of a pale fine silvery powder. A few wrapped parcels of food.
```

Matches: `PLACES.supplies` ("Seeds, Dust and pantry meals"); Petra's line (a jar on the counter).

### Carpenter's workshop, inside. File: `workshop-day.png`

```text
Scene: the inside of a village carpenter's workshop. A heavy workbench, hand saws, planes, chisels and mallets hung on the wall, stacked timber, wood shavings on the floor, a half-built chair and a large table top leaning against the wall.
```

Matches: `PLACES.workshop` ("Timber, tools and repairs"); Corin sells the big table and chairs (`PARTY.builder`).

### Cemetery. File: `cemetery-day.png`

```text
Scene: a small, quiet burial ground at the edge of a village. Simple weathered wooden and stone grave markers with no writing, long grass, a low dry-stone wall, one old tree. Two crows perched on the wall.
```

Matches: `PLACES.cemetery` ("A quiet burial ground at the edge of town"); Sable's line (sitting on a wall with a crow).

### Bridge and river. File: `bridge-out-day.png` (no scene uses this yet)

```text
Scene: a simple stone and timber bridge carrying a packed-earth road over a small river at the edge of a village. Upstream in the distance, a mill. A path leads down from the bridge to the river bank.
```

Matches: `PLACES.bridge` ("Carries the main road over the river"); `PLACES.river` ("Below the mill the stream widens and flows on through the town").

### River bank, for fishing. File: `river-day.png`

```text
Scene: a view from a grassy river bank looking across a slow small river, with the water filling the middle of the picture. At the left a simple stone bridge of two arches carries a road over the river. Trees along the far bank. Reeds at the near edge and a patch of bare, trodden earth on the bank in the foreground. Gentle ripples. The water is empty: no fish, no boats, no people.
```

Matches: `LOCATIONS.river` ("The river slides past under the bridge, slow and green over its pools. The bank is trodden flat where people stand to fish."); base picture `docs/scene-bases/river-day-base.png`. The game draws the small, medium and large fish outlines on top, so the picture must have none.

### A village house. File: `house-day.png` (one picture shared by the eight houses and the parents' home)

```text
Scene: the front of a modest thatched timber-framed village house with a plank door, wooden shutters and a small fenced yard.
```

Matches: `PLACES.house1` to `houseD` ("A family home").

### Road to town. File: `lane-day.png`

```text
Scene: a packed-earth lane between hedges, leading from a garden gate in the foreground straight ahead to the thatched roofs of a village market square in the distance. A footpath turns off to the left toward a wood of tall trees. Further on, a cart track turns off to the upper left toward a mill and the mountains behind it. A wooden signpost with two blank arms stands at the turning, and one lit lamp on a post.
```

Matches: `LOCATIONS.lane.day` ("The lane runs from your garden gate toward the market square. A path turns off toward the woods, and a road climbs toward the Dust mill and the mountains"); `EXITS.lane` (garden, woods, market square, Dust mill). The signpost arms are blank because pictures carry no writing.

### Inn, inside. File: `inn-day.png`

```text
Scene: the front room of a small village inn. A wooden counter. On the wall behind it, a board with eight iron room keys hanging on hooks. A wooden staircase on the right leads up to the guest rooms. One shuttered window and a plank door to the square.
```

Matches: `PLACES.inn` ("Rooms for travelers passing through"). The key board and stairs are the builder's way of showing rooms; nothing in the build names them.

### Bakehouse, inside. File: `eatery-day.png`

```text
Scene: the inside of a small village bakehouse. A large domed stone bread oven with a low fire in its mouth on the back wall. A long wooden kneading trough on legs in the middle of the floor. A shelf of round loaves, and a long-handled wooden peel leaning on the wall. One shuttered window and a plank door to the square.
```

Matches: `PLACES.eatery` ("The town's shared oven"); Nell is the baker. The file keeps the name `eatery` because the place keeps that id.

### Parents' home and empty storefront

The build gives each of these one plain line ("A smaller home for your parents' retirement", "A shop front that could be bought one day"). The parents' home shares the village house picture. For the storefront (`storefront-day.png`) use the village house prompt and add "with two wide shuttered shop windows, closed and empty".

## 5. Screens that are planned and not built

These match the plan in `docs/systems-plan.md`. They have no code to check against yet, so they must be checked again when the feature is built.

### Cutting board. File: `screen-cutting-board.png`

```text
Scene: a close top-down view of a thick wooden cutting board on a plain wooden table. A simple iron kitchen knife with a wooden handle lies at the right side of the board. The middle of the board is empty.
```

The game draws the ingredient on the board.

### Hearth and pot. File: `screen-hearth-pot.png`

```text
Scene: a close view of a stone hearth with a low fire. A round clay cooking pot hangs over the fire from an iron pot hook. The pot is empty and seen slightly from above.
```

### Creatures (one picture each). File: `creature-<id>.png`

Use this block, replacing the last sentence:

```text
Scene: a single wild animal met at close range in rough upland country in dim violet-grey light, shown whole, facing the viewer at a slight angle, with a plain blurred background of trees or rock. Natural, realistic proportions. The animal is: [see list].
```

| Id in `ANIMALS` | Sentence | Hostile in the build |
|---|---|---|
| `bear` | a large European brown bear, standing on four legs, alert | Yes |
| `wolf` | a grey wolf, head low, watching | Yes |
| `boar` | a wild boar with tusks, bristling | Yes |
| `lion` | a mountain lion, crouched | Yes |
| `deer` | a red deer, head up, calm | No |
| `goat` | a mountain goat on a rock, calm | No |
| `rabbit` | a wild rabbit, sitting up | No |
| `fox` | a red fox, pausing mid-step | No |
| `grouse` | a grouse on the ground among heather | No |

Hold the `lion` and `goat` pictures until question Q-04 is answered. If the creator accepts the change, they become "a Eurasian lynx with tufted ears, crouched" and "a chamois on a rock, calm".
