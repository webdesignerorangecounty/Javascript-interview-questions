# Practice implementation of Object.fromEntries

**Level:** Beginner · **Topics:** Objects

## Task

Implement `myFromEntries(iter)` and export `{ myFromEntries }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-object-fromentries.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-object-fromentries starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-object-fromentries.cjs) and compare approaches.

## Solution explained

**English:** Iterate entry objects and create own enumerable data properties using defineProperty, including special keys.

## Example

```js
myFromEntries(
  new Map([
    ['a', 1],
    ['b', 2],
  ])
);
```

Expected output:

```text
{"a":1,"b":2}
```

## Full sample solution

```js
function myFromEntries(iter) {
  const out = {};
  for (const entry of iter) {
    if (
      entry === null ||
      (typeof entry !== 'object' && typeof entry !== 'function')
    )
      throw new TypeError('Expected an entry object');
    Object.defineProperty(out, entry[0], {
      value: entry[1],
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return out;
}

module.exports = { myFromEntries };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myFromEntries(
    new Map([
      ['a', 1],
      ['b', 2],
    ])
  );
  ```

  Expected: `{"a":1,"b":2}`

- **Handles alternate/edge case**

  ```js
  return myFromEntries([]);
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return myFromEntries([['k', false]]);
  ```

  Expected: `{"k":false}`

- **Additional boundary regression**

  ```js
  const result = myFromEntries([
    ['__proto__', { x: 1 }],
    ['constructor', 2],
  ]);
  return [
    Object.hasOwn(result, '__proto__'),
    Object.getPrototypeOf(result) === Object.prototype,
    result.constructor,
  ];
  ```

  Expected: `[true,true,2]`

**Hinglish:** Pairs se key/value read aur defineProperty se write; '__proto__' setter invoke kiye bina normal own key create.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
