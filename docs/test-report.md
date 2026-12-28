# Test report — 0.5.1

- `node --test tests/game.test.cjs`: 78/78 passed. The 73 tests from 0.5 still pass; one was updated because friendship from a fulfilled request now follows potion difficulty. The 5 new tests cover ingredient and potion difficulty, friendship equal to difficulty times quantity for named customers only, harvest all (yields, cost, regrowth, skipping unripe and dead plants), its rejections and stopping when tired, and the map place data.
- Chrome (headless, Playwright) on the standalone HTML opened as a local file: a 0.5 save loaded unchanged; Harvest all gathered three ready plants; fulfilling the calming tea request raised Asher and Fran to 5; the town map drew with no errors, and clicking and keyboard-selecting places changed the detail shown. No page errors.
- Not verified: Safari, and browser storage behaviour on the creator's Mac.
