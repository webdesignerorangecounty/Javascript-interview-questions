# Count Total Keys Across Nested Objects

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `countAllKeys(obj)` and export `{ countAllKeys }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/count-total-keys-across-nested-objects.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-total-keys-across-nested-objects starter` from the repository root.
4. Review the [sample solution](../solution/count-total-keys-across-nested-objects.cjs) and compare approaches.

## Solution explained

**English:** Count keys of plain records recursively; return zero for arrays and primitive values under this contract.

## Example

```js
countAllKeys({ a: 1, b: { c: 2, d: { e: 3 } } });
```

Expected output:

```text
5
```

## Full sample solution

```js
function countAllKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
  let c = 0;
  for (const [k, v] of Object.entries(obj)) c += 1 + countAllKeys(v);
  return c;
}

module.exports = { countAllKeys };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return countAllKeys({ a: 1, b: { c: 2, d: { e: 3 } } });
  ```

  Expected: `5`

- **Handles alternate/edge case**

  ```js
  return countAllKeys({});
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return countAllKeys(null);
  ```

  Expected: `0`

**Hinglish:** Object keys count mein 1 add per entry aur record-valued child recurse. Arrays aur primitives ko skip karta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
