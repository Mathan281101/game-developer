# Variables (`let`, `const`)

## Goal
- Any game-la (endless loop, story adventure, racing, puzzle) eppo `const` use pannanum, eppo `let` use pannanum nu clear-aa purinjikkuradhu.

## Key Concepts
- **`const`** (Constant): Oru thadava value set pannitta, adha **reassign** panna mudiyadhu. Game rules, fixed limits (track width, max stamina) ku use pannuvom.
- **`let`**: Value maarikitte irukkum bodhu use pannuvom (cart position `cartX`, current `speed`, `stamina`, `score`).
- **Rule of thumb**: Default-aa `const` podu; value change aaganum na mattum `let` maathu. `var` avoid pannu.

## Mini Example
```js
const TRACK_WIDTH = 400; // Road width maaraadhu
let cartX = 200;         // Vandi left/right move aagum bodhu maarum

cartX = cartX + 20;      // OK (let)
// TRACK_WIDTH = 500;    // Error! const-a reassign panna mudiyadhu
```

## Practice Link
- Practice file: `practice/javascript/01-variables.js`
