# The Dimming — Cooking prototype 0.12

A text-first, single-player cozy fantasy life simulation. This build adds a kitchen, a cookbook of seventeen real medieval recipes, and dishes that can be eaten as meals. The build before it added fishing at the river bank and six flowers for the garden. Potions are made from real medieval herbs, three processed ingredients to a brew.

## Play on your Mac

1. Unzip the project and keep all files together.
2. In Finder, right-click `index.html` → Open With → Google Chrome or Safari. Do not use ChatGPT’s HTML preview or Finder Quick Look; these may not execute JavaScript. If the game does not start, use the local server instructions below.
3. Click through the day. The game saves to local browser storage after each successful action. Export a JSON save to keep a portable backup. Browser handling of local-file storage can vary; the save indicator reports failures.

No dependencies, installation or accounts are required to play. The desktop layout is intentional.

## Develop with VS Code and Git

Open the `the-dimming` folder in VS Code. Edit `src/game.js` (rules), `src/scenes.js` (scene drawings), `src/ui.js` (UI), `styles.css` or `index.html`; refresh the browser to see changes. If the browser blocks local storage, use a local static server, e.g. `python3 -m http.server 8000` from the project folder if Python 3 is installed, and open `http://localhost:8000`. Local file and HTTP storage are separate, so use export/import to transfer saves.

Optional automated rule tests: install Node.js 18+ if not already present and run `node --test tests/game.test.cjs` in the project folder. Node is not needed to play.

## Version control

The project lives at https://github.com/tinadotmoardots/the-dimming. The repository root always holds the current version: the source, the docs and `the-dimming-play.html`, the current single-file build. Each release is one commit named `The Dimming <version>`, so `git log` lists every version and `git checkout <commit>` brings one back. A single-file copy of every release is kept in `archive/` as `the-dimming-play-v<version>.html`.

For a new release: build `the-dimming-play.html` with `node tools/build-standalone.cjs`, copy it to `archive/the-dimming-play-v<version>.html`, and commit both with the source. Keep credentials and exported personal saves out of Git.

## What's real in this build

- 5 AM wake, breakfast → 7 AM, lunch → noon, dinner → 6 PM, rocking chair → night, sleep → next day.
- Full meal recovery, free safe movement, strenuous actions blocked when energy is insufficient, unlimited time inside phases.
- Four seasons of 30 days, continuous seven-day week, automatic saving and portable saves.
- Simple chores, family visits, safe woodland actions, repeatable foraging and a journal of the current day (newest at bottom).

## What's intentionally provisional

The adult start, locations and flavor text, 100 energy, action costs, three starting pantry meals, parents as the free meal provider, full energy on waking, and requiring all three meals and nightfall before sleep. No schedules, events or combat. Foraging provides one generic herb for 15 energy. All 0.3 herbalism and 0.4 trade content is provisional (see below). Weeding only records completion; watering affects plant growth. The childhood tutorial comes after core mechanics work. No server or online service is used.

## Shared project documentation

- `docs/game-design.md`: full living GDD, including all creator decisions and open questions.
- `docs/development-plan.md`: current implementation scope and next tasks.
- Planning documents added 2026-12-30: `docs/task-breakdown.md` (questions, research and build tasks), `docs/dependency-chart.md` with pictures in `docs/charts/`, `docs/world-and-scenes.md`, `docs/items-and-economy.md`, `docs/systems-plan.md`, `docs/historical-reference.md`, `docs/image-prompts.md`.
- `AGENTS.md` / `CLAUDE.md`: common rules for the coding assistants.

See `docs/test-report.md` for verification performed in the build environment.

## 0.1.2 — Interface cleanup

Removed redundant interface copy; retained gameplay narration, journal, rules and save schema. Export a save before moving between file paths or browser origins.

## 0.1.3 — Playtest feedback

Journal oldest to newest; family recipe reference outside Activities; woodland Forage adds herbs to inventory. Schema 1 saves migrate automatically when loaded or imported into this build. Export a backup before changing files or folders. New schema 2 saves cannot load in earlier builds.

## 0.2 — Garden

