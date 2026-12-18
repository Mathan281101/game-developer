# Interview Preparation

Short Q&A notes appended after each completed lesson.

## JavaScript
- **Q: `let` and `const` ku enna difference? Game dev-la eppo edha use pannanum?**
  - **A:** `const` variable-a reassign panna mudiyadhu (fixed settings like `TRACK_WIDTH`, `MAX_STAMINA`). `let` variable-a reassign panna mudiyum (changing state like `cartX`, `stamina`, `score`). Default-aa `const` use panni, value maaranum na mattum `let` maathanum.

- **Q: `null` and `undefined` ku enna difference? `typeof null` enna return pannum?**
  - **A:** `undefined` na variable declare aayiduchu aana value innum assign aagala. `null` na intentional-aa empty value set pannirukkom (e.g., `activeQuest = null`). `typeof null` `"object"` nu return pannum (JS-oda old quirk), adhanaala `value === null` nu direct-aa check pannanum.

- **Q: Block scope-kum Function hoisting-kum enna difference?**
  - **A:** `let` / `const` `{ ... }` block-kulla declare panna adhu andha block-kulla mattum thaan access aagum (veliya `ReferenceError` varum). Aana `function foo() {}` declaration-a file-oda bottom-la eludhi mela irundhe call pannalaam (hoisting).

- **Q: `const` object-oda properties-a eppadi update panna mudiyudhu?**
  - **A:** `const` variable reference-a thaan lock pannum (i.e. `runner = {}` nu reassign panna mudiyadhu). Aana andha object-kulla irukkura properties (`runner.x += 10`, `runner.score += 50`) mutate pannalaam.

- **Q: Game-la boundary clamping-ku nested `if` eppo use pannanum, `else if` eppo use pannanum?**
  - **A:** Value-a update panna apparam limit thaanducha nu check panna **nested `if`** (`if (hp > 0) { hp += amount; if (hp > MAX_HP) hp = MAX_HP; }`) use pannanum. Rendu mutually exclusive cases (`x < MIN_X` vs `x > MAX_X`) check panna **`if / else if`** use pannanum.

- **Q: `Array.prototype.filter()` original array-a modify pannuma? Game-la edhukku use pannuvom?**
  - **A:** Illa, `filter()` original array-a mutate pannaadhu — condition (`true`) match aagura elements-oda **pudhu array** return pannum (`obstacles = obstacles.filter(...)`). Off-screen obstacles, expired bullets, or defeated enemies-a clean-aa remove panna use pannuvom.

- **Q: `min` to `max` (inclusive) kulla random integer eppadi generate pannuvom? Variable shadowing yen aabathaanadhu?**
  - **A:** `Math.floor(Math.random() * (max - min + 1)) + min`. Function-kulla outer variable-oda adhe name-la `let x = ...` nu declare panna adhukku **shadowing** nu peru — adhe line-la `x`-a read panna TDZ `ReferenceError` varum; outer variable-a update panna `let` illaama `x = ...` podanum.

- **Q: Game loop-la Delta Time (`dt`) yen use pannanum?**
  - **A:** 60Hz device-la 60 frames/sec, 120Hz device-la 120 frames/sec run aagum. Movement-a `speed * dt` (`dt` = seconds since last frame) nu calculate panna, ella devices-layum game ore speed-la run aagum (frame-rate independent).

## TypeScript
<!-- Q&A entries will be added here -->

## OOPs
<!-- Q&A entries will be added here -->

## 2D Game Dev
<!-- Q&A entries will be added here -->

## 3D / Three.js
<!-- Q&A entries will be added here -->
