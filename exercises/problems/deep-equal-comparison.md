# Deep Equal Comparison

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Compare two values deeply including arrays and nested objects. Implement `deepEqual(a, b)` and export `{ deepEqual }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Plain objects, arrays (including holes), primitives, Date timestamps and cyclic alias-preserving graphs in one realm. Other objects, symbol keys and non-enumerable properties are out of scope.

## Start

1. Open [starter code](../starter/deep-equal-comparison.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs deep-equal-comparison starter` from the repository root.
4. Review the [sample solution](../solution/deep-equal-comparison.cjs) and compare approaches.

## Solution explained

**English:** Compare types, own keys and recursively paired values; track object pairs for cycles and alias relationships.

## Example

```js
deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 });
```

Expected output:

```text
true
```

## Full sample solution

```js
function deepEqual(a, b) {
  const left = new WeakMap(),
    right = new WeakMap();
  function equal(x, y) {
    if (Object.is(x, y)) return true;
    if (!x || !y || typeof x !== 'object' || typeof y !== 'object') return false;
    if (
      Array.isArray(x) !== Array.isArray(y) ||
      Object.getPrototypeOf(x) !== Object.getPrototypeOf(y)
    )
      return false;
    if (x instanceof Date) return Object.is(x.getTime(), y.getTime());
    if (Array.isArray(x) && x.length !== y.length) return false;
    if (
      !Array.isArray(x) &&
      Object.getPrototypeOf(x) !== Object.prototype &&
      Object.getPrototypeOf(x) !== null
    )
      return false;
    if (left.has(x) || right.has(y)) return left.get(x) === y && right.get(y) === x;
    left.set(x, y);
    right.set(y, x);
    const kx = Object.keys(x),
      ky = Object.keys(y);
    return (
      kx.length === ky.length &&
      kx.every((k) => Object.hasOwn(y, k) && equal(x[k], y[k]))
    );
  }
  return equal(a, b);
}

module.exports = { deepEqual };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 });
  ```

  Expected: `true`

- **Handles alternate/edge case**

  ```js
  return deepEqual({ a: 1, b: 2 }, { a: 1, b: 3 });
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  return deepEqual([1, 2], { 0: 1, 1: 2 });
  ```

  Expected: `false`

- **Array length, sparse arrays and cyclic graph regression**

  ```js
  const a = { v: 1 };
  a.self = a;
  const b = { v: 1 };
  b.self = b;
  return [
    deepEqual([1], [1, ,]),
    deepEqual(a, b),
    deepEqual(new Date(0), new Date(1)),
    deepEqual([,], [undefined]),
  ];
  ```

  Expected: `[false,true,false,false]`

**Hinglish:** Nested objects ki keys/values compare; WeakMaps repeated pair aur cycle match karte hain. Array holes/length aur Date timestamp alag check.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