Six beds, 24 independent planting spaces. Travel to Garden, select a space, choose seeds and plant. Water once per day; replenish shared Dust before it runs out. Sleep advances growth. Select mature plants to harvest. Woodland panning supplies Dust. Two test plants and their quantities are provisional. Schema 1/2 saves migrate to schema 3 with starter seeds and Dust; export your existing save before switching files, then import into 0.2. Free placement, greenhouses and new seed purchases are deferred.

## 0.3 — Gathering and herbalism

At home, the workbench has a drying rack (herbs hung today are dried by morning, six at a time), a mortar and pestle (grinds emberroot at once) and a kettle (brews two different ingredients into one potion). Every ingredient and preparation has two properties, and a brew takes on the property its two ingredients share. Two ingredients with nothing in common spoil. The family recipe book starts with two inherited recipes, shows whether each can be brewed now, and records new recipes, learned properties and failed brews automatically. Growth tonic is poured on the garden beds for one extra day of growth that night. Warming draught restores 25 energy once a day. Bitter draught has no use. Calming tea is sold through the order box from 0.4.

Every name, property, recipe, potion effect, cost and the starting equipment in 0.3 is provisional test content, except calming tea, its recipe and the way properties are revealed and recorded, which the creator approved. Schema 3 saves from 0.2 migrate to schema 4 automatically when loaded or imported, keeping the garden, inventory and journal. Schema 4 saves cannot load in earlier builds, so export a backup first.

## 0.4 — Making a living

The order box is outside the cottage and appears on the Home screen. A new game starts with one request in it. Accept a request, brew what it asks for, and fulfill it at home to collect the coins. A new request arrives overnight while the box holds fewer than three, requests never expire, and a declined request is gone. Customers ask for calming tea (6 coins each), warming draught (8) and growth tonic (10). In town, Supplies sells a silverleaf seed (2), an emberroot seed (3), Dust (6) and a pantry meal (4). The parents' free meals are unchanged, so running out of coins never blocks a meal.

Apart from the first request (a neighbor, one calming tea, 6 coins), which the creator approved, every customer, price, request, shop item, the starting purse of 0 coins and the word "coins" in 0.4 is provisional test content. Schema 4 saves from 0.3 migrate to schema 5 automatically when loaded or imported, keeping everything and adding an empty purse and the first request. Schema 5 saves cannot load in earlier builds, so export a backup first.

## 0.5 — World and community

Each day has weather, shown beside the time. Clear days change nothing. Rain waters the garden for you, adds one day to the garden's Dust reserve and doubles the wild herbs from foraging. Mist adds one day to the Dust reserve and does not water. A storm is announced in the morning and destroys some unprotected plants that night, leaving their spaces empty for replanting, so anything ready can be harvested first. Nothing protects plants yet.

The moon runs a 28-day cycle with a full moon on day 15. Foraging in the woods during the Night phase of a full-moon day has a chance of finding a rare mushroom. Rare mushrooms have no use yet.

Asher and Fran run a small farm with their small daughter, Mitzie. They are in town, and each can be talked to once a day for 1 friendship. The first calming tea request is theirs, for Mitzie's nightmares, and fulfilling one of their requests gives Asher and Fran friendship based on the potion's difficulty (see 0.5.1). Friendship numbers are shown for testing. Shops and people keep no hours yet.

The weather kinds and effects, the moon length, the mushrooms and the family are the creator's. The numbers are provisional: weather odds of 55% clear, 20% rain, 15% mist and 10% storm, a 25% chance per plant in a storm, a 50% mushroom chance per forage, the friendship gains, and the lines the family say. Schema 5 saves from 0.4 migrate to schema 6 automatically, keeping everything; the day of migration is clear. Schema 6 saves cannot load in earlier builds, so export a backup first.

## 0.5.1 — Harvest all, difficulty and the town map

The garden has a Harvest all ready plants button for testing. It harvests every ready plant at the usual 3 energy each and stops when energy runs out.

Fulfilling a request for a named customer gives friendship equal to the potion's difficulty times the quantity. Difficulty is the creator's rule: for each ingredient, the days its plant takes to fully grow, plus 1 if it needs processing. Calming tea is 5 (dried silverleaf 3 + 1, dried wild herbs 0 + 1), growth tonic is 9 and warming draught is 5. Foraged herbs count as 0 days. The recipe counted is the family book's inherited one, or the easiest pair when the book has none, which is a stand-in because the game does not track how each potion was brewed.

