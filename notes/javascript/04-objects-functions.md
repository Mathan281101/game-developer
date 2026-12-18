# Objects & Functions

## Goal
- Any game-la (endless runner, story adventure, racing, puzzle) related values-a oru **Object**-la group panni, reusable **Functions** (with parameters & return values) vazhiya update panna kathukkuradhu.

## Key Concepts
- **Object (`{ key: value }`)**: Oru game entity-oda ella properties-um ore idathula vaikkalaam (`player.x`, `player.score`, `player.hp`).
- **`const` Object**: `const player = { x: 0 }` na `player = {}` nu reassign panna mudiyadhu, aana `player.x = 10` nu **property-a update pannalaam**.
- **Functions with Parameters**: Global variables-a touch pannaama, entity-a parameter-aa vaangi update pannradhu clean & reusable (`moveEntity(entity, dx)`).

## Mini Example
```js
const runner = {
  name: "Kavi",
  x: 0,
  coins: 0,
};

function moveRight(entity, distance) {
  entity.x += distance;
}

moveRight(runner, 15);
console.log(runner.x); // 15
```

## Practice Link
- Practice file: `practice/javascript/04-objects-functions.js`
