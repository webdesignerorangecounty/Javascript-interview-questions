# Array Intersection (Unique)

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Find unique elements shared by two arrays. Implement `intersection(a, b)` and export `{ intersection }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/array-intersection-unique.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs array-intersection-unique starter` from the repository root.
4. Review the [sample solution](../solution/array-intersection-unique.cjs) and compare approaches.

## Solution explained

**English:** Build membership Set for second array, then emit each common first-array item once.

## Example

```js
intersection([1, 2, 2, 3], [2, 3, 4]);
```

Expected output:

```text
[2,3]
```

## Full sample solution

```js
function intersection(a, b) {
  const setB = new Set(b);
  const out = [];
  const seen = new Set();
  for (const x of a)
    if (setB.has(x) && !seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
  return out;
}

module.exports = { intersection };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return intersection([1, 2, 2, 3], [2, 3, 4]);
  ```

  Expected: `[2,3]`

- **Handles alternate/edge case**

  ```js
  return intersection([1], [2]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return intersection([], [1]);
  ```

  Expected: `[]`

**Hinglish:** Second array Set se membership check karo. Seen Set duplicate common values skip karta hai, first-array order preserve.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
