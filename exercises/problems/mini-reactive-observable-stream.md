# Mini Reactive Observable Stream

**Level:** Advanced · **Topics:** Design Patterns, Functions

## Task

Implement `fromArray(arr)` and export `{ fromArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/mini-reactive-observable-stream.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs mini-reactive-observable-stream starter` from the repository root.
4. Review the [sample solution](../solution/mini-reactive-observable-stream.cjs) and compare approaches.

## Solution explained

**English:** Construct chainable map/filter wrappers over arrays; subscribe iterates final values.

## Example

```js
const out = [];
fromArray([1, 2, 3, 4])
  .filter((x) => x % 2 === 0)
  .map((x) => x * 10)
  .subscribe((v) => out.push(v));
return out;
```

Expected output:

```text
[20,40]
```

## Full sample solution

```js
function fromArray(arr) {
  return {
    map(fn) {
      return fromArray(arr.map(fn));
    },
    filter(pred) {
      return fromArray(arr.filter(pred));
    },
    subscribe(cb) {
      arr.forEach(cb);
    },
  };
}

module.exports = { fromArray };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const out = [];
  fromArray([1, 2, 3, 4])
    .filter((x) => x % 2 === 0)
    .map((x) => x * 10)
    .subscribe((v) => out.push(v));
  return out;
  ```

  Expected: `[20,40]`

- **Handles alternate/edge case**

  ```js
  const out = [];
  fromArray([]).subscribe((v) => out.push(v));
  return out;
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  let s = 0;
  fromArray([5, 5]).subscribe((x) => (s += x));
  return s;
  ```

  Expected: `10`

**Hinglish:** map/filter transformed array se new wrapper return; subscribe final values callback ko deliver. Simplified eager Observable, async stream nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
