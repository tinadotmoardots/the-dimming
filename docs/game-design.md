# The Dimming — Living Game Design Document

**Version:** 0.29 · Fishing and flowers (prototype 0.11)  
**Status:** Prototype 0.12 implemented (cooking from seventeen recipes of The Forme of Cury, a kitchen, a cookbook, every recipe visible in its book; see section 31). Before it, prototype 0.11 implemented (the river bank and fishing by bait and size, six garden flowers, a rod, hooks and bait in the starting basket for testing; see section 30). Before it, prototype 0.10.4 implemented (three processed ingredients to a potion, sixteen potions, tidying more than once; see section 29). Before it, 0.10.2 (the invented ingredients removed, potions made from the sixteen real herbs fresh or dried, Bearbane, a sleep potion and a healing potion; see section 28). Prototype 0.10.1 implemented (tools and tackle on sale; the creator's decisions on Dell and storage; see section 27). Prototype 0.10 implemented (item records with type, price, shape, colour and tags; shop stock; farm goods; selling to Dell; see section 26). Prototype 0.9.1 implemented (the creator's testing notes on 0.9: mess in the cottage, pop ups, one recipe per potion, exits by the map; see section 25). Prototype 0.9 implemented (scenes drawn as diagrams, exits, cottage rooms, Health beside Energy; see section 24). Planning pass of 2026-12-30 recorded in section 23, with decisions D-101 to D-119; companion documents are listed there. Prototype 0.8 implemented (dinner parties, creature encounters, the rolled roster, the love potion as an order; see section 22); prototype 0.7 implemented (Mitzie's questline complete, drying before grinding); prototype 0.6 implemented, with the creator's townspeople rule, senses potions, quest outlines, greenhouse and map travel, and provisional names and numbers; broader first playable scope remains in development.  
**Title:** The Dimming (confirmed by creator)  
**Owner:** Game creator

> This document distinguishes the creator's established ideas from design proposals and unanswered questions. Nothing marked Proposed or Open is a commitment. Update this file as decisions are made; it can live beside the game's source code in version control.

## 1. Vision

**Established:** The player begins as a child learning herbalism from their father, then becomes an independent herbalist at 18, growing, processing and collecting ingredients to craft potions in a dim fantasy world. Some ingredients require specific places, weather, seasons or times of day; others come from creatures or mining. Legends disagree about whether the world once was bright and why that may have changed.

**Inspirations:** Stardew Valley (cultivation and everyday life), Slime Rancher (creatures and resource collection), The Sims (life simulation), Kingdom of Loathing and The Hitchhiker's Guide to the Galaxy (text-driven presentation). These are reference points, not specifications or commitments to reproduce their systems.

**Proposed design pillars:**
- A living ecology: resources have reasons for appearing where and when they do.
- Herbalism as a craft: raw materials become processed ingredients and then useful potions.
- Discovery through observation and exploration rather than only grinding.
- A mysterious world whose inhabitants have their own beliefs about its history.
- A text-first game that is enjoyable without relying on future graphics.

**Established direction:** Cozy and mysterious; the dim world is normal to its inhabitants. Town is safe, but danger exists elsewhere. The player lives freely, discovers things organically, and may eventually uncover and choose whether to reverse the Dimming. A graphical version would begin moody and drab. The community and ecology are not broken merely because they are adapted to darkness.

**Open:** Exact character customization fields, platform, mechanical scope, final visual style, precise climate/world changes and whether optional multigenerational gameplay is feasible. The childhood tutorial leads to a modest, self-made adult start rather than a large inherited fortune.

### Interface copy (creator-approved)

The playing interface should feel like a game, not a presentation explaining one. Use concise functional labels and remove taglines, redundant subtitles, obvious explanations and development notes from the main game screen. Put development information in documentation (or a future settings screen) and teaching in tutorials or contextual help. Preserve gameplay narration, location descriptions, dialogue and activity journal text; the creator explicitly distinguished these from the unwanted UI copy. Keep meaningful status, costs, warnings and save controls.

## 2. World and lore

### Established canon and creator-directed lore
- The world is dim; daytime resembles the night sky above a distant city on the horizon. Daytime stars are barely visible. At night stars are brilliant, like the Grand Canyon night sky. The moon is visible and waxes and wanes.
- The town is cozy and safe; dangerous places exist elsewhere. A graphical version begins moody and drab, not necessarily miserable.
- Stories describe a bright world, but disagree about its history: punishment, a test, and other interpretations. The protagonist's father thinks the world has always been dim.
- Summer, rain, hot springs, magical and mundane creatures exist. Agriculture is broadly familiar, but cultivated plants need Dust to grow in the dim world; society has adapted over generations.

### Creator's current explanation of the Dimming (direction established; details provisional)
1. The world was scorching hot, possibly as part of a natural climate cycle analogous to ice ages and warmer periods.
2. To solve the heat crisis, plants were cultivated deep in a volcano near lava pools. They emit thick black mists carried upward by heat into the atmosphere, blanketing the world in protective haze.
3. The intervention succeeded, with lasting unintended consequences. Plants, animals, livelihoods and society adapted; knowledge of its origin became disputed folklore.
4. There is an objectively correct explanation that the player can discover. The player may eventually have the option to reverse the Dimming. Some townspeople would benefit, others would lose their livelihoods. Present-day society may be better equipped to handle heat, but this is not yet decided.

### Dust (creator direction; physical/magical details provisional)
- Ordinary cultivation requires Dust in addition to familiar farming activities. The volcanic plant fog captures or consumes sunlight; Dust concentrates in places such as mountain streams. The creator suggests a light-intensity threshold explains why weaker moonlight and starlight remain visible.
- **Proposed explanation, not canon:** mist absorbs intense sunlight, converts it to stored magical energy and condenses into particles; precipitation and stream sedimentation concentrate particles. Plants draw that stored energy from soil through their roots. The mist is selectively reactive rather than simply opaque; this is a fictional magical mechanism, not a real-world atmospheric claim.
- **Established in v0.5:** maintain a soil Dust reserve that needs topping up once per week. Personal collection resembles panning for gold; the player is initially inefficient and collecting takes effort. Taller trees and lush foliage can indicate Dust-rich areas. Families who collect Dust pass down knowledge across generations; the best collection spots are already known and gathered from.
- **Established Dust mill:** a local family operates a mill with filters and water diversions to extract Dust from a stream. Dust is very fine, sinks when water is left to settle, and is easily resuspended. The mill is a specialized livelihood, not an invention the player introduces.
- **Proposed gameplay:** purchase Dust or pan at accessible sites; a garden-bed reserve displays remaining days, replenishment restores up to seven days, and lack of Dust pauses growth and eventually kills plants (confirmed v0.6; exact grace period open). Represent slower panning through energy expenditure and limited yield rather than elapsed clock time. Training, discovery of new deposits, refining, rain replenishment and employee delegation are candidates, not approved rules.
- **Open:** exact dosage, whether reserves are per bed or shared, whether topping up is on a common weekday or relative to application, depletion grace period, panning limits and yields, deposit renewal, storage, price, quality, access rights to established collection spots, whether all wild species require Dust, and the actual relationship between Dust and the mist. Whether the public knows Dust's atmospheric origin or only its practical use is undecided; avoid spoiling the Dimming mystery.
- **Potential post-Dimming consequence:** if the haze ceases producing Dust, new sunlight might replace the resource for some crops while Dust-dependent species and livelihoods need alternatives. The persistence of existing Dust and crops' responses are not settled. Do not assume an automatic universal benefit or collapse.

### Technology and material culture (established direction v0.6)
- Medieval-ish rather than a strict historical era. No electricity; simple machinery exists. Plumbing and refrigeration exist to a limited degree; exact capabilities open.
- Proposed examples: gravity-fed pipes, cisterns, icehouses, cold cellars, waterwheels, gears, pulleys, oil lamps, hand tools and non-electric processing equipment. These examples are not canon. Avoid silently adding modern appliances or assuming magic is a universal replacement for technology.

- **Creator direction, 2026-12-30 (D-101):** work towards a historically accurate medieval Europe life sim. Ordinary things (who lives in a town, what a kitchen holds, what an animal is worth, how people washed) follow history; Dust, the dim sky, potions and magical creatures stay. Where this differs from "medieval-ish rather than a strict historical era" above, the newer direction applies. The research and its sources are in `docs/historical-reference.md`. The greenhouse, the town mailbox and limited plumbing and refrigeration are already in the game or this document and are older than this direction; whether any of them changes is the creator's call.

### Distinguish truth, beliefs and discovery
Keep creator-facing lore separate from player-visible facts. Legends are in-world claims, not verified facts. Do not expose the truth through early item descriptions or flavor text. The player's growing botanical knowledge may provide a route to the truth (proposed).

### Open lore questions
- Who created the volcanic planting, when, and how was knowledge lost? How long has it been?
- How exactly does the proposed intensity-sensitive mist and Dust cycle operate, what maintains it, and how could it be reversed?
- Is the original heat crisis over? What evidence exists, and what happens to climate after reversal?
- Which species and trades depend on the haze? Dust panning, the family mill and weekly reserves are established; quantities, economics and exact depletion grace periods remain open.
- What are the parents’ names, personalities, retirement arrangements and roles in the mystery? The father is an herbalist and the childhood mentor.
- Is reversal permanent, gradual, adjustable, or reversible? None of these variants has been selected.

## 3. Player experience and progression

| System | Established idea | Still to decide |
|---|---|---|
| Player identity | Starts as a child; father teaches herbalism; open-ended play begins at 18 | Customization fields, tutorial ages/length, exact starting assets and living arrangements; full player customization and childhood bonuses confirmed |
| Garden | Some herbs are personally cultivable; cultivation needs Dust | Weekly Dust reserve confirmed; neglect pauses growth and eventually kills plants; no overwatering. Six beds of four independently planted spaces, shared Dust reserve, species-specific harvest and seasons confirmed; dosage, grace periods, equipment and soil details open |
| Wild gathering | Some ingredients require specific locations or conditions | Exploration interface, availability, regrowth, discovery, tools |
| Processing | Herbs are processed before or as part of crafting | Methods, quantities, equipment, quality, time |
| Potion crafting | Treat illness, enhance player abilities, help plants grow, sell for income | Inherited recipes, experiment/discovery and failure confirmed; exact rules, pricing, environmental and creature communication effects undecided |
| Creatures | Magical and mundane creatures; domestication, befriending, breeding, raising, renewable harvests, danger, combat, animal husbandry and handling | Species, care, ethical sourcing, combat rules, specific harvesting methods |
| Mining | Advanced recipes may require crushed gemstones and specialized tools | Mine access, extraction, processing, tool upgrades |
| Time and weather | Unlimited time within each phase, energy limits activities; exactly three meal opportunities/day; sleep in own bed changes day | Skipping/late meals, weather and costs open; deliberate wait/rest action triggers nightfall; full meal refill, calendar and zero-energy behavior confirmed |
| Story | Free-form discovery, contradictory legends, skeptical father, eventual optional Dimming reversal and community vote | Discovery gates, outcome rules, post-decision play |
| Community | Friendships, romance, marriage, children, rivalries, routines, celebrations, disasters, migration, scripted and responsive events | Schedules, relationship model, voting and consequence mechanics |
| Economy | Potion sales, traders, homes, furniture, clothes, seeds, animals, tools, workshops, gifts, community, employees; possible other businesses | Home visits and outdoor order box established; storefronts purchasable later. Pricing, wages, delegation, acquisition and management rules open |
| Skills | Formal skill system; primarily practice-based improvement, with some training and other methods | List, XP thresholds, passive benefits, training rules |
| Meals | Home-grown or bought food, eateries, planned shared meals, communal holiday meals; full energy restoration | Meal preparation, social effects, scheduling, specific fallback providers; community ensures meal access |
| Personal care | Immersive routine, few meaningful stats | Which actions are optional, meaningful stats and effects |
| Generations | Optional aspirational system: aging, lifespans, retirement, children and succession | Time scale, demographic simulation, inheritance and feasibility |

### Childhood tutorial and family (established)
- Begin as a child. The father is an herbalist and teaches the player mechanics as they grow up; the tutorial ends at age 18.
- The father has passed on what the player knows. Both parents are preparing to retire to a smaller home with their own space and fewer responsibilities; both still help from time to time.
- Their ongoing relationship with the player is part of the world, not a death or disappearance used to hand over the tutorial.
- Parents take most of their modest wealth into retirement; they have lived simply and want the player to be self-made. Exact ownership, starter tools, money, family home layout, timing of the move and the exact customization options are open; do not assume the player inherits a fully equipped estate or that the parents withhold all necessities. The creator wants total control of character creation; specific fields (name, appearance, gender/pronouns, etc.) are to be defined rather than restricted prematurely.
- Childhood choices affect starting abilities and relationships. Different children invite the player to join different play activities; the chosen activities provide skill bonuses and strengthen relationships with those involved. Exact choices, trade-offs, and values are open. Avoid permanent lockouts from ordinary childhood choices (proposed).

**Proposed tutorial structure:** short playable episodes at different ages, e.g. 5–6 (routine and harvesting), 8–9 (garden), 11–12 (processing and first potion), 14–15 (foraging and customers), 17 (independent work), 18 (transition to open play). These ages and lessons are illustrative only. Teach only mechanics already implemented; build the tutorial after testing the adult gameplay loop. Childhood friendships and activity-linked bonuses are confirmed; the episode implementation is proposed.

### Candidate core loop (proposed)

Observe conditions → choose an activity → cultivate or explore → gather ingredients → process ingredients → craft potions → use, trade or deliver potions → unlock knowledge, resources or access → repeat.

Possible long-term progression: novice herbalist → skilled practitioner → specialist in unusual ingredients and advanced alchemy. A formal skill system is confirmed; titles, presentation and exact levels remain open.

### Daily life and time (creator direction)
The daily routine is meant to drive time rather than a constantly running clock. Wake at 5 AM, perform self-care and farm chores, eat breakfast to set time to 7 AM, work/socialize/explore, eat lunch to set time to noon, do other activities, eat dinner to set time to 6 PM, continue activities, trigger nightfall by a deliberate wait/rest activity (e.g. sitting in a rocking chair), then explore or do other things at night. Sleeping in the player's bed changes the day. Meals restore energy to full. Energy is a meaningful resource. **Confirmed in v0.3:** time does not advance within a phase, regardless of activities; energy limits productive actions. Eating is limited to the three designated meals each day. The routine should feel immersive without a large set of mandatory personal-care meters.

| Period | Anchor / trigger | Example activities |
|---|---|---|
| Early morning | Wake 5 AM | Brush teeth, self-care, farm chores |
| Morning | Breakfast → 7 AM | Work, gather, talk to people, explore |
| Afternoon | Lunch → 12 PM | Craft, gather, social activities |
| Evening | Dinner → 6 PM | More work, socializing, exploration |
| Night | Deliberate wait/rest activity after dinner | Night-only gathering, other activities |
| Next day | Sleep in own bed | Day increments; wake at 5 AM |

**Implementation direction:** use named phases and fixed clock anchors, not an automatic timer or per-action minutes. Each designated meal can be eaten at most once per day; no additional eating. Energy is consumed by productive activities; each meal restores it to full. A deliberate wait/rest action after dinner advances to night without granting an extra meal (confirmed direction; rocking chair is a candidate interaction). Skipping meals, specific fallback meal providers and energy costs remain open. Proposed: the transition costs no energy and does not restore it. Guard against backwards clock jumps, infinite same-phase resource/relationship farming, and being unable to reach bed.

### Exhaustion and rescue (established)
- At zero energy, strenuous actions are unavailable. Socializing and exploration in noncombat areas remain available.
- If the player runs out of energy in a combat area, they are knocked out; someone in town sends someone to find and rescue them.
- **Proposed safeguard:** movement in safe areas, access to the next designated meal and sleep remain possible at zero energy. Combat-area actions that reduce energy to zero must trigger rescue rather than the ordinary safe exhaustion state. No death, item loss, forced day rollover, rescue fee or other penalty has been approved. Rescue destination, who arranges rescue, timing, and whether the player can reenter dangerous areas are open. No additional meal or arbitrary curfew.

### Calendar and schedules (established)
- Four seasons of 30 days each initially; 120 days per year. Seven-day week; birthdays and anniversaries; businesses close on particular days and at particular times.
- **Proposed implementation:** derive season, day of season and weekday from a single absolute day counter, with an uninterrupted weekday cycle across seasons and years. A 30-day season shifts the weekday by two; a 120-day year shifts it by one. Track birthdays/anniversaries using season and day; business schedules use weekday and named time phase. The exact season/weekday names, starting weekday, holiday dates, opening hours, lunar length and relationship of weekly Dust maintenance to the calendar remain open.

### Meals, food and social occasions (established)
- Grow food ingredients or purchase them from someone in town. The town has a tavern and a few other eateries. Meals may be planned with other characters, romantically or platonically. Some holiday events involve expected communal meals.
- Every breakfast, lunch and dinner restores energy to full, independent of food choice. Shared meals give temporary benefits and affect social standing with the people involved. These are still the three designated meal opportunities; a shared or holiday meal uses its corresponding slot, rather than adding an extra meal (proposed implementation interpretation).
- Open: cooking rules, ingredient and money costs, meal booking and availability, duration/type of buffs, whether social standing means individual relationship and/or broader reputation, whether attendance is compulsory, and specific fallback meal providers when supplies or money are exhausted. **Established in v0.6:** the player knows enough kind people that inability to afford or obtain food must not prevent access to the three daily meals. Proposed: a parent or neighbor offers a free meal, without requiring a friendship threshold. Exact provider and interaction remain open; skipping meals was not explicitly resolved. Proposed: no food-based energy tiers; differentiate food via flavor, expense, convenience and social context. Avoid soft-locks and repeated social rewards from the same meal.

### Dinner party information (creator direction 2026-12-30; not built)
Her words are in `docs/creator-notes/notes-after-0.9.md`, sections 3, 4 and 6. This is a summary; read the notes before building.

- The questions the player asks at a dinner party give usable details about the world.
- Some of those details can also be discovered another way. Some can only be obtained in dinner party conversation, and that is core information.
- The number of questions is limited, so that it takes several dinner parties to obtain all core information.
- Core information is about quests, NPC backstories and other special events. Getting all of it should feel enjoyable and rewarding.
- Once all core information is obtained there is still information to get, so that dining with a favourite family, or working to get everyone to 100, is not repetitive.
- Some of that is mundane: what the weather will be like (the farmer has an almanac), what is growing well or not (lower or higher prices by supply and demand), whether the fish are biting, what animals are in the area, and so on.
- Open (Q-13 to Q-16 in `docs/task-breakdown.md`): the size of the limit, exactly what counts as core, where learned information is kept, and whether mundane information is always true. No list of the information exists yet (T-91). Prices do not move with supply and demand in the build, and there is no forecast.

### Secrets (creator direction 2026-12-30; not built)
Her words are in `docs/creator-notes/notes-after-0.9.md`, section 5.

- There will be secret things to find: hidden goodies, and legends to investigate that lead to a special encounter to summon a mythological creature.
- Her example: a series of steps, untracked in the quest log because it is a secret, that eventually unlocks brownies who come and help with chores. It cannot be done until the end of year 1 at least.
- History: the helpful house spirit is medieval and the word "brownie" is first found in the early 1500s. See `docs/historical-reference.md` section 11.
- Open: every step of the brownie secret, which chores they do, the other secrets and legends, and which mythological creatures exist (still undecided, D-96).

### Laws and town politics (creator idea 2026-12-30; reach goal, not planned)
Her words are in `docs/creator-notes/notes-after-0.9.md`, section 7. She placed this beyond the current plan because there is already a lot going on. Do not build from it.

- A possible later milestone: the player can work for laws that modify gameplay. Her example is a player who dislikes free market capitalism, and what could change so that the economy feels good to them.
- The political direction would emerge from the laws the player and the neighbors pass.
- The player could attend a vote on the last day of every season in the town hall, and run for office.
- Not decided: whether this is related to the community vote on the Dimming below. The town has no town hall in the build.

### Formal skills and learning (established direction)
- A formal skill system primarily improves through practice. Training and other leveling methods exist in some cases. Childhood activities grant starting bonuses and relationship boosts.
- Candidate skills (not approved list): cultivation, herbalism/foraging, alchemy, cooking, animal husbandry, animal handling, mining, hunting, combat, commerce, leadership and craftsmanship. Decide where related skills should be merged. Proposed: award progress for meaningful successful actions; use small test skill progression before expanding, and prevent trivial repeat-action grinding.
- Open: levels vs continuous proficiency, XP, unlocks, training costs, caps, failures as learning, and skill effects on outcomes/energy/yields. Animal husbandry and handling specifically confirmed as skills.

### Garden neglect (established v0.6)
- When a plant lacks water or Dust, growth stops; prolonged neglect eventually kills it. Overwatering is not a mechanic.
- Open: number of neglected days before death, whether the two deficiencies have separate counters, whether recovery resets or gradually reduces accumulated stress, treatment of dead plants and species-specific tolerance.
- Proposed prototype: a shared, configurable consecutive-neglect limit; one water flag per day, seven-day Dust reserve, and growth/neglect updates on sleep. Treat numerical limits as test data until approved. Repeated watering should not grant repeated skill XP or advance growth.

### Economy, growth and delegation (established direction)
- Spending includes house expansions, furniture, clothes, seeds, animals, tools, workshops, gifts, community investments and employees.
- **Established v0.6:** the father operated his herbalist business from home, receiving customers in person and leaving an order box outside for requests when away. Dedicated storefronts can be purchased later. The early business should reflect this established practice, not assume a commercial shop is inherited.
- Proposed: a persistent order record with requester, requested items, reward, status and optional deadline; accept and fulfill requests independently of being home when submitted. One test order can demonstrate the full income loop. Prices, order generation, delivery, deadlines, shop hours, storefront acquisition and whether customers arrive automatically are open.
- The player can hire and train people to care for farm tasks and chores. Purchasing and managing other businesses is a possible later expansion, not a commitment.
- Proposed progression: manual work → better tools/workshops → trained help → optional enterprise management. Delegation should free time/energy for other interests without making the original mechanics obsolete. Wages, task assignments, schedules, output, training and worker agency are open.

### Generational play (aspirational; explicitly not required)
- People may have lifespans, age and die; community investment may improve lifespans.
- The player may marry, have a child or adopt; adoption need not require marriage.
- As the player character grows old, they may prepare a child to take over, pass on knowledge, retire and continue play as that child. The original childhood tutorial becomes a recurring family pattern.
- Proposed inheritance categories: assets, property, knowledge/journals, skills influenced by training, family reputation, heirlooms and persistent world history. Proposed: retired former player characters can remain NPCs. None of these transfer rules is finalized.
- Open: lifespan/time scale, aging settings and pacing, successor eligibility and selection, childless succession, whether retirement precedes death, community health effects, population replacement, age-appropriate relationships, multiple children, genealogy and preservation of save history. Do not assume every player must engage in generational play or that an unchosen lack of heir ends their game.
- **Scope:** defer implementation until the basic game and community are fun. Use stable character and household IDs; avoid assuming a single unchanging protagonist in save design. Do not implement a full population simulator preemptively.

### Community, relationships and consequential choices (creator direction)
- The town includes meaningful friendships, romance, marriage, children, rivalries, and daily routines. Some community events happen regardless of player action, while others respond to actions.
- Celebrations and disasters bring the community together; some people encountered in the wilderness may decide to move into town based on interactions.
- Example: a person asks for a love potion. Options include explaining there is no such potion and encouraging a date; offering a pink rose-and-lavender mocktail and a bouquet of the recipient's favorite flowers; helping in another way; or discouraging them. If the couple marries, they might name a child after the player or express thanks in another way. These are illustrative branches, not a guarantee of romantic success or finalized quest content.
- Animal husbandry and handling are skills; traders make creature/combat-related resources obtainable without combat, with varying prices or rates.

### Town scale and outside world (established direction)
- A substantial but non-bustling starting town: enough residents to feel like civilization, all potentially knowable but only through significant time and effort. Exact population, households and professions are open.
- Traveling merchants connect the town to larger and smaller settlements. For the initial game, those settlements provide flavor more than function; influence and interaction are limited. Possible later post-game-plus sandbox expansion is optional, not a commitment.
- Proposed content strategy: start with a small cast for testing, then expand to households with overlapping relationships, professions, schedules and views on the Dimming. Do not fix a final population yet.

### The community vote (creator direction)
The player can eventually influence whether the Dimming is reversed. The community begins approximately evenly divided (50/50). Relationships, interactions and decisions shift support toward the outcome the player wants. Some livelihoods depend on dim conditions while others would thrive with more light. The choice is optional and emerges from free-form life and discovery, rather than being the player's mandatory initial mission.

**Proposed design guardrail:** separate personal affection from a resident's position on the Dimming. A close friend might still oppose a change that threatens their family. Give the player ways to understand material concerns and, potentially, address them through practical help. Exact vote timing, eligibility, ties, UI, thresholds, changes in population and detailed post-vote consequences are open. **Established:** the game continues after the Dimming decision and a new holiday commemorates it. Holiday name, date, traditions and differences between outcomes are open. Do not assume a third ending or a compromise mechanism has been approved.

## 4. Ingredients, ecology and recipes

Use the catalog as a design inventory; placeholder labels are intentionally not final item names. A location requirement, spawn condition, growing condition and harvesting method should be separate data fields.

| ID | Ingredient concept | Source | Established requirements | Open decisions |
|---|---|---|---|---|
| I-001 | Cultivable herb | Personal garden | Can be grown at home | Species, growth time, weather, processing, effects |
| I-002 | Summer night mushroom | Wild location, unspecified | Night, after rain, summer | Rain window, location, persistence, cultivation potential, use |
| I-003 | Hot spring flower | Hot spring environment | Thrives near hot springs | Season, harvest timing, rarity, whether transplanting is possible |
| I-004 | Magical creature material | Living magical creature | Creature-derived | Species, safe harvest method, behavior, regrowth, use |
| I-005 | Mundane creature material | Living mundane creature | Creature-derived | Species, harvest method, use |
| I-006 | Crushed gemstone | Mining and processing | Specialized processing tools; may appear in very powerful recipes | Gem type, equipment, cost, recipe, mine access |
| I-007 | Dust | Deposits such as mountain streams | Required for ordinary cultivation in dim world | Panning and mill extraction established; exact origin, yield, dosage, processing, persistence and other uses open |

### The family recipe book (established)
- The father started the current generational recipe book after the older book, begun by the player's great-great-great-grandparents, was lost in a fire. The current book is passed down; the player adds newly learned recipes to it. Do not assume the original survived or the fire was suspicious.
- Recipes are learned through inherited knowledge, trial and error, exploration, and finding or buying books and individual pages. Failed recipes and unintended effects are possible.
- **Established in v0.5:** ingredients have discoverable properties that inform experimentation; different combinations and processing can produce different effects. The exact property model, quantities and reaction rules remain open.
- **Proposed:** track known recipe IDs independently of inventory and keep a journal of experiments (ingredients, processing, results, observations). Separate known recipe execution from free experimentation. A discovered valid recipe can be recorded without requiring a second successful craft. Keep experiment outcomes understandable and avoid making arbitrary combinations the only path to required recipes.
- **Open:** whether recording is automatic or manual, duplicate pages, recipe prerequisites, whether known recipes can fail, whether failure consumes all inputs, reproducibility/randomness, side effects, and whether the player can name or annotate recipes. If generational play is implemented, preserve the book across succession; exact inheritance mechanics remain open.

### Ingredient design template
- ID / name / category:
- Description and sensory details:
- Source and allowed locations:
- Spawn conditions (season, time of day, current or recent weather):
- Growth and cultivation conditions (if applicable):
- Useful parts (only those the species has and that are useful; not every plant flowers):
- Harvest method, required tools, regrowth and quantity:
- Processing transformations and equipment:
- Uses, properties, rarity and value:
- What the player initially knows; how further knowledge is unlocked:
- Related lore, NPCs and quests:

### Recipe design template
- ID / name / intended effect:
- Inputs with quantities and required processed states:
- Station / equipment requirements:
- Recipe discovery or unlock method:
- Time cost, yield, quality rules and failure behavior:
- Uses, recipients, progression dependencies:

### Ecology rules to decide
- Does a mushroom appear after rain stops, during nighttime rain, or both? How long is the eligible window?
- Do rare ingredients remain if missed, or disappear with changing conditions?
- Can the player track conditions and learn clues in an ingredient journal?
- Are rare ingredients optional rewards or required for progression? If required, how do we prevent long dead periods?
- Are the materials from creatures willingly shed, collected through care, traded, or obtained through other methods?
- Weekly Dust reserves and neglect consequences are confirmed; determine dosage, death grace periods and other species-specific growing conditions. Other adapted systems remain optional proposals, not replacements for Dust.
- A single species may have different useful parts and transformations; no requirement that all plants have flowers or every part be useful.

## 5. Locations and characters

| Concept | Status | Notes |
|---|---|---|
| Personal garden | Established | Home cultivation; layout undecided |
| Hot springs | Established as an environment | Flower habitat; map and access undecided |
| Mining area | Implied by established mining concept | Name, location and gameplay undecided |
| Mushroom habitat | Open | No specific biome given |
| Home / workbench | Proposed starting layout | Home-based herbalist trade established; processing station and exact starter assets open |
| Outdoor order box | Established | Father received requests while away; early player business model |
| Dedicated storefront | Established future option | Purchase, location, inventory and staffing rules open |
| Father's character | Established | Herbalist, skeptical about the old light, childhood mentor, later retires and helps periodically |
| Mother | Established | Retires with father; helps periodically; personality and role open |
| Parents' retirement home | Established concept | Smaller home with fewer responsibilities; location and timing open |
| Town and residents | Established | Safe community, relationships, events, vote and livelihoods |
| Shops / traders | Established in part | Traveling traders and town food sellers; stock rules open |
| Tavern and eateries | Established | Meal venues; names, menus, scheduling and costs open |
| Mountain streams | Established | Dust deposits; amateur panning, visible vegetation clues and established family gathering spots; exact access/yield open |
| Dust mill | Established | Family-run stream filtration/diversions; fine Dust settles in still water and resuspends easily; name, family and trade terms open |
| Other settlements | Established as world flavor | Larger and smaller places; limited interaction initially; optional future expansion |
| Volcanic caverns | Creator-directed lore | Plants near lava pools generate atmospheric haze; access and geography open |

## 6. First playable prototype (proposed)

**Goal:** Prove the act of planning around an environment, collecting and processing a resource, and crafting a potion is interesting in text. Not a full farming simulator or completed story.

### Minimal content and scope
- One home/garden and one wild gathering location; use a weekly Dust reserve and minimal panning site or purchase option (test abstraction; mill simulation deferred).
- A meal/routine-driven day with 5 AM, 7 AM, noon, 6 PM anchors, a deliberate wait/rest nightfall transition, energy and bed-triggered day rollover; four 30-day seasons, seven-day week and weather test states.
- Three test ingredient types: a garden herb, an ordinary wild ingredient and the conditional summer-night mushroom. The ordinary wild ingredient is a proposed test item.
- One processing action and one or two test potion recipes; a minimal inherited recipe book and one controlled property-based experiment with a possible failure/unintended result.
- Inventory, condition-aware gathering, a visible activity log and a simple journal or recipe view.
- Proposed small scope addition: one guaranteed fallback meal route and one order-box request that can be fulfilled using the prototype potion, to test the complete daily and income loops. No full NPC scheduling or economy yet.
- Save/load locally for a single player; no accounts or online services.
- Use placeholder names and test data until the creator approves content.

### Suggested first screen

```text
[Day 3 | Summer | Evening · 6 PM | Recent rain | Energy 45]  [Home]

The light outside has faded. Rainwater clings to the garden leaves.

[Garden] [Explore] [Process] [Craft] [Rest until nightfall] [Sleep in bed]
*Rocking chair is a candidate presentation for the confirmed deliberate night transition.

Inventory / journal / recipes / activity log
```

The interface is a sketch, not an approved visual design. Exact time/weather rules remain open; sleeping in bed advances the day.

### Acceptance checks
- Meals move time to designated anchors in sequence and restore energy to full; each meal can occur at most once/day. Ordinary actions do not advance clock time within phases. Nightfall and sleep in bed work; the day increments only on sleep.
- The player can plant, top up the weekly Dust reserve, advance days and harvest a cultivable herb; test replenishment and depletion over seven day transitions, and growth pause and eventual death from neglect. Also test missed watering, recovery before death and harmless repeat watering; exact death threshold is configurable test data.
- Calendar tests cover day 30 → next season day 1, winter → next year, and continuous weekday progression (proposed implementation).
- At zero energy, strenuous actions are rejected without mutating resources; noncombat exploration and social actions remain available. Combat and rescue may be deferred; do not treat this deferral as changing the rescue rule.
- An ingredient is available only when all its defined conditions are met; near misses are tested.
- Processing consumes valid raw inputs and produces the specified output.
- Crafting validates all inputs before attempting; invalid actions leave resources unchanged. A valid experiment that fails follows its declared consumption/output rules, with no duplication. Record known recipes and test discovery persistence.
- The player can discover, understand or reasonably infer at least one environmental requirement.
- Save/reload preserves inventory, garden/Dust state, day/phase, energy, meal state, weather, recipe knowledge and progression, absolute calendar day, and Dust reserve, plant neglect state, and any implemented order status. Test a save near a season boundary.
- A player can complete the gather → process → craft loop without getting irreversibly stuck.
- With no money or food, the player can still obtain the appropriate meal, restore full energy and advance the phase exactly once.
- If the test order-box request is included, acceptance and fulfillment persist in the save, consume the correct potion and pay only once; invalid fulfillment does not change inventory or money.

### Explicitly defer from the first prototype
Full childhood tutorial, NPC schedules, romance, generations/aging, inheritance, employees, enterprise management, large maps, sophisticated creature simulation, extensive mining, combat, graphical movement, procedural worlds, multiplayer, accounts, cloud saving and hundreds of items, full cooking/social meal scheduling, detailed Dust economies, and playable outside settlements. These are scope deferrals, not permanent exclusions.

## 7. Technical direction (foundation implementation)

The creator has confirmed Mac, VS Code, Git, a GitHub account, and desktop browsers as the target (no mobile game intended). The creator requested development to begin. **Foundation implementation choice:** plain HTML, CSS and JavaScript, with no dependencies or server required; classic scripts allow opening index.html directly. Automated game-rule tests use Node.js (optional for play). This is an implementation choice, not a permanent engine commitment. The creator works with ChatGPT and Claude. No remote repository has been created or modified.

Separate the following concerns so the interface can evolve independently of the simulation:
- **Content definitions:** ingredients, locations, recipes, equipment, dialogue, and condition rules.
- **Game state:** inventory, day/phase, meal status, energy, weather, garden plots, location, unlocked recipes, experiment history, Dust plot state and narrative flags; later, skills, planned meals, relationships, NPC opinions, events and world-state choices.
- **Game rules:** legal actions and state transitions, condition evaluation, resource accounting, crafting and time advancement.
- **Interface:** rendering, action buttons, inventory, descriptions and feedback.
- **Persistence:** save/load, a save schema version and eventual migrations.
- **Tests:** deterministic scenarios with fixed weather/time or a seeded random source.

Use stable IDs for content. Keep save data separate from definitions. Consider stable person IDs and an active-player ID independent of world state so future succession does not require rewriting all systems; this is an architectural precaution, not a commitment to implement aging. Avoid hard-coding individual ingredient behavior into interface components; start with small declarative condition rules, not a generalized scripting engine. For a local prototype, browser storage is convenient but may be cleared; export/import can be added when persistence matters.

### Vibe coding workflow
1. Keep this document in the game repository (e.g. `docs/game-design.md`) and update it after approved decisions.
2. Give the coding agent one bounded task with acceptance checks and explicitly out-of-scope features.
3. Ask it to explain intended changes before broad architectural changes; inspect diffs and test behavior.
4. Run tests and play the feature before moving on. Keep changes small and commit a working version.
5. Update the design and backlog when gameplay changes; don't let the agent silently invent canon or new systems.

### Working with two coding assistants (recommended, not yet adopted)
- Keep one local Git repository as the authoritative codebase, with a single current `docs/game-design.md`, a small `AGENTS.md` containing shared coding constraints, and a backlog. Older GDD versions are archival, not competing instructions.
- Provide both assistants the same current files, task, acceptance checks and relevant test results. Do not assume separate chats share code or remember decisions automatically.
- Use one assistant to implement a narrowly scoped change and the other to review the actual diff or reproduce a bug. Avoid simultaneous edits to the same files; commit each verified change before starting the next task.
- For a beginner-friendly workflow, ask for exact run/test commands, a summary of changed files, and small reviewable patches. Never overwrite the only working copy. Review proposed rule changes with the creator; do not let the assistant approve its own design decisions.
- Proposed first task: build a clickable day simulator (five phases, energy, three full meals, guaranteed meal access, rest to nightfall, sleep/calendar rollover), save/reload and rule tests. Next add inventory/garden; then gathering/processing/crafting and one order. Build childhood tutorial around validated gameplay later.

## 8. Development backlog

**From 2026-12-30 the working task list is `docs/task-breakdown.md` (T-53 onward, with research tasks R-01 to R-11). Its section 5 maps the older tasks below onto the new ones.** P0 = broader first playable; P1 = next slice; P2 = later candidate. Foundation 0.1 implements a subset; remaining tasks stay open. See the implementation note below and docs/development-plan.md.

| ID | Priority | Task | Depends on | Completion check | Status |
|---|---|---|---|---|---|
| T-01 | P0 | Decide player experience and text-first format | — | Agree on core loop and intended presentation | Foundation scope selected |
| T-02 | P0 | Choose stack and create repository | T-01 | Game opens locally; version control set up | Local source created; Git setup pending |
| T-03 | P0 | Define minimal game state and content schemas | T-02 | Stable IDs and test definitions exist | Partial — foundation state |
| T-04 | P0 | Implement meal-driven day, energy, sleep, weather and test controls | T-03 | Meal anchors, full energy refill, night trigger and bed rollover work; recent rain distinguishable | Partial — time/energy/sleep implemented; weather deferred |
| T-05 | P0 | Implement inventory and action validation | T-03 | Invalid actions leave state unchanged | Open |
| T-06 | P0 | Implement home garden | T-04, T-05 | Plant, Dust application, grow, harvest loop works | Open |
| T-07 | P0 | Implement location gathering and conditions | T-04, T-05 | Mushroom succeeds and fails under correct test cases | Open |
| T-08 | P0 | Implement processing | T-05 | Raw inputs convert to specified outputs | Open |
| T-09 | P0 | Implement potion crafting | T-08 | Known recipe and controlled experiment work; valid failures follow declared rules; no duplication | Open |
| T-10 | P0 | Wire text interface and feedback | T-06–T-09 | Complete loop can be played via clicks | Partial — daily routine UI |
| T-11 | P0 | Implement save/load | T-03, T-10 | Reload restores state; version recorded | Foundation implemented; broader save fields deferred |
| T-12 | P0 | Playtest, fix blockers and revise loop | T-10, T-11 | Complete acceptance checks in section 6 | Open |
| T-13 | P1 | Implement one potion use and sale | T-12 | At least one healing, enhancement or growth effect and a sale work | Open |
| T-14 | P1 | Add hot spring and ingredient journal | T-12 | Distinct location and discoverable ingredient rules | Open |
| T-15 | P1 | Add father, mother and early lore encounters | T-12, lore decisions | Father teaches; dialogue distinguishes belief from fact; parents have roles beyond tutorial | Open |
| T-16 | P2 | Prototype creature material acquisition | Creature design decisions | One repeatable creature interaction works | Open |
| T-17 | P2 | Prototype mining and gemstone processing | Mining design decisions | One advanced recipe demonstrates the supply chain | Open |
| T-18 | P2 | Evaluate graphical interface and broader simulation | T-12 | Select future direction based on playtests | Open |
| T-19 | P1 | Prototype one responsive NPC interaction | T-12 | Relationship and event flags persist; different choices produce different responses | Open |
| T-20 | P2 | Prototype community events and migration | T-19 | One scripted event and one conditional event/new resident | Open |
| T-21 | P2 | Design and test traveling trader alternatives | T-12, T-16 | At least one resource available without combat; cost varies by rules | Open |
| T-22 | P2 | Design Dimming-dependent livelihoods and NPC voting | T-19, lore decisions | Balanced starting support, meaningful changes through actions, transparent consequences | Open |
| T-23 | P2 | Design mystery clues and volcano reveal | T-15, lore decisions | Discovery sequence distinguishes legends from evidence | Open |
| T-24 | P2 | Design and test world-state outcomes | T-22, T-23 | Approved vote outcomes change relevant ecology and livelihoods consistently | Open |
| T-25 | P1 | Prototype useful plant parts and adapted cultivation | T-06, T-08, T-12 | Species-specific parts and deeper Dust/growth rules work | Open |
| T-26 | P1 | Design and prototype childhood tutorial episodes | T-12, T-15 | A lesson teaches a tested mechanic; adult transition preserves intended knowledge | Open |
| T-27 | P1 | Design personal care and energy safeguards | T-04, T-12 | No extra meals; fixed phases; safe recovery; few stats | Open |
| T-28 | P2 | Prototype hiring, training and farm delegation | T-06, economy design | One assigned task runs correctly; costs/output accounted for | Open |
| T-29 | P2 | Add post-decision holiday and continued play | T-24 | Calendar records commemoration; chosen world outcome remains playable | Open |
| T-30 | P2 | Explore enterprise management | T-28, economy design | Feasibility and scope decided before implementation | Optional / deferred |
| T-31 | P2 | Explore lifespan, calendar and generation pacing | T-12, community design | Playtime model and optional scope evaluated | Aspirational / deferred |
| T-32 | P2 | Prototype retirement and succession if approved | T-31, character/household design | Transfer to eligible successor preserves world history; previous character handled correctly | Aspirational / deferred |
| T-33 | P0 | Prototype Dust resource and weekly reserve | T-05, T-06 (coordinate with garden implementation) | Dust can be acquired/applied; seven-day depletion and top-up tested; growth with and without Dust | Open |
| T-34 | P0 | Prototype inherited recipe book and one experiment | T-08, T-09 | Known recipes persist; one valid experiment can discover a recipe or produce a defined failure/side effect | Open |
| T-35 | P1 | Prototype practice-based skill growth | T-12 | One skill improves via qualifying actions and has a defined benefit | Open |
| T-36 | P1 | Prototype food acquisition and one shared meal | T-04, T-19 | Meal fills energy and changes relationship/temporary buff once; no extra meal slot | Open |
| T-37 | P1 | Add childhood activity choices and starting bonuses | T-26, T-35, T-19 | Selected activity changes starting skill and relationship state | Open |
| T-38 | P2 | Design town households and Dust livelihoods | T-19, T-33 | Residents have distinct occupations/relationships and plausible stakes in Dimming | Open |
| T-39 | P2 | Add recipe pages/books and richer experimentation | T-34 | Purchased/found recipes unlock knowledge; duplicates and outcomes handled | Open |
| T-40 | P2 | Add planned platonic/romantic and communal holiday meals | T-36, T-20 | Meal scheduling and social effects coexist with the three daily slots | Open |
| T-41 | P0 | Implement calendar and boundary tests | T-04 | Four 30-day seasons, seven-day week; proposed continuous weekday and year rollover tested | Foundation implemented and tested |
| T-42 | P0 | Implement safe exhaustion | T-04 | Zero energy blocks strenuous tasks but permits safe exploration, socializing and essential recovery | Safe exhaustion implemented and tested; combat deferred |
| T-43 | P1 | Prototype panning and Dust purchase | T-33, T-42 | One accessible deposit and purchase option; balance low initial gathering yield without advancing the clock | Open |
| T-44 | P1 | Model discoverable ingredient properties | T-34 | At least one observable property informs an experiment; defined successful, failed or unintended results | Open |
| T-45 | P1 | Define modest adult starting assets | T-26, economy design | Creator approves home/garden access, tools, supplies, cash and first income path; avoid unwinnable starts | Open |
| T-46 | P2 | Add business schedules and annual dates | T-41, T-19 | Shops open/close by weekday and phase; one birthday and anniversary recur correctly | Open |
| T-47 | P2 | Add combat exhaustion and town rescue | Combat design, T-42 | Exhaustion in a combat area triggers knockout/rescue; recovery rules approved and tested | Open |
| T-48 | P2 | Design Dust mill family and economy | T-38, T-43 | Mill, family knowledge, collection areas and economic stake represented without leaking mystery | Open |
| T-49 | P0 | Implement garden neglect and recovery | T-06, T-33 | Missing water/Dust halts growth and eventually kills plant; timely recovery works; no overwatering penalty | Open |
| T-50 | P0 | Guarantee access to scheduled meals | T-04, T-05 | No cash or food cannot block phase progression; fallback restores full energy once per slot | Foundation implemented; food acquisition deferred |
| T-51 | P1 | Prototype home order box and fulfillment | T-09, T-11 | One request persists, fulfillment consumes correct potion, payment occurs only once | Implemented in 0.4 with placeholder content |
| T-52 | P2 | Design limited technology and purchasable storefronts | Economy and world design | Creator approves technology limits, shop acquisition and business operations | Open |

## 9. Questions for the creator

### Answer next (highest impact)
1. **Answered by the creator (0.4 review):** the first potion is calming tea, a mild tea for restless nights with no effect on the player; it is brewed from dried silverleaf and dried wild herbs; the first customer is an unnamed neighbor who pays 6 coins for one calming tea; a property is revealed when two ingredients that share it are brewed together, and the family recipe book records it automatically. The original question was what the first potion does, which starter herb is used, who the first customer is and how ingredient properties are revealed.
2. What exactly is left at age 18 (home or cottage access, garden, tools, inherited recipe book, seeds/Dust, initial money)? Parents retain most wealth; specific assets undecided.
3. Can meals be skipped? How is the guaranteed community meal provided, and can bedtime occur before nightfall? The deliberate nightfall trigger is settled.
4. How long does water or Dust neglect take to kill a plant? What is the basic Dust dosage and panning yield? One seven-day reserve for the entire garden is confirmed.
5. Desktop browsers, Mac, VS Code, Git and GitHub account confirmed. Review the implemented foundation and local Git workflow; stack remains revisable.
6. Later: combat and rescue details, skills and economy balance, aging time scale, vote rules, climate outcomes, holiday traditions and external-settlement expansion.

### Current questions (2026-12-30)
The open questions for the next milestones are Q-01 to Q-12 in `docs/task-breakdown.md` section 1, each with a default.

### Explore later
- Recipe discovery details, processing quality, failure consequences and recipe-book interface.
- Creature care, breeding, renewable materials, combat difficulty and trader pricing.
- Whether potion effects extend to environmental conditions or communication with magical creatures.
- Weather, seasons, lunar mechanics and location-specific growth rules.
- How scripted and conditional events coexist, and how to represent relationships without excessive simulation.
- Accessibility and eventual graphics; revisit the implementation stack only when justified.

## 10. Decision log

From 2026-12-30 the creator's decisions are logged in her own words in `docs/creator-notes/`, one file for each patch, and that folder is the source of truth. The notes after 0.9 are not repeated as rows here; sections 3 and 11 summarize them and point to the file.

| ID | Decision / observation | Status |
|---|---|---|
| D-01 | Player starts as an herbalist | Established by creator |
| D-02 | Some resources depend on ecology, time, weather and season | Established by creator |
| D-03 | Advanced recipes may require mining and gemstone processing | Established by creator |
| D-04 | The world is dim and its origin is disputed in legend | Established by creator |
| D-05 | The father doubts the legends | Established by creator |
| D-06 | Text-first desktop browser prototype | Confirmed target; implementation begun |
| D-07 | Title: The Dimming | Confirmed by creator |
| D-08 | Meal/routine-driven clock supersedes original generic clock proposal; local save still proposed | Updated |
| D-09 | Cozy, mysterious atmosphere; safe town and dangerous places elsewhere | Established by creator |
| D-10 | Perpetual twilight daylight, clear bright nighttime stars, moon phases | Established by creator |
| D-11 | Potions for illness, player abilities, plant growth and sale | Established by creator |
| D-12 | Sandbox life and organic discovery; broad relationships and dynamic/scripted community events | Established by creator |
| D-13 | Creature care, breeding, renewable harvesting, combat and trader alternatives | Established by creator |
| D-14 | Plant-specific useful parts and processing | Established by creator |
| D-15 | Dimming was intentional heat mitigation with unintended consequences; volcanic mist plants | Creator's current lore direction; details provisional |
| D-16 | Optional reversal and approximately 50/50 town opinion, influenced by player actions and relationships | Established by creator; vote rules open |
| D-17 | Wake 5 AM; breakfast 7 AM, lunch noon, dinner 6 PM; deliberate wait/rest action triggers night; sleep in bed changes day | Established by creator |
| D-18 | Energy is a resource; meals replenish it to full | Established by creator; full refill confirmed v0.4 |
| D-19 | Graphical version starts moody/drab, with potential visual change after Dimming | Established direction; final visual implementation open |
| D-20 | Childhood tutorial with herbalist father, ending at 18 | Established by creator; episode design open |
| D-21 | Both parents retire to smaller home and help occasionally | Established by creator |
| D-22 | Unlimited time in each phase, energy limits activity, only three meals per day | Established by creator; supersedes per-action clock alternatives |
| D-23 | Immersive personal care with few meaningful stats | Established by creator |
| D-24 | Aging, death, community lifespan benefits, children/adoption and successor play | Aspirational, not required; detailed rules and feasibility open |
| D-25 | Spending on housing, furnishings, clothes, supplies, animals, tools, workshops, gifts, community and employees | Established by creator |
| D-26 | Hire and train farm/chores workers; possibly acquire and manage other businesses | Hiring established; other businesses optional |
| D-27 | Game continues after Dimming decision; new commemorative holiday | Established by creator; holiday design open |
| D-28 | Familiar agriculture requires Dust | Established by creator |
| D-29 | Atmospheric plant fog captures/consumes sunlight; Dust concentrates in mountain streams; weak light may pass | Creator direction; mechanism provisional |
| D-30 | Inherited recipes, trial and error, exploration, finding/buying books or pages; failures and unintended effects | Established by creator |
| D-31 | Father started current family recipe book after ancestral book begun by great-great-great-grandparents burned; player adds recipes | Established by creator |
| D-32 | Food grown or bought; tavern/eateries; planned romantic/platonic meals and communal holiday meals | Established by creator |
| D-33 | All three meals refill energy to full; shared meals grant temporary benefits and affect social standing | Established by creator; detailed effects open |
| D-34 | Total character customization; childhood choices with peers grant starting skill and relationship bonuses | Established by creator; exact options open |
| D-35 | Starting town substantial but not bustling; outside settlements primarily flavor; potential later sandbox expansion | Established direction; expansion optional |
| D-36 | Formal skills improve mostly through practice, with some training/other leveling opportunities | Established by creator; exact list and rules open |
| D-37 | Cultivation uses a Dust reserve topped up weekly | Established by creator; dosage and death grace period open; growth pause and eventual death confirmed v0.6 |
| D-38 | Amateur panning is slow and initially inefficient; lush trees suggest deposits; collecting families inherit knowledge and best spots are already gathered | Established by creator; specific yields and access open |
| D-39 | Family-operated Dust mill uses stream diversions and filters; fine Dust settles in still water and easily resuspends | Established by creator |
| D-40 | Four 30-day seasons, seven-day week, birthdays, anniversaries, business closing days and times | Established by creator; continuous weekday implementation proposed |
| D-41 | Discoverable ingredient properties inform experimentation | Established by creator; property/reaction model open |
| D-42 | Zero energy prevents strenuous tasks, not socializing or safe exploration; exhaustion in combat areas triggers knockout and town-arranged rescue | Established by creator; rescue consequences open |
| D-43 | Parents retain most of their modest wealth for retirement and want the player to be self-made | Established by creator; starting assets open |
| D-44 | Plants lacking water or Dust stop growing and eventually die; no overwatering | Established by creator; exact grace periods open |
| D-45 | Kind community ensures the player can always obtain meals even when broke | Established by creator; fallback implementation open |
| D-46 | Deliberate wait/rest activity triggers nightfall, e.g. rocking chair | Established direction; exact presentation and energy cost open |
| D-47 | Father's home business accepts visits and outdoor order-box requests; storefronts purchasable later | Established by creator; economic details open |
| D-48 | Medieval-inspired technology, no electricity, simple machinery, limited plumbing and refrigeration | Established direction; specifics open |
| D-49 | Creator plans to vibe code with ChatGPT and Claude; has basic scripting experience | Established by creator; stack/repository workflow proposed |
| D-50 | Game title: The Dimming | Established by creator |
| D-51 | Desktop browser game, not mobile; Mac, VS Code, Git and GitHub account available | Established by creator |
| D-52 | Begin first prototype | Established by creator |
| D-53 | Concise, functional interface copy; remove redundant explanatory and development text, preserve gameplay narration | Established by creator |
| D-54 | Warming draught stays; augmenting energy and resource management is planned as a late-game feature | Established by creator |
| D-56 | Weather kinds: clear, rain, mist, storm. Clear is normal with no changes. Rain waters the garden, replenishes 1 Dust and makes more wild herbs grow. Mist replenishes Dust but does not water. Storms kick up debris and may damage unprotected plants, forcing a replant | Established by creator |
| D-57 | The moon runs four seven-day weeks (28 days). A full moon gives a chance at rare mushrooms; more lunar effects may come later | Established by creator |
| D-58 | Asher and Fran, a married couple with a small daughter, Mitzie, operate a small farm and sell their excess products to businesses in town. They need calming tea for Mitzie's nightmares; she is convinced she has seen a monster | Established by creator |
| D-59 | For now all relationship numbers are visible, for debugging and testing | Established by creator |
| D-60 | Shops will keep hours eventually, not yet, so everything can be tested freely | Established by creator |
| D-61 | A harvest-all-ready button exists for testing | Established by creator |
| D-62 | Completing a request for a named NPC boosts friendship by how difficult the potion was to make. For now difficulty is the days each ingredient takes to fully grow, plus 1 if it needs processing | Established by creator |
| D-63 | Town map: inn and tavern in the center surrounded by a market square; a group of four houses in the upper right; other houses and businesses scattered; a river with a bridge; a wooded area; roads through and out of town; Asher and Fran's farm near the herbalist's home with room to be a farm; a mill on the river; a mountain and mining area so water runs mountain, stream, mill, town; a cemetery; plus other design-doc places. Placeholder names and generic details for now | Established by creator |
| D-64 | Not talking to a villager at least once a day decreases friendship by 1 for every day they are not spoken to | Established by creator |
| D-65 | The journal clears each time the player sleeps | Established by creator |
| D-66 | Talk with a neighbor prompts for which neighbor, with no separate People heading | Established by creator |
| D-67 | Garden: choose the seed, then click a space to plant; click a plant to harvest | Established by creator |
| D-68 | The family recipe book is its own page with dropdowns for ingredients and recipes; a known recipe with materials can be brewed the current way and from the book | Established by creator |
| D-69 | Every house and shop has NPCs, every NPC has a house, and some have both a shop and a house | Established by creator |
| D-70 | Rare mushrooms are a potion ingredient. There is one potion for each of the five senses. Eyes: more foraging materials. Smell: a hint about an ingredient when drunk before brewing. Taste: +5 to a dinner party's success when you cook the food yourself. Touch: sometimes a little extra Dust when panning. Hearing: effect not yet given | Established by creator |
| D-71 | Love potion request with a note, signed by a particular townsman. Talking to him lets the player invite him to dinner, where the player explains love potions are not real and he should learn what she likes and ask her out properly | Established by creator; details left to the builder |
| D-72 | Mitzie's nightmares is a full questline: calming tea request; worry before it and Mitzie's monster outside her window; thanks after it, Mitzie slept but does not think the monster is gone; noises on a night forage on the first night with no moon, found nothing; the father has watched and seen nothing; the mother feels watched in the back yard below Mitzie's window; Mitzie's description hints at the cure; it is a wild creature deterred by a special plant from the wilderness. Everyday family details are mixed in | Established by creator |
| D-73 | After the first storm that causes crop loss, a carpenter offers to build a greenhouse for 1000 coins for now | Established by creator |
| D-74 | Clicking a place on the map travels there, replacing the Places list | Established by creator |
| D-75 | Seeds are bought from the town store. After the first year the player can create their own seeds; later, cross-pollination and deliberate breeding, perhaps taught by the farmers the player helps. Notes only for now | Established by creator |
| D-76 | The plant that wards off Mitzie's creature is grown by the player and delivered to the family, and is also an ingredient in a potion that repels hostile creatures from the player when drunk | Established by creator |
| D-77 | Schedules, when implemented: empty streets before breakfast except early starters; houses turn the player away before breakfast unless invited for a meal; Sunday to Saturday week; each business closed on a different weekday and open after breakfast, with the inn and tavern open 24 hours; work ends after dinner and everything else closes; some people visit the springs or the tavern on some days, some are night owls; an edgy teen at the cemetery, someone who fishes in the river, someone who brings goods from the bigger settlement | Established by creator; not yet built |
| D-78 | Clicking a building on the map gives only the options for things that are in it | Established by creator |
| D-79 | Quest steps are sparked by speaking with a character, not by hints in the order box | Established by creator |
| D-80 | Talk with a neighbor offers only the neighbor whose house the player is at | Established by creator |
| D-81 | Herbs must be dried before they are ground | Established by creator |
| D-82 | Mitzie's parents request the calming tea only once, to start the quest chain. Other people can request calming tea, and so can her parents later | Established by creator |
| D-83 | After the first good night's sleep Mitzie is wary but much improved, and tells the player something new about the monster every day | Established by creator |
| D-84 | The monster is "a bear or something", and there is a bush it does not like | Established by creator |
| D-85 | The wilderness is a new place to go. Each venture has a 10% chance of finding one of the bushes | Established by creator |
| D-86 | Harvesting the bush costs energy and gives usable potion ingredients. Taking care costs more energy and also saves a cutting, which the farmer says he can grow | Established by creator |
| D-87 | Once the nightmares are cured the game moves on from them | Established by creator |
| D-88 | Mitzie's line after the tea does not mention the moon, because the monster is a bear. New wording: "She still hears it snuffling outside after dark." | Established by creator |
| D-89 | The love potion is not a letter. It comes in like a normal order. It waits until the player talks to Tobias, he can be invited without the friendship requirement, and the order closes unpaid after that meal | Established by creator |
| D-90 | Dinner parties: a person can be invited at a certain friendship level; an invitation goes in a mailbox in town, addressed for the day, time and place; any meal can be a party; a big table and enough chairs allow more than one guest at home; the tavern is the alternative when home is too small | Established by creator |
| D-91 | Dining at home needs enough meals for everyone including the player. Dining at the tavern needs a reservation made in person the day before, the meals paid for, and a 10 coin fee | Established by creator |
| D-92 | During a party time is stopped and the player can talk to everyone there. The player asks questions and the guests ask questions | Established by creator |
| D-93 | Party success is the right meal for each guest and talking to each guest. Each person will have likes and dislikes, told in chit chat only after a party with them is scheduled (not built) | Established by creator |
| D-94 | The player can be invited to parties, and is invited to one after the bush is planted. Bring a gift; for now generic, and a gift gives the maximum bonus | Established by creator |
| D-95 | Later: cooking meals at home, with potion ingredients such as mushrooms usable as food (not built) | Established by creator |
| D-96 | Creatures appear in the mountains and the wilderness at any hour and in the forest only at night. They are the animals a real place like this would have, plus a few mythological or magic creatures not yet chosen. Some are hostile (bears), some calm (deer). Most drop something to cook with and something for potions (drops not built) | Established by creator |
| D-97 | The hearing potion scouts an area for creatures. Low level: how many, in what direction, big or small. Higher levels: the exact animal | Established by creator |
| D-98 | Tobias likes one of the single women in town. The town needs single women and single men with different personalities and jobs; the inn and tavern, open at all hours, need several staff | Established by creator |
| D-99 | Townspeople are generated by rolling dice on tabletop NPC tables; a few reference something existing and a few are common tropes. The rolled roster of 17 and Maren as the woman Tobias likes are accepted as placeholders | Established by creator |
| D-100 | Numbers accepted for now: friendship 10 to invite; small table seats the player and one guest; big table 150 coins, seats six; chairs 20 coins; tavern meals 6 coins a head; guests always accept; +5 friendship for a guest fed and talked to, +2 for one of those, -5 with every guest for not showing up; table talk generic with one question each way; a hostile animal costs 30 energy and sends the player home; calm animals are only described; nothing drops yet; the repelling potion lasts the rest of the day; one hearing potion level until potion levels exist | Accepted by creator as defaults |
| D-101 | Work towards a historically accurate medieval Europe life sim | Established by creator 2026-12-30 |
| D-102 | Guest likes and dislikes need more items: food and gifts | Established by creator; not built |
| D-103 | Food needs combat drops, cooking, ingredients for cooking, tools for cooking, tools for making ingredients, livestock animals at the farm, things like milk, eggs and salt, and cooking recipes | Established by creator; not built |
| D-104 | Also needed: gems, flowers, mining, fishing, fish and tools for fishing | Established by creator; not built |
| D-105 | Housing upgrades and places to put things. Clicking the cottage brings up a static image of the inside of a rustic cottage, with a clear view of the items in the room the player is in | Established by creator; not built |
| D-106 | Fishing: a static image of a river with the outlines of small, medium or large fish, at random, that for now the player clicks to catch. With the right bait they bite and are caught. To be polished into a minigame later | Established by creator; not built |
| D-107 | Cooking: click the tool needed, then go to a screen for it. For cutting, zoom into the item on a cutting board, then click the knife to cut it. As simple as possible for now; later, real recipes where the player chooses to dice, julienne or slice. The kitchen has the standard things a business owner in a town of this or slightly larger size would have; boiling water already exists | Established by creator; not built |
| D-108 | Combat: the player goes wandering and sees an image of the creature encountered. For now a rock/paper/scissors minigame, but for attack and dodge, weighted in favor of the player. The player takes a little damage and is not at risk of dying any time soon | Established by creator; not built |
| D-109 | Stats exist and further favor the weight of combat | Established by creator; not built; the list of stats is open |
| D-110 | When 0 health is reached the creature dies and the player has to field dress and harvest it. What is gained is realistic for the era: meat if people of the time would eat it, fur if it could be made into a rug, cloak or leather | Established by creator; not built |
| D-111 | A bear harvested with full skill gives meat, teeth, claws, the fur, desirable internal organs and so on. A bear skin rug needs the teeth and claws left attached. Without the skill the player brings the animal into town or sends someone with a cart for it | Established by creator; not built |
| D-112 | The town needs a butcher, a tanner and so on, placed where it makes sense: the tanner might live in the small settlement because he can get more animals and pay the locals for furs; there may be no real butcher there, in which case a wagon is loaded and driven to one. The player can sell the whole animal, sell part, or process part | Established by creator; placement left to the builder; not built |
| D-113 | A traveling merchant brings goods into town to sell and acts as a courier for goods to and from the two places | Established by creator; not built |
| D-114 | Each animal has a total full value, broken down into a price per part, with realistic prices. Her worked example is a well cared for, free ranged, freshly slaughtered farm cow: its whole price, the price of just the steaks, the uncured skin, the cured leather, and who wants the bones and why | Established by creator; not built |
| D-115 | Decide whether the town needs more houses and people, or fewer, to model a real settlement accurately | Asked by creator; recommendation in `docs/world-and-scenes.md` awaits her |
| D-116 | Interiors and exteriors for everything, as static images, so the game is not walls of buttons. Everything is folded into a reasonable visualization with arrows or entry and exit points that lead to the correct location: from the cottage to the garden; from the garden to the neighbors, back into the cottage, or out on the road to town; the road to town leads to the woods, the woods to the mountains, and the road also leads to the wilderness | Established by creator; not built |
| D-117 | Questions the creator asked: does the town have or need a lumberjack; what were health and hygiene like, were there community baths, did people have a tub heated by cauldron and fire | Answered from research in `docs/historical-reference.md` sections 5 and 9; what goes in the game awaits her |
| D-118 | The creator will make the pictures with ChatGPT from prompts the assistant writes. Before a prompt is given, everything in it must match the in-game code and the descriptions must be accurate | Established by creator |
| D-119 | Planning turn of 2026-12-30: organize and update the documents, create new ones, record everything with its logic dependency, and break it into reasonably sized tasks, including research such as what daily life was like in settlements of various sizes | Done; see section 23 |
| D-120 | The creator read the planning documents and said the only thing that needs to change is question 5. Questions Q-01 to Q-04 and Q-06 to Q-12 in `docs/task-breakdown.md` therefore take their defaults: a market village of about 200 with about 35 named and the new trades; no chapel, headman or lord yet; the map still travels to visited places; upland Europe around 1300 to 1350 with lynx and chamois; three combat moves; 1 coin = 1 farthing; calm animals are not hunted yet; the mill also grinds grain; a carry limit now and spoiling later; the milestone order 0.9 to 0.17 | Accepted by creator 2026-12-30 as defaults |
| D-121 | "Player gets an energy bar." Built reading: Energy is shown as a bar, there is no separate Health number, and damage in a fight comes off Energy | Superseded by D-123: the reading was wrong |
| D-122 | "For now, let's just model the scenes the same way you did for the map. I think using these as bases for chatgpt will result in better outcomes." Scenes are drawn as simple diagrams like the town map, and those drawings are the bases she gives ChatGPT | Established by creator 2026-12-30 |
| D-55 | First potion: calming tea (mild tea for restless nights, no player effect), brewed from dried silverleaf and dried wild herbs; first customer is an unnamed neighbor paying 6 coins for one; properties are revealed by brewing two ingredients that share one, recorded automatically in the family book | Established by creator |
| D-123 | "Player should have energy and health, sorry if that wasn't clear." The player has both Energy and Health. Built in 0.9 as two bars. What lowers or restores Health is not decided | Established by creator 2026-12-30; Health rules open |
| D-124 | Testing notes on 0.9, first half (`docs/creator-notes/notes-after-0.9.md`, Entry 2): debris from herb processing and dirt from rain so that tidying does something; the order box as a pop up, accepted orders on the hearth, three at most, the text section removed; the bed advances the day at any time with a confirmation if tasks remain; the drying rack and the mortar show the inventory as coloured shapes with usable items highlighted; one recipe per potion, every other combination a generic potion named UP1 and so on; the garden path removed; gate text beside the gates. | Creator | Built in 0.9.1 |
| D-125 | Her answers and second half (Entry 3): mess lowers guests' opinion and the player wakes with less energy the messier the home; an unprocessed item in a potion is a failure; unnamed potions are used the same as named ones; animals seen in a picture can be petted, and the cat's line is hers; text describing a connection travels when clicked; observing the stream says something about the fish; the Dust mill sits between the mountains and the town; the mountain has a cave opening for the mines; the road through the wilderness leads to the larger settlement; connections make sense according to the map. Forest options should become more dynamic. | Creator | Built in 0.9.1, except the forest options, which are planned (T-100) |
| D-126 | Last notes (Entry 4): the mailbox opens the party prompt and its text section goes; no Talk with a neighbor text where people have an icon; clicking Dell sells held items and he mails a receipt with the gold the next day; the eatery becomes something not yet implemented. | Creator | Built in 0.9.1, except selling to Dell, which is planned (T-99) |
| D-127 | Go-ahead for milestone 0.10, the item record (`docs/creator-notes/notes-after-0.9.1.md`, Entry 1): "confirm with me anything you need my decisions on, and use the research (or notes about it if you haven't yet) to decide what to include, how much it should cost, and how it's obtained." | Creator | Built in 0.10, with selling to Dell from D-126. Six defaults await her answer (section 26) |
| D-128 | Notes given before she had seen the 0.10 pull request (`docs/creator-notes/notes-after-0.9.1.md`, Entry 2): the farm sells vegetables too, within season; Dell sells things that cannot be got in town yet; what each place sells makes sense for the building; add a bunch of items in preparation for system design, and it is fine to buy and sell items without any usage; start with the potion ingredients; seeds for alchemy and potions come from research into the lore and medicine of the period, giving what can be grown, when, how long it takes and what it is used for. | Creator | Built in 0.10 for stock and for sixteen medicinal herbs; later passes add other kinds of item |
| D-129 | "yeah, I agree with all of that." (`docs/creator-notes/notes-after-0.9.1.md`, Entry 3), in reply to: Dell pays half price, his coins arrive at the cottage on waking, he buys anything with a price, storage with a carry limit gets its own patch, and the next passes of items are tools and tackle, then flowers, gems and animal parts. | Creator | The four were built in 0.10; tools and tackle built in 0.10.1 |
| D-130 | "We should have potions and poisons" and "The potion making should feel like a mini game of it's own, easy to learn the basics, but you should be able to spend hours boiling and toiling, just figuring out what you can do." (`docs/creator-notes/notes-after-0.10.1.md`, Entry 1, section 2). | Creator | Planning notes, not built (section 28; T-101, T-102) |
| D-131 | "Let's remove the invented ingredients. I'd like to start mundane and realistic, once the game is grounded, I can figure out where to strategically add the fantasy." (Entry 1, section 3). Built in 0.10.2: silverleaf, emberroot, wild herbs and rare mushrooms are retired. | Creator | Which ingredients count as invented is the assistant's reading (Q-24) |
| D-132 | "Keep Wardbush but let's call it Bearbane." "Keep it at 10%, but then guarantee the player will find it within 5 attempts." (Entry 1, section 4). | Creator | Built in 0.10.2 |
| D-133 | "Changing my mind on the ruling that all herbs must be dried first. For some, whether or not it's dried will change how it's used and the effect it has." (Entry 1, section 5). This replaces the 0.9.1 rule that a fresh ingredient fails in a brew. | Creator | Built in 0.10.2 with every herb's fresh and dried forms as different ingredients (Q-25) |
| D-134 | "For the calming tea, we're going to make that Valerian and mint or some other spring herb" (Entry 1, section 6). | Creator | Built as dried valerian and mint |
| D-135 | "Let's include a sleep potion, with 2-3 herbs that make sense for it." "A healing potion, with 2-3 herbs that make sense for it." "Let's use appropriate combinations for the existing potions, then tell me what we've got left unused, and make some history/legend accurate suggestions to use the rest up." (Entry 1, section 6). Built with two herbs each, since the kettle takes two. | Creator | The pairings are proposals (Q-26); the unused herbs and the suggestions are in section 28 |
| D-136 | "I want this to feel like the magic creeps out at you, slowly and steadily." (Entry 1, section 3). | Creator | A planning note: no fantasy is added to herbs or potions without her say (section 28; T-104) |
| D-137 | "I started with seeds, but I can't plant them." (`docs/creator-notes/notes-after-0.10.1.md`, Entry 2, section 1). | Creator | Fixed in 0.10.3: a game with nothing growing and no plantable seed is given the starting seeds (section 28) |
| D-138 | "I'd like to begin the game with 20 of every herb so I can test that they work as intended." (Entry 2, section 2). | Creator | Built in 0.10.3 as a testing asset: 20 of each of the sixteen herbs in a new game (section 28) |
| D-139 | "should be able to tidy multiple times" (`docs/creator-notes/notes-after-0.10.3.md`, Entry 1, section 1). | Creator | Built in 0.10.4 (section 29) |
| D-140 | "I'm not so sure about poisons anymore, let's hold off on those for now." (Entry 1, section 2). This sets aside D-130's "potions and poisons" until she says. | Creator | Poisons on hold; T-102 parked |
| D-141 | "I like the idea for the ward, we could do a series of quests where you help the town get ready for a festival." (Entry 1, section 3). | Creator | The ward potion is built in 0.10.4. The festival quests are a planning note (T-108) |
| D-142 | "a nightmare draught for Mitzie could also lead into a quest, she starts having nightmares again and this time it really is a monster maybe?" (Entry 1, section 3). | Creator | The nightmare draught is built in 0.10.4. The quest is a planning note (T-109) |
| D-143 | "merry table guest potion sounds great too" and "rue and wormwood antidote sounds good too." (Entry 1, section 3). | Creator | Both potions are built in 0.10.4, with no effect yet (Q-34) |
| D-144 | "we have way too many potion combinations right now." "remove any potion combo that uses unprocessed ingredients" and "let's make potions require three ingredients total" (Entry 1, section 4). This replaces D-133's fresh herbs in the kettle and answers Q-28. | Creator | Built in 0.10.4. That only named recipes brew is the assistant's reading (Q-32) |
| D-145 | "Keep all the potions we have currently, add the ones I've mentioned here." (Entry 1, section 4). | Creator | Built in 0.10.4: sixteen potions |
| D-146 | "Let’s go with option 1 for the potions, then move on to the next task." (`docs/creator-notes/notes-after-0.10.3.md`, Entry 3). Option 1 as put to her: keep only the sixteen recipes, and a failed brew tells you when two of its three herbs belong together. This answers Q-32. | Creator | Built in 0.10.5 (section 29) |
| D-147 | "yes please, on the starting basket" (`docs/creator-notes/notes-after-0.10.5.md`, Entry 1), in answer to the assistant's question whether a rod, hooks and some bait should be in the starting basket for testing, the way the 20 herbs are. | Creator | Built in 0.11 (section 30): one rod, one lot of hooks, 10 worms, 5 bread. Which bait and how much are stand-ins |
| D-148 | "those are all fine for now." (`docs/creator-notes/notes-after-0.11.md`, Entry 1, section 1), on the seven stand-ins 0.11 was built on (Q-36 to Q-42): the river bank reached from the market square; tackle bought and hooks kept; worms, bread and a small fish as the baits for small, medium and large; fish as three items at 1, 3 and 8 coins; no fish on a quiet day and one to three on a rising day; the six flowers; flowers that do not wilt and no gift action outside meals. The same message gives her direction for cooking (sections 2 to 4), which is not summarized here. | Creator | Accepted as built in 0.11 (section 30), for now |
| D-149 | "For cooking, let's draw from real medieval recipes, and then use those to determine what ingredients to include in the game." (`docs/creator-notes/notes-after-0.11.md`, Entry 1, section 2). | Creator | Built in 0.12 (section 31): seventeen recipes from The Forme of Cury. Which source and which recipes are stand-ins |
| D-150 | "use these to also decide what real world animals to include." "Same for fish." (same entry, section 2). | Creator | Built in 0.12: geese at the farm; hare, partridge and pheasant in the wilds; roach, tench, pike and eel in the river. The lists of what the source names are in `docs/historical-reference.md` section 14 |
| D-151 | "I'd like all in game recipes to be visible in their respective books." (same entry, section 3). | Creator | Built in 0.12: the cookbook shows all seventeen recipes and the family recipe book all sixteen. This replaces the 0.3 rule that the book shows only what has been brewed |
| D-152 | "We'll add a kitchen to the house, and a cookbook." "the kitchen should be accessible to me currently when starting a new game, but in the final version, you'd progressively upgrade the house & need to save up a bit." (same entry, section 4). | Creator | Built in 0.12: the kitchen is a fourth room, usable in a new game. The upgrade path is planned, not built (T-112) |

## 11. Brainstorm inbox

Capture new ideas here without requiring immediate implementation. Promote approved ideas into the appropriate sections and backlog. Preserve alternatives and reasons for decisions rather than silently replacing them.

- [ ] Naming: world, settlements, ingredients. Game title The Dimming is confirmed.
- [ ] Specify individual potion recipes and economic motivations.
- [ ] Resolve phase/time edge cases and prototype a playable day.
- [ ] Implement confirmed calendar; define starting weekday, season names, weather and lunar rules.
- [ ] Brainstorm industries helped or harmed by the return of light.
- [ ] Determine weekly Dust dosage, neglect grace periods, panning yields, mill economics, plant responses and post-Dimming availability.
- [ ] Develop the volcano mystery clues and exact climate mechanism.
- [ ] Design community vote and post-decision consequences without presuming which outcome is correct.
- [ ] Decide first-release scope after prototype testing.

- [ ] Design childhood lessons after core mechanics are validated.
- [ ] Define combat rescue details, meal skipping, specific fallback providers and nightfall interaction.
- [ ] Explore age progression, succession, community longevity and inheritance only if feasible.
- [ ] Explore worker training, delegation and optional business ownership.
- [ ] Define post-decision holiday traditions and calendar entry.

- [ ] Design recipe book UI, experiment results and page discovery.
- [ ] Decide social meal scheduling, specific guaranteed-meal providers and temporary benefits.
- [ ] Design childhood peer activities, starting bonuses and character creation fields.
- [ ] Sketch town households, professions and skill progression; defer outside-world expansion.

- [x] First customer, first potion and property discovery rules defined (D-55).
- [ ] Define modest starting assets.

- [ ] Design home order-box requests, fulfillment, payments and optional deadlines.
- [ ] Review local Git workflow and shared assistant instructions; plain JavaScript foundation is implemented.
- [ ] Define medieval-inspired plumbing, cooling and mechanical technology limits.

- [ ] List every piece of dinner party information: core, found elsewhere too, and mundane (creator notes after 0.9, sections 3 to 6).
- [ ] Design the brownie secret and the other secrets and legends (creator notes after 0.9, section 5).
- [ ] Reach goal: laws passed by the player and neighbors, a season-end vote in a town hall, running for office (creator notes after 0.9, section 7).
- [ ] Pictures and visual polish come last, after the inventory of what is needed is accurate (creator notes after 0.9, section 1).

## 12. Foundation 0.1 implementation record

**Implemented:** five fixed phases, three full-energy meals, stationary time within phases, free safe travel and social activities at zero energy, deliberate rocking-chair nightfall, bed-triggered day rollover, four 30-day seasons, continuous seven-day week, simple once-daily chores, a bounded journal, automatic local saves and JSON export/import. The actual game begins at an illustrative adult start; tutorial is intentionally deferred.

**Temporary implementation decisions:** 100 maximum energy; 10–25 energy activity costs; full energy on waking; Spring 1, Year 1, Monday start; three pantry meals at start; parents in town always provide the next meal for free; no meal skipping or early bedtime; free travel between safe locations; chores reset daily and do not yet affect plants. Flavor text and anonymous neighbors are non-canon placeholders. No actual gardening, Dust use, crafting, recipe discovery, money, relationship progression, calendar events, weather, moon phases or combat yet.

**Next milestone:** inventory and actual garden simulation (seed planting, weekly Dust reserve, watering, growth, neglect, recovery and harvest). Confirm or provisionally configure plant growth and death thresholds before expanding content. The broader prototype acceptance criteria above remain authoritative and are not all satisfied by Foundation 0.1.

### Interface cleanup 0.1.2

Removed masthead tagline and build labels, decorative location subtitle, redundant activity and time-advance explanations, pantry and journal filler, and footer development notes. Renamed headings to Daily routine and Activities. Retained location descriptions, activity results, journal and all game rules/save format. Specific layout and status label choices are implementation decisions.

### Foundation feedback 0.1.3 (creator-approved)
- Journal displays oldest to newest, with new entries at the bottom. Auto-scroll to the latest entry is an implementation choice; internal save order remains newest first.
- The family recipe book is a reference, not an activity. It will show known recipes and whether the player can make them. Its current empty display is temporary because no recipes or crafting are implemented; the father's inherited recipes remain planned canon.
- The woodland path offers a Forage action. Prototype implementation: repeatable, 15 energy, one generic Wild herbs unit per action; these costs, quantities, item name and availability are provisional. No species, conditions or depletion simulation yet.
- Inventory now tracks the gathered herb quantity. Save schema 2 loads schema 1 with an empty herb inventory, preserving existing progress. This is a small bridge to milestone 0.2, not the complete inventory or gathering system.

## 13. Gardening 0.2 — decisions and implementation

**Creator-approved:** Start with six beds, four plants each (24 plants total); any permitted species can be planted in any individual space, including mixed beds. The finished game should allow free placement on suitable land in a Stardew-style garden rather than fixed beds. For now maintain one Dust reserve across the entire garden. Harvest methods and regrowth vary by species/plant part; seasonal growth and future greenhouses are confirmed.

**Implemented:** 24 selectable spaces, seed inventory, planting, daily garden watering, shared seven-day Dust reserve, replenishment, sleep-based growth, neglect and plant death, harvesting, regrowth and removal, seasonal restrictions, woodland panning, save schema 3 and migration from schemas 1–2. Older saves retain progress and get initial garden supplies.

**Provisional test values, not canon:** Silverleaf (spring/summer, 3 days, 2 leaves, regrows after 2 days); Emberroot (spring/autumn, 4 days, 1 root, plant removed on harvest, 1 seed returned). 12 seeds of each, 3 Dust units and a full reserve at start/migration. One Dust unit replenishes the whole reserve; it declines once per sleep even when empty. Panning costs 25 energy and yields 1 Dust; planting 2 energy, harvest 3, removal 2, top-up 5; whole-garden water 10. One missed care day pauses growth, 3 consecutive missed days kill; proper care resets neglect. Out-of-season plants pause rather than die from season alone, still need care, cannot be planted or harvested out of season. Water applies to the whole garden for the current day, including plants planted later that day. Existing weeding remains a chore without a simulated weed mechanic.

**Deferred:** greenhouse construction and climate overrides, free-placement grid/terrain, garden expansion, additional seeds and species, shops and full Dust economy, processing/crafting and family recipe entries. Plant content, seasonal transition consequences, seed return, prices and balancing need playtesting. The fixed bed grouping is presentation/initial scope, not a restriction on final design.

## 14. Herbalism 0.3 — implementation record (all content provisional)

The creator has approved four things in this section (D-55): calming tea as the first potion, its recipe of dried silverleaf and dried wild herbs, revealing a property by brewing two ingredients that share it, and automatic recording in the family book. The warming draught is approved to stay (D-54). Everything else here is placeholder content built so the loop can be played.

- **Property model (proposed):** each ingredient or preparation has two properties from Soothing, Quickening, Warming and Bitter. A brew uses two different ingredients and expresses the one property they share. No shared property is a failed brew. Processing changes an ingredient's properties.

| Ingredient | Source | Properties |
|---|---|---|
| Silverleaf leaves | Garden | Quickening, Bitter |
| Dried silverleaf | Drying rack | Soothing, Quickening |
| Wild herbs | Foraging | Bitter, Soothing |
| Dried wild herbs | Drying rack | Soothing, Warming |
| Emberroot roots | Garden | Warming, Bitter |
| Ground emberroot | Mortar and pestle | Warming, Quickening |

- **Potions (proposed):** Soothing gives calming tea (no use until the order box exists). Quickening gives growth tonic (poured on the beds once a day; watered, Dust-fed, in-season plants gain one extra day of growth that night). Warming gives warming draught (restores 25 energy, once a day). Bitter gives bitter draught, an unintended result with no use. Any two unprocessed ingredients give a bitter draught, which teaches that processing matters.
- **Processing (proposed):** drying costs 2 energy per item, holds six items and finishes on sleep. Grinding costs 5 energy and is immediate. Brewing costs 10 energy and yields one potion. The drying rack, mortar and kettle are assumed inherited.
- **Recipe book (proposed):** two inherited recipes, calming tea (dried silverleaf and dried wild herbs) and growth tonic (dried silverleaf and ground emberroot). Warming draught must be discovered. A successful brew records its recipe and reveals the shared property of both ingredients. A failed brew is recorded and consumes both ingredients. Recording is automatic.
- **Approved by the creator (0.3 playtest):** the warming draught stays. It restores energy outside the three meals, is capped at once a day and does not advance the clock. Its numbers remain provisional. Backlog tasks T-08, T-09, T-34 and T-44 are implemented with this placeholder content. T-07 (conditional gathering) is not started. T-51 (order box) is implemented in 0.4 with placeholder content (section 15).
- **Save:** schema 4 adds the rack, equipment, known recipes, failed brews, the daily draught flag and the garden tonic flag. Schema 1, 2 and 3 saves migrate.

## 15. Making a living 0.4 — implementation record (all content provisional)

The creator approved the first customer as an unnamed neighbor paying 6 coins for one calming tea (D-55), and then named that customer in 0.5: the calming tea requests come from Asher and Fran (D-58, section 16). Every other customer, price and request below is a stand-in. Two creator statements from the 0.3 playtest are recorded here: the warming draught can stay, and augmenting energy and resource management is something the creator plans as a late-game feature.

- **Order record (proposed, following section 3):** each request stores requester, item, quantity, reward, the day it arrived and a status of open, accepted or fulfilled. Optional deadlines are not implemented; requests never expire.
- **Order box (proposed):** outside the cottage, used from Home. It holds up to three unfilled requests. A new game starts with one request (a neighbor, one calming tea). One request arrives each night while there is room, from a fixed six-step rotation, so requests arrive whether or not the player was home. Declining removes a request for good. Fulfilling an accepted request at home consumes the potions and pays at once. The last ten fulfilled requests stay in the save.
- **Customers (placeholders, non-canon):** a neighbor, the tavern keeper, a farmer and a traveling trader. They are anonymous roles with no schedules, relationships or dialogue.
- **Prices (proposed):** calming tea 6 coins, warming draught 8, growth tonic 10, per potion. Bitter draught cannot be sold. "Coins" is a placeholder name for the currency.
- **Supplies (proposed):** sold in town at any time of day: silverleaf seed 2 coins, emberroot seed 3, Dust 6, pantry meal 4. No seller is named and stock is unlimited.
- **Starting money (proposed):** 0 coins, so the first request demonstrates the income loop. This does not answer section 9 question 2.
- **Meals:** money never gates a meal. The parents' free meals are unchanged, which keeps the established rule that the three daily meals are always available.
- **Save:** schema 5 adds money, orders and a request counter. Schema 4 saves migrate with all progress kept, an empty purse and the first request. Schema 1 to 3 saves still migrate.
- **Open for the creator:** the rest of the cast, other prices and currency name, starting money, how often requests arrive and whether they can expire, whether customers also visit in person, delivery versus collection, and what town sells. Backlog task T-51 is implemented with this placeholder content.

## 16. World and community 0.5 — implementation record

The creator's decisions for this milestone are D-56 to D-60. This section records how they were built and which numbers are stand-ins.

- **Weather (D-56):** each day has one kind, settled on waking and drawn from a seed stored in the save, so a save always plays out the same way. The first day of a new game is clear. Rain counts as the day's watering, adds one day to the garden's Dust reserve and makes foraging give two wild herbs. Mist adds one day to the reserve. A storm is announced on waking and, on the sleep that ends the day, removes each living plant with a fixed chance, leaving an empty space. Ready plants can be harvested before then. Nothing protects plants yet, so every plant counts as unprotected.
- **Interpretations to confirm:** "replenishes 1 dust" is built as one day added to the garden's Dust reserve, capped at seven, and not as Dust in the inventory. Storm damage is built as losing the whole plant.
- **Provisional numbers:** odds of 55% clear, 20% rain, 15% mist, 10% storm; 25% storm damage per plant; two herbs when foraging in rain.
- **Moon (D-57):** the phase comes from the absolute day, with a new moon on day 1 of the cycle and a full moon on day 15. Foraging in the woods during the Night phase of a full-moon day has a 50% chance per forage of a rare mushroom. Night-only, the full-moon day and the 50% are stand-ins. Rare mushrooms are an inventory item with no use, and are not an ingredient or sellable.
- **Farm family (D-58):** Asher, Fran and Mitzie are in town at all times. Each can be talked to once a day. The calming tea requests and the growth tonic request come from "Asher and Fran"; the calming tea request carries a note about Mitzie's nightmares. Putting the growth tonic request under the farm is a stand-in, as are the three lines they say. The tavern keeper and the traveling trader remain anonymous placeholders.
- **Friendship (D-59):** one number per person, shown in town. Talking gives 1 once a day, a stand-in. Fulfilling a request from Asher and Fran follows D-62 (section 17). Friendship unlocks nothing yet.
- **Schedules (D-60):** none built.
- **Not built from the 0.5 list:** shared meals with townspeople, events, schedules, and conditional foraging beyond the rain bonus and full-moon mushrooms.
- **Save:** schema 6 adds the seed, today's weather, friendship, who was talked to today, a daily forage count and rare mushrooms. Schema 5 saves migrate with everything kept; requests from "a neighbor" and "a farmer" become Asher and Fran's, and the day of migration is clear. Schemas 1 to 4 still migrate.
- **Open for the creator:** the numbers above, what rare mushrooms do, other lunar effects, what protects plants from storms, where and when the family can be found, what friendship unlocks, and whether weather should follow the seasons.

## 17. 0.5.1 — harvest all, difficulty friendship and town map

- **Harvest all (D-61):** a garden button harvests every ready plant in order at the normal energy cost each and stops when energy runs out. It is a testing aid.
- **Difficulty (D-62):** ingredient difficulty is the growth days of the plant it comes from, plus 1 if it is processed. Foraged wild herbs count as 0 days. Potion difficulty is the sum over its two ingredients. Calming tea 5, growth tonic 9, warming draught 5. Friendship gained by each named person on the request is difficulty times quantity.
- **Stand-ins inside D-62:** the game does not record how a potion was brewed, so difficulty uses the family book's inherited recipe, or the easiest pair if the book has none (warming draught). Multiplying by quantity is also a stand-in.
- **Town map (D-63):** drawn in Town as a diagram like the garden beds. Clicking a place shows its name, kind and one generic line. It does not change travel. Places from the creator's description: inn, tavern, market square, four houses, scattered houses and businesses, river, bridge, woods, roads west, east and south, the farm beside the herbalist's cottage, the mill, mountains and mining area, the stream flowing from the mountains through the mill to the town, and the cemetery. Places added from this document: hot springs, the Dust mill as the mill on the river with its still pond, the parents' retirement home, an eatery, the supplies seller, market stalls for food sellers and traveling traders, an empty storefront that could be bought later, the woodland path, and road notes for the smaller and larger settlements and the wilderness. Left off on purpose: the volcanic caverns, to avoid spoiling the Dimming mystery, and a mushroom habitat, which is still open (the woods note mentions full-moon mushrooms).
- **Placeholders:** every place name and detail, the positions of the extra houses and businesses, and which direction the larger and smaller settlements lie.
- **Method:** the map was drawn by hand as SVG from common village-map conventions. No outside map program or reference maps were used; the build environment's network access did not reach them.

## 18. 0.5.2 — friendship decay and interface changes

- **Decay (D-64):** on sleep, each villager not talked to that day loses 1 friendship. Stand-ins: friendship cannot go below 0, and fulfilling a request does not count as talking.
- **Journal (D-65):** cleared on sleep; the wake-up line is the first entry of the new day. This supersedes the earlier 40-entry history.
- **Talking (D-66):** one Town activity opens a prompt listing Asher, Fran and Mitzie with their friendship numbers. The anonymous "talk with a neighbor" chore from the foundation build is retired.
- **Garden (D-67):** a seed row sits above the beds. Clicking an empty space plants the chosen seed, clicking a ready plant harvests it, and clicking any other plant shows its details and removal. Harvest all remains.
- **Recipe book (D-68):** a side-panel button opens the book in the main panel. Recipes, Ingredients and Failed brews are collapsible. Each known recipe has a Brew button that uses the same rules as the kettle, so it needs the player to be home.

## 19. 0.6 — townspeople, senses potions, quests, greenhouse, map travel

- **Townspeople (D-69):** thirteen people. Asher, Fran and Mitzie live and work on the farm. Placeholders: Hale and Odette (innkeepers), Bram (tavern keeper), Petra (supplies seller), Corin (carpenter), each living in one of the four houses; Garrick and Lise (millers), Nell (cook at the eatery), Ansel (market stallholder) and Tobias (mill hand), in the scattered houses. The empty storefront has no one because it is for sale, and the parents' home holds the unnamed parents. All can be talked to from Town once a day and all follow the daily decay rule. The tavern keeper customer is now Bram.
- **Senses potions (D-70):** five herbs each gained one sense property that only a mushroom preparation shares, so each sense potion has one recipe: sight (rare mushrooms + silverleaf leaves), hearing (rare mushrooms + dried wild herbs), scent (dried mushrooms + dried silverleaf), taste (dried mushrooms + wild herbs), touch (ground mushrooms + ground emberroot). Which herb pairs with which sense, the names "sight potion" and so on, +1 herb per forage, the 50% panning chance and day-long duration are stand-ins. Scent reveals one unlearned property of an ingredient in the inventory and records it in the book. Taste and hearing have no effect yet. Ground mushrooms are also Bitter, which adds three bitter draught combinations.
- **Mitzie's nightmares (D-72):** stages 0 to 3 are built. The "night with no moon" is the new-moon day, day 1 of the lunar cycle, in the Night phase, while foraging in the woods. Mitzie's description (shiny eyes, snuffling, an empty pot of strong-smelling leaves it would not pass) is a stand-in written to carry the hint. The wilderness step is on the roadmap.
- **Love potion (D-71):** the letter arrives the morning after the first tea is delivered. Tobias, a placeholder, signed it. Talking to him moves the quest to "invite him to dinner", which waits on dinner parties. The woman is not named.
- **Greenhouse (D-73):** the offer follows the first night a storm destroys a plant. Corin builds it in Town for 1000 coins. It protects every bed, a stand-in.
- **Map travel (D-74):** the map opens from the side panel. Cottage, garden and woods are their own destinations; the stream leads to the woods; every town building, the farm, mill, bridge and cemetery lead to Town. Mountains, mine, hot springs and roads are shown and cannot be reached.
- **Seeds (D-75):** harvests no longer return seeds. Starting seeds remain as provisional starting assets. Seed-making and cross-pollination are recorded on the roadmap.
- **Save:** schema 7. Schema 6 saves migrate with everything kept; Mitzie's quest starts after the tea if a calming tea request from the farm was already fulfilled.

## 20. 0.6.1 — buildings as places

- **Buildings (D-78):** the inn, tavern, supplies seller's shop, eatery, carpenter's workshop, empty storefront, parents' home, the eight houses, the farm, the Dust mill and the cemetery are locations. The market square is the old Town location. Supplies are bought only at the shop, parents' meals and visits happen at their home, and the greenhouse is arranged at the workshop. Houses are named for their placeholder residents.
- **Talking (D-80):** a person can be talked to where they live or work. Until schedules exist they can be found at either place at any time. This is a stand-in that schedules will replace.
- **Quest spark (D-79):** the order box shows only the love potion letter. Mitzie's line after the tea now mentions that the monster comes out when there is no moon, and the night noises require that at least one family member has given their after-tea line. Mitzie's added sentence is a stand-in.
- **Week (D-77, part):** Sunday to Saturday. Day 1 of a new game is a Sunday. Existing saves keep their day count, so their weekday name shifts by one.
- **Brew buttons:** the creator reported missing Brew buttons. The kettle now always shows one, disabled with the reason, and the recipe book buttons wrap on a narrow window. Where the buttons were missing was not confirmed.
- **Save:** schema 8, same shape as 7.
- **Notes for later (D-76, D-77):** the repelling potion and the schedule specification are on the roadmap in the development plan.

## 21. 0.7 — the bear and the wardbush

- **Processing (D-81):** the drying rack takes silverleaf leaves, wild herbs, rare mushrooms and emberroot roots. The mortar takes dried emberroot and dried mushrooms only. Dried emberroot is not a kettle ingredient by itself; raw and ground emberroot are. Difficulty counts processing once, so ground emberroot stays at 5.
- **Requests (D-82):** the first request of a new game is the family's calming tea with the Mitzie note, and it cannot be declined while the quest has not started. The rotation after it is tavern keeper, farm family (growth tonic), innkeepers (calming tea), trader, tavern keeper (calming tea), farm family (calming tea, no note). The innkeepers Hale and Odette as customers are a stand-in.
- **Clues (D-83, D-84):** once Mitzie has said she slept, each later talk with her gives the next of four clues, one a day. The fourth says it is a bear and describes the bush, and opens the wilderness. The night noises and the parents' lines from 0.6 remain and are optional. Clue wording is provisional.
- **Wilderness (D-85):** a map place south of town, closed until the bush is known. Searching costs 20 energy and finds a bush with a 10% seeded roll. A found bush stays until harvested.
- **Harvest (D-86):** plain harvest costs 10 energy for 3 wardbush leaves. Careful harvest costs 25 energy for 3 leaves and 1 cutting. Giving Asher a cutting at the farm ends the quest and gives Asher, Fran and Mitzie +5 friendship each. All numbers and the name "wardbush" are provisional.
- **Moving on (D-87):** each family member thanks the player once, then uses everyday lines only.
- **Repelling potion (D-76):** wardbush leaves and emberroot roots share a new warding property. The potion can be brewed and has no use yet.
- **Save:** schema 9 adds `ventures` and `bush`, four items and an emberroot slot on the rack.

## 22. 0.8 — dinner parties, creatures and the roster

- **Roster (D-98, D-99):** twenty people. New: Wren (tavern server), Jory (night barman), Maren (night clerk at the inn), Edda (tavern cook), Sable (Garrick and Lise's daughter, found at the cemetery), Tam (Tobias's grandfather), Dell (trader, found in the market). They share existing houses. Hale, Tam and Dell are references (Basil Fawlty, Captain Ahab, Del Boy); Wren, Jory, Sable and Edda are tropes. Every line is a stand-in.
- **Love potion (D-89):** the order arrives the morning after the first tea, does not take one of the three places in the box, shows "Whatever it costs", and cannot be fulfilled or declined. Talking to Tobias makes him invitable. Talking to him at the table plays the conversation and removes the order.
- **Invitations (D-90):** sent from the market square. Guests need friendship 10. The day must be later than today and within 28 days. One plan per meal slot, six plans at most. Stand-ins: the 28 days, the six plans, the tavern seating eight, and no way to cancel.
- **Hosting (D-91, D-92, D-93):** the party starts at the place, on the day, in the phase of that meal. Home takes one pantry meal per person. The tavern reservation can be made on any day before the party (a stand-in for "the day before"). While the party runs, only talking at the table and ending the meal are possible. Ending the meal counts as eating it. Every meal counts as the right meal until likes and dislikes exist, so a guest gives +5 if talked to and +2 if not. A guest talked to at the table does not lose friendship that night.
- **Missed meals (D-100):** a planned meal still on the list at sleep costs 5 friendship with everyone at it, the hosts included when the player was the guest.
- **Being invited (D-94):** the sleep after the cutting is given brings an invitation from Asher and Fran to dinner at the farm two days later. Any carried item can be the gift.
- **Creatures (D-96):** each day each dangerous place holds none to four animals from its own list, fixed by the save's seed. Each activity there has a 30% chance of meeting one of them. The mountains are a new location with one activity, a trail walk for 20 energy. Stand-ins: the 30%, the four, the animal lists, and which animals are hostile.
- **Potions (D-76, D-97):** the repelling potion lasts until sleep. The hearing potion can be drunk in the woods, mountains or wilderness and reports the animals near.
- **Save:** schema 10 adds `table`, `chairs`, `parties`, `partyCount`, `party`, `roamed`, the `dinner` quest, seven relationships and the love potion item.

## 23. Planning pass of 2026-12-30 (documents only)

The creator asked for a review of the roadmap, a dependency chart and a task breakdown, and set a new direction (D-101 to D-119). No game code changed. The build is still 0.8, save schema 10.

**What the creator decided** is in the decision log, in her words, as D-101 to D-119.

**What was proposed for her** is in these companion documents. Every proposal in them is marked as one and none is canon until she accepts it:

| Document | Holds |
|---|---|
| `docs/historical-reference.md` | Research on settlement sizes, prices, houses and kitchens, hygiene, leather, animals, fishing, mining and wood, with sources, and a list of what was not checked |
| `docs/world-and-scenes.md` | The town-size recommendation, which trades sit in town and which in the larger settlement, the courier, new places, the scene and exit graph, the scene list |
| `docs/items-and-economy.md` | The coin yardstick, the item record, the first catalog of food, tools, tackle, flowers, gems and gifts, farm livestock, each animal's value by part with the cow worked through, field dressing levels, storage |
| `docs/systems-plan.md` | The simplest first version of scenes, fishing, cooking, likes and gifts, stats, combat, housing upgrades, hygiene, mining and flowers, each under the creator's own words |
| `docs/dependency-chart.md` and `docs/charts/` | The logic dependency, as two pictures and a table |
| `docs/task-breakdown.md` | Questions Q-01 to Q-12, research tasks R-01 to R-11, build tasks T-53 to T-90, and a suggested milestone order 0.9 to 0.17 |
| `docs/image-prompts.md` | ChatGPT prompts for every place in the build, each with the code it was checked against |

**Creator's reply, 2026-12-30 (D-120 to D-122):** the recommendations below are accepted as defaults, the player has Energy and Health (D-123 corrects the first reading of D-121), and scenes are drawn the way the map was, as bases for ChatGPT.

**Main recommendations (now accepted as defaults):**
- More people, a few more buildings: a market village of about 200, about 35 named. Add a blacksmith, a tanner at the downstream edge, a woodcutter and charcoal burner, a hunter, a baker and miners. No butcher in town; the butcher, furrier and leather goods makers are in the larger settlement to the east.
- Dell, already the trader who travels east, is the traveling merchant and courier of D-113.
- 1 coin = 1 farthing. It keeps every price in the build and gives a yardstick of about 8 coins for a labourer's day.
- Build the scene system first and item records second, because every other part of the list stands on those two.

**Mismatches found between the build and the new direction:** the mountain lion and mountain goat are not European animals (lynx and chamois proposed); the mill is a Dust mill and a real village mill ground grain; the cottage's night text has a window that reflects lamplight, which implies glass; the home kitchen would have a hearth where the creator's message mentions a stove. None was changed.

## 24. 0.9 — scenes, exits, cottage rooms and Health

Built from D-115, D-116, D-120, D-122 and D-123. Tasks T-53 to T-56; T-57 waits on the creator's test pictures.

- **Scenes (D-116, D-122):** each location is a 900 by 600 diagram in the town map's style, drawn by `src/scenes.js`. There are 27 scenes: three cottage rooms, the garden, farm, road to town, market square, woods, mountains, wilderness, five business interiors, the mill, the cemetery, the storefront, and one shared outside view for the eight houses and the parents' home. Things in a scene can be clicked. Every earlier action is still reachable from the lists under the scene.
- **Exits (D-116):** the creator's links are built as she gave them. A new location, the road to town (`lane`), joins the garden gate, the woods, the market square and the south road. Stand-ins: every building opens off the market square, the mill and cemetery included; the bridge, river, stream, mine and hot springs are not scenes yet; the road's wording.
- **Map (Q-03 default):** the map travels to places already visited. A new game knows the cottage, the garden and the parents' home. Walking stays free and never meets a creature; activities in dangerous places roll as before.
- **Cottage rooms (D-115):** main room, workroom and sleeping corner. Each shows only its own things, drawn from the save: owned equipment, the small or big table, the number of chairs, the herbs on the rack. The room on screen filters which cottage panels and chores are offered. It is a view and not a rule: nothing in `src/game.js` requires standing in a room. Stand-ins: which room holds what, and the order box drawn at the door.
- **Health (D-123):** `health` is saved, from 0 to 100, and shown as a bar beside Energy. Nothing changes it yet. A hostile animal still costs 30 Energy and sends the player home, as accepted in 0.8.
- **Pictures (D-119, D-122):** `docs/scene-bases/` holds the base of every scene, 1536 by 1024, without labels, people or plants. A file in `pictures/` named as `docs/image-prompts.md` says replaces the diagram at run time; labels, people, plants and bought furniture are still drawn over it. A missing file falls back to the diagram.
- **Save:** schema 11 adds `visited` and `health`. Schema 10 saves load with every place they could reach marked visited and Health full.

Open for the creator: what lowers and restores Health; whether an action should need the right room; whether buildings should open off lanes instead of the square; whether the base pictures are right for ChatGPT (T-57, Q-11).

## 25. 0.9.1 — the creator's testing notes on 0.9

Built from D-124 to D-126. Her words are in `docs/creator-notes/notes-after-0.9.md`, Entries 2 to 4. Her rule for these notes: a note about an existing feature is fixed now, and a note about something not yet in the game goes into the planning documents.

- **Mess (D-124, D-125):** `state.mess` runs from 0 to 10. Each drying or grinding adds 1, each brew adds 1, and a day that begins with rain or a storm adds 2. Tidying sets it to 0 and is always allowed. The player wakes with 3 less Energy for each point. At a meal at home each guest's friendship gain is lowered by half the mess, rounded up. The cottage scenes draw dirt in the main room and scraps in the workroom in step with the number. Every number here is a stand-in.
- **Order box (D-124):** clicking the box opens a pop up with each waiting order to read and accept. An accepted order is pinned to the hearth as a note; clicking a note opens it with Fulfill and Decline. Three accepted orders is the limit, as before. The orders text section is gone.
- **Bed (D-124):** the bed advances the day from any time of day. If tasks remain a pop up lists them and asks first. Counted as tasks: meals not yet eaten, garden spaces that need Dust, ripe plants, dry herbs on the rack, accepted orders that can be filled, and a meal with company still to come today. The list of what counts is a stand-in.
- **Drying rack and mortar (D-124):** clicking either opens the inventory as small coloured shapes, one shape for each kind of thing and one colour for each plant. Hovering shows the name. Items the tool can take are highlighted and clicking one uses it.
- **Recipes (D-124, D-125):** each named potion has exactly one pair of ingredients (`NAMED_RECIPES`). Every other pair of prepared ingredients makes an unnamed potion, UP1 to UP11, each from one pair only. A fresh, unprocessed ingredient in a brew fails. Unnamed potions are learned, written in the recipe book and brewed the same as named ones; they do nothing and nobody orders them yet. Calming tea from silverleaf and wild herb is hers; which pair makes each other named potion is a stand-in chosen to keep the 0.8 recipes working where possible. Dried wardbush leaf is new so that the repelling potion has a prepared pair.
- **Garden (D-124):** the path to the cottage is removed and the gate labels sit beside their gates.
- **Petting (D-125):** the cat and hens at the farm and the crows at the cemetery can be clicked. The cat's line is the creator's. The hens' and crows' lines are stand-ins. Petting costs nothing and changes nothing.
- **Travel by text (D-125):** every exit label travels when clicked, as well as its arrow or door.
- **Fish (D-125):** Observe the stream now ends with a sentence about the fish: whether they are rising today and what size. The roll is seeded by the day (`fishRising`), so the answer is the same all day. Fishing (T-67) must use the same roll. The odds and wording are stand-ins.
- **Exits by the map (D-125):** the Dust mill left the market square. It is reached from the road to town and from the mountains. The mountains have a cave mouth marked Mine; clicking it says the mine is not open yet. The south road leaves the bottom of the market square, as on the map, runs through the wilderness, and is marked as going on to the larger settlement, which cannot be visited. This moves the wilderness exit from the road to town to the market square, which differs from her earlier words (D-116: "road also takes you to the wilderness"); the map was followed because the newer note asks for that. The East road's description no longer says it leads to a larger settlement.
- **Mailbox and talking (D-126):** clicking the mailbox opens the invitation prompt as a pop up, and the mailbox section under the scene is gone. Planned meals are still listed there. The Talk with a neighbor button is gone; every person present has a figure to click.
- **Eatery (D-126):** the place is now the bakehouse, with the town's shared oven, and Nell is the baker. Nothing can be bought or baked there yet (planned with cooking). The choice of a bakehouse is a stand-in, taken from the proposal in `docs/world-and-scenes.md`. The place keeps the id `eatery` so that saves load.
- **Save:** schema 12 adds `mess`, dried wardbush leaf and the unnamed potions. A schema 11 save loads with a clean cottage. Recipes it had learned that no longer exist are dropped.

Not built, placed in planning: selling held items to Dell with a receipt and the gold in the mail the next day (T-99; it needs a price for every item, T-59 and T-61); more dynamic forest options (T-100); the inside of the mine (T-69); the larger settlement as a place.

Open for the creator: every stand-in named above; whether the wilderness should also be reachable from the road to town; whether Dell's "trip east" line should change now that the larger settlement is down the south road; what unnamed potions should do and be called.

## 26. 0.10 — item records, prices, shop stock, farm goods and selling to Dell

Built from D-127 and from D-126 (selling to Dell). Her words are in `docs/creator-notes/notes-after-0.9.1.md`, Entry 1, and `docs/creator-notes/notes-after-0.9.md`, Entry 4, section 2. She left what to include, what it costs and how it is obtained to the builder, to be taken from the research. Six defaults were put to her and were not answered when this was built; each is marked below.

- **Item record (T-59):** every item in `ITEMS` has a name, a type (seed, potion ingredient, potion, material, food), a listed price in coins (`value`), a unit for goods sold by measure, an inventory shape and colour, tags, a source and the equipment that makes it. The 27 ids from before 0.10 and the unnamed potions are unchanged. The drying rack, mortar and Dell pop ups and the inventory list draw each item from its record. Tags `dryable`, `grindable`, `brewable`, `raw`, `dried` and `ground` follow the processing rules, and a test checks that they agree. Food tags (`dairy`, `meat`, `vegetable`, `sweet`, `drink`, `spice` and so on) are there for cooking and likes; nothing reads them yet.
- **Prices (T-61):** one listed price for each item, with 1 coin = 1 farthing (accepted default Q-07). Order rewards and Petra's prices are unchanged and now equal the listed price. The price of every item and whether it is checked or an estimate is in `docs/items-and-economy.md` section 7. An unnamed potion is listed at its two ingredients plus 2 coins until it is named. The love potion has no price because it does not exist.
- **Shop stock (T-62, D-128):** each place sells what suits the building. Petra sells garden seeds, salt, flour and dried peas. The farm sells its animals' goods and, in season, the same vegetables as Ansel's stall. Ansel sells vegetables and pasties in the market square. Nell sells bread at the bakehouse. Bram sells ale at the tavern. Dell sells only what cannot be got in town: pepper, ginger, cinnamon, saffron, sugar, almonds, raisins, mandrake root, frankincense and myrrh. A good is bought only where it is stocked and only in season (`STOCK`). The rule for each place is hers; the particular goods and seasons are stand-ins.
- **Medicinal herbs (D-128):** sixteen herbs from the period's herbals can be bought as seed from Petra and grown under the garden rules: sage, rue, wormwood, hyssop, fennel, mint, betony, chamomile, mugwort, yarrow, comfrey, poppy, henbane, valerian, vervain and St John's wort. Each has its seasons, its days to grow and the part harvested, and its record carries what the period used it for (`lore`), shown when hovering over it in the inventory. Sources are in `docs/historical-reference.md` section 12. They do not dry, grind or brew yet: which potions they make is the creator's to design. Seasons and days are stand-ins. The garden's seed row now shows only the seeds being carried.
- **Farm goods (T-63):** Asher and Fran's farm has hens, a milk cow, pigs and bees (`LIVESTOCK`), drawn in the farm scene. The farm sells eggs, cheese and chicken all year, milk and butter from spring to autumn, honey in summer and autumn, and bacon in autumn and winter. The cow and the pigs can be petted. Asher and Fran each have one new line about the animals. The animals, seasons and lines are stand-ins.
- **Items with no use yet (D-128):** food goods, the new herbs and Dell's imports can be bought, carried, given as a gift at a meal and sold. Nothing cooks, eats or brews them yet. The creator said this is fine. Tools, tackle, flowers, gems and animal parts are later passes of the same kind.
- **Selling to Dell (T-99, D-126):** clicking Dell opens a pop up showing what the player carries as shapes, with what he will buy highlighted. Clicking sells one, or all of a kind. The item leaves at once. The coins and his receipt arrive when the player wakes the next day, and the last receipt can be read in the order box pop up. Talking with Dell is a button in the same pop up. Stand-ins: he pays half the listed price of the day's lot of each item, rounded up (default 1); the coins arrive at the cottage with no trip to the mailbox (default 2); he buys anything with a price (default 3); selling does not count as talking and gives no friendship.
- **Not built:** storage and the basket's carry limit (T-60, default 6); spoiling (Q-10, later); daily stock limits; Dell's trips east (T-66); prices that move (T-96).
- **Save:** schema 13 adds the new goods, seeds and herbs at zero, `sales` (what Dell took today) and `receipt` (his last receipt). A schema 12 save loads with every item kept.

Open for the creator: defaults 1, 2, 3 and 6 (what Dell pays, where his coins arrive, what he buys, storage as its own patch); what the new herbs brew into; every price marked estimate; the item colours and shapes; the new farm lines; whether food should do anything before cooking is built.

## 27. 0.10.1 — tools and tackle, and the creator's decisions on Dell and storage

Built from D-128 ("add a bunch of items in preparation for system design and refinement. It's fine to buy and sell items without any usage") and D-129. Her words are in `docs/creator-notes/notes-after-0.9.1.md`, Entries 2 and 3.

- **Decided by the creator (D-129):** Dell pays half the listed price; his coins arrive at the cottage on waking; he buys anything with a price; storage with a carry limit gets its own patch. These were stand-ins in section 26 and are now hers. Still stand-ins: the rounding up on the day's lot, and reading the receipt at the order box.
- **Tools and tackle:** 23 items, each a full record with a `does` line saying what it is for. Nothing uses them yet. Petra sells the cooking pot, bakestone, hand quern and tallow candles. Corin sells the cutting board, pail, butter churn, cheese press, barrel, fishing rod and line, and handcart at his workshop. Dell sells the metal goods, because no smith works in town yet: knife, skinning knife, frying pan, spit, gridiron, brass pot, fish hooks, snares, axe, spade, pick, and hammer and chisel. When the forge is built (T-65) the metal goods move to the smith.
- **Prices:** the checked ones are the cooking pot, brass pot, pail, barrel, axe, spade and tallow candles. The rest are the estimates from `docs/items-and-economy.md` section 3. The pail is 24 coins and the barrel 12, as in the source.
- **Save:** schema 14 adds the 23 items at zero. A schema 13 save loads with every item, Dell's unpaid sales and his last receipt kept.

Next passes of items, in the order she agreed: flowers, gems, animal parts. Storage and the carry limit are their own patch (T-60).

Open for the creator: which tools the player owns at the start (the proposal gave a cooking pot, a knife and board, and a pail); every price marked estimate.

## 28. 0.10.2 — real herbs, Bearbane, fresh and dried, sleep and healing potions

Built from the creator's notes of 2026-12-31 (`docs/creator-notes/notes-after-0.10.1.md`, Entry 1; D-130 to D-136). Read her words there before changing any of this.

- **Invented ingredients removed (D-131):** silverleaf, emberroot, wild herbs and rare mushrooms are no longer found, sold, grown, dried, ground or brewed. Their item records stay, tagged `retired`, so an older save keeps what it holds and can sell it to Dell. Removing wild herbs and rare mushrooms is the assistant's reading of "the invented ingredients" and is open (Q-24).
- **Bearbane (D-132):** Wardbush is called Bearbane wherever the player sees it. The ids `bushLeaf`, `driedBushLeaf` and `bushCutting` are unchanged. Each search of the wilderness has a 10% chance, and the fifth search in a row without a find always finds the bush. The count is `state.bushMisses` and starts again after a find.
- **Fresh and dried (D-133):** a herb no longer has to be dried before it brews. Each herb's fresh form and dried form are two different ingredients. Valerian and comfrey roots can be ground once dried, and the ground root is a third ingredient. There are 36 ingredients: 16 fresh herbs, 16 dried, 2 ground roots, and bearbane leaves fresh and dried. Every pair brews, so there are 630 pairs: 12 named potions and 618 unnamed ones, UP12 to UP629. No brew fails any more.
- **Foraging:** the woodland path gives one handful of a real herb that grows wild and is in season: mint, valerian, comfrey, betony, yarrow, mugwort, vervain or St John's wort. Rain doubles it and the sight potion adds one. Nothing is found in winter. The list is a stand-in (Q-30).
- **New potions (D-135):** the sleep potion has no effect yet. The healing potion restores 25 Health and is refused at full Health. Nothing lowers Health yet.
- **Starting seeds:** six each of mint, valerian, comfrey and chamomile, the herbs of the two inherited recipes (stand-in).
- **Calming tea** lists at 8 coins, up from 6, because its two ingredients now list at 6 together (stand-in).
- **Friendship from orders** still follows the 0.5.1 rule, so it rose with the real growing times: calming tea 19 (was 5), growth tonic 13 (was 9), warming draught 17 (was 6). Open (Q-30).
- **Save:** schema 15. A schema 14 save loads with nothing thrown away: retired items stay in the inventory, retired herbs come back off the drying rack, a bed of silverleaf or emberroot is cleared with its seed returned, brewed potions are kept, and the family book is rewritten with the two inherited recipes as they now stand. Older schemas go through the same step. The tests load a real save of every older schema, made with the 0.10.1 source (`tests/fixtures/saves-before-0.10.2.json`).
- **0.10.3 (D-137, D-138):** schema 16, the same shape as 15. A game begun in 0.10.1 and opened in 0.10.2 held only silverleaf and emberroot seeds, which cannot be planted. Any save with nothing growing and no plantable seed is now given the starting seeds on loading; the old seeds are kept. A new game also starts with 20 of each of the sixteen herbs so that the creator can test them. This is a testing asset (`TEST_HERBS` in `src/game.js`), to be removed when she says (Q-31).

### Recipes

Calming tea as valerian and mint is the creator's (D-134). Every other pairing, and which form each recipe takes, is the assistant's proposal. The source for each line is in `docs/historical-reference.md` section 13.

| Potion | Recipe | Why these two |
|---|---|---|
| Calming tea | Dried valerian, mint | The creator's choice. Valerian was the period's root for calm and sleep |
| Sleep potion | Poppy, betony | Poppy brings sleep in every herbal. Betony juice was drunk at bedtime against bad dreams |
| Healing potion | Ground comfrey, yarrow | Comfrey root was packed round broken limbs. Yarrow was the plaster for wounds made by iron |
| Warming draught | Sage, dried hyssop | Sage boiled in ale was a three-day tonic. Hyssop drunk "makes a man well-coloured" |
| Growth tonic | Comfrey, chamomile | No medieval source. Comfrey leaf is a plant feed today, and chamomile was later called "the plant's physician" |
| Bitter draught | Dried wormwood, rue | The two bitterest herbs in the garden. Both were given against worms and poison |
| Sight potion | Dried fennel, dried rue | Serpents sharpened their sight on fennel. Rue steeped in ale was drunk for feeble sight |
| Scent potion | Dried mint, dried hyssop | Both were strewn on floors and valued for their smell. No remedy for the sense of smell was found |
| Taste potion | Mint, sage | Mint in a sauce "gives appetite". Sage was the kitchen's seasoning |
| Touch potion | Dried sage, dried betony | The Salerno health poem says sage strengthens the nerves and takes away trembling of the hands |
| Hearing potion | Betony, mugwort | Betony was the earache herb. Mugwort kept travellers from wild beasts, which the potion listens for |
| Repelling potion | Dried bearbane, dried mugwort | Bearbane is the creator's plant. Mugwort protected travellers from wild beasts and evil spirits |

### Left unused, and suggestions

The creator asked what is left unused and for suggestions that fit history and legend. Three herbs are in no named recipe: **henbane, vervain and St John's wort**. Several others are used only once. None of the suggestions below is built, and each is hers to accept, change or drop.

| Suggestion | Herbs | What the books say | Where it could fit |
|---|---|---|---|
| Dwale, a surgeon's sleeping draught | Henbane, poppy | A real English recipe of the 1100s to 1400s: opium and henbane with hemlock, bryony, lettuce, gall and vinegar in wine. The patient was woken with vinegar and salt | The first poison. Strong enough to put down an animal or a person, and deadly if misused |
| A draught to make guests merry | Vervain, mint | "Four leaves and four roots of vervain in wine, sprinkled about the house, make folk merry at table" | A bonus at a dinner party |
| Demon-flight, a ward | St John's wort, fennel | St John's wort was called fuga daemonum. It was hung over doors with fennel on Midsummer's Eve against evil | A potion with nothing to ward off yet. A quiet first place for the magic to show |
| An antidote | Rue, wormwood | Rue was "the antidote of poisons". The ancients held wormwood an antidote to hemlock and toadstools | The bitter draught already is this pair and has no use. It could become the antidote once poisons exist |
| A draught against nightmares | Betony, chamomile | Betony leaves round the neck or the juice at bedtime controlled dreams. A later herbal calls chamomile "the sole certain remedy for nightmare" | Mitzie's tea, as a second and better answer than calming her |
| A draught for courage | Fennel, betony | Warriors drank fennel for courage. Betony powder in warm water and wine cures fearfulness | Facing a hostile animal, or a frightened townsperson |
| A peace draught | Valerian, vervain | A 14th-century recipe uses valerian to stop men fighting | An order from Bram at the tavern |
| A wound oil | St John's wort, yarrow | A red oil from the flowers was used on wounds, perhaps by the Knights Hospitaller | A stronger healing potion, once potions have levels |
| A love philtre that does not work | Vervain, henbane | Vervain was held a love charm. Henbane seed was given as one in a witch trial of 1538 | Tobias's order. The creator's rule that love potions are not real stands, so this would be a fraud someone else sells |

**Fresh or dried:** the sources treat a few herbs differently by form, which could decide where form matters (Q-25). Opium is the sap of the green poppy head, and the ripe seed holds very little. St John's wort gave its red oil from fresh flowers and buds, and the dried plant was hung on doors. Wormwood's dried flowers were powdered for worms, and the juice of the leaves was for jaundice. Valerian root was dried and kept. Yarrow was stamped fresh for a plaster.

### Notes for planning, not built (D-130, D-136)

- **Potions and poisons.** The game should have both. Poisons are not designed: what a poison is used on, who buys one, and what the antidote is are open (T-102).
- **Potion making as a game of its own.** Easy to learn the basics, with hours of boiling and toiling to find out what can be done. The kettle is still two ingredients and one result. A design is owed before anything is built (T-101). The period books suggest what the steps could be: steeping in ale or wine, boiling, stamping into a plaster, mixing with grease, honey or milk, distilling a "fifth essence", and gathering at a set time such as Midsummer.
- **The magic creeps out slowly and steadily.** The game starts mundane and real, and the creator adds fantasy where she chooses. Nothing fantastic should be added to herbs or potions without her say. Things removed in this patch that could return this way: rare mushrooms at the full moon, which were her idea in 0.5 (T-104).

## 29. 0.10.4 — three processed ingredients, sixteen potions, tidying more than once

Built from the creator's notes of 2027-01-02 (`docs/creator-notes/notes-after-0.10.3.md`, Entry 1; D-139 to D-145). Read her words there before changing any of this. Where this section and section 28 differ, this section is current.

- **Tidying (D-139):** the cottage can be tidied again the same day whenever it is untidy. Each time costs 10 energy. When it is already tidy the action is refused with "The cottage is already tidy."
- **Only processed ingredients brew (D-144):** fresh herbs and fresh bearbane leaves no longer go in the kettle. There are 19 ingredients: 16 dried herbs, ground valerian, ground comfrey and dried bearbane leaves.
- **Three to a potion (D-144):** a brew takes three different ingredients.
- **Only the named recipes make a potion (the assistant's reading, Q-32):** three from nineteen is 969 combinations, more than the 630 pairs of 0.10.2, and she asked for fewer. So the sixteen recipes below brew and any other three fail: the ingredients are used up, the brew is thrown out, and the failure is noted in the family book. This sets aside her rule after 0.9 that every other pair makes an unnamed potion.
- **Unnamed potions:** UP12 to UP629 cannot be made. Their item records stay, tagged `retired`, so a save keeps what it holds and can sell it to Dell.
- **Failed brews teach (0.10.5, D-146):** the creator chose this on 2027-01-02, which also makes "only the named recipes brew" hers. Two herbs belong together when one recipe holds both. A failed brew names the two that do and the third that does not fit ("Dried mint and dried valerian belong together, but not with dried rue."), names both pairs when there are two, and says "These three have nothing in common." when there are none. The line shows in the journal, at the kettle when a known failure is picked again, and beside each failed brew in the family book. Of the 953 failing combinations, 409 have no such pair, 400 have one, 132 have two and 12 have three. It is worked out from the recipes, so the save is unchanged (`brewHint`, `hintText`). That the herbs are named is the assistant's.
- **Poisons (D-140):** on hold. Henbane is in no recipe. The antidote exists and does nothing.
- **New potions (D-141 to D-143):** ward potion, nightmare draught, merry table potion and antidote. None has an effect yet; what each does waits for the quests and systems she named (Q-34). The names are stand-ins.
- **Prices (stand-ins):** calming tea 11 (was 8) and sleep potion 16 (was 12), because three ingredients list for more than two. Ward potion 10, nightmare draught 10, merry table potion 9, antidote 9.
- **Friendship from orders** follows the 0.5.1 rule and rose with the third ingredient: calming tea 27, growth tonic 24, warming draught 28 (Q-30).
- **Test herbs (D-138, Q-31):** a new game also holds 20 of each dried herb, each ground root and dried bearbane, so that every recipe can be brewed at once. Still a testing asset.
- **Save:** schema 17. A 0.10.2 or 0.10.3 save loads with everything it holds. No pair brews any more, so the book is rewritten with the family's two recipes as they now stand, and failed brews and notes about unnamed potions are cleared. The tests load a real save made with each of those builds (`tests/fixtures/saves-before-0.10.4.json`).

### Recipes

The herbs in **bold** are the creator's: she named them or accepted the suggestion that used them. The third herb in each recipe, the form of every herb, and the whole of the other recipes are the assistant's proposal (Q-33). Sources are in `docs/historical-reference.md` section 13.

| Potion | Recipe | Why the herbs that were added |
|---|---|---|
| Calming tea | Dried **valerian**, dried **mint**, dried chamomile | She said "or some other spring herb". Chamomile is sown in spring, and a later herbal calls it a remedy for nightmare |
| Sleep potion | Dried poppy, dried betony, ground valerian | Valerian was the root for sleep |
| Healing potion | Ground comfrey, dried yarrow, dried St John's wort | A red oil of St John's wort was used on wounds |
| Warming draught | Dried sage, dried hyssop, dried fennel | Warriors drank fennel for courage |
| Growth tonic | Dried comfrey, dried chamomile, dried yarrow | No period source. Gardeners today add yarrow to compost |
| Bitter draught | Dried wormwood, dried mugwort, dried yarrow | Rue moved to the antidote. Mugwort is wormwood's close relative and yarrow is bitter; no period source for the three together |
| Sight potion | Dried fennel, dried rue, dried vervain | Not checked against a source |
| Scent potion | Dried mint, dried hyssop, dried chamomile | Chamomile was a strewing herb with an apple scent. Not checked against a source |
| Taste potion | Dried mint, dried sage, dried fennel | Fennel was a kitchen seasoning |
| Touch potion | Dried sage, dried betony, ground comfrey | Comfrey root was packed round injured limbs |
| Hearing potion | Dried betony, dried mugwort, dried hyssop | Not checked against a source |
| Repelling potion | Dried **bearbane**, dried mugwort, dried wormwood | Wormwood was strewn against fleas and moths. Not checked against a source this pass |
| Ward potion | Dried **St John's wort**, dried **fennel**, dried mugwort | Mugwort protected travellers from evil spirits |
| Nightmare draught | Dried **betony**, dried **chamomile**, dried St John's wort | St John's wort was called fuga daemonum, and the night-mare was held to be a spirit |
| Merry table potion | Dried **vervain**, dried **mint**, dried sage | Sage boiled in ale or wine was a tonic |
| Antidote | Dried **rue**, dried **wormwood**, dried betony | Not checked against a source |

Henbane is in no recipe. Every other herb is in at least one.

### Notes for planning, not built (D-140 to D-142)

- **A festival, and the ward.** Her idea: a series of quests where you help the town get ready for a festival. St John's wort and fennel were hung over doors on Midsummer's Eve, so Midsummer is the festival the ward's history points to; which festival it is is hers to choose (T-108).
- **Mitzie's nightmares, again.** Her idea: Mitzie starts having nightmares again, and this time it may really be a monster. The nightmare draught would be the way in (T-109). The first questline ended with a bear and the bearbane bush, so a real monster would be the first of the magic showing itself (D-136).
- **The merry table potion** was suggested as a bonus at a dinner party. How much, and whether it is drunk, poured or served, is open (Q-34).
- **Finding recipes.** With 16 working recipes among 969 combinations, trial and error alone is slow. Today the player learns from the family book, from the scent potion, which reveals one property of an ingredient, and from the ingredient page, where three herbs that share a property make that potion. From 0.10.5 a failed brew also names the two herbs that belong together (D-146).

## 30. 0.11 — fishing and flowers

Built on the creator's word of 2027-01-02 to move on to the next task (D-146), which by the accepted milestone order is 0.11 (T-67, T-68). The creator's own rules here are D-104 (flowers, fishing, fish and tools for fishing are needed), D-106 (a river with the outlines of small, medium or large fish, at random, clicked to catch; with the right bait they bite), D-75 (seeds are bought from the town store), D-125 (fishing reads the roll that Observe the stream reports) and D-147 (tackle and bait in the starting basket for testing). Everything else in this section was a stand-in sent to her. On 2027-01-02 she answered "those are all fine for now." (D-148), so the seven stand-ins (Q-36 to Q-42) are accepted as built, for now. The lines below that say stand-in were written before her answer.

### Fishing

- **The river bank (`river`)** is a new scene, reached from the market square by the east road. The map's River and Bridge go there once it has been visited. Stand-in: where it is reached from, and the wording.
- **The day's fish:** on a day when the fish are rising (`fishRising`, 60% of days), the river shows one to three outlines, each small, medium or large (50%, 35%, 15%). They come from the save's seed and the day (`fishPool`), so they are the same all day. On a quiet day the river shows none, which agrees with what Observe the stream says. The numbers are stand-ins.
- **Casting:** clicking an outline opens a pop up that offers each bait. A cast needs a fishing rod and line and fish hooks in the basket, one bait and 10 energy. The rod and the hooks are kept.
- **Bait decides the size:** worms catch a small fish, bread a medium fish, and a small fish a large one. With the right bait the fish is landed and its outline is gone for the day. With the wrong bait it does not bite, the bait is spent and the outline stays. The period baits are sourced (`docs/historical-reference.md` section 8); giving each size one bait is a stand-in.
- **Worms** are dug in the garden: Dig for worms, 5 energy, three worms. They have no price, so Dell does not buy them.
- **Fish** are three items, small, medium and large, listed at 1, 3 and 8 coins. Dell buys them at half price, and one can be the gift taken to a meal. Nothing cooks or eats them yet, and they do not spoil.
- **For testing (D-147):** a new game holds a rod, hooks, 10 worms and 5 bread (`TEST_TACKLE`). To be removed when she says (T-111).

### Flowers

- **Six flowers:** rose, lily, violet, iris, columbine and marigold. Each is named for medieval gardens in a source (`docs/historical-reference.md` section 10). Lavender, peony and primrose, which the proposal in `docs/items-and-economy.md` also lists, are left out until a source is found.
- **Seeds** are sold by Petra all year, at 2 to 4 coins. Flowers grow in the existing beds under the garden rules.

| Flower | Seasons | Days | Picked | Grows back | Seed | Flower |
|---|---|---|---|---|---|---|
| Rose | Summer | 12 | 2 | after 4 days | 4 | 3 |
| Lily | Summer | 10 | 1 | no | 4 | 3 |
| Violet | Spring | 6 | 3 | after 2 days | 2 | 1 |
| Iris | Spring, Summer | 9 | 1 | no | 3 | 2 |
| Columbine | Spring, Summer | 8 | 2 | after 3 days | 2 | 1 |
| Marigold | Summer, Autumn | 6 | 3 | after 2 days | 2 | 1 |

- **Picked flowers** are items of the new type Flower with the tags `flower` and `gift`. They can be sold to Dell or taken as the gift to a meal, as any item can. They do not wilt, and there is no way to give one to a person outside a meal. Nothing dries, grinds or brews a flower.
- Every number in the table is a stand-in. Only the rose's season is sourced.

### Save

Schema 18. A schema 17 save keeps everything it holds and gains the new items at zero and an empty list of fish caught today (`fished`). The river bank is not marked as visited. Older saves migrate through the same chain.

### Notes for planning, not built

- Named kinds of fish, the minigame, nets and traps, and Tam teaching (`docs/systems-plan.md` section 2).
- Fish as food waits for cooking (T-70 to T-72). Likes and dislikes for flowers wait for T-74.
- The 1496 treatise gives baits by fish and by month, the best hours (early morning and late afternoon from May to September) and the best weather (a dark, lowering day). None of that is in the rules yet.

## 31. 0.12 — cooking from real recipes, the kitchen and the cookbook

Built from the creator's message of 2027-01-02 (`docs/creator-notes/notes-after-0.11.md`, Entry 1, sections 2 to 4; D-149 to D-152). Read her words there before changing any of this. Her earlier rules used here are D-107 (click the tool, then its screen; the item on the cutting board, then the knife), D-103 (food needs cooking, ingredients, tools and recipes), D-33 (every meal restores energy to full whatever the food) and D-95 (herbs usable as food).

### What is hers and what is a stand-in

- **Hers:** recipes are real medieval recipes; the recipes decide the ingredients, the real animals and the fish; every recipe in the game is visible in its book; the house has a kitchen and a cookbook; the kitchen can be used in a new game now; in the final version the house is upgraded step by step and the kitchen is saved up for.
- **Stand-ins (Q-44 to Q-52):** the choice of The Forme of Cury and of these seventeen dishes; what each game recipe leaves out; one of each ingredient; two meals from one cooking; the costs; every price; who sells the new ingredients and when; the kitchen as a fourth room with its own hearth; the tools a recipe needs; the tools and the larder in a new game; hare, partridge and pheasant as the added game; dishes served before pantry meals at a meal with company.

### The kitchen

- **A fourth room of the cottage (`ROOMS.kitchen`)**, reached through a doorway in the left wall of the main room. It holds a hearth, and shows the cooking pot, the frying pan, the gridiron and the cutting board with its knife when the player holds each one, and the cookbook.
- **Tools** are the items already on sale since 0.10.1, read from the basket by id: the cooking pot (Petra), the cutting board (Corin), the knife, the frying pan and the gridiron (Dell). Nothing is used up.
- **The cutting board (D-107):** clicking it opens a pop up. The player chooses what to put on the board, sees it on the board up close, and clicks the knife to cut it. Six things are cut: onions (chopped), leeks (sliced), cabbage (quartered), turnips (diced), chicken and goose (jointed). A cut costs 2 energy and needs the board and the knife.
- **The pot, the pan and the gridiron:** clicking one opens a pop up with the recipes that tool cooks. A recipe needs its tool, one of each ingredient and 8 energy, and makes two meals of the dish. The salad is made at the cutting board and needs the knife.
- Cooking does not move the clock and does not make the cottage untidy.

### The cookbook and the recipe book (D-151)

- **The cookbook** is its own page, opened from the book in the kitchen or the Cookbook button at the side. It lists all seventeen recipes under their tools, each with its name, its title in the source, what it needs, what is missing and a button to cook it.
- **The family recipe book** now lists all sixteen potion recipes, whether or not they have been brewed, each with its Brew button. The Ingredients section still shows only the properties the player has learned, and failed brews are still listed.

### The seventeen dishes

All from The Forme of Cury (about 1390). What the source names and what the game leaves out are in `docs/historical-reference.md` section 14.

| Dish | Title in the source | Tool | Needs |
|---|---|---|---|
| Beans with bacon | Gronden benes | Pot | Dried beans, bacon |
| Cabbage pottage | Caboches in potage | Pot | Quartered cabbage, chopped onions, sliced leeks, salt |
| Turnip pottage | Rapes in potage | Pot | Diced turnips, chopped onions, salt |
| Pea pottage | Perrey of pesoun | Pot | Dried peas, chopped onions, olive oil, salt |
| Fennel sops | Fenkel in soppes | Pot | Fennel, chopped onions, olive oil, salt, bread |
| Poached eggs in milk sauce | Pochee | Pot | Eggs, milk, ginger, salt |
| Eggs with butter and cheese | Brewet of ayrenn | Pot | Eggs, butter, cheese |
| Noodles with cheese | Macrows | Pot | Flour, cheese, butter |
| Chicken in almond gravy | Chykens in gravey | Pot | Jointed chicken, almonds, sugar, ginger |
| Pork in sage sauce | Pygges in sawse sawge | Pot | Pork, sage, parsley, bread, eggs, vinegar, salt |
| Goose hodgepodge | Gees in hoggepot | Pot | Jointed goose, wine, chopped onions, bread |
| Eels in broth | Eles in brewet | Pot | Eel, bread, wine, chopped onions, cinnamon, salt |
| Apple pottage | Appulmoy | Pot | Apples, almonds, honey |
| Toast in honeyed wine | Tostee | Pot | Wine, honey, ginger, pepper, salt, bread |
| Salad | Salat | Cutting board | Parsley, sage, garlic, chopped onions, sliced leeks, mint, fennel, rue, olive oil, vinegar, salt |
| Fried roach and tench | Chysanne | Frying pan | Roach, tench, olive oil, almonds, chopped onions, vinegar |
| Grilled pike | Pykes in brasey | Gridiron | Pike, ginger, sugar, wine, salt |

### Dishes as meals

- A dish is an item. At home it can be eaten as breakfast, lunch or dinner, and it restores energy to full like any meal (D-33). The pantry meal and the parents' table are unchanged.
- At a meal with company at home, dishes count with pantry meals toward the meal each person needs (D-91). Dishes are served first and pantry meals make up the rest.
- A dish can be sold to Dell or taken as the gift to a meal, as anything with a price can. It does not spoil. No one has likes or dislikes yet, and the taste potion's bonus for home-cooked food (D-70) is not built.

### Ingredients, animals and fish (D-150)

- **New ingredients:** dried beans and vinegar (Petra); pork and goose (the farm, autumn and winter); garlic, parsley and apples (the farm and Ansel, in season); wine (Bram); olive oil (Dell, an import).
- **Farm animals:** geese join the hens, the cow, the pigs and the bees, and the pigs now give pork as well as bacon.
- **Wild animals:** hare, partridge and pheasant are added as calm animals, the hare in all three wild places, the pheasant in the woods and the wilderness, the partridge in the wilderness. Nothing drops and nothing is hunted.
- **Fish:** the small fish is now a roach, the medium a tench and the large a pike, under the same ids and prices. A large outline is a pike or an eel, evenly, fixed by the seed, the day and the spot. The outlines still show only the size (D-106). A roach is still the bait for a large fish.

### For testing

A new game holds the five kitchen tools (`TEST_KITCHEN`), because she asked that the kitchen be usable in a new game, and five of each of the 33 things the cookbook needs (`TEST_LARDER`), which is the assistant's addition so that every recipe can be cooked on the first day. Both are to be removed when she says (Q-51, T-113).

### Save

Schema 19. A schema 18 save keeps everything it holds; its fish keep their ids and show under their new names; the new items start at zero. The kitchen is a room and needs nothing in the save. A loaded older game is given each kitchen tool it does not hold, so that the kitchen works in a game already under way (stand-in). It is not given the larder.

### Notes for planning, not built

- **The kitchen as an upgrade (D-152):** in the final version the house is upgraded step by step and the kitchen is saved up for. Planned as T-112 with the housing upgrades (T-88). No price or order of upgrades is set.
- **Making ingredients (T-72):** the churn, the cheese press and the salting barrel do nothing yet.
- Cut styles (dice, julienne, slice) as choices (D-107), cooking skill, baking at the bakehouse or a home oven, broth, the spice mixes, spoiling and storage.
- Game meat waits for hunting and field dressing (T-81 to T-87). Mushrooms as food (D-95) wait for a real mushroom to be chosen.
