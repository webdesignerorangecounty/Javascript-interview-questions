# Check Whether Value Is Empty

**Level:** Beginner · **Topics:** Objects, Arrays

## Task

Implement `isEmpty(val)` and export `{ isEmpty }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/check-whether-value-is-empty.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-whether-value-is-empty starter` from the repository root.
4. Review the [sample solution](../solution/check-whether-value-is-empty.cjs) and compare approaches.

## Solution explained

**English:** Use the contract-specific length/size/key count for containers and nullish values as empty.

## Example

```js
[isEmpty(null), isEmpty([]), isEmpty({}), isEmpty(''), isEmpty({ a: 1 })];
```

Expected output:

```text
[true,true,true,true,false]
```

## Full sample solution

```js
function isEmpty(val) {
  if (val == null) return true;
  if (Array.isArray(val) || typeof val === 'string') return val.length === 0;
  if (val instanceof Map || val instanceof Set) return val.size === 0;
  if (typeof val === 'object') return Object.keys(val).length === 0;
  return false;
}

module.exports = { isEmpty };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [isEmpty(null), isEmpty([]), isEmpty({}), isEmpty(''), isEmpty({ a: 1 })];
  ```

  Expected: `[true,true,true,true,false]`

- **Handles alternate/edge case**

  ```js
  return isEmpty(new Set());
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return isEmpty([1]);
  ```

  Expected: `false`

**Hinglish:** Nullish true; array/string length, Map/Set size aur object keys count zero check karo. Numbers/boolean empty nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
