# Creator notes after 0.9

These are Kristina's notes given after build 0.9, for the patch that follows it. The index and the full instruction are in [README.md](README.md).

## How this log is kept

Kristina's instruction, 2026-12-30, in her words:

> Going forward, let's start logging my decisions in my own words, just organized. for each patch update, let's add these as notes in their own doc. Claude should, at most, move entire sentences, or if converting sentences into bullet points, preserve the entire sentence clause as originally written. The goal here is to have a log of human effort and decisions, and also to have a source of truth should we drift away or if claude needs to fact check something, or ensure understanding, etc. let me know if you need any more detail on things that aren't clear, and I think it'd be good to have the instructions as part of the document.

The assistant's reading of it:

1. Copy her sentences exactly: spelling, capital letters, punctuation and typos included. Never paraphrase, shorten, correct or merge them.
2. Organizing means moving whole sentences under headings. A sentence turned into a bullet keeps every word of the sentence.
3. Headings, dates, source lines and the numbers in front of sections are the assistant's. Everything else under "Kristina's words" is hers.
4. Anything the assistant adds goes under "Assistant's notes", which is kept apart from her words and says so.
5. Each entry names its date, time and where she wrote it.
6. Entries are added in the order they arrive. An older entry is never edited or deleted. A later note that changes an earlier one is logged as a new entry.
7. Her answers to questions go in with the question, which is marked as the assistant's.
8. Other documents may summarize a note and point back here. When a summary and her words differ, her words win.
9. Before building from a note, read the note itself here.

---

# Entry 1: 2026-12-30, 02:08 UTC

Kristina wrote this as the first message of the project thread "Log decisions in Kristina's own words", while she was testing 0.9. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. Order of work

- we'll save making it pretty for last, so that we can have an accurate inventory of what's needed.
- I'm gunna give you some notes and a task to perform while I test the new version.
- Once you're done adding, organizing, and updating, I'll give you my notes on the new build and we'll decide on the next milestone.

### 2. The decision log

- Going forward, let's start logging my decisions in my own words, just organized.
- for each patch update, let's add these as notes in their own doc.
- Claude should, at most, move entire sentences, or if converting sentences into bullet points, preserve the entire sentence clause as originally written.
- The goal here is to have a log of human effort and decisions, and also to have a source of truth should we drift away or if claude needs to fact check something, or ensure understanding, etc.
- let me know if you need any more detail on things that aren't clear, and I think it'd be good to have the instructions as part of the document.

### 3. Dinner party: what the questions give

dinner party:

- the questions you ask give you usable details about the world.
- some of these should be things you can discover otherwise, some should only be obtained via dinner party conversation.
- This will be considered core information.
- there should be a limit of questions you can ask, so that it takes multiple dinner parties to obtain all core information.

### 4. Dinner party: core information

- core information will be regarding quests, npc backstories, and other special events.
- Getting all of this information should feel enjoyable and rewarding.

### 5. Secrets, legends and brownies

- There will be secret things to find, like hidden goodies, or legends to investigate, leading to a special encounter to summon a mythological creature.
- Brownies were a thing in this time period, yes?
- If so, maybe we follow a series of steps (untracked in the quest log, this would be a secret) that eventually unlocks brownies to come help you with chores.
- This would be something you can't do until the end of year 1, at least.

### 6. Dinner party: after all core information is obtained

- once all core info is obtained, there should still be information you can get, so that it's not repetitive, should the player enjoy dining with a specific family, or be trying to get everyone to 100.
- some of this is mundane information, like what the weather will be like (farmer has an almanac), what's growing well or not (lower or higher prices according to supply and demand), whether or not fish are biting, what animals are in the area, and so on.

### 7. Laws and town politics

- What if a later development milestone is that we let the player choose to work for laws to be enacted that modify gameplay?
- Like, say someone hates the idea of free market capitalism, what could we change to make the economy aspect feel good to them?
- The political direction would emerge from the laws you and your neighbors pass.
- You could attend the vote the last day of every season in the town hall, run for office. . .let's consider this in the "reach for the sun, land among the stars territory because we've already got a LOT going on here.

## Assistant's notes

Nothing in this part is Kristina's wording. It records how her words were read and where they went.

### Where each section was recorded

