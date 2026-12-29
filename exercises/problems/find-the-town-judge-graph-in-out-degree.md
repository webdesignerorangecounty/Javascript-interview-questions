# Find the Town Judge (Graph In/Out Degree)

**Level:** Beginner · **Topics:** Graphs

## Task

Judge trusts nobody (`out=0`) and everyone else trusts judge (`in=n-1`). Find label or -1. Implement `findJudge(n, trust)` and export `{ findJudge }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-the-town-judge-graph-in-out-degree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-the-town-judge-graph-in-out-degree starter` from the repository root.
4. Review the [sample solution](../solution/find-the-town-judge-graph-in-out-degree.cjs) and compare approaches.

## Solution explained

**English:** Count incoming and outgoing trust edges; find a person trusted by all others who trusts nobody.

## Example

```js
[
  findJudge(3, [
    [1, 3],
    [2, 3],
  ]),
  findJudge(3, [
    [1, 3],
    [2, 3],
    [3, 1],
  ]),
];
```

Expected output:

```text
[3,-1]
```

## Full sample solution

```js
function findJudge(n, trust) {
  const score = new Array(n + 1).fill(0);
  for (const [a, b] of trust) {
    score[a]--;
    score[b]++;
  }
  for (let i = 1; i <= n; i++) if (score[i] === n - 1) return i;
  return -1;
}

module.exports = { findJudge };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    findJudge(3, [
      [1, 3],
      [2, 3],
    ]),
    findJudge(3, [
      [1, 3],
      [2, 3],
      [3, 1],
    ]),
  ];
  ```

  Expected: `[3,-1]`

- **Alternate test case**

  ```js
  return findJudge(2, [[1, 2]]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findJudge(1, []);
  ```

  Expected: `1`

**Hinglish:** Judge indegree n-1 aur outdegree 0 hona chahiye. Aisa candidate mile toh label, nahi toh -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
