# Task breakdown

**Status:** plan, 2026-12-30, made from the creator's message of that day (D-101 to D-119). T-53 to T-56 were built in 0.9. T-59, T-61, T-63 and T-99 were built in 0.10, and T-62 in part; tools and tackle went on sale in 0.10.1. Nothing else here is built. The dependency picture is `docs/dependency-chart.md`.

Each task is sized to be one bounded piece of work, as `AGENTS.md` requires. Sizes: S is under an hour of assistant work, M is one sitting, L should be split again before it starts. "Needs" lists what must be finished or answered first.

Task numbers continue the backlog in `docs/game-design.md` section 8, which ends at T-52.

## 1. Questions for the creator

A task that needs an answer is blocked until it has one. Each question has a default. Saying "defaults are fine" unblocks everything.

| # | Question | Default if she says nothing | Blocks |
|---|---|---|---|
| Q-01 | Is the town a market village of about 200 people, with about 35 named, and with a blacksmith, tanner, woodcutter, hunter, baker and miners added? The butcher, furrier and leather goods makers are in the east town, reached through Dell | Yes | T-64 and everything after it |
| Q-02 | Does the town have a chapel or shrine, a headman, or a lord who owns the hunting? | None of them yet | Nothing in the first nine milestones |
| Q-03 | With scenes and exits in, does clicking the map still travel? | Yes, to places already visited | T-54 |
| Q-04 | Is upland Europe around 1300 to 1350, with English prices, the right anchor? Should "mountain lion" become lynx and "mountain goat" become chamois to fit it? | Yes to both | T-81 |
| Q-05 | Does the player get a Health number, or does damage come off Energy? | Answered: the player has Energy and Health | T-73, T-79 |
| Q-06 | Combat with two moves (attack, dodge) or three (strike, dodge, guard)? | Three | T-79 |
| Q-07 | Is 1 coin = 1 farthing the price yardstick? It keeps every price in the build | Yes | T-61 |
| Q-08 | Can calm animals (deer, rabbit, grouse) be hunted, and how (snares, bow)? | Later; only hostile animals fight for now | Nothing yet |
| Q-09 | Does Garrick and Lise's Dust mill also grind grain into flour? | Yes, on a second pair of stones | T-71 (bread only) |
| Q-10 | Should food spoil, and should the basket have a carry limit? | Limit yes, spoiling later | T-60 |
| Q-11 | After the three test pictures, is the style right? | | T-58 |
| Q-12 | Is the milestone order in section 4 right? | Yes | |
| Q-13 | How many questions may the player ask at one dinner party? (creator notes after 0.9, section 3) | One for each guest at the table, as in 0.8 | T-92 |
| Q-14 | Is core information only what can be obtained at a dinner party, or everything about quests, backstories and special events, including what can also be found elsewhere? | Only what is obtained at the table counts toward "all core information" | T-91, T-93 |
| Q-15 | The journal clears on sleep. Is what the player learns at the table kept in a permanent record? | Yes, a page of things learned, grouped by person | T-93 |
| Q-16 | Is mundane information always true (the forecast is tomorrow's real weather)? | Yes | T-94 to T-96 |
| Q-18 | What does Dell pay for what he buys? (0.10) | Half the listed price. Agreed by the creator 2026-12-30 (`docs/creator-notes/notes-after-0.9.1.md`, Entry 3); the rounding up is still a stand-in | T-99 |
| Q-19 | Do Dell's coins arrive at the cottage on waking, or are they collected from the mailbox in the market square? (0.10) | At the cottage on waking. Agreed by the creator 2026-12-30 (Entry 3); reading the receipt at the order box is still a stand-in | T-99 |
| Q-20 | Does Dell buy everything with a price, including raw herbs, seeds and Dust? (0.10) | Yes. Agreed by the creator 2026-12-30 (Entry 3) | T-99 |
| Q-21 | Should shops sell tools that do nothing yet (pots, hooks, flower seeds)? (0.10) | No; each arrives with the system that uses it. Answered 2026-12-30: "It's fine to buy and sell items without any usage" (`docs/creator-notes/notes-after-0.9.1.md`, Entry 2) | T-62 |
| Q-22 | Who sells which food, and in which seasons? (0.10; the list is in `docs/items-and-economy.md` section 7) | As built. Answered in part 2026-12-30: the farm sells vegetables in season too, Dell sells what cannot be got in town, and each place sells what makes sense for the building (Entry 2) | T-62, T-63 |
| Q-23 | Should storage and the basket limit (T-60) be their own patch? (0.10) | Yes. Agreed by the creator 2026-12-30 (Entry 3) | T-60 |
| Q-17 | The word "brownie" is first found about 200 years after the game's period; the medieval English name is "portune". Keep "brownie"? Which chores do they do? | Keep "brownie"; chores are proposed when the secret is designed | T-98 |
| Q-24 | "Remove the invented ingredients": does that include wild herbs and rare mushrooms as well as silverleaf and emberroot? (0.10.2) | Yes, as built. Rare mushrooms at the full moon were her idea in 0.5 and can come back when she adds fantasy | T-104 |
| Q-25 | For which herbs should fresh and dried behave differently? (0.10.2) | Every herb, as built: the fresh and dried forms are different ingredients. The herbs whose sources differ by form are in GDD section 28 | T-101 |
| Q-26 | Are the pairings right for the eleven potions she did not specify? (0.10.2; the table is in GDD section 28) | As built | T-103 |
| Q-27 | What does the sleep potion do, and how much Health does the healing potion restore? (0.10.2) | Nothing yet; 25 Health | T-101 |
| Q-28 | She asked for 2-3 herbs in the sleep and healing potions and the kettle takes two. Should a brew take a third ingredient? (0.10.2) | Not until potion making is redesigned | T-101 |
| Q-29 | What should henbane, vervain and St John's wort make? (0.10.2; nine suggestions are in GDD section 28) | Dwale from henbane and poppy, a merry-table draught from vervain and mint, a ward from St John's wort and fennel | T-102, T-103 |
| Q-30 | Stand-in numbers from 0.10.2: starting seeds (six each of mint, valerian, comfrey, chamomile), calming tea at 8 coins, what foraging finds and that winter finds nothing, and friendship from orders now that herbs take 6 to 12 days | As built | none |
| Q-31 | When should the 20 test herbs leave the starting inventory, and should Bearbane leaves or dried herbs be added to them meanwhile? (0.10.3) | Keep the 20 fresh herbs until she says | T-106 |
| T-107 | Check the third herb of each recipe against the period sources and correct the table (0.10.4) | S | Q-33 | Every line of historical-reference section 13 has a source or is marked as having none |
| T-108 | A series of quests helping the town get ready for a festival, with the ward potion in it (creator 2027-01-02). Design first | L | The creator's say on the festival; Q-34 | The creator has accepted a written outline |
| T-109 | Mitzie's nightmares return and this time the monster may be real, with the nightmare draught as the way in (creator 2027-01-02). Design first | M | The creator's say; Q-34 | The creator has accepted a written outline |
| T-110 | Give the merry table potion its effect at a dinner party | S | Q-34 | Drinking or serving it changes a party's result |
| T-111 | Remove the test rod, hooks, worms and bread from a new game when the creator has finished testing (`TEST_TACKLE`) | S | Q-43 | A new game starts without them |
| T-112 | The kitchen as a house upgrade: a new game has no kitchen, and it is saved up for and built (creator 2027-01-02, `docs/creator-notes/notes-after-0.11.md`, Entry 1, section 4) | M | T-88, Q-48 | A new game has no kitchen until it is bought; a save that has one keeps it |
| T-113 | Remove the test kitchen tools and larder from a new game when the creator has finished testing (`TEST_KITCHEN`, `TEST_LARDER`) | S | Q-51 | A new game starts without them |
| Q-32 | With three ingredients there are 969 combinations. Should only the named recipes brew, with every other three failing? (0.10.4) | Yes, as built. The other way, an unnamed potion for every combination, gives 953 of them. On 2027-01-02 she agreed the count went up (notes after 0.10.3, Entry 2). **Answered the same day (Entry 3): option 1, only the sixteen recipes, and a failed brew says which two herbs belong together. Built in 0.10.5** | T-101, T-103 |
| Q-33 | Are the third herbs right, and the new recipe for the bitter draught? (0.10.4; the table is in GDD section 29) | As built | T-103 |
| Q-34 | What do the ward potion, nightmare draught, merry table potion and antidote do, and are those names right? (0.10.4) | Nothing yet; names as built | T-108, T-109, T-110 |
| Q-35 | Stand-in numbers from 0.10.4: calming tea 11 coins, sleep potion 16, the four new potions 9 or 10, and friendship from orders (calming tea 27) | As built | T-62 |
| Q-36 | Where is the river bank reached from? (0.11) | From the market square, by the east road to the bridge, as built. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-67 |
| Q-37 | Is tackle bought, and are hooks ever used up? (0.11) | The rod from Corin and the hooks from Dell, as in 0.10.1; a hook is needed and never lost. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-67 |
| Q-38 | Which bait catches which size? (0.11) | Worms small, bread medium, a small fish large, as built. Worms are dug in the garden, three for 5 energy. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-67 |
| Q-39 | Are fish three items by size, and what are they worth? (0.11) | Small, medium and large at 1, 3 and 8 coins; sold to Dell or taken as a gift; not cooked yet. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-67, T-70 |
| Q-40 | What does a quiet day show, and how many fish can a day give? (0.11) | Nothing on a quiet day; one to three outlines on a rising day, and those are the day's whole catch. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-67 |
| Q-41 | Which flowers? (0.11) | Rose, lily, violet, iris, columbine and marigold, each sourced. Lavender, peony and primrose wait for a source. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-68 |
| Q-42 | Do picked flowers wilt, and can one be given to a person outside a meal? (0.11) | No to both, as built. **Answered 2027-01-02: "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1)** | T-68, T-74 |
| Q-43 | When should the test rod, hooks, worms and bread leave the starting basket? (0.11; she asked for them on 2027-01-02, `docs/creator-notes/notes-after-0.10.5.md`, Entry 1) | Keep them until she says | T-111 |
| Q-44 | Which source and which recipes? (0.12) | The Forme of Cury, about 1390, and the seventeen plainer dishes in GDD section 31. A court cookbook later than the period; no village cookbook was found | T-71 |
| Q-45 | May a game recipe leave out part of the real one? (0.12) | Yes: broth, saffron and the spice mixes are left out, as listed in `docs/historical-reference.md` section 14 | T-71 |
| Q-46 | How much does a recipe take and make, and what does cooking cost? (0.12) | One of each ingredient, two meals, 8 energy to cook and 2 to cut, no mess, no clock | T-70, T-71 |
| Q-47 | What do the new ingredients cost and who sells them? (0.12) | As in `docs/items-and-economy.md` section 7, all estimates; wine from Bram, olive oil from Dell, pork and goose at the farm in autumn and winter | T-71 |
| Q-48 | Is the kitchen its own room, and what is in it? (0.12) | A fourth room off the main room with a hearth, pot, frying pan, gridiron, cutting board and cookbook | T-70 |
| Q-49 | Which animals do the recipes add? (0.12) | Geese at the farm; hare, partridge and pheasant in the wilds, calm and not hunted. Sheep, kid, calf, mallard and the other birds wait | T-63, T-78 |
| Q-50 | Which fish? (0.12) | Roach (small), tench (medium), pike or eel (large). Salmon, lamprey, trout and carp wait; sea fish are left out | T-67 |
| Q-51 | When should the kitchen tools and the five of each ingredient leave a new game? (0.12) | Keep them until she says. The tools are there because she asked that the kitchen be usable; the ingredients are the assistant's addition | T-113 |
| Q-52 | At a meal with company, which food is served? (0.12) | Cooked dishes first, then pantry meals. To be replaced when guests have likes (T-74) | T-76 |

### Answers, 2026-12-30

The creator replied that the only change needed is question 5 (GDD D-120 to D-122).

- Q-05: "Player gets an energy bar." This was first read as Energy only. She corrected it the same day: "player should have energy and health" (D-123). The player has both, each shown as a bar since 0.9. What lowers Health is still to be decided with combat (T-79).
- Every other question takes its default. Q-11 stays open until she has seen test pictures.
- Scenes: "let's just model the scenes the same way you did for the map. I think using these as bases for chatgpt will result in better outcomes." Each scene is drawn as a simple diagram in the map's style. The drawing is what the game shows, and it is also the base picture she gives ChatGPT with the prompt.

## 2. Research tasks

Each produces an update to `docs/historical-reference.md` with sources, and moves facts from Unchecked to Checked.

| ID | Task | Size | Feeds |
|---|---|---|---|
| R-01 | Daily life by settlement size: hamlet, village, market village, market town. Who lived there, the working day, the working year, who ran things | M | T-64, Q-01, Q-02 |
| R-02 | Second pass done in 0.10: wheat, honey and butter found (`docs/historical-reference.md` section 3); the rest still not found. Prices not found on the first pass: raw and tanned hides, tallow, beef and pork by the pound, furs by the pelt, salt, flour, honey, wool, knives, fishhooks | M | T-61, T-81 |
| R-03 | Partly done 2027-01-02: The Forme of Cury read in summary and seventeen dishes written as game recipes (`docs/historical-reference.md` section 14). Daily village food, seasons and keeping are not researched. Food and cooking: daily dishes, feast dishes, what was eaten in each season, how food was kept. End with 20 real dishes written as game recipes | M | T-71 |
| R-04 | Animals: carcass weights and yields for the nine animals in the build and for farm stock; which parts were used and by whom; who was allowed to hunt | M | T-81 |
| R-05 | Hygiene and health for ordinary people: washing, bathing, soap, teeth, clean linen, privies, common remedies | S | T-89, T-90 |
| R-06 | Craft chains with inputs, outputs and times: tanning and tawing, smithing, charcoal burning, sawing, candle and soap making | M | T-65, T-84 |
| R-07 | Done in 0.11: the 1496 Treatyse was read for tackle, baits by fish and month, hours and weather (`docs/historical-reference.md` section 8). Still unchecked: bone hooks, crayfish. Fishing: tackle, bait for each fish, seasons. Read the 1496 Treatyse | S | T-67 |
| R-08 | Mining and gems: methods, tools, stones of upland Europe, lapidary virtues | S | T-69 |
| R-09 | First pass done in 0.11: six flowers, the meaning of the rose and the lily, garlands and gifts (`docs/historical-reference.md` section 10). Still unchecked: lavender, peony, primrose, and the seasons of every flower but the rose. Gardens and flowers: which plants, their seasons, what they meant as gifts | S | T-68 |
| R-10 | What each building looked like inside and out: cruck cottage, tavern, forge, tannery, mill, bakehouse. Used to make picture prompts accurate | M | T-58 |
| R-11 | Carriers and trade: carting costs, travel times, market days, fairs | S | T-66 |
| R-12 | Household spirits in the period: were brownies known (creator's question, notes after 0.9 section 5). Done 2026-12-30, `docs/historical-reference.md` section 11; the date of Gervase's book is still unchecked | S | T-98, Q-17 |
| R-13 | Where the sixteen herbs grow wild and in which months, for the foraging list | S | T-105 |
| T-106 | Remove the 20 test herbs from a new game when the creator has finished testing (`TEST_HERBS`) | S | Q-31 | A new game starts with no herbs again and the tests use the real start |

## 3. Build tasks

### A. Scenes

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-53 | Built 0.9. Scene data and renderer: each scene drawn as a diagram in the town map's style (D-122), with hotspots and exits | M | | Every current location renders as a scene and every current action is reachable from it; tests unchanged |
| T-54 | Built 0.9. Exits and the lane: the location graph from `docs/world-and-scenes.md`, map behaviour per Q-03 | M | T-53, Q-03 | Each exit leads to the scene the graph says; creature rolls still happen in dangerous places |
| T-55 | Built 0.9. Cottage rooms: main room, workroom, sleeping corner, with furniture and equipment drawn from the save | M | T-53 | The table, chairs, rack, mortar, kettle and rocking chair show in the room they are in, and only there |
| T-56 | Built 0.9. Export each scene diagram as a picture file to use as a ChatGPT base; optional painted image per scene, with the diagram as fallback | S | T-53 | A base file exists for every scene; dropping a painted file in the pictures folder shows it; removing it falls back to the diagram |
| T-57 | Ready for the creator. Three test pictures with the creator: cottage inside, garden, market square, each made from its base diagram plus its prompt | S | T-56 | She has generated them, hotspots line up, style is accepted (Q-11) |
| T-58 | Prompts and hotspot alignment for the remaining scenes | M | T-57, R-10 | Every built scene has an accepted picture or a recorded reason it has none |

### B. Items and prices

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-59 | Built 0.10. Item records: category, value, tags, source, needs. Existing 28 items migrated with ids kept | M | | A test checks every item has a category and value; old saves load |
| T-60 | Not built; its own patch, by the creator's agreement (Q-23). Storage: containers with capacity, basket limit per Q-10 | M | T-59, T-55, Q-10 | Items live in the basket or a container; nothing is lost on migration |
| T-61 | Built 0.10 (`docs/items-and-economy.md` section 7). Price pass with the farthing yardstick | S | T-59, R-02, Q-07 | Every price has a source or is marked estimate in `docs/items-and-economy.md` |
| T-62 | Built 0.10 for food, herb seeds and Dell's imports. Pots, kitchen tools, hooks and other tackle went on sale in 0.10.1 (GDD section 27). Flower seeds come with the flowers pass. Shop stock: salt, flour, peas, pots, hooks, flower seeds at Petra's; stall goods at the market | M | T-59, T-61 | New goods can be bought at the right place only |
| T-63 | Built 0.10. Farm goods: livestock on Asher and Fran's farm, with eggs, milk, honey and seasonal meat for sale | M | T-59, T-61 | Farm stock follows the season; buying works; the family's lines mention the animals |

### C. Town

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-64 | Roll and add the new townspeople and their buildings; creator approves the roll first | M | Q-01, R-01 | The every-house-has-someone test passes with the new places |
| T-65 | Until this is built, Dell sells the metal goods (0.10.1); they move to the smith here. The forge: metal tools for sale | S | T-64, T-59, R-06 | Knife, hooks, pick, pan and spit come from the smith |
| T-66 | Dell as courier: trip days, trade goods from the east | M | T-59, T-61, R-11 | He is away on trip days and his stock changes on return |

### D. Gathering

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-67 | Built 0.11 (GDD section 30). River bank and fishing, first version | M | T-53, T-62, R-07 | Outlines appear by seed; right bait catches; wrong bait does not; bait is spent |
| T-68 | Built 0.11 (GDD section 30): six flowers, as the gift taken to a meal; giving to a person waits for T-74. Flowers: seeds, plants, picked flowers as gifts | M | T-59, T-62, R-09 | At least six flowers grow under the garden rules |
| T-69 | Mining area and gems | M | T-54, T-65, T-73, R-08 | Digging with a pick yields stone, ore or a gem by seeded roll |

### E. Cooking

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-70 | Built 0.12 (GDD section 31). Kitchen hotspots and tool screens: cutting board and knife, pot on the hearth | M | T-55, T-59 | Clicking the board zooms to it; clicking the knife cuts; invalid steps change nothing |
| T-71 | Built 0.12 with seventeen recipes from The Forme of Cury; garden herbs are used as food, mushrooms are not. Recipe data, the first nine recipes, dishes as meals; mushrooms and herbs as food (D-95) | M | T-70, T-63, R-03 | Each recipe can be cooked start to finish; a dish can be eaten in a meal slot; energy rule unchanged |
| T-72 | Not built in 0.12. Ingredient-making tools: churn, cheese press, salting barrel | S | T-71 | Butter, cheese and salted food can be made |

### F. Likes, gifts and parties

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-74 | Roll likes and dislikes for every person; creator approves | S | T-71, T-68 | Approved table recorded in the design document |
| T-75 | Chit chat reveals one like or dislike a day after a party is scheduled (D-93) | S | T-74 | Nothing is revealed before scheduling |
| T-76 | Party, second version: a dish for each guest, scoring, gifts by category | M | T-74 | The right meal now matters; old party tests updated |
| T-77 | Taste potion gives its +5 when the food is home-cooked (D-70) | S | T-76 | The bonus applies once per party |
| T-91 | List every piece of table information: which person knows it, whether it is core, whether it can also be found elsewhere, what it is about (quest, backstory, special event, secret); creator approves | M | Q-14, T-64 for the people not yet in town | Approved list recorded; every quest and every named person has at least one entry |
| T-92 | Table questions, second version: the player picks a question from what the guest knows, with a limit for each party | M | T-91, Q-13 | Asking past the limit is rejected; one party cannot empty a guest's list |
| T-93 | Record of things learned and progress toward all core information, for each person and overall | S | T-92, Q-15 | What was learned survives sleep; completion is shown |
| T-94 | Mundane information after a guest's core information is complete: forecast, crops, fish, animals | S | T-93, T-95, T-96, Q-16 | A guest with nothing core left still answers; the answer changes from day to day |
| T-95 | Weather known a day ahead, told by the farmer from his almanac | S | | The forecast given matches the next day's weather in a seeded test |
| T-96 | Prices that move with supply and demand: what grows well sells for less, what grows badly for more | M | T-61 | A good growing spell lowers a crop's price and a bad one raises it, inside set limits |
| T-97 | Secrets: hidden goodies and legends to investigate, heard at the table, never shown in the quest log | M | T-91, T-93 | A secret can be finished without any quest log entry |
| T-98 | The brownie secret: a series of steps that ends with brownies helping with chores, not possible before the end of year 1 | M | T-97, Q-17, R-12, creator's steps | The steps cannot finish before day 120; after them the chosen chores are done overnight |

### G. Stats, combat and harvest

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-73 | Stats and skills: record, growth by practice, shown on screen; Energy and Health bars were added in 0.9 (D-123) | M | | A stat rises from its action and is saved |
| T-78 | Encounter screen with the creature's picture | S | T-53 | Meeting an animal opens the screen in place of the journal line |
| T-79 | Combat, first version | M | T-73, T-78, Q-06 | A full fight can be won; the player cannot die; odds favour the player in a seeded test |
| T-80 | Rescue when the player runs out in a fight (old task T-47) | S | T-79 | The player wakes at home, with no loss the creator has not approved |
| T-81 | Carcass and parts data for every animal, with the lynx and chamois change per Q-04 | M | T-59, T-61, R-04, Q-04 | Each animal's parts sum to its full value in a test |
| T-82 | Field dressing screen with the three skill levels | M | T-79, T-81 | Yields match the skill level; the rug-grade choice works |
| T-83 | The hunter: buys carcasses, teaches field dressing | S | T-64, T-81 | Selling whole pays the whole-carcass price |
| T-84 | The tanner: buys hides, cures them over days | M | T-64, T-81, R-06 | A hide left with him comes back as leather after the set days |
| T-85 | Courier jobs: carcass carted in, goods sent east and returned (rug, cloak, butcher sale) | M | T-66, T-82 | A bearskin sent east returns as a rug on a later trip |
| T-86 | Meat in the kitchen: game and farm meat as ingredients, salting and smoking | S | T-71, T-82 | Bear meat must be cooked before it counts as a dish |
| T-87 | Creature parts as potion ingredients (old task T-16) | S | T-82, creator's choice of uses | At least one potion uses an animal part |

### H. Home and health

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-88 | Housing upgrades from Corin and the smith: chest, shelves, cold cellar, oven, smoking rack, tub | M | T-60, T-61 | Each upgrade shows in its room and does its job |
| T-89 | Hot springs reachable, bathing there and at home | S | T-54, R-05 | Both places offer a bath; no new meter |
| T-90 | Soap, tooth powder and bath herbs as herbalist goods | S | R-05, T-81, creator's say | One can be made and sold |

### H2. From the testing notes on 0.9 (creator, Entries 3 and 4)

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-99 | Built 0.10. Sell held items to Dell: clicking him offers what the player carries; he mails a receipt with the gold the next day (creator, Entry 4) | M | T-59, T-61 | An item sold today is gone today and its coins arrive with a receipt in the mail tomorrow; every item has a price |
| T-100 | More dynamic forest options: each woodland activity does something, and what is on offer changes (creator, Entry 3: "currently most of them don't actually do anything") | M | Creator's say on what each should do | No woodland activity only prints a line |

Also from these notes: fishing (T-67) must use the day's `fishRising` roll that Observe the stream reports; the mine (T-69) opens from the cave on the mountain scene; the larger settlement lies down the south road through the wilderness and is not a place yet; unnamed potions UP1 to UP11 need names, effects and buyers; the bakehouse (id `eatery`) sells and bakes nothing until cooking (T-70 to T-72).

### J. Potions from real herbs (creator notes after 0.10.1, Entry 1)

| ID | Task | Size | Needs | Done when |
|---|---|---|---|---|
| T-101 | Potion making as a game of its own: a design proposal first, then a build. Easy basics, hours of experimenting (her words). Covers a third ingredient, steps such as steeping, boiling and stamping, and where fresh and dried matter | L | Q-25, Q-27, Q-28 | The creator has accepted a written design; then the kettle works that way |
| T-102 | **On hold (creator 2027-01-02).** Poisons: what a poison is, what it is used on, who buys one and what the antidote is | M | The creator's say; Q-29 | At least one poison and its antidote exist and do something |
| T-103 | Name, price and give an effect to unnamed potions, taken from period recipes | M | Q-26, Q-29 | The suggestions she accepts in GDD section 28 are potions with a use |
| T-104 | Bring fantasy back in, one piece at a time and only where she chooses: candidates are rare mushrooms at the full moon, Dust in a brew, and herbs gathered at Midsummer | M | The creator's say | Each piece is logged in the creator notes before it is built |
| T-105 | Check which herbs grow wild near woods and streams and when, and bring the foraging list into line (R-13) | S | R-13 | The foraging list cites a source in `docs/historical-reference.md` |

### I. Later, not sized

Laws and town politics (creator notes after 0.9, section 7; a reach goal: laws that modify gameplay, a vote on the last day of every season in a town hall, running for office); fishing minigame; cut styles in cooking; potion levels (roadmap item 4); schedules (roadmap item 11); hunting calm animals (Q-08); magical creatures (D-96); owning animals at the cottage; clothes and a weaver; chapel and headman (Q-02); grain milling detail (Q-09).

## 4. Suggested order

| Milestone | Tasks | Why here |
|---|---|---|
| 0.9 Scenes | T-53 to T-57 (built; 0.9.1 acted on the creator's testing notes) | Fishing, cooking, combat and the cottage all open as a picture with things to click. Building that once comes first |
| 0.10 Items and prices | T-59, T-61 to T-63, T-99, R-02 second pass (built; T-60 storage left for its own patch) | Every later system adds items. Likes need food, and food needs items |
| 0.11 Fishing and flowers (built) | T-67, T-68, R-07, R-09 | The two smallest new sources of food and gifts |
| 0.12 Cooking (built, except T-72) | T-70 to T-72, R-03 | Turns ingredients into dishes |
| 0.13 Likes and parties | T-74 to T-77 | The reason for the items. Closes roadmap item 1 |
| 0.14 Town growth | T-64 to T-66, R-01, R-06, R-11 | Brings the smith, tanner, hunter and courier before they are needed |
| 0.15 Stats and combat | T-73, T-78 to T-80 | Closes roadmap item 2's combat question |
| 0.16 Harvest and trades | T-81 to T-87, R-04 | Field dressing, selling, tanning, the courier's jobs |
| 0.17 Home, health, mining | T-88 to T-90, T-69, T-58, R-05, R-08, R-10 | Upgrades, bathing, gems, and the rest of the pictures |

Research tasks can run ahead of their milestone at any time, since they change only documents.

**After 0.9 (creator, 2026-12-30):** the next milestone is not chosen; it is decided with the creator after her notes on 0.9. Pictures and polish come last (T-57, T-58, Q-11), read from `docs/creator-notes/notes-after-0.9.md` section 1. T-91 to T-98 are not placed in a milestone yet. T-91 to T-93 extend 0.13, T-94 needs fishing (T-67) for the fish answer, and T-97 and T-98 need the magical creatures the creator has not chosen.

## 5. Where the old backlog went

| Old task | Now |
|---|---|
| T-16 creature materials | T-82, T-87 |
| T-17 mining and gems | T-69 |
| T-21 trader alternatives | T-66, T-85 |
| T-35 practice-based skills | T-73 |
| T-36 food and a shared meal | T-71, T-76 |
| T-40 planned meals | Built in 0.8; continued by T-76 |
| T-47 combat exhaustion and rescue | T-80 |
| T-52 technology limits | R-01, `docs/historical-reference.md` |
