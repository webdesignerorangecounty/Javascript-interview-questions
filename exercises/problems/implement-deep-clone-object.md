# Implement Deep Clone Object

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Write `deepClone(value)` that recursively clones plain objects, arrays, and Dates while keeping primitives intact.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries
- Plain objects, arrays, Date timestamps, primitives and cycles; ignores symbol/non-enumerable keys, descriptor fidelity and custom Date properties.

## Example

```js
const orig = { a: 1, b: { c: [2, 3] } }; const copy = deepClone(orig); copy.b.c.push(4); return [orig.b.c, copy.b.c];
```
Expected output:

```text
[[2,3],[2,3,4]]
```

## Start

1. Open [starter code](../starter/implement-deep-clone-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-deep-clone-object starter` from the repository root.
4. Review the [sample solution](../solution/implement-deep-clone-object.cjs) and compare approaches.

## Fixture contract

- **Clones nested objects independently**

  ```js
  const orig = { a: 1, b: { c: [2, 3] } }; const copy = deepClone(orig); copy.b.c.push(4); return [orig.b.c, copy.b.c];
  ```

  Expected: `[[2,3],[2,3,4]]`

- **Handles primitives and null**

  ```js
  return [deepClone(null), deepClone(12), deepClone("hi")];
  ```

  Expected: `[null,12,"hi"]`

- **Clones Date objects**

  ```js
  const d = new Date(1700000000000); const c = deepClone({ d }); c.d.setFullYear(2030); return [d.getFullYear() !== c.d.getFullYear()];
  ```

  Expected: `[true]`

- **Additional boundary regression**

  ```js
  const shared={a:1}; const original={x:shared,y:shared}; original.self=original; const copy=deepClone(original); return [copy!==original,copy.x===copy.y,copy.x!==shared,copy.self===copy];
  ```

  Expected: `[true,true,true,true]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
