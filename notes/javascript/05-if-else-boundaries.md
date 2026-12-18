# If-Else & Boundaries

## Goal
- Any game-la (platformer, endless runner, racing, story RPG) `if / else if / else`, strict comparisons (`===`), logical operators (`&&`, `||`), and boundary clamping use panni player screen-a vittu veliya pogaama & stats limit-a thaandaama control panna kathukkuradhu.

## Key Concepts
- **Boundary Clamping**: Player move aagum bodhu `x < 0` na `x = 0` nu stop pannanum; `x > MAX_X` na `x = MAX_X` nu stop pannanum.
- **Strict Equality (`===` vs `==`)**: Eppovum `===` and `!==` use pannu — type conversion bugs varadhu.
- **Logical Operators (`&&`, `||`, `!`)**: Multiple conditions check panna (`if (hp > 0 && stamina >= 20)` — renduமே true na thaan action nadakkum).

## Mini Example
```js
const MAX_X = 300;
const hero = { x: 290, stamina: 30, isStunned: false };

function moveRight(player, step) {
  if (player.stamina >= 10 && !player.isStunned) {
    player.x += step;
    if (player.x > MAX_X) {
      player.x = MAX_X; // Right wall-la stop!
    }
  }
}

moveRight(hero, 25);
console.log(hero.x); // 300 (315 aagaadhu!)
```

## Practice Link
- Practice file: `practice/javascript/05-if-else-boundaries.js`
