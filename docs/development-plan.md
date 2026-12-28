# Development plan

## Current milestone: 0.6 — Townspeople, senses potions and quests

Implemented from the creator's answers: townspeople for every house and shop, each with a home; the map as the way to travel; five senses potions using rare mushrooms; the first stages of Mitzie's nightmares; the love potion letter; the carpenter's greenhouse offer after the first storm loss; and seeds bought only in town. Save schema 7.

## Roadmap: waiting on the creator

Each item below is partly built or noted and needs a decision before it can move.

1. **Dinner parties.** Needed by the taste potion (+5 success when you cook) and by Tobias's invitation. Open: how a guest is invited, what cooking is, what "success" measures and what it is out of, and what a good dinner gives.
2. **Mitzie's nightmares, final step.** Open: what the creature is, what the deterrent plant is called, how the wilderness is reached, what danger means there, and what the family gives in return. Built so far ends at "the plant grows in the wilderness".
3. **Love potion conversation.** The dinner scene where the player explains that love potions are not real and he should learn what she likes and ask her out. Open: who she is, and what happens afterwards. Waits on item 1.
4. **Hearing potion.** It can be brewed and has no effect. Open: what sharper hearing does.
5. **Placeholder townspeople.** Hale, Odette, Bram, Petra, Corin, Garrick, Lise, Nell, Ansel and Tobias are stand-in names with generic lines. Open: real names, households, personalities, and whether the parents get names and friendship.
6. **Buildings as places.** Every town building currently leads to the single Town screen. Open: whether each building should be its own place with its own people and activities, and whether people should be found only at home or work.
7. **Seed-making.** Creator note: after the first year the player can create their own seeds; later, cross-pollination and deliberate breeding, possibly taught by the farmers the player helps. Not built. Open: what unlocks it and how it works.
8. **Greenhouse scope.** One purchase protects all six beds from storms. Open: whether it should cover only some spaces, and whether it also changes seasons, as earlier greenhouse notes suggest.
9. **Rare mushroom supply.** Mushrooms appear only when foraging at night on the one full-moon day in 28, at 50%. Five potions depend on them. Open: whether that is too scarce.
10. **Starting assets.** A new game still starts with 12 seeds of each kind and 0 coins so the first request can be made. Open: whether the start should be coins and no seeds now that seeds are bought.
11. **Schedules and shared meals.** Deferred by the creator so everything can be tested freely.

## Previous milestone: 0.5 — World and community

Implemented from the creator's answers: four weather kinds with their effects (rain waters, adds Dust and doubles foraged herbs; mist adds Dust; storms destroy some unprotected plants), a 28-day moon, a chance of rare mushrooms when foraging on a full-moon night, the farm family (Asher, Fran and their daughter Mitzie) as the first named townspeople and the calming tea customers, visible friendship numbers, a seed stored in the save for all chance, and schema 6 migration. Not done from the 0.5 list, by the creator's choice or because it was not asked for: shop and people schedules (deferred so everything can be tested freely), shared meals with townspeople, events, and plant protection against storms. Conditional foraging now has weather and moon to build on; only the rain bonus and full-moon mushrooms use them so far.

Provisional numbers the creator has not set: weather odds (55/20/15/10), storm damage chance (25% per plant), rain forage yield (2), Dust gained from rain and mist (1 day of the reserve), full moon on day 15 of the cycle, mushroom chance (50% per forage, Night phase only), friendship gains (1 per daily talk, 2 per fulfilled request) and the family's lines. Also open: what rare mushrooms are for, what protects plants, where the family is found and when, and what friendship unlocks.

### 0.5.1 additions (creator requests)

A Harvest all ready plants button for testing; friendship from named customers' requests based on potion difficulty (growth days per ingredient plus 1 if processed, times quantity); and a town map in Town with placeholder places. No save format change. Open: whether difficulty should count the recipe actually brewed, whether quantity should multiply it, real names and details for the map's places, and whether the map should become the way to travel.

### 0.5.2 changes (creator requests)

