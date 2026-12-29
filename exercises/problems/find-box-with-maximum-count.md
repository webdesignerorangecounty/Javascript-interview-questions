# Find Box With Maximum Count

**Level:** Beginner · **Topics:** Hashing, Math

## Task

Ball `i` (`low..high`) goes to box `digitSum(i)`. Return max balls in any box. Implement `countBalls(low, high)` and export `{ countBalls }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-box-with-maximum-count.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-box-with-maximum-count starter` from the repository root.
4. Review the [sample solution](../solution/find-box-with-maximum-count.cjs) and compare approaches.

## Solution explained

**English:** Compute digit sum for each number in inclusive interval, group balls by that sum and track maximum bucket size.

## Example

```js
[countBalls(1, 10), countBalls(5, 15)];
```

Expected output:

```text
[2,2]
```

## Full sample solution

```js
function countBalls(low, high) {
  const m = new Map();
  let best = 0;
  for (let i = low; i <= high; i++) {
    let x = i,
      s = 0;
    while (x) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    const c = (m.get(s) || 0) + 1;
    m.set(s, c);
    best = Math.max(best, c);
  }
  return best;
}

module.exports = { countBalls };
```

## Fixture contract

- **Standard example case**

  ```js
  return [countBalls(1, 10), countBalls(5, 15)];
  ```

  Expected: `[2,2]`

- **Alternate test case**

  ```js
  return countBalls(19, 28);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return countBalls(5, 5);
  ```

  Expected: `1`

**Hinglish:** Low..high each integer digits sum box ID. Frequency per box++ aur highest count track.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
