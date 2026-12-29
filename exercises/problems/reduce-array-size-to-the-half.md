# Reduce Array Size to The Half

**Level:** Intermediate · **Topics:** Greedy, Hashing

## Task

Pick minimum distinct numbers whose removal leaves `<= n/2` elements. Implement `minSetSize(arr)` and export `{ minSetSize }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reduce-array-size-to-the-half.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reduce-array-size-to-the-half starter` from the repository root.
4. Review the [sample solution](../solution/reduce-array-size-to-the-half.cjs) and compare approaches.

## Solution explained

**English:** Count frequencies, choose values by descending frequency until at least half of array positions removed.

## Example

```js
[minSetSize([3, 3, 3, 3, 5, 5, 5, 2, 2, 7]), minSetSize([7, 7, 7, 7, 7, 7])];
```

Expected output:

```text
[2,1]
```

## Full sample solution

```js
function minSetSize(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  const freqs = [...m.values()].sort((a, b) => b - a);
  let removed = 0,
    cnt = 0;
  for (const f of freqs) {
    removed += f;
    cnt++;
    if (removed >= arr.length / 2) return cnt;
  }
  return cnt;
}

module.exports = { minSetSize };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    minSetSize([3, 3, 3, 3, 5, 5, 5, 2, 2, 7]),
    minSetSize([7, 7, 7, 7, 7, 7]),
  ];
  ```

  Expected: `[2,1]`

- **Alternate test case**

  ```js
  return minSetSize([1, 2]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return minSetSize([1, 9, 2, 8]);
  ```

  Expected: `2`

**Hinglish:** Highest frequencies ke numbers pehle remove karo, taaki fewer distinct values se half array remove ho. Cumulative removed threshold track.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
