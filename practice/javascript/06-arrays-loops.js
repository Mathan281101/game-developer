// Lesson 06: Arrays & Loops — Story RPG Inventory + Enemy Wave
// Goal: `push`, `for...of` loop, and `filter` use panni game lists-a manage pannu.

// TODO 1: `const inventory = ["Wooden Sword", "Health Potion"]` nu oru array create pannu.
const inventory = ["Wooden Sword", "Health Potion"]
console.log(inventory)

// TODO 2: `inventory.push("Village Key")` use panni pudhu item add pannu.
inventory.push("Village Key")
console.log(inventory)

// TODO 3: `for (const item of inventory)` loop pottu ovvoru item-ayum `console.log` pannu.
for (const item of inventory) {
    console.log(item)
}

// TODO 4: `let obstacles = [{ id: 1, y: 120 }, { id: 2, y: 650 }, { id: 3, y: 300 }]` nu oru array create pannu.
// (Endless game-la y > 600 na screen-a vittu keezha pochu nu artham!)
let obstacles = [{ id: 1, y: 120 }, { id: 2, y: 650 }, { id: 3, y: 300 }]

// TODO 5: `obstacles.filter(...)` use panni `y <= 600` irukkura obstacles-a mattum `obstacles`-la reassign pannu.
obstacles = obstacles.filter((obs) => obs.y <= 600)
// TODO 6: Updated `obstacles` array-a `console.log` panni verify pannu (`id: 2` remove aayirukkanum!).
console.log(obstacles)