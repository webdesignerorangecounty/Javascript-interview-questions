# Diff Changed Keys Between Objects

**Level:** Intermediate · **Topics:** Objects

## Task

Return keys whose values differ between `prev` and `next`. Implement `diffObjects(prev, next)` and export `{ diffObjects }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/diff-changed-keys-between-objects.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs diff-changed-keys-between-objects starter` from the repository root.
4. Review the [sample solution](../solution/diff-changed-keys-between-objects.cjs) and compare approaches.

## Solution explained

**English:** Union both key sets and report the next value for each strict inequality.

## Example

```js
diffObjects({ a: 1, b: 2 }, { a: 1, b: 9, c: 3 });
```

Expected output:

```text
{"b":9,"c":3}
```

## Full sample solution

```js
function diffObjects(prev, next) {
  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);
  const diff = {};
  for (const k of keys) if (prev[k] !== next[k]) diff[k] = next[k];
  return diff;
}

module.exports = { diffObjects };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return diffObjects({ a: 1, b: 2 }, { a: 1, b: 9, c: 3 });
  ```

  Expected: `{"b":9,"c":3}`

- **Handles alternate/edge case**

  ```js
  return diffObjects({ a: 1 }, { a: 1 });
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return diffObjects({}, { x: 1 });
  ```

  Expected: `{"x":1}`

**Hinglish:** Previous aur new object keys combine; differing values ka new value diff mein store, deleted key undefined ho sakta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
