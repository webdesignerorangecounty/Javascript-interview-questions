# Flatten Deeply Nested Array

**Level:** Beginner · **Topics:** Arrays, Recursion

## Task

Write `flattenArray(arr, depth = Infinity)` that flattens nested arrays up to `depth` levels deep without calling `.flat()`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use `Array.prototype.flat`
- Support custom `depth` including 0 and Infinity

## Start

1. Open [starter code](../starter/flatten-deeply-nested-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flatten-deeply-nested-array starter` from the repository root.
4. Review the [sample solution](../solution/flatten-deeply-nested-array.cjs) and compare approaches.

## Solution explained

**English:** Recursively expand nested arrays until the requested depth is exhausted; preserve other elements.

## Example

```js
flattenArray([1, [2, [3, 4]], 5]);
```

Expected output:

```text
[1, 2, 3, 4, 5]
```

```js
flattenArray([1, [2, [3]]], 1);
```

Expected output:

```text
[1, 2, [3]]
```

## Full sample solution

```js
function flattenArray(arr, depth = Infinity) {
  if (!Array.isArray(arr) || depth <= 0)
    return Array.isArray(arr) ? arr.slice() : [arr];
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

module.exports = { flattenArray };
```

## Fixture contract

- **Deeply flattens arbitrary nesting**

  ```js
  return flattenArray([1, [2, [3, [4]], 5]]);
  ```

  Expected: `[1,2,3,4,5]`

- **Respects finite depth=1**

  ```js
  return flattenArray([1, [2, [3]]], 1);
  ```

  Expected: `[1,2,[3]]`

- **Handles empty and zero depth**

  ```js
  return flattenArray([1, [2]], 0);
  ```

  Expected: `[1,[2]]`

**Hinglish:** Array item nested ho toh depth decrement karke recursively flatten karo; depth zero par remaining nesting preserve.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
