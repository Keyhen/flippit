# Flippit

Working title for the 2008 game. Open index.html directly or use Play now in the sibling keyhen.github.io checkout. Two people share one screen. Red moves first. Reloading starts over. No build, network or installation required.

## Where to edit

| Change | File |
| --- | --- |
| Goal, starting player or face | config/rules.js |
| Move legality, impact, victory | engine/game.js |
| Title, controls, rulebook | locales/en.js |
| Board and tile appearance | styles/theme.css, layout.css, pieces.css |
| Future replaceable art | assets/README.md |
| Animation timing and sound | config/presentation.js, ui/effects.js |
| Menus, input and rendering | ui/interactions.js |
| Playtest decisions | docs/rules.md |
| Local catalog entry | ../keyhen.github.io/games.js |

Open tests.html or run `node tests/run.cjs` for the same independent rules tests. The initial position and winning thresholds in those tests describe this playtest version.

For a future CPU, enumerate Game.moves(state, index) for each square and evaluate Game.play(state, action).next. No DOM, audio or mutation of earlier positions is needed.
