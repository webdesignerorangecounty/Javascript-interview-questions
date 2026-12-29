# In-Memory Batch Buffer With Flush

**Level:** Intermediate · **Topics:** Closures, Arrays

## Task

Implement `createBatcher(size)` and export `{ createBatcher }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/in-memory-batch-buffer-with-flush.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs in-memory-batch-buffer-with-flush starter` from the repository root.
4. Review the [sample solution](../solution/in-memory-batch-buffer-with-flush.cjs) and compare approaches.

## Solution explained

**English:** Buffer incoming items, emit a saved batch on reaching capacity, and flush any remainder.

## Example

```js
const b = createBatcher(2);
b.push(1);
b.push(2);
b.push(3);
return b.flush();
```

Expected output:

```text
[[1,2],[3]]
```

## Full sample solution

```js
function createBatcher(size) {
  let buf = [],
    flushed = [];
  return {
    push(x) {
      buf.push(x);
      if (buf.length >= size) {
        flushed.push(buf);
        buf = [];
      }
    },
    flush() {
      if (buf.length) {
        flushed.push(buf);
        buf = [];
      }
      return flushed;
    },
  };
}

module.exports = { createBatcher };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const b = createBatcher(2);
  b.push(1);
  b.push(2);
  b.push(3);
  return b.flush();
  ```

  Expected: `[[1,2],[3]]`

- **Handles alternate/edge case**

  ```js
  const b = createBatcher(3);
  return b.flush();
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  const b = createBatcher(2);
  b.push(9);
  b.push(8);
  return b.flush();
  ```

  Expected: `[[9,8]]`

**Hinglish:** Push buffer mein add; size limit par flushed list mein chunk save aur reset. flush leftover partial batch bhi collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
