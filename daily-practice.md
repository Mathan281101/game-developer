# Daily Practice Log

| Date | Topic | Practice File | Mistakes Fixed | Confidence 1-5 | Next Step |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | Variables (`let`, `const`) | `practice/javascript/01-variables.js` | Semicolon consistency; reuse `MAX_STAMINA` instead of repeating `100` | 5 | `02-data-types.md` |
| 2026-12-18 | Data Types (`typeof`, `null` vs `undefined`) | `practice/javascript/02-data-types.js` | Prefer `let x;` over `= undefined`; check `x === null` instead of `typeof` | 5 | `03-scope-hoisting.md` |
| 2026-12-18 | Scope & Hoisting (Global vs Block, Function Hoisting) | `practice/javascript/03-scope-hoisting.js` | Comment out out-of-scope access; trace execution order line-by-line | 5 | `04-objects-functions.md` |
| 2026-12-18 | Objects & Functions (`const` object mutation, params, return) | `practice/javascript/04-objects-functions.js` | Clean first attempt; no bugs | 5 | `05-if-else-boundaries.md` |
| 2026-12-18 | If-Else & Boundaries (clamping, nested `if` vs `else if`) | `practice/javascript/05-if-else-boundaries.js` | Nested `if` inside `if` for post-update clamping instead of `else if` | 4 | `06-arrays-loops.md` |
| 2026-12-18 | Arrays & Loops (`push`, `for...of`, `filter`) | `practice/javascript/06-arrays-loops.js` | Arrow function param syntax `(obs) => obs.y <= 600` & reassigning `filter()` result | 4 | `07-math-random-scoring.md` |
| 2026-12-18 | `Math.random` & Scoring (`Math.floor`, `Math.max`) | `practice/javascript/07-math-random-scoring.js` | Avoid `let` when updating outer `highScore` (prevents shadowing + TDZ crash) | 4 | `08-game-loop-deltatime.md` |
| 2026-12-18 | Game Loop & Delta Time (`dt` 60Hz vs 120Hz) | `practice/javascript/08-game-loop-deltatime.js` | Omit unneeded temp variable/return when mutating `entity.x` directly | 5 | Phase 1: `typescript/01-type-annotations.md` |
