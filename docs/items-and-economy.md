# Items and economy

**Status:** proposal, 2026-12-30. Nothing here is built. The creator's requirements are D-102 to D-104 and D-110 to D-114 in `docs/game-design.md`. The lists and numbers below are proposals to be accepted, changed or replaced. Prices marked **checked** come from a source in `docs/historical-reference.md`. Prices marked **estimate** are reasoned from checked prices and need research task R-02 or R-04 before they count as realistic.

## 1. What a coin is worth

**Proposal: 1 coin = 1 farthing, a quarter of a medieval penny, at English prices of about 1300 to 1350.**

This fits the prices already in the build without changing any of them:

| In the build | Coins | In pence | History (checked) |
|---|---|---|---|
| Pantry meal | 4 | 1d | A groom's food for a day cost about 1d |
| Tavern meal | 6 | 1.5d | A day's food at an inn in 1331 came to about 2d a head |
| Calming tea | 6 | 1.5d | Most of a labourer's day wage of 2d |
| Chair | 20 | 5d | A chair was 3d |
| Big table | 150 | 3s 1.5d | A plain table was 6d. The build's price is high |
| Greenhouse | 1000 | about 1 pound | A one-bay cottage cost 2 pounds to build |

A labourer earned about 8 coins a day. Use that as the yardstick for every new price: an item that costs 8 coins costs a day's unskilled work.

Checked prices converted to coins:

| Thing | Coins | Thing | Coins |
|---|---|---|---|
| Cow | 288 to 452 | Eggs | 6 for 1 |
| Ox | 629 | Cheese, 1 lb | 2 |
| Sheep | 68 | Ale, 1 gallon | 3 to 6 |
| Pig | 96 to 144 | Salted herring | 2 for 1 |
| Hen | 2 to 4 | Pepper, 1 oz | 12 |
| Goose | 24 | Tallow candles, 1 lb | 6 |
| Draught horse | 480 to 960 | Wax candles, 1 lb | 26 |
| Axe | 20 | Brass pot | 96 |
| Spade | 12 | Ceramic cooking pot | 2 |
| Bucket | 24 | Barrel | 12 |
| Chest | 24 | Plain table | 24 |
| Mattress | 8 | Sheet | 16 |
| Basin and ewer | 32 and up | Shoes | 24 |
| Iron-bound cart | 192 | Anvil | 960 |

## 2. Item record (proposed)

Every item gets one definition with these fields, so that shops, storage, cooking, gifts and likes all read the same data:

- `id`, `name`
- `category`: ingredient, dish, tool, tackle, material, flower, gem, gift, furniture, potion, seed
- `value`: base price in coins
- `tags`: what the item counts as for likes and recipes, for example `meat`, `fish`, `dairy`, `sweet`, `flower`, `gem`, `fur`
- `keeps`: days before it spoils, or none
- `source`: where it comes from
- `needs`: the tool or station required to get or make it

The 28 items already in `ITEMS` keep their ids.

## 3. Catalog (proposed first set)

### Food ingredients

| Item | Source | Needs | Coins | Price basis |
|---|---|---|---|---|
| Eggs (6) | Farm hens | | 1 | Checked |
| Milk (gallon) | Farm cow | Pail | 2 | Estimate |
| Butter (lb) | Milk | Churn | 4 | Estimate |
| Cheese (lb) | Milk | Pot, rennet, cheese press | 2 | Checked |
| Honey (lb) | Farm bee skeps | | 6 | Estimate |
| Salt (lb) | Dell, supplies shop | | 2 | Estimate |
| Flour (lb) | Grain ground at a mill | | 1 | Estimate |
| Peas, beans (lb) | Farm, supplies shop | | 1 | Estimate |
| Onion, leek, cabbage, turnip | Farm kitchen garden; later the player's garden | | 1 | Estimate |
| Lard or tallow (lb) | Pig, cow, game | Knife, pot | 2 | Estimate |
| Fish, small, medium, large | River bank | Rod, line, hook, bait | 1, 3, 8 | Estimate; herring checked |
| Beef (lb) | Farm cow | Knife | 1, prime joints 2 | Estimate |
| Pork, bacon (lb) | Farm pig | Knife, salt | 1 to 2 | Estimate |
| Chicken | Farm | Knife | 2 to 4 | Checked |
| Venison, boar, bear, rabbit, grouse | Wild animals | Field dressing | See section 5 | Estimate |
| Wild herbs, rare mushrooms | Built | | | Usable as food later (D-95) |
| Ale (gallon) | Tavern, home brewing later | | 4 | Checked |
| Pepper and other spices (oz) | Dell | | 12 | Checked |