Town shows a map. It is a reference diagram, and clicking a place shows a placeholder name and detail. The layout follows the creator's description; every name and detail is generic. The save format is unchanged from 0.5.

## 0.5.2 — Interface and friendship changes

- Each villager you do not talk to loses 1 friendship when you sleep, and friendship stops at 0. Fulfilling a request does not count as talking.
- The journal clears each time you sleep.
- Town has one Talk with a neighbor activity that asks who to talk with. The separate People section is gone, and the anonymous neighbor chat is retired.
- In the garden, pick a seed, then click an empty space to plant it. Click a ready plant to harvest it. Clicking a growing plant shows its details and the Remove button.
- The family recipe book opens as its own page from the side panel, with collapsible Recipes, Ingredients and Failed brews sections. A recipe you know can be brewed from the book when you are home with the ingredients, and the kettle on the workbench works as before.

The save format is unchanged from 0.5.

## 0.6 — Townspeople, senses potions and quests

- **Travel by map.** The side panel has a Map button. Click a place to go there. Your cottage, garden and the woods are their own places; every building in town leads to Town for now. The mountains, mine, hot springs and roads cannot be reached yet.
- **Townspeople.** Thirteen people live in the houses and work in the shops. Talk with a neighbor lists them all. Selecting a place on the map while you are in town shows who lives or works there. Everyone except Asher, Fran and Mitzie has a placeholder name and generic lines.
- **Senses potions.** Rare mushrooms can be dried or ground. Sight potion is rare mushrooms and silverleaf leaves; hearing is rare mushrooms and dried wild herbs; scent is dried mushrooms and dried silverleaf; taste is dried mushrooms and wild herbs; touch is ground mushrooms and ground emberroot. Sight adds a handful of herbs to each forage for the day. Touch gives a 50% chance of extra Dust when panning for the day. Scent reveals one unlearned property of an ingredient you are holding. Taste waits for dinner parties, and hearing has no effect yet.
- **Mitzie's nightmares.** The family's talk changes as the quest moves: worry before the tea, thanks after it, then noises when you forage at night on a new moon (day 1 of the lunar cycle), then clues from Asher, Fran and Mitzie. The last step, fetching a plant from the wilderness, is not built. Notes under the order box show where each quest stands.
- **Love potion letter.** It arrives the morning after the first tea is delivered, signed by Tobias. Talking to him leads to a dinner invitation, which waits for dinner parties.
- **Greenhouse.** After the first storm that destroys a plant, Corin the carpenter offers to build one for 1000 coins. Once built, storms no longer damage the garden.
- **Seeds.** Harvesting no longer returns a seed. The starting seeds are kept, and more come from Supplies in town.

Schema 6 saves from 0.5 migrate to schema 7 automatically, keeping everything. Schema 7 saves cannot load in earlier builds, so export a backup first.

## 0.6.1 — Buildings as places

- Each building on the map is its own place. Supplies are bought at the supplies seller's shop, meals with your parents happen at their home, and Corin's greenhouse offer is at his workshop. The market square, empty storefront and cemetery can be visited. The mountains, mine, hot springs and roads still cannot.
- Talk with a neighbor offers only the people who live or work where you are standing. Until schedules exist, a person can be found at home or at work at any time, once a day.
- The order box no longer carries quest hints. Mitzie now says the monster comes out when there is no moon, and the night noises can only happen after someone in the family has spoken to you about the tea working.
- The kettle always shows a Brew button, greyed out with the reason when you hold fewer than two ingredients. Recipe book Brew buttons stack under the recipe on a narrow window.
- The week runs Sunday to Saturday, so day 1 of a new game is a Sunday.

Schema 7 saves from 0.6 load as schema 8 with nothing lost; a save standing in Town is in the market square.

## 0.7 — The bear and the wardbush

