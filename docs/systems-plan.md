# Systems plan

**Status:** proposal, 2026-12-30. Nothing here is built. Each section starts with what the creator said (her decision number in `docs/game-design.md`), then the simplest version that satisfies it, then what she said comes later. Numbers are stand-ins.

## 1. Scene screens (D-105, D-116)

**Creator:** static interior and exterior images for everything, so the game is not walls of buttons; arrows or entry and exit points that lead to the correct location; clicking the cottage shows the inside of a rustic cottage with a clear view of the items in the room you are in.

**First version:**
- A scene is a picture, a list of hotspots (a rectangle, a label, an action) and a list of exits (a rectangle, a label, a destination scene).
- Hotspots come from the same game rules as today's buttons. The picture is only a new way to press them. `src/game.js` does not learn about pictures.
- The cottage has rooms: main room (hearth, kettle, table, chairs, rocking chair), workroom (drying rack, mortar, shelves, recipe book), sleeping corner (bed, chest). Each room lists the furniture and containers the save says are there.
- Decided 2026-12-30 (D-122): each scene is drawn as a simple diagram, the same way the town map was. The diagram is the scene until a painted picture exists, and it is the base the creator gives ChatGPT. Painted pictures can arrive one at a time.

**Later:** day and night versions of each picture, weather overlays, people drawn in scenes.

## 2. Fishing (D-106)

**Creator:** a static image of a river with the outlines of small, medium or large fish, at random, that for now you click to catch. With the right bait they bite and you catch it. A minigame later.