Flour raises a point about the build: the mill is a Dust mill. A real village mill ground grain. Whether Garrick and Lise also grind grain is question Q-09.

### Kitchen and ingredient-making tools

The creator asked for what a business owner in a town this size would have, and noted that boiling water already exists. The historical kitchen is a hearth, with no stove.

| Tool | Does | Have at start? | Coins | Price basis |
|---|---|---|---|---|
| Hearth with pot hook | Heat for everything | Yes, part of the cottage | | |
| Kettle | Boils water, brews | Yes (built) | | |
| Cooking pot, ceramic | Pottage, stews, boiling | Proposed yes | 2 | Checked |
| Brass pot | Larger batches, lasts | No | 96 | Checked |
| Knife and cutting board | Cut, gut, slice | Proposed yes | 6 | Estimate |
| Frying pan | Fry | No | 16 | Estimate |
| Spit | Roast | No | 12 | Estimate |
| Gridiron or brandreth | Grill, stand pots | No | 12 | Estimate |
| Bakestone | Flat breads, cakes | No | 4 | Estimate |
| Bread oven | Bread, pies | No; housing upgrade, or use the bakehouse | 120 | Estimate |
| Mortar and pestle | Grind | Yes (built) | | |
| Hand quern | Grind grain | No | 24 | Estimate |
| Butter churn | Butter | No | 12 | Estimate |
| Cheese press | Cheese | No | 16 | Estimate |
| Salting trough or barrel | Salt meat and fish | No | 12 | Checked (barrel) |
| Smoking rack | Smoke meat and fish | No; housing upgrade | 40 | Estimate |
| Pail | Milk, water | Proposed yes | 24 | Checked (bucket) |

### Tackle and field tools

| Tool | Does | Coins | Made by |
|---|---|---|---|
| Fishing rod and horsehair line | Fish | 8 | Corin, or made by the player later |
| Hooks (5) | Fish | 2 | Smith |
| Bait: worms, bread paste, maggots, small fish | Each attracts certain fish | 0 to 1 | Dug, made, or caught |
| Skinning knife | Field dressing | 8 | Smith |
| Snares | Rabbits and birds | 2 | Hunter |
| Pick | Mining | 20 | Smith |
| Hammer and chisel | Mining gems | 16 | Smith |
| Axe | Firewood | 20 (checked) | Smith |
| Handcart | Carry a medium carcass | 60 | Corin |

### Flowers (garden and wild)

Rose, lavender, violet, lily, marigold, chamomile, primrose, iris, peony. Each is a seed bought in town (D-75), a garden plant with its own season, and a gift. Rose and lavender are already named in the creator's love potion notes (section 3 of the design document). The hot spring flower (I-003) is the wild one.

### Gems and stones

Rock crystal, amethyst, garnet, agate, jasper and jet from the mining area and stream gravels; amber from Dell. Each is a gift, a thing to sell, and, crushed, an ingredient for powerful recipes (D-03).

### Gifts

Anything can be given, as in the build. Proposed gift categories for likes and dislikes: flowers, gems, food and drink, potions and teas, furs and leather goods, and crafted things (a carved spoon, a candle, soap).

## 4. Livestock at the farm (D-103)

Asher and Fran's farm already has hens, eggs, a kitchen garden and a cat in its lines. Proposed animals and what the player can buy from the farm:

| Animal | Gives | When |
|---|---|---|
| Hens | Eggs | Daily, fewer in winter |
| Milk cow | Milk, then butter and cheese | Daily in spring to autumn |
| Sheep | Wool, milk, mutton | Shearing in early summer |
| Pigs | Pork, bacon, lard | Slaughtered in late autumn |
| Geese | Meat, feathers | Autumn |
| Bees | Honey, wax | Late summer |
| Oxen | Ploughing; beef and hide at the end of their working life | |

Whether the player can later own animals at the cottage is already established as a goal (D-25) and stays later.

## 5. What an animal is worth (D-110, D-111, D-114)

The rule the creator set: each animal has a full value, broken into a price per part. The player can sell it whole, sell some parts, and process others.

Proposed pricing rule: the parts add up to a little more than the whole animal, because taking it apart is work. A whole undressed carcass sells for less again, because the buyer has to do everything.

### The cow, worked through

A cow sold for 9s 5d in the mid-14th century (checked), which is 452 coins. The split below is an estimate.

