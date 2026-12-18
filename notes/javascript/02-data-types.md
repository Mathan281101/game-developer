# Data Types

## Goal
- Loop games, story games, racing, and general game dev-la ovvoru game state value-kum sariyaana primitive data type (`number`, `string`, `boolean`, `null`, `undefined`) use panna kathukkuradhu.

## Key Concepts
- **`number`**: Speed, position, score, stamina maari ella math values (`12.5`, `200`, `0`).
- **`string`**: Player name, game state text (`"Jallikattu Express"`, `"playing"`).
- **`boolean`**: On/Off switches (`true` / `false`) — boost active-aa, game over-aa.
- **`null`**: Intentionally empty — ippo road-la oru active power-up illa (`activePowerUp = null`).
- **`undefined`**: Variable declare panniyachu, aana innum value assign pannala (`let nextObstacle;`).
- **`typeof`**: Oru variable enna type nu check panna use aagum (`typeof speed`).

## Mini Example
```js
const cartName = "Vellai Kaalai"; // string
let speed = 15.5;                 // number
let isBoosting = false;           // boolean
let activePowerUp = null;         // null (ippo edhuvum illa)
let nextStoneY;                   // undefined

console.log(typeof speed);        // "number"
```

## Practice Link
- Practice file: `practice/javascript/02-data-types.js`