| Section | Recorded in |
|---|---|
| 1 | `docs/development-plan.md`, "After 0.9": pictures and polish come last; the next milestone waits for her notes on 0.9 |
| 2 | `docs/creator-notes/README.md`, `AGENTS.md` |
| 3, 4, 6 | `docs/game-design.md` section 3, "Dinner party information"; `docs/task-breakdown.md` Q-13 to Q-16 and T-91 to T-96; `docs/development-plan.md` roadmap item 1 |
| 5 | `docs/game-design.md` section 3, "Secrets"; `docs/task-breakdown.md` Q-17, R-12, T-97, T-98; `docs/historical-reference.md` section 11; roadmap item 13 |
| 7 | `docs/game-design.md` section 3, "Laws and town politics"; `docs/task-breakdown.md` section 3 I; roadmap item 14 |

### Answer to her question in section 5

"Brownies were a thing in this time period, yes?" The helpful house spirit is medieval. The word "brownie" is later than the game's period.

- Gervase of Tilbury's *Otia Imperialia*, written in the early 13th century, describes English "portunes": very small, wrinkled beings who come into peasant houses at night, warm themselves at the fire and do heavy household work quickly. They also play tricks on riders at night.
- Gerald of Wales, in the 12th century, records a household spirit of the same family in Wales.
- The name "brownie" is a dialect word from the Scottish Lowlands and the English border, first found in the early 16th century. The game's proposed anchor is about 1300 to 1350, so the creature fits and the name is about two hundred years early.
- The folklore gives ready-made steps for a secret: a bowl of milk or cream, porridge or a small cake is left by the hearth; the brownie works only at night while the house sleeps; it leaves for good if it is given clothes, baptized, watched, criticized, laughed at or named.

Sources are in `docs/historical-reference.md` section 11. The date of the *Otia Imperialia* comes from general knowledge and is marked Unchecked there.

### Readings the assistant made

- Section 1, "making it pretty": read as pictures and visual polish. The picture tasks T-57 and T-58 and the open picture-style question Q-11 are treated as last in line. She has not confirmed this reading.
- Section 3, "This will be considered core information": read as naming the information that can only be obtained at a dinner party. Section 4 then says what core information is about. Whether information that can also be found elsewhere counts as core is asked as Q-14.
- Section 5 sits in the dinner party part of her message, so secrets and legends are read as things the player first hears about at the table. She did not say that outright.
- Section 6, "get everyone to 100": read as friendship 100 with every person.
- Section 7 is read as an idea for much later, with no commitment. Nothing is to be built from it until she says so.

### Open questions

These are in `docs/task-breakdown.md` with a default each: Q-13 (how many questions per party), Q-14 (what counts as core), Q-15 (whether learned information is kept in a permanent record), Q-16 (whether mundane information must be true), Q-17 (the name "brownie" and which chores they do).

---

# Entry 2: 2026-12-30, 02:21 UTC

Kristina wrote this in the project chat after testing 0.9. She called it the first half of her notes from testing. Every sentence of the message is below, and each appears once.

## Kristina's words

sweet, here's the first half of my notes from testing:

### 1. Tidying the cottage

- Since we have visuals now, let's have debris from herb processing, and dust and dirt build up from rain in the cottage, so that tidying it does something.

### 2. The order box

- clicking the order box should now have a pop up screen where you can read the quest.
- Clicking accept puts the order on the hearth, three is our max, and three fits nicely.
- Remove the text section when we do this.

### 3. The bed

- We should be able to click the bed to advance the day at any time, but there should be a confirmation box before it lets you, if there are still tasks for the day.

### 4. The drying rack and the mortar and pestle

- clicking the drying rack should show player inventory (use little shapes with different colors to make it clear at a glance which is which, allowing the player to hover to see the name) with items that can go on a drying rack highlighted.
- Same with mortar and pestle.

### 5. Potion recipes

- Update potions to have only one possible recipe.
- For any combinations that don't have a recipe yet, create the combo, and give it a generic name for now, like UP1 for unnamed potion one.

### 6. The garden scene

- there looks to be a path from the cottage to the garden, the perspective breaks.
- Let's just remove the path for now.
- The text describing the gates should be closer to the gate itself.

## Assistant's notes

Nothing in this part is Kristina's wording. It records how her words were read and what is still unclear.

### Status

Nothing in this entry is built. Building waits for the second half of her notes and for the next milestone to be agreed (Entry 1, section 1). The notes are not yet summarized in `docs/game-design.md` or `docs/task-breakdown.md`.

### Facts from the 0.9 build that bear on the notes