- Herbs are dried before they are ground. Emberroot roots and rare mushrooms go on the drying rack overnight, and the mortar takes only the dried ones. Raw emberroot roots can still go in the kettle.
- Asher and Fran ask for Mitzie's calming tea once, as the first request of a new game. That request cannot be declined until it is filled. Later calming tea requests come from the innkeepers, the tavern keeper and sometimes the farm family, with no note.
- After the tea, Mitzie tells you one new thing about the monster each day you talk with her. The fourth clue names it as a bear and describes a bush it will not pass.
- The wilderness opens on the map once you know about the bush. Each search costs 20 energy and has a 10% chance of finding a bush. Harvesting it costs 10 energy and gives 3 handfuls of leaves. Harvesting with care costs 25 energy and also saves a cutting.
- Give Asher a cutting at the farm and he plants it under Mitzie's window. The family thanks you once and then goes back to everyday talk.
- Wardbush leaves and emberroot roots brew a repelling potion. It has no effect yet.

Schema 7 and 8 saves load as schema 9 with nothing lost. Ground emberroot and ground mushrooms already held are kept.

`node tools/build-standalone.cjs` writes a single-file copy of the game (`the-dimming-play.html`).

## 0.8 — Dinner parties, creatures and the roster

- **Small fixes:** Mitzie's line after the tea no longer mentions the moon. The love potion arrives as a normal order from Tobias. It cannot be made, fulfilled or declined, and it closes unpaid after the meal with him.
- **Townspeople:** twenty people. Seven are new (Wren, Jory, Maren, Edda, Sable, Tam, Dell), so the inn and tavern have day and night staff. Four single women and six single men. Tobias likes Maren.
- **Dinner parties:** at friendship 10 a person can be invited from the mailbox in the market square, for any meal on a later day, at your cottage or the tavern. The small table seats you and one guest. Corin sells a big table (150 coins, seats six) and chairs (20 coins each). At home every person at the table needs a pantry meal. The tavern needs a reservation made there before the day and costs 6 coins a head plus 10. During the meal the day waits. Each guest gives +5 friendship if you talked to them and +2 if you did not. Missing a meal costs 5 friendship with everyone at it.
- **Being invited:** after the bush is planted Asher and Fran invite you to dinner at the farm. Any item works as a gift and gives +5 with each of them; without a gift it is +2.
- **Creatures:** the mountains can now be visited. The mountains and the wilderness are dangerous at any hour and the woods at night. Up to four animals are near each day. Each thing you do there has a 30% chance of meeting one. A hostile animal (bear, wolf, wild boar, mountain lion) costs 30 energy and sends you home. A calm one (deer, mountain goat, rabbit, fox, grouse) is only described.
- **Potions:** the repelling potion turns hostile animals away until you sleep. The hearing potion, drunk in a dangerous place, tells you how many animals are near, in which direction, and whether each is large or small.

Schema 9 saves load as schema 10 with nothing lost. A love letter already received becomes the order.

## 0.12 — Cooking from real recipes

- **Kitchen:** a fourth room of the cottage, through the doorway on the left of the main room. Click the cutting board, choose what goes on it and click the knife to cut it. Click the pot, the frying pan or the gridiron to see what it cooks.
- **Cookbook:** seventeen dishes, each a real recipe from The Forme of Cury (about 1390). It opens from the book in the kitchen or the Cookbook button at the side.
- **Dishes:** one cooking makes two meals. A dish can be eaten at home for breakfast, lunch or dinner, served at a meal with company, sold to Dell or taken as a gift.
- **Family recipe book:** now shows all sixteen potion recipes.
- **New things:** dried beans, vinegar, pork, goose, garlic, parsley, apples, wine and olive oil; geese at the farm; hare, partridge and pheasant in the wilds. The river's fish are roach, tench, pike and eel.
- **For testing:** a new game holds the kitchen tools and five of every cookbook ingredient.
- **Save:** schema 19. Older saves load with everything they hold and are given the kitchen tools they lack.

## 0.11 — Fishing and flowers

