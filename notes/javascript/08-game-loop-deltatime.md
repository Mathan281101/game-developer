# Game Loop & Delta Time

## Goal
- Any real-time game-la (endless runner, racing, platformer, 3D) **60Hz** and **120Hz** devices-la ore speed-la game run aaguradhukku **Game Loop** and **Delta Time (`dt`)** use panna kathukkuradhu.

## Key Concepts
- **Game Loop**: Frame by frame-aa `update(dt)` (logic/movement) -> `render()` (draw) nu repeat aagura heart of the game. Browser-la `requestAnimationFrame(gameLoop)` use pannuvom.
- **Delta Time (`dt`)**: Last frame-kum current frame-kum naduvula pona time (in **seconds**).
  - 60 FPS -> `dt ≈ 0.0167` sec (`1 / 60`)
  - 120 FPS -> `dt ≈ 0.0083` sec (`1 / 120`)
- **Frame-Rate Independence**: `player.x += speed * dt` (speed = pixels **per second**). Adhanaala 60Hz and 120Hz renduமே 1 second-la exact-aa adhe distance move aagum!

## Mini Example
```js
const SPEED = 120; // pixels per second
let x = 0;

function update(dt) {
  x += SPEED * dt;
}

// Browser loop pattern:
// let lastTime = 0;
// function gameLoop(timestamp) {
//   const dt = (timestamp - lastTime) / 1000;
//   lastTime = timestamp;
//   update(dt);
//   requestAnimationFrame(gameLoop);
// }
```

## Practice Link
- Practice file: `practice/javascript/08-game-loop-deltatime.js`
