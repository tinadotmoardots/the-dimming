# The Dimming — shared coding instructions

Read `docs/game-design.md` (creator-approved rules vs proposals), `docs/development-plan.md`, and the existing code before making changes. This is a desktop-browser text-first cozy life simulation. The creator uses ChatGPT and Claude; neither assistant's chat history is authoritative.

- Work on one bounded task at a time. Do not invent canon, silently change confirmed rules, or introduce features unrelated to the task.
- Clearly mark provisional content and balancing values. Update the GDD and development plan when a decision is approved or a milestone is implemented.
- Keep simulation independent of DOM and localStorage; `src/game.js` owns legal state transitions and validation. Render state in `src/ui.js`. Use stable IDs and keep content definitions distinct from save state.
- Keep the prototype dependency-free unless the creator approves a change. Do not add a framework or backend merely for convenience.
- Add regression tests for new rules and rejected actions. Run `node --test tests/game.test.cjs` (Node 18+). Verify the actual browser UI when possible. Never claim unrun tests passed.
- Save schema changes require validation, explicit versioning and a migration strategy or documented incompatibility. Do not silently discard progress.
- Keep the project playable after each change. Report changed files, commands to run, assumptions, limitations and test results. Review diffs before committing; never force-push or overwrite the creator's work.

- Keep interface copy concise and functional. Do not add taglines, editorial headings, redundant subtitles, obvious instructions or development notes to the playing screen. Place instructions in the tutorial or contextual help, and build information in documentation or a future settings screen. Preserve existing gameplay narration, dialogue, location descriptions and action feedback unless the creator specifically requests changes to those.

- Keep the journal chronological (newest at the bottom); from 0.5.2 it clears on sleep and holds the current day only. The family recipe book opens as its own page with collapsible Recipes and Ingredients sections, and a known recipe can be brewed from it as well as from the kettle; both go through the same `brew` action. The woodland path has a Forage activity.

- Herbalism 0.3: content lives in `INGREDIENTS`, `PROPERTIES`, `PROCESSES`, `POTIONS` and `INHERITED_RECIPES` in `src/game.js`. All of it is provisional. A brew of two ingredients expresses the one property they share; keep every pair at no more than one shared property (a test enforces this). From 0.6 an ingredient may carry a third, sense property that only a mushroom preparation shares. The UI must show only what `state.recipes` and `state.failures` record, never unrevealed properties.

- Garden 0.2: six beds of four independent spaces, one garden-wide Dust reserve. Do not impose species per bed. Preserve future free placement and greenhouse goals; plant species and numerical balance are provisional.

- Making a living 0.4: content lives in `CUSTOMERS`, `PRICES`, `ORDERS`, `ORDER_ROTATION` and `SHOP` in `src/game.js`. All of it is provisional, including the currency name. Requests arrive from a fixed rotation so the rules stay deterministic. A request stores its own reward, and payment happens only on the `accepted` to `fulfilled` transition. Money must never gate the three daily meals.

- World and community 0.5: content lives in `WEATHERS`, `WEATHER`, `MOON`, `PEOPLE` and `FRIENDSHIP` in `src/game.js`. The four weather kinds and their effects, the 28-day moon, full-moon rare mushrooms and the farm family (Asher, Fran, Mitzie) are the creator's; every number and line of dialogue is provisional. All chance goes through `roll(seed, day, salt)` using the seed stored in the save; never call `Math.random` in `src/game.js`. The UI picks the seed for a new game. Weather is settled on waking, and storm damage is applied on the sleep that ends the storm day. Friendship numbers stay visible while the creator is testing. Do not add shop or people schedules until the creator asks.

- 0.5.1: `potionDifficulty` implements the creator's friendship rule (growth days per ingredient, plus 1 if processed) and should stay derived from `PLANTS` and `PROCESSES`, not hand-entered. Map place names and details live in `PLACES` in `src/game.js`; the drawing is in `renderMap` in `src/ui.js`. From 0.6 the map is the way to travel: `placeRoute` sends each place to one of the four rule locations, and every town building still leads to Town. Keep the volcanic caverns off the map so the Dimming mystery is not spoiled.

- 0.5.2 (creator requests): each villager not talked to loses 1 friendship on sleep, floored at 0 (the floor is a stand-in). Talking is one Town activity that asks which neighbor; do not bring back a People panel. In the garden the seed is chosen first, an empty space plants on click and a ready plant harvests on click. The `chat` activity is retired but its id must stay in `ACTIVITIES` so older saves load.

- 0.6 (creator requests): `PEOPLE` holds every townsperson with a `home` and optional `work` place; keep the rule that every house and shop has someone and every person has a house (a test enforces it). Only Asher, Fran and Mitzie are the creator's; other names are placeholders. Quest text lives in `QUEST_LINES` and `QUEST_NOTES`; quest stages are in `state.quests` and may only move forward. The creature, the deterrent plant, the wilderness, dinner parties, the hearing potion's effect and seed-making are not designed yet; do not invent them, see the roadmap in `docs/development-plan.md`. Harvests never return seeds.
