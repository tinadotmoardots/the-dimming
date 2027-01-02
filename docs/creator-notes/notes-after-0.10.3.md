# Creator notes after 0.10.3

These are Kristina's notes given after build 0.10.3, for the patch that follows it (0.10.4). The index and the full instruction are in [README.md](README.md).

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

# Entry 1: 2027-01-02, 02:51 UTC

Kristina wrote this in the project thread "Ground potions in real herbs" after playing 0.10.3. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. Tidying

- should be able to tidy multiple times

### 2. Poisons

- I'm not so sure about poisons anymore, let's hold off on those for now.

### 3. Potions to add, and where two of them could lead

- I like the idea for the ward, we could do a series of quests where you help the town get ready for a festival.
- a nightmare draught for Mitzie could also lead into a quest, she starts having nightmares again and this time it really is a monster maybe?
- merry table guest potion sounds great too
- rue and wormwood antidote sounds good too.

### 4. Fewer potion combinations

- we have way too many potion combinations right now. Let's scale these down by doing the following:
- 1. remove any potion combo that uses unprocessed ingredients
- 2. let's make potions require three ingredients total
- Keep all the potions we have currently, add the ones I've mentioned here.

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- Section 1 is read as: the cottage can be tidied again the same day whenever it has become untidy. When it is already tidy the broom says so and costs nothing. Each tidying costs the same 10 energy.
- Section 2 is read as: nothing about poisons is designed or built until she says. Henbane, the herb the poison suggestion used, is in no recipe. The antidote is built as a potion with no use.
- Section 3, "the ward", is the suggestion called "Demon-flight, a ward" (St John's wort and fennel). "a nightmare draught" is the suggestion "A draught against nightmares" (betony and chamomile). "merry table guest potion" is "A draught to make guests merry" (vervain and mint). "rue and wormwood antidote" is "An antidote". The four are built as potions. The festival quests and the second nightmare quest are her ideas for later ("could", "maybe") and are written into the plan, not built.
- Section 4, "unprocessed ingredients", is read as fresh herbs and fresh bearbane leaves. Dried and ground ingredients are processed.
- Section 4, "three ingredients total", is read as three different ingredients in one brew.
- Section 4, "way too many potion combinations" and "scale these down": three ingredients from nineteen give 969 combinations, more than the 630 pairs there were. So the assistant read her aim as fewer potions, and only the sixteen named recipes make a potion. Any other three fail, as a brew could before 0.10.2. This sets aside her rule after 0.9 that every other pair makes an unnamed potion. It is the assistant's reading and is open (Q-32).
- Section 4, "Keep all the potions we have currently": the twelve named potions are kept, each with a new recipe of three processed herbs. The antidote takes rue and wormwood, which were the bitter draught's pair, so the bitter draught was given other herbs. Potions already brewed, unnamed ones included, stay in a save.

### What was built from it (0.10.4)

- Tidying can be repeated whenever the cottage is untidy.
- The kettle takes three different dried or ground ingredients. Fresh herbs no longer brew.
- Sixteen potions, one recipe each. Calming tea: dried valerian, dried mint, dried chamomile. Sleep potion: dried poppy, dried betony, ground valerian. Healing potion: ground comfrey, dried yarrow, dried St John's wort. Warming draught: dried sage, dried hyssop, dried fennel. Growth tonic: dried comfrey, dried chamomile, dried yarrow. Bitter draught: dried wormwood, dried mugwort, dried yarrow. Sight: dried fennel, dried rue, dried vervain. Scent: dried mint, dried hyssop, dried chamomile. Taste: dried mint, dried sage, dried fennel. Touch: dried sage, dried betony, ground comfrey. Hearing: dried betony, dried mugwort, dried hyssop. Repelling potion: dried bearbane, dried mugwort, dried wormwood. Ward potion: dried St John's wort, dried fennel, dried mugwort. Nightmare draught: dried betony, dried chamomile, dried St John's wort. Merry table potion: dried vervain, dried mint, dried sage. Antidote: dried rue, dried wormwood, dried betony.
- Any other three ingredients make a failed brew, which is noted in the family book.
- The unnamed potions UP12 to UP629 can no longer be made. A save that holds some keeps them and can sell them to Dell.

### Stand-ins that are the assistant's and wait for her

- The third herb in every recipe, and the form each herb takes. The herbs she named or accepted are: valerian and mint in the calming tea, St John's wort and fennel in the ward, betony and chamomile in the nightmare draught, vervain and mint in the merry table potion, rue and wormwood in the antidote.
- The new recipe for the bitter draught.
- The names "Ward potion", "Nightmare draught", "Merry table potion" and "Antidote", their prices (10, 10, 9 and 9 coins), and that none of the four does anything yet.
- Calming tea's price, raised from 8 to 11 coins, and the sleep potion's, raised from 12 to 16, because three ingredients list for more than two did.
- Friendship from an order rose again with the third ingredient: calming tea 27, growth tonic 24, warming draught 28.
- The test herbs: a new game now also holds 20 of each dried herb, each ground root and dried bearbane, because fresh herbs no longer brew and the rack dries six a night.

### Where this was recorded

`docs/game-design.md` D-139 to D-145 and section 29; `docs/development-plan.md` (current milestone and the planning notes); `docs/task-breakdown.md` Q-32 to Q-35 and T-107 to T-110; `docs/historical-reference.md` section 13; `docs/items-and-economy.md` section 7; `docs/test-report.md`.

---

# Entry 2: 2027-01-02, 03:13 UTC

Kristina wrote this in the same thread after reading the assistant's report on 0.10.4, which said that three ingredients from nineteen give 969 combinations, more than the 630 pairs before. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. The number of combinations

- Ah, youre right on the combinations leading to more.
- Idk what the fix is here, maybe I should work through the other parts and see what inspiration strikes me.

### 2. Suggestions, and closing the thread

- Give me any suggestions you have, and then we can close out this thread.

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- Section 1 is read as: how to keep the number of combinations down is undecided and hers to return to. 0.10.4 stays as built meanwhile, with only the sixteen named recipes brewing (Q-32 stays open).

### Suggestions the assistant gave, none accepted

1. Keep only the named recipes, and let a failed brew say when two of its three herbs belong together, so that experimenting becomes working things out.
2. A base and two herbs: the third ingredient is what the herbs are steeped in (water, ale, wine, honey or grease, as the period books do), which gives 171 herb pairs and lets the base decide whether the result is a tea, a draught or a salve.
3. Open the herbs up gradually, so that a new game has few combinations and each new seed adds some.
4. Every mix that is no recipe makes the same one thing, in place of hundreds of unnamed potions.

### Where this was recorded

`docs/task-breakdown.md` Q-32.

---

# Entry 3: 2027-01-02, 03:16 UTC

Kristina wrote this in the project chat after reading the four suggestions in Entry 2. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. The fix for the number of combinations

- Let’s go with option 1 for the potions, then move on to the next task.

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- "option 1" is the first suggestion in Entry 2, as it was put to her: "Keep only the sixteen recipes, and make failures teach. A failed brew would tell you when two of its three herbs belong together." So that only the named recipes brew is now hers (Q-32 is answered).
- "belong together" is built as: some recipe holds both herbs. The failed brew names the two, and names the third that does not fit. When two different pairs belong together it names both. When no two do it says "These three have nothing in common." Naming the herbs, and the wording, are the assistant's.
- "the next task" is read as the next milestone in the accepted order, 0.11, fishing and flowers (T-67, T-68). The assistant named it to her and did not start it.

### What was built from it (0.10.5)

- A failed brew says which two of its herbs belong together. The same line shows at the kettle when a known failure is picked again, and beside each failed brew in the family book.
- Nothing new is saved: the hint is worked out from the recipes, so the save schema is still 17.

### Where this was recorded

`docs/game-design.md` D-146 and section 29; `docs/task-breakdown.md` Q-32; `docs/development-plan.md`; `docs/test-report.md`.
