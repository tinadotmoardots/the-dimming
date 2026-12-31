# Creator notes after 0.10.1

These are Kristina's notes given after build 0.10.1, for the patch that follows it (0.10.2). The index and the full instruction are in [README.md](README.md).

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

# Entry 1: 2026-12-31, 05:50 UTC

Kristina wrote this in the project chat. It became the first message of the project thread "Ground potions in real herbs". Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. What this message is

- some of this is notes to add to planning docs, some is for you to do now in existing threads where prudent:

### 2. Potions and poisons, and potion making as a game of its own

- We should have potions and poisons
- The potion making should feel like a mini game of it's own, easy to learn the basics, but you should be able to spend hours boiling and toiling, just figuring out what you can do.

### 3. Real ingredients first, fantasy later

- Let's remove the invented ingredients.
- I'd like to start mundane and realistic, once the game is grounded, I can figure out where to strategically add the fantasy.
- I want this to feel like the magic creeps out at you, slowly and steadily.

### 4. Bearbane

- Keep Wardbush but let's call it Bearbane.
- Let's change the Bearbane chance of appearing.
- Keep it at 10%, but then guarantee the player will find it within 5 attempts.

### 5. Fresh and dried herbs

- Changing my mind on the ruling that all herbs must be dried first.
- For some, whether or not it's dried will change how it's used and the effect it has.

### 6. Which potions, and from which herbs

- For the calming tea, we're going to make that Valerian and mint or some other spring herb
- Let's include a sleep potion, with 2-3 herbs that make sense for it.
- A healing potion, with 2-3 herbs that make sense for it.
- Let's use appropriate combinations for the existing potions, then tell me what we've got left unused, and make some history/legend accurate suggestions to use the rest up.

## Assistant's notes

Nothing in this part is Kristina's wording. It records how her words were read, what was built and what was only written down.

### Readings the assistant made

- Section 1 is read as: the assistant decides which notes are built now and which go into the planning documents. Sections 3 to 6 were built as 0.10.2. Section 2 and the last sentence of section 3 went into the planning documents and were not built.
- Section 3, "the invented ingredients", is read from the herb chart she had asked for the same day, which marked five ingredients as invented: silverleaf, emberroot, wild herbs, wardbush and rare mushrooms. All but wardbush were removed. Removing wild herbs and rare mushrooms goes further than the two garden plants, and she has not confirmed that reading. The full-moon mushroom find was her own idea from 0.5, so it is listed in the plan as something to bring back when she adds fantasy.
- Section 3: foraging on the woodland path now finds real herbs that grow wild, in season, and nothing in winter. Which herbs grow wild is the assistant's choice.
- Section 4, "guarantee the player will find it within 5 attempts", is read as: each search still has a 10% chance, and the fifth search in a row without a find always finds the bush. The count starts again after a find.
- Section 5 replaces two earlier rules: "ingredients are dried before they are ground" stays for grinding, and "a fresh ingredient in a brew fails" (notes after 0.9, built in 0.9.1) no longer holds. It is read as: a fresh herb can go in the kettle, and a herb's fresh and dried forms are two different ingredients that make different potions. "For some" may mean that only some herbs should differ; in the build every herb differs, and which should not is a question for her.
- Section 6, "Valerian and mint": built as dried valerian root and fresh mint. Which form of each is the assistant's choice.
- Section 6, "2-3 herbs": the kettle takes two ingredients, so each potion was given two. A third ingredient waits for the potion-making redesign in section 2.
- Section 6, "the existing potions": calming tea, growth tonic, warming draught, bitter draught, the five sense potions and the repelling potion. Each was given one pair of real herbs. The sense potions no longer need a mushroom, which changes her 0.6 note that rare mushrooms are a potion ingredient.

### What was built from it (0.10.2)

- Removed: silverleaf, emberroot, wild herbs and rare mushrooms. A save that holds any keeps them and can sell them to Dell.
- Wardbush is Bearbane in every name the player sees.
- Bearbane: 10% a search, found by the fifth search at the latest.
- All sixteen herbs can be brewed fresh, dried on the rack and brewed dried. Valerian and comfrey roots can be ground once dried.
- Recipes, each one pair: calming tea is dried valerian and mint; sleep potion is poppy and betony; healing potion is ground comfrey and yarrow; warming draught is sage and dried hyssop; growth tonic is comfrey and chamomile; bitter draught is dried wormwood and rue; sight is dried fennel and dried rue; scent is dried mint and dried hyssop; taste is mint and sage; touch is dried sage and dried betony; hearing is betony and mugwort; repelling potion is dried bearbane and dried mugwort.
- Left unused, as she asked to be told: henbane, vervain and St John's wort are in no named recipe.

### Stand-ins that are the assistant's and wait for her

- Every pairing above except valerian with mint, and which form (fresh, dried or ground) each recipe takes.
- What the sleep potion does (nothing yet) and how much Health the healing potion restores (25).
- The starting seeds (six each of mint, valerian, comfrey and chamomile) and calming tea's price, raised from 6 to 8 coins because its ingredients now list at 6.
- Which herbs are found by foraging, and that nothing is found in winter.
- Friendship from an order follows her 0.5.1 rule (growing days plus one for processing), so a calming tea now gives 19 where it gave 5.

### Suggestions she asked for

The suggestions for the three unused herbs, and for herbs used only once, are in `docs/game-design.md` section 28. None is built.

### Where this was recorded

`docs/game-design.md` section 28 and D-130 to D-136; `docs/development-plan.md` (current milestone and "Potion making, poisons and where the magic comes in"); `docs/task-breakdown.md` Q-24 to Q-30 and T-101 to T-105; `docs/historical-reference.md` section 13 for the source behind each recipe; `docs/items-and-economy.md` section 7 for prices.

---

# Entry 2: 2026-12-31, 21:18 UTC

Kristina wrote this in the project thread "Ground potions in real herbs" after playing 0.10.2. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. Seeds that cannot be planted

- I started with seeds, but I can't plant them.

### 2. Herbs to test with

- I'd like to begin the game with 20 of every herb so I can test that they work as intended.

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- Section 1 was not reproduced in a new 0.10.2 game: there, mint was planted from the garden picture and from the bed list. It was reproduced with a game begun in 0.10.1 and opened in 0.10.2. That game holds 12 silverleaf and 12 emberroot seeds, which 0.10.2 retired, and it was given no others, so the pack showed seeds and the garden offered none to plant. The assistant takes this to be what she met; she has not confirmed it.
- Section 2, "every herb", is read as the sixteen herbs that are grown and harvested, fresh, 20 of each. Bearbane leaves, dried herbs and seeds of the other twelve herbs are not included.
- Section 2, "begin the game", is read as a new game. A game already under way is not given the herbs.
- Section 2, "so I can test", is read as a testing aid for now. The 20 herbs are marked in the code as a testing asset to be removed when she says.

### What was built from it (0.10.3)

- A game that has nothing growing and no seed that can still be planted is given six seeds each of mint, valerian, comfrey and chamomile when it is opened. Its silverleaf and emberroot seeds are kept and can still be sold to Dell.
- A new game starts with 20 of each of the sixteen herbs, as well as the Dust and seeds it had.

### Where this was recorded

`docs/game-design.md` D-137, D-138 and section 28; `docs/development-plan.md` (current milestone); `docs/task-breakdown.md` Q-31 and T-106; `docs/test-report.md`.
