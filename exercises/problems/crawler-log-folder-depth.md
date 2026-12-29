# Crawler Log Folder Depth

**Level:** Beginner · **Topics:** Stacks

## Task

Compute minimum steps back to main folder given `../`, `./`, `dir/` ops. Implement `minOperationsFolder(logs)` and export `{ minOperationsFolder }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/crawler-log-folder-depth.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs crawler-log-folder-depth starter` from the repository root.
4. Review the [sample solution](../solution/crawler-log-folder-depth.cjs) and compare approaches.

## Solution explained

**English:** Track folder depth, parent navigation reducing depth but never below root, stay ignored.

## Example

```js
minOperationsFolder(['d1/', 'd2/', '../', 'd21/', './']);
```

Expected output:

```text
2
```

## Full sample solution

```js
function minOperationsFolder(logs) {
  let d = 0;
  for (const l of logs) {
    if (l === '../') d = Math.max(0, d - 1);
    else if (l !== './') d++;
  }
  return d;
}

module.exports = { minOperationsFolder };
```

## Fixture contract

- **Standard example case**

  ```js
  return minOperationsFolder(['d1/', 'd2/', '../', 'd21/', './']);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return minOperationsFolder(['d1/', '../', '../', '../']);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return minOperationsFolder(['a/', 'b/']);
  ```

  Expected: `2`

**Hinglish:** ../ par depth reduce but zero se neeche nahi, ./ same, child par increase. Root tak required operations current depth hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
