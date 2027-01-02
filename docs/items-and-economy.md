# Items and economy

**Status:** proposal, 2026-12-30, partly built in 0.10. Section 7 records what 0.10 built: the item record, the listed prices, shop stock, farm goods and selling to Dell. The rest is not built. The creator's requirements are D-102 to D-104 and D-110 to D-114 in `docs/game-design.md`. The lists and numbers below are proposals to be accepted, changed or replaced. Prices marked **checked** come from a source in `docs/historical-reference.md`. Prices marked **estimate** are reasoned from checked prices and need research task R-02 or R-04 before they count as realistic.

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
| Honey (lb) | Farm bee skeps | | 6 | Estimate. Replaced in 0.10 by a checked price: 7 coins a quart, see section 7 |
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

## 7. Built in 0.10

Built from the creator's go-ahead of 2026-12-30 (`docs/creator-notes/notes-after-0.9.1.md`, Entry 1). Sections 1 to 6 above remain the proposal for what is not built. Where this section and a section above differ, this section is what the game does.

### Listed prices

One coin is a farthing. **Checked** means the price converts a source in `docs/historical-reference.md` section 3. **Estimate** means it is reasoned from checked prices. **Game** means the thing is invented, and its price is set against the labourer's 8 coins a day and the prices the creator has approved.

