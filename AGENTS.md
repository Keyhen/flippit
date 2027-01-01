# Flippit contributor guide

- shared/game-header.* comes from ../keyhen.github.io/shared/. Sync there with node shared/sync.cjs flippit. Theme locally in styles/layout.css.

- Keep classic scripts and relative paths working offline from file URLs. No required packages.
- Keep game state and valid moves independent of presentation. Game.play returns a new state and an effect description.
- Update locales/en.js, docs/rules.md and tests/rules.js with gameplay changes. Keep proposed rules distinct from implemented experiments.
- Run node tests/run.cjs. Check the catalog, both diagonal targets, capture, leap, restart and rulebook in a browser for UI changes. Keep the standalone homepage rulebook in ../keyhen.github.io/games.js aligned with locales/en.js.
- Keep the temporary name typographic. Do not publish, push or change remotes without approval.