**First version:**
- Place: the river bank, reached from the bridge.
- Needs a rod, a hook and one bait in the basket. Each cast costs energy and one bait.
- Opening the screen draws one to three fish outlines from the save's seed: small, medium or large.
- Each bait suits certain sizes. Clicking an outline with a suitable bait catches that fish. With the wrong bait it does not bite and the bait is still spent.
- Fish are items by size at first. Named kinds (perch and pike are already in Tam's lines) come with the minigame.

**Built in 0.11** (GDD section 30), with these differences from the list above: the river bank is reached from the market square; the hook is kept; the outlines are fixed for the day and a quiet day shows none; worms catch small fish, bread medium and a small fish large.

**Later:** the minigame, named species by season and time of day, nets and traps, Tam teaching.

## 3. Cooking (D-107, D-95)

**Creator:** you click the tool you need, then go to a screen for it. For cutting, you zoom into the item on a cutting board, then click the knife to cut it. As simple as possible for now. Later, real recipes where you choose to dice, julienne or slice. The kitchen has the standard things a business owner in a town this size or slightly larger would have.

**First version:**
- In the cottage main room the hearth, the cutting board and each cooking tool are hotspots.
- A recipe is a short list of steps. Each step names a tool, the inputs and the output. Example, pottage: cutting board (onion to chopped onion), pot on the hearth (water, peas, chopped onion, salt to pottage).
- Clicking a tool opens its screen with the ingredients that tool can take. One click does the step.
- A finished dish is a meal item. It can be eaten in a meal slot, served at a dinner party, or given.
- The rule that every meal fills energy whatever the food stays (D-33). Dishes differ in who likes them, what they cost and what they are worth.
- The generic pantry meal stays as the plain fallback.
- First recipes (proposed): boiled eggs, pottage, fried fish, roast joint, meat stew, mushroom pottage, honey cakes, butter, cheese.

**Built in 0.12** (GDD section 31), with these differences from the list above: the kitchen is a fourth room of the cottage; the recipes are seventeen real ones from The Forme of Cury and replace the nine proposed; a recipe is one step at its tool, with cutting as a separate step at the board; one cooking makes two meals; butter and cheese are not made yet.

**Later:** cut styles (dice, julienne, slice) as choices that change the dish, recipe discovery, cooking skill, the taste potion's +5 (D-70), bread at the bakehouse or a home oven.

## 4. Likes, dislikes and gifts (D-93, D-102)

**Creator:** each person has likes and dislikes, told in chit chat only after a party with them is scheduled. Party success is the right meal for each guest and talking to each guest. For this we need more items: food and gifts.

**First version:**
- Each person gets two liked dishes or food tags, one disliked, one liked gift category and one disliked.
- They are rolled on tables as the roster was (D-99) and sent to the creator for approval before going in.
- After an invitation is scheduled, each daily talk with that guest reveals one of them.
- At the table the player chooses a dish for each guest from what is in the pantry. Liked is the right meal. Neutral and disliked score lower.
- A gift in a liked category gives the full bonus that a generic gift gives now (D-94).

This cannot be built before dishes exist. It is the reason cooking comes before it.

## 5. Stats (D-109)

**Creator:** we also need stats, which will further favor the weight of combat.

**First version (proposed):**
- Three stats that grow by doing, in line with the practice rule (D-36): Strength (how hard the player hits), Agility (how often a dodge works), Endurance (how little a hit costs).
- Skills that gate yields: field dressing, fishing, cooking, mining. Each has three levels: none, basic, skilled.
- All of it visible on screen while the creator is testing, like friendship (D-59).

**Decided 2026-12-30 (D-123, correcting the first reading of D-121):** the player has Energy and Health, shown as two bars since 0.9. What damage does to each is still open. The paragraph below records the earlier question and is out of date where it says Energy is the only meter. The question was whether the player has a separate Health number or takes damage to Energy. The build has only Energy, and the established rescue rule (D-42) says running out of energy in a dangerous place gets the player carried home. Using Energy needs no new meter. This is question Q-05.

## 6. Combat (D-108, D-110)

**Creator:** you go wandering and see an image of the creature you encounter. A rock/paper/scissors combat minigame, but for attack and dodge, weighted in favor of the player. The player takes a little damage and is not at risk of dying any time soon. At 0 health the creature dies and has to be field dressed.

**First version (proposed):**
- An encounter opens a screen with the creature's picture, its health and the player's.
- Each round the creature shows a tell and the player picks a move. Three moves: Strike, Dodge, Guard. The creature Lunges, Swipes or Hesitates. Dodge beats a Lunge and gives a free hit. Guard beats a Swipe. Strike beats a Hesitate.
- The weighting: the tell is honest most of the time (stand-in 70%), and the stats raise that and the damage dealt.
- A wrong pick costs a small amount, a stand-in of 5.
- The player can leave at any round. Running out sends the player home by the rescue rule. Nothing kills the player.
- Calm animals do not fight. Hunting them (snares, a bow) is a separate later feature.
- The repelling potion and the hearing potion keep working as built.
- At 0 the creature dies and the field dressing screen opens. Its rules are in `docs/items-and-economy.md` section 5.

Three moves was accepted as the default on 2026-12-30 (D-120). The magical creatures are still not chosen (D-96).

## 7. Housing upgrades (D-105)

**Creator:** we need housing upgrades and places to put these things.

**First version (proposed):** upgrades are bought from Corin or the smith and appear in the room picture.

| Upgrade | Unlocks |
|---|---|
| Big table and chairs | Built in 0.8 |
| Chests and shelves | More storage |
| Cold cellar | Keeps milk, meat and fish |
| Bread oven | Bread and pies at home |
| Smoking rack and salt barrel | Keeping meat and fish |
| Wash tub | Bathing at home |
| Second room | More furniture and a bigger table area |
| Hen coop, bee skep | Eggs and honey at home; ties to owning animals |
| Greenhouse | Built in 0.6 |

## 8. Health and hygiene (D-117)

**Creator asked:** what was health and hygiene like, were there community baths, did people have a tub and heat it via cauldron and fire?

**Answer from the research:** both. Towns had public bathhouses, often built onto a bakery to share the oven's heat, and sweat baths were more common than tubs. At home people washed at a basin every day and bathed in a wooden tub filled with water heated over the fire. Hot springs were used as healing baths. Sources are in `docs/historical-reference.md` section 5.

**What fits the game (proposed):** the morning wash stays as built. The hot springs become the town's communal bath, which matches the creator's schedule note that some people go to the springs on some days (D-77). A wash tub is a housing upgrade. Soap, tooth powder and bath herbs become things the herbalist makes. No hygiene meter, in line with "few meaningful stats" (D-23).

## 9. Mining and gems (D-104, D-03)

**First version (proposed):** the mining area becomes reachable from the mountain trail. With a pick, a dig costs energy and gives stone, ore or, by a seeded roll, a gem. Gems are gifts and goods at first. Crushing them for recipes needs a tool the smith makes.

## 10. Flowers (D-104)

**First version (proposed):** flower seeds are sold at the supplies shop. They grow in the existing beds under the existing rules, each with its seasons. A picked flower is a gift and keeps for a few days.

**Built in 0.11** (GDD section 30): six flowers. A picked flower does not wilt, because spoiling is not decided, and it is given only as the gift taken to a meal.