- Section 2: the order box holds three requests at most (`ORDERS.capacity`), which matches "three is our max". The "text section" is read as the Order box panel under the scene.
- Section 3: in 0.9 sleep is legal only at night, at home, after the three meals and the rocking chair.
- Section 5: 0.9 has 10 ingredients and preparations, so 45 possible pairs. 21 pairs brew one of 10 potions and 24 pairs fail. Five potions have more than one recipe: bitter draught has 6, calming tea, growth tonic and warming draught have 3 each. The other six have 1 each.
- Section 6: the path is the strip drawn from the cottage's back door down between the beds in the garden scene. The gate labels were drawn above the fence line to keep them off the first and third beds.

### Open questions

1. Section 1: does a dirty cottage do anything besides show, such as block or slow work, or lower a guest's opinion at a dinner party? Does rain bring dirt in every rainy day, or only when the player walks in from outside?
2. Section 2: where on the hearth do accepted orders go (the mantel, a board beside it), and does clicking one there open the same pop up with Fulfill and Decline?
3. Section 3: what does going to bed early skip? The readings are (a) the rest of the day is skipped, missed meals included, and (b) bed is still refused until the three meals are eaten. Which things count as "tasks for the day": chores not done, meals not eaten, a planned meal with company, the garden not watered?
4. Section 5: which recipe does each potion keep? Calming tea's first recipe is hers; the others are the builder's. Do the 24 pairs that fail today also become unnamed potions, which would end failed brews, or do only the 11 extra working pairs get new names?
5. Section 5: do the unnamed potions do anything yet, and can they be sold or ordered?

---

# Entry 3: 2026-12-30, 02:37 UTC

Kristina wrote this in the project chat, as a reply to five questions about Entry 2. It holds her answers and the second half of her notes from testing 0.9. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. Answers to the five questions

The questions are the assistant's, as they were put to her in the project chat at 02:22 UTC. The answers are hers.

1. Assistant's question: "Should a dirty cottage do anything besides look dirty, such as slow your work or lower guests' opinion?"
   - yes, it should lower guests opinion and the player should wake with less energy the messier the home gets.
2. Assistant's question: "Should clicking an order on the hearth open the same pop up, with Fulfill and Decline buttons?"
   - yes
3. Assistant's question: "Does going to bed early skip the rest of the day, missed meals included?"
   - yes
4. Assistant's question: "21 ingredient pairs make potions and 24 pairs fail. Should the 24 failing pairs also become unnamed potions, which would end failed brews?"
   - If a player tries to use an item without first processing it in a potion, that should be a failure.
5. Assistant's question: "Should the unnamed potions do anything yet, or be sellable?"
   - use them the same as the named ones

more notes from testing:

### 2. Animals

- The player should be able to pet the animals, by clicking on them, if we can see them in the image.
- "The cat gently nuzzles your hand, purring happily."

### 3. Travel by clicking text

- anywhere there is text describing a connection to another scene should travel by clicking the text as well, if this wasn't already done in the last batch of updates.

### 4. The stream and the forest

- observe the stream should tell you something about the fish in the river.
- We should add an update somewhere in this to make the forest options more dynamic, currently most of them don't actually do anything.

### 5. Where places are

- the dust mill shouldn't be part of town, it should be in a location between mountains and the town
- we need an opening on the mountain for the mines, it should be a cave
- the road through the wilderness should lead to the larger settlement.
- I want the connection points to make sense according to the map, if that makes sense.

### 6. What to do with these notes

- If the note regards an existing feature, fix it now.
- If a note describes something that is not yet in the game, place it appropriately in the planning documents.

## Assistant's notes

Nothing in this part is Kristina's wording. What was built from Entries 2 and 3, the readings made and the stand-ins chosen are recorded in `docs/game-design.md` section 25 (0.9.1), which points back to these entries.

---

# Entry 4: 2026-12-30, 02:47 UTC

Kristina wrote this in the project chat. She called it her last notes for this build. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. The mailbox and talking

last notes for this build:

- clicking the mailbox should open the party prompt, remove this from the text at the bottom.
- Same with talk with a neighbor, if they have an icon we shouldn't have the text at the bottom.

### 2. Selling to Dell

- clicking dell should allow you to sell your held items.
- He mails you a receipt with your gold the next day.

### 3. The eatery

- Since we can eat in the inn, let's change the eatery to something else that hasn't been implemented yet

## Assistant's notes

Nothing in this part is Kristina's wording. What was built from this entry, the readings made and the stand-ins chosen are recorded in `docs/game-design.md` section 25 (0.9.1). Section 2 describes something not yet in the game, so it was placed in `docs/task-breakdown.md` as T-99 and not built.
