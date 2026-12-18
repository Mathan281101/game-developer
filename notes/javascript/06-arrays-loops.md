# Arrays & Loops

## Goal
- Story RPG inventory, quest lists, endless runner obstacles, and arcade enemy waves-a **Arrays** and **Loops** (`push`, `for...of`, `filter`) use panni manage panna kathukkuradhu.

## Key Concepts
- **Array (`[ ... ]`)**: Multiple items-a ore list-la store pannradhu (`const inventory = ["Map", "Torch"]`, `const enemies = [...]`).
- **`.push(item)`**: List-oda kadaisila pudhu item/enemy add pannradhu.
- **`for (const item of list)`**: List-la irukkura ovvoru item-ayum one-by-one loop panni read/update pannradhu.
- **`.filter(...)`**: Condition match aagura items-a mattum vachittu, off-screen obstacles or defeated enemies-a clean-aa remove pannradhu.

## Mini Example
```js
const enemies = [
  { name: "Slime", hp: 10 },
  { name: "Goblin", hp: 0 },
];

for (const enemy of enemies) {
  console.log(enemy.name, enemy.hp);
}

// Uyiroda irukkura enemies-a mattum keep pannu:
const aliveEnemies = enemies.filter((e) => e.hp > 0);
console.log(aliveEnemies); // [{ name: "Slime", hp: 10 }]
```

## Practice Link
- Practice file: `practice/javascript/06-arrays-loops.js`