| Item | Unit | Coins | Basis |
|---|---|---|---|
| Eggs | half dozen | 1 | Checked: 24 eggs for 1d |
| Cheese | pound | 2 | Checked: 80 lb for 3s 4d |
| Chicken | bird | 4 | Checked: a fowl for 1d; two chickens for 1d is also recorded |
| Ale | gallon | 4 | Checked: 0.75d to 1.5d a gallon |
| Pepper | ounce | 12 | Checked: 4s a pound in the mid-13th century; 1s to 3s a pound for spices in the 14th |
| Honey | quart | 7 | Checked: about 7d a gallon around 1350 |
| Butter | pound | 4 | Checked in part: a gallon of butter sold for about the same as a gallon of honey. The weight of a gallon of butter (about 8 lb) is the assistant's figure |
| Flour | pound | 1 | Estimate from checked wheat at 4s 6d to 6s 6d a quarter. The weight of a quarter (about 480 lb) and the miller's toll are the assistant's figures |
| Milk | gallon | 2 | Estimate; no source found |
| Bacon | pound | 2 | Estimate from the checked pig at 2s |
| Salt | pound | 1 | Estimate; no source found. Lowered from the proposal's 2 |
| Dried peas | pound | 1 | Estimate; no source found |
| Onions, leeks, turnips | bunch | 1 | Estimate; no source found |
| Cabbage | head | 1 | Estimate; no source found |
| Bread | loaf | 1 | Checked: bread was sold as farthing loaves |
| Pasties | one | 2 | Estimate |
| Ginger, cinnamon, sugar | ounce | 6 | Checked: spices at 1s to 3s a pound; 2s is used |
| Saffron | quarter ounce | 10 | Checked: 12s to 15s a pound |
| Almonds, raisins | pound | 8 | Checked: dried fruit and nuts at 1d to 4d a pound; 2d is used |
| Mandrake root | one | 48 | Game: six days' wages for a rare import |
| Frankincense, myrrh | ounce | 12 | Estimate, set level with pepper |
| Herb seeds (sage, rue, wormwood, hyssop, fennel, mint, chamomile, mugwort, yarrow, comfrey) | one | 2 | Game, level with silverleaf seed |
| Herb seeds (betony, poppy, henbane, valerian, vervain, St John's wort) | one | 3 | Game, level with emberroot seed |
| Harvested herbs | handful or root | 1 to 4 | Game: leaves 1 or 2, roots and poppy heads 3 or 4 |
| Dried herbs (0.10.2) | | 2 to 5 | Game: drying adds 1 to the fresh herb |
| Ground valerian; ground comfrey (0.10.2) | | 6; 5 | Game: grinding adds 1 to the dried root |
| Sleep potion; healing potion (0.10.2) | one | 16; 14 | Game. The sleep potion was 12; raised in 0.10.4 because its three ingredients list at 14 (stand-in) |
| Ward potion; nightmare draught; merry table potion; antidote (0.10.4) | one | 10; 10; 9; 9 | Game: two coins over the three ingredients (stand-in) |
| Calming tea | one | 11 | Game. Raised from 8 in 0.10.4 because its three ingredients list at 9 (stand-in). Before that it was 6, the creator's figure from the 0.4 review; raised in 0.10.2 because valerian and mint list at 6 together (stand-in) |
| Warming draught, growth tonic | one | 8, 10 | Game, unchanged from 0.4 |
| Dust; silverleaf seed; emberroot seed | one | 6; 2; 3 | Game, unchanged from 0.4 |
| Wild herbs; silverleaf leaves | handful | 1 | Game |
| Emberroot root | one | 3 | Game: the seed costs 3 and gives one root |
| Dried silverleaf; dried wild herbs | | 2 | Game: drying adds 1 |
| Dried emberroot; ground emberroot | | 4; 5 | Game: each step adds 1 |
| Wardbush leaves; dried; cutting | | 4; 5; 12 | Game: found on 1 search in 10 |
| Rare mushroom; dried; ground | | 24; 26; 28 | Game: three days' wages, found on one night in 28 |
| Sight, scent, taste, touch and hearing potions | one | 40 | Game: five days' wages |
| Repelling potion | one | 16 | Game |
| Bitter draught | one | 3 | Game: it has no known use |
| Unnamed potions UP12 to UP629 (0.10.2) | one | 4 to 13 | Game: the two ingredients plus 2, until each is named |
| Unnamed potions UP1 to UP11 | one | 8 to 56 | Game. Retired in 0.10.2: they were made from the invented ingredients and can no longer be brewed |
| Love potion | | none | It does not exist |

**Retired in 0.10.2 (creator, 2026-12-31):** silverleaf, emberroot, wild herbs, rare mushrooms and everything made from them keep the prices above so that a save holding some can sell them to Dell. They are not found, sold or made any more. Wardbush is now called Bearbane at the same prices.

A named potion that customers order always lists for more than its two ingredients. Drying and grinding always raise the price. Tests check both.

### Tools and tackle (0.10.1)

| Item | Coins | Basis | Seller |
|---|---|---|---|
| Cooking pot, earthenware | 2 | Checked: 0.5d | Petra |
| Bakestone | 4 | Estimate | Petra |
| Hand quern | 24 | Estimate | Petra |
| Tallow candles, pound | 6 | Checked: 1.5d a pound | Petra |
| Cutting board | 2 | Estimate | Corin |
| Pail | 24 | Checked: two buckets for 1s | Corin |
| Butter churn | 12 | Estimate | Corin |
| Cheese press | 16 | Estimate | Corin |
| Barrel | 12 | Checked: 3d | Corin |
| Fishing rod and line | 8 | Estimate | Corin |
| Handcart | 60 | Estimate; an iron-bound cart was 4s | Corin |
| Knife | 6 | Estimate | Dell |
| Skinning knife | 8 | Estimate | Dell |
| Frying pan | 16 | Estimate | Dell |
| Spit; gridiron | 12 | Estimate | Dell |
| Brass pot | 96 | Checked: 2s | Dell |
| Fish hooks, five | 2 | Estimate | Dell |
| Snares | 2 | Estimate | Dell |
| Axe | 20 | Checked: 5d | Dell |
| Spade | 12 | Checked: 3d | Dell |
| Pick | 20 | Estimate, level with the axe | Dell |
| Hammer and chisel | 16 | Estimate | Dell |

Dell sells the metal goods because the town has no smith yet. They move to the forge when it is built (T-65). Not added: the bread oven, smoking rack and cold cellar, which are housing upgrades (T-88), and bait, which is dug or made.

### Fishing and flowers (0.11)

| Item | Unit | Coins | Basis | From |
|---|---|---|---|---|
| Worms | one | none | Dug, not traded | Dig for worms in the garden |
| Small fish | one | 1 | Estimate, as in section 3 (herring checked) | The river bank, with worms |
| Medium fish | one | 3 | Estimate | The river bank, with bread |
| Large fish | one | 8 | Estimate | The river bank, with a small fish |
| Flower seeds (violet, columbine, marigold) | one | 2 | Game, level with the cheaper herb seeds | Petra |
| Iris seed | one | 3 | Game | Petra |
| Flower seeds (rose, lily) | one | 4 | Game | Petra |
| Violets, columbines, marigolds | one | 1 | Game | The garden |
| Irises | one | 2 | Game | The garden |
| Roses, lilies | one | 3 | Game | The garden |

A seed always lists for more than one picked flower. Fishing uses the rod (Corin, 8) and the hooks (Dell, 2) listed under tools and tackle, and bread (Nell, 1) as bait. Fish are not food yet: they have the type Fish until cooking is built.

### Cooking (0.12)

Every price here is an estimate; none was checked against a source.

| Item | Unit | Coins | Basis | From |
|---|---|---|---|---|
| Dried beans | pound | 1 | Estimate, level with dried peas | Petra |
| Vinegar | quart | 1 | Estimate | Petra |
| Pork | pound | 2 | Estimate, level with bacon | The farm, autumn and winter |
| Goose | bird | 16 | Estimate, four times a chicken | The farm, autumn and winter |
| Garlic | head | 1 | Estimate | The farm and Ansel, summer to winter |
| Parsley | bunch | 1 | Estimate | The farm and Ansel, spring to autumn |
| Apples | half dozen | 1 | Estimate | The farm and Ansel, autumn and winter |
| Wine | gallon | 12 | Estimate, three times ale | Bram at the tavern |
| Olive oil | pint | 6 | Estimate | Dell (an import) |
| Eel | one | 8 | Estimate, level with the pike | The river bank |
| Cut things (chopped onions and so on) | as the whole | the whole thing's price | Game | The cutting board |
| A cooked dish | meal | half its ingredients, rounded up, plus 1 | Game | The kitchen; one cooking makes two meals |

The small, medium and large fish of 0.11 are now named roach, tench and pike, at the same 1, 3 and 8 coins. Who sells each new thing and in which season are stand-ins.

### Where goods are bought

| Place | Seller | Goods | Season |
|---|---|---|---|
| Supplies shop | Petra | Seeds, Dust, pantry meals (from 0.4); salt, flour, dried peas; seeds for the sixteen medicinal herbs; seeds for the six flowers (0.11) | All year |
| Bakehouse | Nell | Bread | All year |
| Asher and Fran's farm | Fran | Eggs, cheese | All year |
| | Fran | Milk, butter | Spring to autumn |
| | Asher | Chicken | All year |
| | Asher | Honey | Summer, autumn |
| | Asher | Bacon | Autumn, winter |
| | Fran | Leeks, onions, cabbage, turnips | The same seasons as Ansel's stall |
| Market square | Ansel | Leeks | Autumn to spring |
| | Ansel | Onions, cabbage | Summer to winter |
| | Ansel | Turnips | Autumn, winter |
| | Ansel | Pasties | All year |
| | Dell | Pepper, ginger, cinnamon, saffron, sugar, almonds, raisins, mandrake root, frankincense, myrrh | All year |
| Tavern | Bram | Ale | All year |

The seasons are from the assistant's general knowledge and are Unchecked (research tasks R-03 and R-09). Stock never runs out in a day; "fewer eggs in winter" from section 4 is not built.

The creator's rule (2026-12-30): each place sells what makes sense for the building, the farm sells vegetables in season, and Dell sells what cannot be got in town. The herbs, their seasons, days and recorded uses are listed in `docs/historical-reference.md` section 12.

### Selling to Dell

Dell pays half the listed price, rounded up, for the whole lot of an item sold in one day. He buys anything with a price. The coins and a receipt arrive the next morning. The half is a stand-in awaiting the creator. Buying a good and selling it to Dell never makes a profit; a test checks it.

### Not built from sections 2 to 6

`keeps` (spoiling), storage containers and the basket limit, tools and tackle (the next passes of items, which may go on sale before they have a use), flowers, gems, animal parts, stock that changes with Dell's trips, and prices that move with supply and demand.
