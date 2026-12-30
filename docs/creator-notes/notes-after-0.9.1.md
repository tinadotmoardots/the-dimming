# Creator notes after 0.9.1

These are Kristina's notes given after build 0.9.1, for the patch that follows it (0.10). The index and the full instruction are in [README.md](README.md).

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

# Entry 1: 2026-12-30, 03:03 UTC

Kristina wrote this in the project chat, as her reply to the assistant's question about the next milestone. It became the first message of the project thread "Build the item record 0.10". Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. The next milestone and how to fill it

Assistant's question, as it was put to her in the project chat at 03:00 UTC: "The next step is milestone 0.10, the item record. That gives every item a type, a price, an inventory shape and color, and tags like "dryable" or "food". The planning chart puts it under almost everything that's left. Selling to Dell, guest likes and dislikes, gifts, fishing, cooking and animal drops all need items with prices first. Fishing and flowers come after it in 0.11, then cooking in 0.12. Should I start 0.10?"

- yes! confirm with me anything you need my decisions on, and use the research (or notes about it if you haven't yet) to decide what to include, how much it should cost, and how it's obtained.

## Assistant's notes

Nothing in this part is Kristina's wording. It records how her words were read and what was put to her.

### Readings the assistant made

- "yes!" is read as approval to build milestone 0.10, the item record, as the question describes it.
- "the research (or notes about it if you haven't yet)" is read as `docs/historical-reference.md`, `docs/items-and-economy.md` and `docs/task-breakdown.md`, with research task R-02 (prices not found on the first pass) done as far as sources could be found.
- "what to include, how much it should cost, and how it's obtained" is read as leaving the item list, the prices and the sources to the builder, with her decisions asked for where a choice changes how the game plays.

### Defaults put to her, 2026-12-30, 03:07 UTC

These six were sent in the thread as defaults the build would use unless she changed one. She had not answered when 0.10 was built, so each is a stand-in and not her decision.

1. Dell pays half an item's listed price. Orders from customers still pay full price and give friendship.
2. Dell's receipt and the coins arrive at the cottage when the player wakes the next day. The receipt can be read at the order box.
3. Dell buys anything the player carries that has a price, including raw herbs, seeds and Dust.
4. Shops sell only food goods for now. Pots, hooks and flower seeds wait for cooking, fishing and flowers. Food can be carried, gifted and sold until cooking arrives.
5. Petra sells salt, flour and peas. The farm sells eggs, milk, butter, cheese, honey, bacon and chicken by season. Ansel's stall sells vegetables by season. Bram sells ale. Dell sells pepper.
6. Storage and the basket carry limit are left out of 0.10 and get their own patch.

### Where this was recorded

What was built from this entry, the prices chosen and the stand-ins are in `docs/game-design.md` section 26 (0.10) and `docs/items-and-economy.md` section 7. Selling to Dell is her note in `notes-after-0.9.md`, Entry 4, section 2.

---

# Entry 2: 2026-12-30, 03:18 UTC

Kristina wrote this in the project chat after the six defaults were put to her and before she had seen the pull request for 0.10. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. What each place sells

- shouldn't the farm sell vegetables too, within season?
- Dell should sell things you can't get in town yet.
- The items sold in each selling location should make sense for the building it is.

### 2. More items, starting with potion ingredients

- Let's just add a bunch of items in preparation for system design and refinement.
- It's fine to buy and sell items without any usage.
- I haven't seen your PR yet, so update it and fold anything else in there from my notes.
- Let's start with the potion ingredients.

### 3. Seeds for alchemy and potions

- For seeds for alchemy and potions: Research the lore of the time period, and medicine.
- Draw from these for what can be grown, what time of year it would grow during, how long it would take to grow, what it would be used for, etc.

## Assistant's notes

Nothing in this part is Kristina's wording. It records how her words were read and what was built from them.

### Readings the assistant made

- Section 1 changes default 5 of Entry 1. The farm now sells the same vegetables as Ansel's stall, in the same seasons. Dell sells only goods that are not grown or made near the town. The bakehouse sells bread, and Ansel, whose line has him handing out a pastry, sells pasties.
- Section 2, "It's fine to buy and sell items without any usage", replaces default 4 of Entry 1. Items may be on sale before anything uses them.
- Section 2, "fold anything else in there from my notes", is read as: everything in this message goes into the same pull request as 0.10. Whether she also meant older notes is not clear, and nothing older was added.
- Section 2, "Let's start with the potion ingredients", is read as the order of work: potion ingredients in this pass, with tools, tackle, flowers, gems and animal parts as later passes.
- Section 3 is read as a request for garden plants taken from medieval herb lore and medicine, each with a growing season, a growing time and a recorded use. Sixteen were added. They are grown, carried, given and sold. They do not brew, dry or grind yet, because which potions they make is hers to design.
- Defaults 1, 2, 3 and 6 of Entry 1 (what Dell pays, where his coins arrive, what he buys, storage as its own patch) were not mentioned and are still stand-ins.

### Where this was recorded

`docs/game-design.md` section 26 and D-128; `docs/items-and-economy.md` section 7; `docs/historical-reference.md` section 12, with the source for each herb's use.

---

# Entry 3: 2026-12-30, 03:28 UTC

Kristina wrote this in the project thread "Build the item record 0.10", as her reply to the assistant's message after 0.10 was merged. Every sentence of the message is below, and each appears once.

## Kristina's words

### 1. The four open defaults and the order of the item passes

Assistant's message, as it was put to her in the thread at 03:28 UTC: "PR 5 is merged, so 0.10 is on main with its release history kept. Four defaults still need your yes or changes: Dell pays half price, his coins arrive at the cottage on waking, he buys anything with a price, and storage with a carry limit gets its own patch. The next pass of items by my reading of your note is tools and tackle, then flowers, gems and animal parts."

- yeah, I agree with all of that.

## Assistant's notes

Nothing in this part is Kristina's wording.

### Readings the assistant made

- "all of that" is read as covering each of the four defaults and the order of the item passes named in the message she replied to. Defaults 1, 2, 3 and 6 of Entry 1 are therefore her decisions from this entry on: Dell pays half the listed price; his coins arrive at the cottage on waking; he buys anything with a price; storage with a carry limit gets its own patch.
- The rounding in what Dell pays (half of the day's lot of each item, rounded up) and reading the receipt at the order box were not in the message she agreed to, and stay stand-ins.
- The tools and tackle pass was built next, as 0.10.1. Which tools, their prices and who sells them are the builder's choices from `docs/items-and-economy.md`.

### Where this was recorded

`docs/game-design.md` D-129 and section 27; `docs/task-breakdown.md` Q-18, Q-19, Q-20 and Q-23.
