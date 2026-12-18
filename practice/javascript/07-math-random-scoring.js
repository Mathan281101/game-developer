// Lesson 07: Math.random & Scoring — Endless Arcade / RPG Loot
// Goal: Random spawn/loot + Math.floor + Math.max high-score logic practice pannu.

const lootTable = ["Copper Coin", "Silver Shield", "Golden Crown"];
let highScore = 100;

// TODO 1: `getRandomLoot()` nu oru function create pannu.
// Adhukulla `Math.floor(Math.random() * lootTable.length)` use panni oru random index eduthu,
// `lootTable[randomIndex]`-a `return` pannu.

function getRandomLoot() {
    let randomIdx = Math.floor(Math.random() * lootTable.length)
    return lootTable[randomIdx]
}

// TODO 2: `getRandomDamage(min, max)` nu oru function create pannu.
// Formula: `Math.floor(Math.random() * (max - min + 1)) + min`
// Idha use panni `min` to `max` (inclusive) kulla oru random integer damage `return` pannu.

function getRandomDamage(min, max) {
    let maxDamage = Math.floor(Math.random() * (max - min + 1)) + min
    return maxDamage
}

// TODO 3: `updateHighScore(currentScore)` nu oru function create pannu.
// `Math.max(highScore, currentScore)` use panni `highScore`-a update panni, `highScore`-a `return` pannu.

function updateHighScore(currentScore) {
    highScore = Math.max(highScore, currentScore)
    return highScore
}

// TODO 4: Test calls + `console.log` panni `node`-la 2-3 times run panni paaru:
// - `console.log("Loot:", getRandomLoot())`
// - `console.log("Crit Damage (10-25):", getRandomDamage(10, 25))`
// - `console.log("High Score (80):", updateHighScore(80))`   -> should stay 100
// - `console.log("High Score (240):", updateHighScore(240))` -> should become 240

console.log("Loot:", getRandomLoot())
console.log("Crit Damage (10-25):", getRandomDamage(10, 25))
console.log("High Score (80):", updateHighScore(80))
console.log("High Score (240):", updateHighScore(240))
