# Recursively Freeze Object Tree

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `deepFreeze(obj)` and export `{ deepFreeze }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/recursively-freeze-object-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs recursively-freeze-object-tree starter` from the repository root.
4. Review the [sample solution](../solution/recursively-freeze-object-tree.cjs) and compare approaches.

## Solution explained

**English:** Recursively freeze each object and nested enumerable child under the acyclic plain-tree contract.

## Example

```js
const o = deepFreeze({ a: { b: 1 } });
return [Object.isFrozen(o), Object.isFrozen(o.a)];
```

Expected output:

```text
[true,true]
```

## Full sample solution

```js
function deepFreeze(obj) {
  if (obj && typeof obj === 'object') {
    Object.freeze(obj);
    for (const v of Object.values(obj)) deepFreeze(v);
  }
  return obj;
}

module.exports = { deepFreeze };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const o = deepFreeze({ a: { b: 1 } });
  return [Object.isFrozen(o), Object.isFrozen(o.a)];
  ```

  Expected: `[true,true]`

- **Handles alternate/edge case**

  ```js
  return deepFreeze(42);
  ```

  Expected: `42`

- **Handles minimal/empty case**

  ```js
  return Object.isFrozen(deepFreeze([1, 2]));
  ```

  Expected: `true`

**Hinglish:** Outer freeze alone shallow hai; children recurse karke freeze karo. Cycles is simplified implementation mein supported nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
