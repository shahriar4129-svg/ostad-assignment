# JavaScript Assignment — Module 8

Eight small JavaScript functions written for the module 8 assignment. Running the single file prints one labelled result for each problem.

Repository: https://github.com/shahriar4129-svg/javascript-assignment-module-8

## What it does

| # | Function | Result |
|---|----------|--------|
| 1 | `findMax(numbers)` | Largest number in the array |
| 2 | `countWords(str)` | Number of words, ignoring extra whitespace |
| 3 | `calculateDifference(first, second)` | `first - second` |
| 4 | `filterEvenNumbers(numbers)` | New array containing only even numbers |
| 5 | `sortArrayDescending(numbers)` | New array sorted from largest to smallest |
| 6 | `isLeapYear(year)` | `true` for a leap year, otherwise `false` |
| 7 | `reverseString(str)` | Reversed string |
| 8 | `sumArray(numbers)` | Sum of all elements |

Each function is followed by a `console.log` call that demonstrates it with sample input.

## Run locally

Requires Node.js (verified with v22.20.0). There is no install step.

```powershell
node index.js
```

Expected output:

```text
1. findMax: 99
2. countWords: 5
3. calculateDifference: 32
4. filterEvenNumbers: [ 2, 4, 6, 8 ]
5. sortArrayDescending: [ 9, 7, 5, 2, 1 ]
6. isLeapYear: true false
7. reverseString: tpircSavaJ
8. sumArray: 15
```

## Project structure

```text
javascript-assignment-module-8/
├── index.js
└── README.md
```

## Implementation notes

- `findMax` uses `Math.max(...numbers)`.
- `countWords` trims first, then splits on one or more whitespace characters; empty or whitespace-only input returns `0`.
- `filterEvenNumbers` uses `filter()` with a modulo check.
- `sortArrayDescending` copies the input with `[...numbers]` before sorting, so the original array is not mutated, and uses a numeric comparator.
- `isLeapYear` applies the Gregorian rule: divisible by 4, except century years unless divisible by 400.
- `reverseString` uses `split("")`, `reverse()`, and `join("")`.
- `sumArray` uses `reduce()` with an initial value of `0`.

## Dependencies and network

No dependencies, no network requests, and no credentials are required.

## Attribution

Personal solution written for the module 8 assignment. Not affiliated with or endorsed by the course provider. No license file is included, so reuse rights are not explicitly granted.