| Part | Amount | Coins | Who wants it | Used for |
|---|---|---|---|---|
| Prime joints (loin, rib) | 40 lb | 80 | Tavern, inn, wealthier households | Roasts. "Steak" as a cut is late medieval; the game can call them prime joints or collops |
| Other beef | 200 lb | 200 | Tavern, eatery, households | Stews, pies, salt beef |
| Raw hide | 1 | 96 | Tanner | Leather |
| Tallow and suet | 25 lb | 50 | Chandler, soap makers, the herbalist | Candles, soap, salves |
| Tongue, heart, liver, kidneys, tripe | | 30 | Cooks | Eaten fresh |
| Horns | 2 | 8 | Horner (east town) | Cups, combs, spoons, lantern panes |
| Bones, marrow bones, hooves | | 12 | Cooks, glue makers, knife makers | Broth and marrow, glue, handles, needles |
| Gut, bladder, sinew, blood | | 12 | Cooks, hunter | Sausage skins, blood pudding, thread |
| **Parts total** | | **488** | | |
| **Sold whole and live** | | **452** | Farmer, butcher | |

Cured leather from the same hide: about 220 coins (estimate), a little over twice the raw hide. The tanner adds a year in the bark pits for sole leather, the bark, and the labour.

### Wild animals (all estimates)

| Animal | Meat | Hide or pelt | Other parts | Parts total |
|---|---|---|---|---|
| Bear | Paws 48; thighs and hams 120; other meat 90. Must be cooked through | Pelt with head and claws on 240; with them cut off 160 | Fat 120 (a remedy and an herbalist's ingredient); teeth and claws loose 32; heart, liver, tongue 16; bones and sinew 10 | about 675 |
| Deer | Venison 180 | Hide 48 | Antlers 24 (stags); tallow 10; heart and liver 8; sinew and bone 6 | about 275 |
| Wild boar | Meat 180; lard 40 | Hide 24 | Tusks 16; bristles 6; organs 8 | about 275 |
| Wolf | Not eaten | Pelt 60 | Teeth 6; a bounty is possible | about 65 |
| Lynx (the build's "mountain lion") | Not eaten | Pelt 120 | Claws 4 | about 125 |
| Chamois or ibex (the build's "mountain goat") | Meat 50 | Hide 20 | Horns 6 | about 75 |
| Fox | Not eaten | Pelt 24 | | 24 |
| Rabbit | Meat 4 | Skin 2 | | 6 |
| Grouse | Meat 3 | | Feathers 1 | 4 |

### Field dressing (D-111)

Proposed skill tiers:

| Skill | What the player can do on the spot | What it yields |
|---|---|---|
| None | Nothing. Carry a small animal home whole; for a large one, sell it where it lies to the hunter, or pay for a cart | Whole carcass price, about 60% of the parts total, less the cart fee |
| Basic | Gut and quarter | Meat and a rough hide worth half. No rug-grade pelt, no fat, no small parts |
| Skilled | Full harvest | Every part. The player chooses pelt with head and claws on (rug grade) or teeth and claws separately |

After that, each part can be sold, cooked, or sent on:

| Part | In town | Through Dell to the east town |
|---|---|---|
| Meat | Sell to Edda, Nell or households; cook; salt or smoke | Sell to the butcher in bulk |
| Hide | Sell raw to the tanner, or pay him to cure it and take the leather | Leather to a shoemaker or saddler |
| Fur pelt | The tanner cures it with the fur on | The furrier makes a rug, with head and claws, or a lined cloak |
| Fat and tallow | The herbalist's own salves and soap; sell to Petra | Chandler |
| Horn, antler, bone, teeth, claws | Smith and Corin for handles; gifts | Horner, charm sellers |

Time: real tanning took weeks to a year. Proposed game time is 7 days for a fur pelt and 28 days for leather, with the real figures kept in the historical reference.

## 6. Storage (D-105, "places to put these things")

Proposed: every item lives in a place. The player carries a limited load. The cottage holds the rest in containers that are furniture, each with a capacity and a kind.

| Container | Holds | Start? | Coins |
|---|---|---|---|
| Basket | What the player carries | Yes | |
| Shelf | Dried herbs, potions | Yes | |
| Chest | Tools, materials, gifts | One | 24 (checked) |
| Pantry shelf | Food that keeps | Yes | |
| Cold cellar | Milk, meat, fish; slows spoiling | No; upgrade | 200 (estimate) |
| Salt barrel | Salted meat and fish | No | 12 (checked) |
| Flower vase, gem box | Gifts on show in the room picture | No | 4, 8 |

Spoiling and carry limits add rules the game does not have now. Both are question Q-10.
