// Lesson 05: If-Else & Boundaries — Platformer / Racing / Action Game
// Goal: Player screen/arena boundaries-a thaandaama clamp pannu, plus conditions check pannu.

const MIN_X = 0;
const MAX_X = 400;
const MAX_HP = 100;

const player = {
  x: 20,
  hp: 80,
  isShielded: false,
};

// TODO 1: `movePlayer(entity, dx)` nu oru function create pannu.
// 1) First `entity.x += dx` pannu.
// 2) If `entity.x < MIN_X`, set `entity.x = MIN_X`.
// 3) Else if `entity.x > MAX_X`, set `entity.x = MAX_X`.
function movePlayer(entity, dx) {
  entity.x += dx
  if (entity.x < MIN_X) {
    entity.x = MIN_X
  } else if (entity.x > MAX_X) {
    entity.x = MAX_X
  }
}

// TODO 2: `heal(entity, amount)` nu oru function create pannu.
// If `entity.hp > 0` (uyiroda irundha mattum):
//   `entity.hp += amount` pannu.
//   Aana `entity.hp > MAX_HP` aana, `entity.hp = MAX_HP` nu cap pannu!

function heal(entity, amount) {
  if (entity.hp > 0) {
    entity.hp += amount;
    if (entity.hp > MAX_HP) {
      entity.hp = MAX_HP;
    }
  }
}
console.log('after heal', player.hp)

// TODO 3: `takeHit(entity, damage)` nu oru function create pannu.
// If `!entity.isShielded && entity.hp > 0`:
//   `entity.hp -= damage` pannu.
//   If `entity.hp < 0`, set `entity.hp = 0`.

function takeHit(entity, damage) {
  if (!entity.isShielded && entity.hp > 0) {
    entity.hp -= damage;
    if (entity.hp < 0) {
      entity.hp = 0;
    }
  }
}

// TODO 4: Test calls + `console.log(player)` panni verify pannu:
// - `movePlayer(player, -50)` -> x should clamp to 0 (not -30!)
// - `movePlayer(player, 500)` -> x should clamp to 400 (not 500!)
// - `heal(player, 50)` -> hp should cap at 100 (not 130!)
// - `takeHit(player, 150)` -> hp should clamp at 0 (not -50!)

console.log('player', player)
movePlayer(player, -50)
movePlayer(player, 500)
heal(player, 50)
takeHit(player, 150)
console.log('final player', player)
