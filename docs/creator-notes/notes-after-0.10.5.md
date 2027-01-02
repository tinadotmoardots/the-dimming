# Creator notes after 0.10.5

These are Kristina's notes given after build 0.10.5, for the patch that follows it (0.11). The index and the full instruction are in [README.md](README.md).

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

# Entry 1: 2027-01-02, 03:27 UTC

Kristina wrote this in the project thread "Build fishing and flowers 0.11", in answer to a question the assistant had put to her there at 03:22 UTC. Every sentence of the message is below, and each appears once.

## The assistant's question

> One question with no default: do you want a rod, hooks and some bait in the starting basket for testing, the way the 20 herbs are?

## Kristina's words

### 1. The starting basket

- yes please, on the starting basket

## Assistant's notes

Everything below is the assistant's, not Kristina's.

### Readings the assistant made

- A new game holds a fishing rod and line, fish hooks, and some bait, as a testing asset like the 20 herbs (`notes-after-0.10.1.md`, Entry 2). It is to be removed when she says.
- "some bait" is built as 10 worms and 5 loaves of bread. Which bait and how much are the assistant's. A small fish, the bait for a large fish, is not in the basket, because one is caught with a worm.
- Her answer covers the starting basket only. The seven stand-ins sent to her in the same message had no answer from her when 0.11 was built, and stay stand-ins (`docs/task-breakdown.md` Q-36 to Q-42).

### The seven stand-ins sent with the question, unanswered

1. The river bank is a new place reached from the market square.
2. The rod is bought from Corin and the hooks from Dell. Hooks are needed and never used up.
3. Bait decides the size: worms, dug in the garden, catch small fish; bread catches medium fish; a small fish on the hook catches a large one.
4. Fish are three items for now (small, medium, large, worth 1, 3 and 8 coins). They can be sold to Dell or brought as a dinner gift, and nothing cooks them yet.
5. Quiet days show no fish, matching Observe the stream. Rising days show one to three outlines, and that is the day's whole catch.
6. The flowers are rose, lily, violet, iris, columbine and marigold. Lavender, peony and primrose wait for a source.
7. Picked flowers can be brought as a dinner gift or sold to Dell. They never wilt, and there is no new gift action outside dinner parties.

### What was built from it (0.11)

- `TEST_TACKLE` in `src/game.js`: one fishing rod and line, one lot of fish hooks, 10 worms, 5 bread in a new game.

### Where this was recorded

`docs/game-design.md` D-147 and section 30; `docs/task-breakdown.md` Q-36 to Q-43, T-111; `docs/development-plan.md`; `AGENTS.md`.
