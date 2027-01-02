# Creator notes

This folder is the log of Kristina's decisions in her own words. It is the source of truth when another document, the code or an assistant's memory disagrees with it.

There is one file for each patch. A file is named for the build the notes were given after, because the number of the next patch is not always chosen when the notes arrive. `notes-after-0.9.md` holds what she said once 0.9 was built, and it feeds the patch that follows 0.9.

## Kristina's instruction (2026-12-30, her words)

> Going forward, let's start logging my decisions in my own words, just organized. for each patch update, let's add these as notes in their own doc. Claude should, at most, move entire sentences, or if converting sentences into bullet points, preserve the entire sentence clause as originally written. The goal here is to have a log of human effort and decisions, and also to have a source of truth should we drift away or if claude needs to fact check something, or ensure understanding, etc. let me know if you need any more detail on things that aren't clear, and I think it'd be good to have the instructions as part of the document.

## How an assistant follows it

These rules are the assistant's reading of the instruction above. Every notes file repeats them under "How this log is kept".

1. Copy her sentences exactly: spelling, capital letters, punctuation and typos included. Never paraphrase, shorten, correct or merge them.
2. Organizing means moving whole sentences under headings. A sentence turned into a bullet keeps every word of the sentence.
3. Headings, dates, source lines and the numbers in front of sections are the assistant's. Everything else under "Kristina's words" is hers.
4. Anything the assistant adds (a reading, an answer to a question she asked, an open question, where a note was recorded) goes under "Assistant's notes", which is kept apart from her words and says so.
5. Each entry names its date, time and where she wrote it, so the original can be found.
6. Entries are added in the order they arrive. An older entry is never edited or deleted. A later note that changes an earlier one is logged as a new entry, and the assistant's notes point from the old one to the new one.
7. Her answers to questions go in with the question, which is marked as the assistant's.
8. Other documents (`docs/game-design.md`, `docs/task-breakdown.md`, `docs/development-plan.md`) may summarize a note, and each summary points back to the notes file and section it came from. When a summary and her words differ, her words win and the summary is fixed.
9. Before building from a note, read the note itself here.

## Files

| File | Holds |
|---|---|
| [notes-after-0.9.md](notes-after-0.9.md) | 2026-12-30: order of work, this log, what dinner party questions give, core information, secrets and brownies, information after the core is complete, laws and town politics. 2026-12-30, first half of her testing notes: tidying, the order box, the bed, the drying rack and mortar, one recipe per potion, the garden scene. 2026-12-30, her answers to five questions and the second half: petting animals, clickable exit text, the stream and forest, where the mill, mine and wilderness road are, and what to fix now. 2026-12-30, last notes for the build: the mailbox pop up, no talk text where people have icons, selling to Dell, the eatery |
| [notes-after-0.9.1.md](notes-after-0.9.1.md) | 2026-12-30: her go-ahead for milestone 0.10, the item record, and how to choose what to include, what it costs and how it is obtained. The six defaults put to her are in the assistant's notes. 2026-12-30, second entry: what each selling place should sell, adding items before they have a use, and seeds for alchemy and potions drawn from the period's lore and medicine. 2026-12-30, third entry: her agreement to the four open defaults about Dell and storage, and to the order of the item passes |
| [notes-after-0.10.1.md](notes-after-0.10.1.md) | 2026-12-31: potions and poisons; potion making as a game of its own; removing the invented ingredients and starting mundane; Wardbush becomes Bearbane, found at 10% and within 5 attempts; herbs no longer have to be dried first; calming tea as valerian and mint; a sleep potion and a healing potion; real combinations for the existing potions, what is left unused and suggestions for it. Entry 2, the same day: seeds that could not be planted; beginning the game with 20 of every herb for testing |
| [notes-after-0.10.3.md](notes-after-0.10.3.md) | 2027-01-02: tidying more than once; poisons on hold; the ward, the nightmare draught, the merry table potion and the antidote accepted, with a festival quest and a second nightmare quest as ideas; fewer potion combinations by brewing only processed ingredients, three to a potion. Entry 2: the combinations went up, and she asks for suggestions. Entry 3: she picks option 1, only the sixteen recipes with failed brews that teach |
| [notes-after-0.10.5.md](notes-after-0.10.5.md) | 2027-01-02: her yes to a rod, hooks and bait in the starting basket for testing. The seven stand-ins 0.11 was built on are in the assistant's notes |
| [notes-after-0.11.md](notes-after-0.11.md) | 2027-01-02: the seven 0.11 stand-ins are fine for now; cooking drawn from real medieval recipes, which also decide the ingredients, animals and fish; every recipe visible in its book; a kitchen and a cookbook, open in a new game for now and a saved-up house upgrade in the final version |

Decisions made before 2026-12-30 02:08 UTC were not logged this way. They are in `docs/game-design.md` section 10 from D-01 onward, partly quoted and partly summarized.
