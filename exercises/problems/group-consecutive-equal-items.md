# Group Consecutive Equal Items

**Level:** Intermediate · **Topics:** Arrays

## Task

Implement `groupConsecutive(arr)` and export `{ groupConsecutive }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/group-consecutive-equal-items.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs group-consecutive-equal-items starter` from the repository root.
4. Review the [sample solution](../solution/group-consecutive-equal-items.cjs) and compare approaches.

## Solution explained

**English:** Accumulate adjacent equal values into consecutive groups, starting a new bucket when value changes.

## Example

```js
groupConsecutive([1, 1, 2, 2, 2, 1]);
```

Expected output:

```text
[[1,1],[2,2,2],[1]]
```

## Full sample solution

```js
function groupConsecutive(arr) {
  if (!arr.length) return [];
  const out = [[arr[0]]];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) out[out.length - 1].push(arr[i]);
    else out.push([arr[i]]);
  }
  return out;
}

module.exports = { groupConsecutive };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return groupConsecutive([1, 1, 2, 2, 2, 1]);
  ```

  Expected: `[[1,1],[2,2,2],[1]]`

- **Handles alternate/edge case**

  ```js
  return groupConsecutive([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return groupConsecutive(['a']);
  ```

  Expected: `[["a"]]`

**Hinglish:** Current group ke last value se compare, equal toh same group; different toh new group. Global grouping nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
