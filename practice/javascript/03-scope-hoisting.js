// Lesson 03: Scope & Hoisting — Story / Action Game Example
// Goal: Global scope vs Block/Function scope and TDZ (Temporal Dead Zone) purinjikko.

// TODO 1: Global scope-la `let playerHP = 100` nu declare pannu.
let playerHP = 100;
// TODO 2: `let isPoisoned = true` nu declare pannu.
let isPoisoned = true;
// TODO 3: Oru `if (isPoisoned)` block ezhudhi, adhukulla `const poisonDamage = 15` create panni,
// `playerHP` la irundhu `poisonDamage`-a minus pannu (`playerHP -= poisonDamage`).
if (isPoisoned) {
    const poisonDamage = 15;
    playerHP -= poisonDamage

    console.log('poisonDamage', poisonDamage);
    console.log('playerHP', playerHP);
}


// TODO 4: `if` block-ku veliya `console.log(playerHP)` pannu.
healPlayer()
// console.log('poisonDamage1', poisonDamage);
console.log('playerHP1', playerHP);
healPlayer()
// TODO 5: `if` block-ku veliya `console.log(poisonDamage)` panna try panni `node` la run panni paaru.
// Enna error varudhu nu observe pannittu, andha line-a comment out panniru!

// TODO 6: File-oda bottom-la `function healPlayer()` nu oru function create panni adhukulla `playerHP += 10` pannu.
// Aana TODO 4 ku munnadiye `healPlayer()` call panni paaru (Function hoisting test!).

function healPlayer() {
    playerHP += 10
    console.log('playerHP2', playerHP)
}