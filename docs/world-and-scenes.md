# World, settlement and scenes

**Status:** proposal, 2026-12-30. Built in 0.9 from section 5: the scene system, the creator's exits, the road to town and the cottage rooms (GDD section 24 lists what was built and how it differs from the graph below). Nothing else here is built. The creator's requirements are D-112, D-113, D-115, D-116 and D-117 in `docs/game-design.md`. Everything else is a proposal made at her request ("decide if we need more houses and people", "just make it make sense") and stays a proposal until she accepts it. History behind each choice is in `docs/historical-reference.md`.

> **0.9.1 (creator's testing notes, 2026-12-30):** the build now differs from parts of this proposal. The Dust mill is reached from the road to town and from the mountains, the south road leaves the market square for the wilderness and goes on to the larger settlement, the mountains show the mine's cave, and the eatery is the bakehouse (id `eatery`). GDD section 25 has the record.

## 1. How big the town should be

**Recommendation: more people and a few more buildings. Model the town as a market village of about 200 people.**

The build has 20 named people in 13 households, plus the player's two parents. It also has an inn, a tavern, an eatery, a market square, a carpenter, a supplies shop, a mill and an empty storefront. A real place with that many businesses and a market was a market village of 200 to 500 people. A real hamlet of 23 people had none of them.

Proposed model:

- About 40 households and 200 people in the parish. The game names about 35 of them. The rest are unnamed farming households on the land around the town, seen as background in the market square and never simulated.
- The town keeps its two outside links from the build: the west road to a smaller settlement and the east road to a larger one.
- The larger settlement to the east is a market town of about 1,500. It is where the specialist trades are. The player does not travel there in the first game (D-35). Goods and jobs go there and come back with the courier.

## 2. Trades: in town, or in the larger settlement

| Trade | Where | Why | Who (proposed) |
|---|---|---|---|
| Miller | In town, built | Every village had a mill | Garrick and Lise (built) |
| Carpenter | In town, built | Listed among market village craftsmen | Corin (built) |
| Farmer with livestock | In town, built | Most people farmed | Asher and Fran (built), plus unnamed households |
| Blacksmith | In town, new | Listed among market village craftsmen. Makes and mends knives, hooks, pans, picks and axes. Nothing in the tools list works without one | New person and forge |
| Tanner | In town, new, at the downstream edge | Listed among market village craftsmen. Needs running water, oak bark and hides, and has to be away from houses. Buys hides and pelts from locals, as the creator suggested | New person and tannery |
| Woodcutter and charcoal burner | In the woods, new | Supplies timber to Corin and charcoal to the smith. Answers the lumberjack question | New household, hut at the wood's edge |
| Baker, with the town oven | In town, new, or folded into the eatery | Villages baked at a shared oven. A bakehouse is also where a small town put its bathhouse | New person, or Nell |
| Hunter and trapper | In town, new | Sells game and pelts, teaches field dressing, and is the person who can fetch a carcass | New person |
| Miners | At the mining area, new | The map already has diggings | One or two new people |
| Angler | In town, built | The creator's schedule notes ask for one | Tam (built; he already talks about pike and perch) |
| Courier and travelling merchant | In town, built | The creator's schedule notes ask for one, and D-113 gives him the job | Dell (built; he already makes trips east) |
| Butcher | Larger settlement | Full-time butchers were a market town trade. In town, households and farmers slaughter their own animals in late autumn | Asher slaughters farm animals and does rough cuts. Edda and Nell buy joints. A butcher's shambles is in the east town |
| Skinner and furrier | Larger settlement | Fine fur work was a separate, specialist guild | Reached through Dell |
| Shoemaker, glover, saddler | Larger settlement | Leather goods makers followed the tanners in bigger places | Reached through Dell |
| Horner, chandler | Larger settlement | They buy horn and tallow in bulk | Reached through Dell; Petra can buy tallow in small amounts |
| Weaver and tailor | Open | Clothes are on the creator's spending list (D-25). A village had spinners and often a weaver | Question for the creator |
| Potter | Larger settlement | Pots arrive as trade goods | Sold by Petra and Dell |
| Chapel or shrine keeper | Open | A real village had a parish church beside its cemetery. The Dimming's legends make religion a lore choice | Question for the creator |
| Reeve or headman | Open | Someone ran village business, and someone has to run the community vote | Question for the creator |

How the butcher question plays out, following the creator's words: the home town has no real butcher. A player who kills a large animal can field dress it on the spot if skilled, sell the whole carcass to the hunter or to Asher at a discount, or pay Dell to cart it east, where the butcher pays the full price less the carting fee.

## 3. The courier (D-113)

Proposed rules, all stand-ins:

- Dell leaves for the east town on a fixed weekday and is back two days later. He is in the market the other days.
- He sells goods the town does not make: salt, spices, pots, cloth, gems, tools the smith does not make.
- He takes jobs: carry an item east to a named trade, pay the fee, and bring the result back on a later trip. A bearskin sent to the furrier comes back as a rug or a cloak.
- He buys whole carcasses and bulk goods for resale and pays less than the east town does.
- He carts a carcass in from the wilds for a fee when the player cannot carry or dress it.

This needs days to pass between sending and receiving, so it is the first feature that uses the calendar for a delivery. It does not need the full schedule system.

## 4. New buildings and places

Built in 0.8 and kept: cottage, garden, farm, market square, inn, tavern, supplies shop, eatery, carpenter's workshop, empty storefront, parents' home, eight houses, Dust mill, cemetery, woods, stream, mountains, wilderness. On the map and not reachable: mining area, hot springs, river, bridge, three roads.

Proposed additions:

| Place | Id (proposed) | What it is for |
|---|---|---|
| Forge | `forge` | Buy and mend metal tools |
| Tannery | `tannery` | Sell hides, have them cured |
| Bakehouse | `bakehouse` | Bread, the shared oven |
| Woodcutter's hut | `woodcutter` | Firewood, timber, charcoal |
| Hunter's house | `hunter` | Sell game, learn field dressing, hire a fetch |
| River bank | `riverbank` | Fishing; reached from the bridge |
| Mining area | `mine` (on the map) | Mining and gems |
| Hot springs | `springs` (on the map) | Bathing, the hot spring flower |
| Lane | `lane` | The road between the garden gate and the market square, with the turnings to the woods and the south road |
| Two or three more houses | `houseE` and on | Homes for the new people, keeping the rule that every person has a house (D-69) |

## 5. Scenes and exits (D-116)

Every place becomes a scene: one static picture, with marked spots for the things in it and for the ways out. A scene has an outside view, an inside view, or both. Clicking an exit goes to the scene it points to.

The creator gave these links: cottage to garden; garden to the neighbours, the cottage and the road to town; road to the woods; woods to the mountains; road to the wilderness. The graph below adds the rest.

```mermaid
flowchart LR
  cottageIn[Cottage inside] <--> cottageOut[Cottage outside and order box]
  cottageOut <--> garden[Garden]
  garden <--> farm[Asher and Fran's farm]
  garden <--> lane[Lane to town]
  lane <--> woods[Woodland path]
  lane <--> market[Market square]
  lane <--> southRoad[South road]
  southRoad <--> wilderness[Wilderness]
  woods <--> stream[Mountain stream]
  woods <--> woodcutter[Woodcutter's hut]
  stream <--> mountains[Mountain trail]
  stream <--> mill[Dust mill]
  mountains <--> mine[Mining area]
  mountains <--> springs[Hot springs]
  market <--> inn[Inn]
  market <--> tavern[Tavern]
  market <--> shops[Shops and workshops]
  market <--> houses[Houses]
  market <--> bridge[Bridge]
  market <--> cemetery[Cemetery]
  bridge <--> riverbank[River bank]
  bridge <--> mill
  bridge <--> tannery[Tannery]
  market -.-> eastRoad[East road, Dell only]
  market -.-> westRoad[West road, not travelled]
```

Rules proposed for the scene system:

- A scene shows only what is in it (D-78 already says this for buildings).
- The cottage inside is split into rooms. Each room shows the furniture, tools and storage that are in that room, drawn from the save.
- The town map stays as an overview. Whether clicking the map still travels (D-74), or travel is only by exits, is a question for the creator.
- Exits in dangerous places still roll for creatures as activities do now.
- Until pictures exist, a scene is a plain coloured panel with labelled boxes in the same positions. The game stays playable with no art.

## 6. Scene list

"Text in the build" is the description already in `src/game.js`, which the picture has to match. Prompts are in `docs/image-prompts.md`.

| Scene | Id | Outside | Inside | Text in the build | Marked spots |
|---|---|---|---|---|---|
| Cottage | `home` | Yes | Yes, by room | Grey light at the window, a few familiar belongings, rocking chair near the window | Hearth and kettle, drying rack, mortar, table and chairs, bed, rocking chair, recipe book, storage; outside: order box, door, garden gate |
| Garden | `garden` | Yes | | Six beds under a muted violet sky; a lantern marks the path at night | 24 spaces, Dust reserve, exits to cottage, farm, lane |
| Farm | `farm` | Yes | Later | A small farm; fence, hens, kitchen garden, farm cat | People, animals, farm goods for sale |
| Lane | `lane` | Yes | | New | Exits to garden, woods, market, south road |
| Market square | `town` | Yes | | Stalls around the inn and tavern; lamps lit in the day; the town mailbox | Mailbox, stalls, doors of every building |
| Inn | `inn` | Yes | Yes | Rooms for travellers; a painted sign | People, later rooms |
| Tavern | `tavern` | Yes | Yes | Meals, drinks and gossip; a bar with a puzzle box on it | People, reservations, the party table |
| Supplies shop | `supplies` | Yes | Yes | Seeds, Dust and pantry meals; jars on a counter | Stock |
| Eatery | `eatery` | Yes | Yes | A small place to eat | People, meals |
| Carpenter's workshop | `workshop` | Yes | Yes | Timber, tools and repairs | Furniture, greenhouse, house upgrades |
| Empty storefront | `storefront` | Yes | | A shop front that could be bought one day | |
| Parents' home | `parents` | Yes | Yes | A smaller home for retirement | Parents, the free meal |
| Houses | `house1` to `houseD` | One shared outside view at first | Later | Family homes | People |
| Dust mill | `mill` | Yes | Later | On the stream; a wheel; a still pond where Dust settles | People, Dust |
| Bridge | `bridge` | Yes | | Carries the main road over the river | Exits |
| Cemetery | `cemetery` | Yes | | A quiet burial ground at the edge of town; a wall; crows | Sable |
| Woodland path | `woods` | Yes | | Tall trees, unusually lush near the stream; unsafe after dark | Forage, pan, exits |
| Mountain stream | `stream` | Yes | | Runs from the mountains to the mill; carries Dust; people pan here | Pan |
| Mountains | `mountains` | Yes | | The trail climbs out of the trees onto bare rock; the stream starts above; the mill is in view below | Trail, exits |
| Wilderness | `wilderness` | Yes | | The road gives out; thickets close in; nothing has been tended | Search |
| River bank | `river` | Yes | | Built 0.11. The river slides past under the bridge, slow and green over its pools; the bank is trodden flat | Fish outlines, exit to the market square |
| Mining area, hot springs, forge, tannery, bakehouse, woodcutter's hut, hunter's house | new | Yes | Some | New | To be set when each is built |
| Close-up screens | | | | New | Cutting board, hearth and pot, creature encounter, field dressing |

## 7. Questions this file raises for the creator

They are numbered with the rest in `docs/task-breakdown.md`: Q-01 (town size and the new trades), Q-02 (chapel and headman), Q-03 (does the map still travel), Q-04 (region and period).
