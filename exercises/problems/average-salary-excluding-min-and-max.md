# Average Salary Excluding Min and Max

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Compute average excluding lowest and highest unique salary values. Implement `averageSalary(sal)` and export `{ averageSalary }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/average-salary-excluding-min-and-max.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs average-salary-excluding-min-and-max starter` from the repository root.
4. Review the [sample solution](../solution/average-salary-excluding-min-and-max.cjs) and compare approaches.

## Solution explained

**English:** Exclude minimum and maximum salary from sum, then divide by remaining count.

## Example

```js
averageSalary([4000, 3000, 1000, 2000]);
```

Expected output:

```text
2500
```

## Full sample solution

```js
function averageSalary(sal) {
  const min = Math.min(...sal),
    max = Math.max(...sal),
    sum = sal.reduce((a, b) => a + b, 0);
  return (sum - min - max) / (sal.length - 2);
}

module.exports = { averageSalary };
```

## Fixture contract

- **Standard example case**

  ```js
  return averageSalary([4000, 3000, 1000, 2000]);
  ```

  Expected: `2500`

- **Alternate test case**

  ```js
  return averageSalary([1000, 2000, 3000]);
  ```

  Expected: `2000`

- **Edge/boundary case**

  ```js
  return averageSalary([10, 20, 30, 40]);
  ```

  Expected: `25`

**Hinglish:** Total salary sum mein se minimum aur maximum subtract karo, baaki n-2 count se divide. At least 3 salary values required hain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
