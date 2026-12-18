# `Math.random` & Scoring

## Goal
- Any game-la (endless runner spawns, RPG critical hits/loot, puzzle tiles, racing lanes) random numbers generate panna, integer-aa round panna, and high scores / stats calculate panna `Math.random()`, `Math.floor()`, and `Math.max()` use panna kathukkuradhu.

## Key Concepts
- **`Math.random()`**: `0` (inclusive) to `1` (exclusive) kulla oru decimal number tharum (e.g., `0.4271...`).
- **`Math.floor(n)`**: Decimal-a keela round pannum (`4.9` -> `4`).
- **Random Integer (`0` to `max - 1`)**: `Math.floor(Math.random() * 3)` -> `0`, `1`, or `2` (3 lanes / 3 loot options!).
- **`Math.max(a, b)`**: Rendu numbers-la periya value-a tharum — high score update panna super clean (`highScore = Math.max(highScore, currentScore)`).

## Mini Example
```js
const lanes = ["Left", "Center", "Right"];
const randomIndex = Math.floor(Math.random() * lanes.length);
console.log("Spawn in:", lanes[randomIndex]);

let highScore = 120;
const currentScore = 185;
highScore = Math.max(highScore, currentScore); // 185
```

## Practice Link
- Practice file: `practice/javascript/07-math-random-scoring.js`
