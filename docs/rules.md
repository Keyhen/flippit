# Playtest rules

Reconstructed from memory, pending comparison with the original 2008 rules. See locales/en.js for the single-page player rulebook. Red starts at the bottom. Arrivals are permanent, so the score is the number of protected skinny pieces physically on the far row.

Resolve a capture before leap impact. Check the three arrivals, then elimination, then whether the next player is blocked. A blocked player loses even if their only pieces are safe. A leap is one turn.

## Rules under review

- Set and Flip controls: empty skinny-piece targets are split diagonally. Flip (upper left) changes shade; Set (lower right) keeps it. During playtests, check whether both players understand the labels and icons without prompting, and note accidental taps near the diagonal on small screens. Captures remain single-action moves.
- Chained leaps: not implemented. Consider whether each landing would flip its neighbors before determining additional legal leaps.
- No-move loss: active, but its effect on starting-side advantage is unknown. Play paired games with the same players swapping colors. Record winner, starting side and ending reason separately before changing the rule.

## Experimental rules

None implemented. Reserve config/rules.js experiments for playable, tested switches, not proposals.