- **River bank:** a new place, reached from the market square. On a day when the fish are rising it shows one to three outlines, small, medium or large. Click one to cast for it.
- **Bait:** worms catch a small fish, bread a medium fish, and a small fish a large one. The wrong bait is lost and the fish stays. A cast needs the rod and the hooks and costs 10 energy.
- **Worms:** Dig for worms in the garden, three for 5 energy.
- **Flowers:** rose, lily, violet, iris, columbine and marigold grow in the garden from seed sold by Petra. Picked flowers can be sold to Dell or taken as the gift to a meal.
- **For testing:** a new game holds a rod, hooks, 10 worms and 5 bread.
- **Save:** schema 18. Older saves load with everything they hold.

## 0.10.5 — Failed brews that teach

- **Failed brews:** when a brew fails, the journal says which two of the three herbs belong together and which one does not fit, or that the three have nothing in common. The family book keeps the same line beside each failed brew, and the kettle shows it when you pick a mix you have already tried.
- **Save:** unchanged, schema 17.

## 0.10.4 — Three-herb potions

This replaces what the sections below say about brewing fresh herbs, brewing two ingredients and unnamed potions.

- **Tidying:** you can tidy the cottage again whenever it is untidy.
- **The kettle:** it takes three different ingredients, and only dried or ground ones. Fresh herbs go on the drying rack first.
- **Potions:** sixteen, each with one recipe. Calming tea is dried valerian, dried mint and dried chamomile. Growth tonic is dried comfrey, dried chamomile and dried yarrow. New: a ward potion, a nightmare draught, a merry table potion and an antidote, which do nothing yet.
- **Failed brews:** any other three ingredients make a murky brew that is thrown out and noted in the family book.
- **Finding recipes:** the family book lists what you know of each ingredient. Three ingredients that share a property make that potion. The scent potion reveals a property.
- **Test herbs:** a new game starts with 20 of each herb, fresh, dried and ground.
- **Save:** older saves load as schema 17. Unnamed potions you hold are kept and can be sold to Dell. The recipe book is rewritten with the two family recipes.

## 0.10.3 — Seeds you can plant, and herbs to test with

- **Seeds:** a game begun before 0.10.2 held only silverleaf and emberroot seeds, which can no longer be planted. Opening it now gives six seeds each of mint, valerian, comfrey and chamomile. The old seeds are kept and can be sold to Dell.
- **Test herbs:** a new game starts with 20 of each of the sixteen herbs. This is for testing and will be removed later.
- **Save:** schema 15 saves load as schema 16.

## 0.10.2 — Real herbs

This replaces what the older sections below say about silverleaf, emberroot, wild herbs, rare mushrooms and the wardbush.

- **Ingredients:** the invented plants are gone. Potions are made from the sixteen real herbs Petra sells as seed. A new game starts with mint, valerian, comfrey and chamomile seeds.
- **Fresh or dried:** a herb can go in the kettle fresh, or be dried on the rack first. The fresh herb and the dried herb are different ingredients and make different potions. Valerian and comfrey roots can be ground once dried.
- **Recipes:** calming tea is dried valerian and mint. The family book also holds growth tonic, which is comfrey and chamomile. Ten more named potions are there to be found, among them a sleep potion and a healing potion. Every other pair makes an unnamed potion.
- **Foraging:** the woodland path gives a handful of a herb that grows wild and is in season. Nothing grows there in winter.
- **Bearbane:** the wardbush is now called bearbane. Each search of the wilderness has a 10% chance of finding it, and the fifth search in a row always does.
- **Save:** schema 14 saves load as schema 15. Silverleaf, emberroot, wild herbs and mushrooms you hold are kept and can be sold to Dell; beds growing silverleaf or emberroot are cleared and the seed returned.

## 0.10.1 — Tools and tackle

- **Kitchen tools:** Petra sells a cooking pot, a bakestone, a hand quern and tallow candles. Corin sells a cutting board, pail, butter churn, cheese press and barrel at his workshop.
- **Tackle and field tools:** Corin sells a fishing rod and line and a handcart. Dell sells the metal goods, since there is no smith in town yet: knives, a frying pan, spit, gridiron, brass pot, fish hooks, snares, an axe, spade, pick, and hammer and chisel.
- Nothing uses these yet. They can be bought, carried, given and sold. Hover over one in the inventory to read what it is for.
- **Save:** schema 13 saves load as schema 14 with nothing lost.

## 0.10 — Item records, prices and selling

