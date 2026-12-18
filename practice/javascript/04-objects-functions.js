// Lesson 04: Objects & Functions — Endless Runner / Arcade Game Example
// Goal: Player data-va Object-la vachu, parameters use panni clean functions eludhu.

// TODO 1: `const runner` nu oru object create pannu with these properties:
// name: "Velan", x: 0, y: 0, score: 0, isAlive: true
const runner = {
    name: "Velan",
    x: 0,
    y: 0,
    score: 0,
    isAlive: true
}

// TODO 2: `moveRunner(player, dx, dy)` nu oru function create pannu.
// Adhukulla `player.x += dx` and `player.y += dy` pannu.

function moveRunner(player, dx, dy) {
    player.x += dx
    player.y += dy
}

// TODO 3: `collectCoin(player, coinValue)` nu oru function create pannu.
// Adhukulla `player.score += coinValue` pannu, apparam updated `player.score`-a `return` pannu.

function collectCoin(player, coinValue) {
    player.score += coinValue
    return player.score
}

// TODO 4: `moveRunner(runner, 10, 5)` call pannu.
moveRunner(runner, 10, 5)
// TODO 5: `const newScore = collectCoin(runner, 50)` call panni, `runner` object-ayum `newScore`-ayum `console.log` pannu.
const newScore = collectCoin(runner, 50)
console.log(runner)
console.log(newScore)
