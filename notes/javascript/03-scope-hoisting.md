# Scope & Hoisting

## Goal
- Any game-la (endless loop, story adventure, racing, puzzle) global state, function/block scope, and Temporal Dead Zone (TDZ) bugs varama clean-aa variables manage panna kathukkuradhu.

## Key Concepts
- **Global Scope**: File-oda veliya declare panna variables (`score`, `playerHP`) — ella functions-kum theriyum.
- **Block Scope (`{ ... }`)**: `if`, `for`, or function-kulla `let` / `const` podumbodhu, adhu andha `{ }` block-kulla mattum thaan access panna mudiyum (veliya access panna `ReferenceError`).
- **Hoisting & TDZ**: `let` and `const` declare panna munnadi access panna **ReferenceError** varum (Temporal Dead Zone). Adhanaala eppovum variables-a use panradhukku munnadi top-la declare pannu.
- **Function Declaration Hoisting**: Normal `function startQuest() {}` declarations file-la keela irundhaalum mela call pannalaam.

## Mini Example
```js
let playerHP = 100; // Global scope

function takeTrapDamage() {
  const trapDamage = 25; // Function scope (veliya theriyaadhu)
  playerHP -= trapDamage;
}

takeTrapDamage();
console.log(playerHP);   // 75
// console.log(trapDamage); // ReferenceError!
```

## Practice Link
- Practice file: `practice/javascript/03-scope-hoisting.js`
