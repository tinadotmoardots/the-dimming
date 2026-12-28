# Test report — 0.3

- `node --test tests/game.test.cjs`: 42/42 passed. The 28 earlier foundation and garden tests are unchanged and still pass. The 14 new tests cover the property table, drying, grinding, equipment and location checks, inherited recipes, rejected brews, discovery, failed and unintended brews, growth tonic, warming draught, the full seed-to-potion loop, schema 3 migration and invalid herbalism save data.
- Chrome (headless, Playwright) on the standalone HTML opened as a local file: a schema 3 save in browser storage loaded and migrated; drying, grinding, an untried brew, an overnight sleep, both inherited recipes, the recipe book and pouring growth tonic all worked through clicks; a page reload restored the schema 4 save; export and import round-tripped a save. No page errors.
- Not verified: Safari, and browser storage behaviour on the creator's Mac.