Daily friendship decay for villagers not spoken to; the journal clears on sleep; Talk with a neighbor asks which neighbor; seed-first planting and click-to-harvest in the garden; the family recipe book as its own page with collapsible sections and Brew buttons. No save format change. Stand-ins: friendship floors at 0, and fulfilling a request does not count as talking.

## Previous milestone: 0.4 — Making a living

Implemented with provisional content: a persistent order record (requester, item, quantity, reward, day, status), an order box at home holding up to three unfilled requests, one request on a new game and one arriving each night from a fixed rotation while there is room, accept, decline and fulfill actions with payment exactly once, coins, a town supplies list (seeds, Dust, pantry meals) and schema 5 migration. Not done from the 0.4 list: nothing new for Dust collection (woodland panning from 0.2 is unchanged), and no deadlines, deliveries, shop hours, in-person customers or named customers.

The creator approved the first customer, an unnamed neighbor paying 6 coins for one calming tea. Decisions the creator still needs to make before 0.4 content is final: who the other customers are, what the other potions sell for, the currency's name, starting money, whether requests arrive automatically and how often, whether they expire, how potions reach the customer, and what town sells and at what price.

## Previous milestone: 0.3 — Gathering and herbalism

Implemented with provisional content: ingredient and preparation definitions with two discoverable properties each, drying (overnight, rack capacity six) and grinding with equipment checks, two inherited recipes, brewing with a shared-property rule, automatic recording of discovered recipes and failed brews, a family book showing availability and learned properties, growth tonic and warming draught effects, and schema 4 migration. Not done from the 0.3 list: conditional foraging (it depends on weather and time-of-day rules that are still open) and experimentation beyond two-ingredient brews.

The creator approved calming tea as the first potion, its recipe (dried silverleaf and dried wild herbs), property discovery by brewing and automatic recording. Still to decide before 0.3 content is final: the other ingredients, properties and potions, and whether failed brews consume both inputs. The creator approved keeping the warming draught after playing 0.3.

## Previous milestone: 0.2 — The garden

Implemented foundation and 24 independently planted spaces in six beds, shared Dust reserve, daily watering, growth, neglect, death, harvest/regrowth, season restrictions, seeds, panning and schema 3 migration. Test content and numerical balance are provisional. Free placement and greenhouses are approved for later implementation.

## Next milestone: not yet chosen

The roadmap above lists what is waiting. Dinner parties unblock the most (items 1 and 3 and the taste potion).

## 0.3 scope as planned (kept for reference)

- Add ingredient and preparation definitions with discoverable properties.
- Implement processing (e.g. drying or grinding) and equipment checks.
- Implement first inherited recipes and crafting; show known recipes and availability in the family book.
- Connect garden and woodland ingredients to actual usable potions.
- Expand experimentation and conditional foraging incrementally.

## Later milestones (order provisional)

0.3 — Gathering and herbalism: conditions, ingredient properties, processing, crafting, family recipe book.
0.4 — Making a living: order box, customers, money, buying supplies, Dust collection.
0.5 — World and community: weather, moon, schedules, shared meals, relationships and events.
Later — Childhood tutorial, character creation, animals, mining, combat and rescue, hiring, Dimming mystery and vote, continued play. Generations and graphics are longer-term goals, not required for the initial game.

## Playtest questions

Does a frozen clock feel relaxing or artificial? Is traveling to eat intuitive? Do energy costs feel useful? Does the interface communicate location and next action? Should meals be skippable or bedtime be allowed earlier? Do not change confirmed mechanics without creator approval.

## 0.1.2 maintenance

Interface copy cleanup requested by the creator; no gameplay or scope changes. Garden milestone remains next.

## 0.1.3 — Playtest feedback

Journal chronological display; separate recipe reference; woodland forage and minimal herb inventory with v1 save migration. Next: expand existing inventory into seeds, Dust and harvested items, then implement garden beds and daily plant growth. The number of starting plots, per-bed versus shared Dust reserve, crop regrowth and seasonal constraints remain open; use configurable provisional values for a test build if needed.

## 0.2 decisions
Six beds × four independent spaces, shared garden Dust, species-specific harvest and regrowth, seasonal growth, future free placement and greenhouses approved by creator. Supersedes earlier open plot and Dust-scope questions.