- **Items:** every item has a type, a listed price, a shape and a colour. The inventory list shows the shape beside each name; hover over a row for its type and price.
- **Goods:** Petra sells salt, flour and dried peas. Asher and Fran's farm sells eggs, milk, butter, cheese, honey, bacon, chicken and vegetables. Ansel's stall in the market square sells vegetables and pasties, Nell sells bread at the bakehouse, and Bram sells ale. Dell's stall sells what cannot be got in town: spices, sugar, almonds, raisins, mandrake root, frankincense and myrrh. Some goods are sold only in their seasons. These can be carried, given as a gift at a meal and sold. They cannot be cooked, eaten or brewed yet.
- **Medicinal herbs:** Petra sells seed for sixteen herbs from medieval herbals, such as sage, rue, betony, chamomile, poppy and vervain. Each grows in its own seasons under the garden rules. Hover over a harvested herb in the inventory to read what it was used for. The garden shows only the seeds you are carrying.
- **Selling to Dell:** click Dell in the market square. Highlighted items are ones he will buy; click one to sell it, or switch to selling all of a kind. He pays half the listed price. The coins and his receipt arrive the next morning, and the receipt can be read at the order box.
- **The farm:** a milk cow, pigs and bee skeps have joined the hens. The cow and the pigs can be petted.
- **Save:** schema 12 saves load as schema 13 with nothing lost.

## 0.9.1 — Testing notes on 0.9

- **Mess:** drying, grinding and brewing leave scraps, and rain brings in dirt. A messy cottage costs Energy on waking and lowers what guests think of a meal at home. The broom clears it.
- **Pop ups:** click the order box to read and accept orders; accepted orders hang on the hearth, three at most, and are filled or declined there. Click the drying rack or the mortar to see what you carry as coloured shapes, with what fits highlighted. Click the mailbox in the market square to send invitations.
- **Bed:** the bed ends the day at any time and asks first if tasks remain.
- **Potions:** each potion has one recipe. Every other pair of prepared ingredients makes an unnamed potion, UP1 to UP11. Fresh ingredients fail in a brew.
- **Ways out:** the Dust mill is on its own road between the road to town and the mountains. The south road leaves the market square for the wilderness. The mountains show the mine's cave. Clicking the words of a way out travels too.
- **Small things:** the cat, hens and crows can be petted; observing the stream tells you about the fish; the eatery is now the bakehouse; people are talked with by clicking them.

## 0.9 — Scenes, exits and cottage rooms

- **Scenes:** every place is drawn as a simple diagram in the town map's style, above the activities. Things in the drawing can be clicked: the broom tidies, the washstand washes, the bed sleeps, the rocking chair begins the night, a person talks, a garden space plants or harvests. Other things (hearth, drying rack, order box, mailbox, shop shelves) jump to their panel below. Everything that could be done before can still be done from the lists under the scene.
- **Ways out:** the cottage leads to the garden. The garden leads to the cottage, Asher and Fran's farm and the road to town. The road leads to the woods, the market square and the south road to the wilderness. The woods lead to the mountains. Every building opens off the market square. (Changed in 0.9.1, above.)
- **Map:** the map still travels, to places you have already been. A new game knows the cottage, the garden and your parents' home; walk to a place once to add it.
- **Cottage rooms:** main room (hearth and kettle, table and chairs, rocking chair, broom, order box, door to the garden), workroom (drying rack, mortar, recipe book) and sleeping corner (bed, washstand). Each room shows only what is in it. The big table, extra chairs and hanging herbs appear when the save has them.
- **Health:** the status bar shows Energy and Health as two bars. Nothing lowers Health yet.
- **Pictures:** `docs/scene-bases/` holds a base picture of every scene to attach in ChatGPT with its prompt from `docs/image-prompts.md`. Save scene picture at the bottom of the page saves the base for the scene on screen. Put a finished picture in a `pictures` folder beside the game, named as the prompts file says, and the game shows it in place of the diagram. `node tools/export-scene-bases.cjs` rewrites the bases.

Schema 10 saves from 0.8 load as schema 11 with nothing lost. Every place the old save could reach counts as visited, and Health starts full.
