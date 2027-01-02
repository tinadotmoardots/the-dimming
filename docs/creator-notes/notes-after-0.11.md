# Creator notes after 0.11

These are Kristina's notes given after build 0.11, for the patch that follows it (0.12). The index and the full instruction are in [README.md](README.md).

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

# Entry 1: 2027-01-02, 03:52 UTC

Kristina wrote this in the project chat, in reply to the message below. Every sentence of her message is below, and each appears once.

## The assistant's message she replied to (03:42 UTC)

> Fishing and flowers (0.11) is merged, and next in the agreed order is 0.12, cooking. Seven of my stand-ins from 0.11 are still waiting for your say whenever you get to them, like bait deciding fish size and flowers never wilting. Say go and I'll start cooking.

## Kristina's words

### 1. The seven stand-ins from 0.11

- those are all fine for now.

### 2. Cooking drawn from real medieval recipes

- For cooking, let's draw from real medieval recipes, and then use those to determine what ingredients to include in the game.
- use these to also decide what real world animals to include.
- Same for fish.

### 3. Recipes visible in their books

- I'd like all in game recipes to be visible in their respective books.

### 4. A kitchen and a cookbook

- We'll add a kitchen to the house, and a cookbook.
- the kitchen should be accessible to me currently when starting a new game, but in the final version, you'd progressively upgrade the house & need to save up a bit.

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- Section 1: "those" are the seven stand-ins 0.11 was built on, listed in `notes-after-0.10.5.md`, Entry 1, and in `docs/task-breakdown.md` as Q-36 to Q-42. The message she replied to named two of them and did not list all seven; the list had been sent to her in the thread "Build fishing and flowers 0.11" at 03:22 UTC. They are hers now, and "for now" is read as: accepted as built, and open to change later.
- Q-43, when the test tackle leaves the starting basket, was not one of the seven and stays open.
- Sections 2 to 4 are her direction for 0.12, cooking. Nothing in this entry is built from them. They are logged here so that the whole message is in one place, and the readings, questions and build record for them belong to the cooking work.

### Where this was recorded

`docs/game-design.md` D-148; `docs/task-breakdown.md` Q-36 to Q-42; `docs/development-plan.md`; `AGENTS.md`.

---

# Assistant's notes on Entry 1, added with build 0.12

Everything below is the assistant's, not Kristina's. Entry 1 above is unchanged.

### Readings the assistant made of sections 2 to 4

- "real medieval recipes" is read as recipes taken from a surviving medieval cookbook, each named by its title there. The Forme of Cury (about 1390) was used. It is a court cookbook and later than the game's period; it was read in summary, and the wording was not checked line by line.
- "use those to determine what ingredients to include" is read as: an ingredient is added when a chosen recipe needs it. Nine were added. What the cookbook names and the game does not yet hold is listed as candidates.
- The game's version of a recipe may leave out part of the real one (broth, saffron, the spice mixes). What is left out is listed for each recipe.
- "what real world animals to include" is read as both the farm's animals and the wild ones. Geese were added to the farm, and hare, partridge and pheasant to the wilds. The wild animals already in the game that no recipe names were left as they are.
- "Same for fish" is read as: the fish in the river are the river fish the recipes cook. The small, medium and large fish she accepted in section 1 became roach, tench and pike, with the eel as a second large fish. The outlines still show only the size.
- "all in game recipes to be visible in their respective books" is read as: the cookbook shows every cooking recipe and the family recipe book shows every potion recipe, brewed or not.
- "add a kitchen to the house" is read as a fourth room of the cottage.
- "accessible to me currently when starting a new game" is read as: a new game has the kitchen and the tools it needs. A game already under way is also given the tools it lacks.
- "in the final version, you'd progressively upgrade the house & need to save up a bit" is planned and not built.

### What the assistant added without her asking

- Five of every ingredient the cookbook needs in a new game, so that each recipe can be cooked on the first day. It is a testing asset like the 20 herbs, to be removed when she says.

### Open questions

`docs/task-breakdown.md` Q-44 to Q-52.

### What was built from it (0.12)

`docs/game-design.md` section 31.

### Where this was recorded

`docs/game-design.md` D-149 to D-152 and section 31; `docs/historical-reference.md` section 14; `docs/items-and-economy.md` section 7; `docs/task-breakdown.md` Q-44 to Q-52, T-112, T-113; `docs/development-plan.md`; `AGENTS.md`.
