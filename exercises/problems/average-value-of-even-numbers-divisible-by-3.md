# Average Value of Even Numbers Divisible By 3

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Return `Math.floor` average of numbers divisible by 6 (even and divisible by 3), else 0. Implement `averageEvenDiv3(nums)` and export `{ averageEvenDiv3 }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/average-value-of-even-numbers-divisible-by-3.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs average-value-of-even-numbers-divisible-by-3 starter` from the repository root.
4. Review the [sample solution](../solution/average-value-of-even-numbers-divisible-by-3.cjs) and compare approaches.

## Solution explained

**English:** Filter numbers divisible by both two and three, then compute integer average per contract.

## Example

```js
[averageEvenDiv3([1, 3, 6, 10, 12, 15]), averageEvenDiv3([1, 2, 4, 7, 10])];
```

Expected output:

```text
[9,0]
```

## Full sample solution

```js
function averageEvenDiv3(nums) {
  const f = nums.filter((x) => x % 6 === 0);
  return f.length ? Math.floor(f.reduce((a, b) => a + b, 0) / f.length) : 0;
}

module.exports = { averageEvenDiv3 };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    averageEvenDiv3([1, 3, 6, 10, 12, 15]),
    averageEvenDiv3([1, 2, 4, 7, 10]),
  ];
  ```

  Expected: `[9,0]`

- **Alternate test case**

  ```js
  return averageEvenDiv3([6, 12, 18]);
  ```

  Expected: `12`

- **Edge/boundary case**

  ```js
  return averageEvenDiv3([]);
  ```

  Expected: `0`

**Hinglish:** n%6===0 condition. Count aur sum se floor average; no valid element zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
