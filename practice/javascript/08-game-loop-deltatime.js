// Lesson 08: Game Loop & Delta Time — Universal Real-Time Game Dev
// Goal: 60 FPS and 120 FPS devices-la player ore distance move aaguradhaa nu `dt` vachu prove pannu!

const SPEED = 180; // 180 pixels per second

const runner60 = { x: 0 };
const runner120 = { x: 0 };

// TODO 1: `update(entity, dt)` nu oru function create pannu.
// Adhukulla `entity.x += SPEED * dt` pannu.
function update(entity, dt) {
    entity.x += SPEED * dt;  // entity.x = entiy.x + SPEED * dt

}

// TODO 2: 60 FPS simulation (1 second = 60 frames, ovvoru frame-kum `dt = 1 / 60`):
// Oru `for` loop (`let i = 0; i < 60; i++`) pottu `update(runner60, 1 / 60)` call pannu.

for (let i = 0; i < 60; i++) {
    update(runner60, 1 / 60)
}

// TODO 3: 120 FPS simulation (1 second = 120 frames, ovvoru frame-kum `dt = 1 / 120`):
// Oru `for` loop (`let i = 0; i < 120; i++`) pottu `update(runner120, 1 / 120)` call pannu.
for (let i = 0; i < 120; i++) {
    update(runner120, 1 / 120)
}

// TODO 4: `Math.round(runner60.x)` and `Math.round(runner120.x)`-a `console.log` panni
// renduமே 1 second-la exact-aa `180` reach aagudhaa nu check pannu!
console.log('runner60.x ', Math.round(runner60.x))
console.log('runner120.x ', Math.round(runner120.x))