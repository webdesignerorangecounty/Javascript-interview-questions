# Fixed-Size Circular Ring Buffer

**Level:** Intermediate · **Topics:** Queues, Arrays

## Task

Implement `createRingBuffer(cap)` and export `{ createRingBuffer }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/fixed-size-circular-ring-buffer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs fixed-size-circular-ring-buffer starter` from the repository root.
4. Review the [sample solution](../solution/fixed-size-circular-ring-buffer.cjs) and compare approaches.

## Solution explained

**English:** Keep items in arrival order, evict oldest when full, and return copied contents.

## Example

```js
const r = createRingBuffer(3);
r.write(1);
r.write(2);
r.write(3);
r.write(4);
return r.items();
```

Expected output:

```text
[2,3,4]
```

## Full sample solution

```js
function createRingBuffer(cap) {
  const buf = [];
  return {
    write(v) {
      if (buf.length >= cap) buf.shift();
      buf.push(v);
    },
    items: () => [...buf],
  };
}

module.exports = { createRingBuffer };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const r = createRingBuffer(3);
  r.write(1);
  r.write(2);
  r.write(3);
  r.write(4);
  return r.items();
  ```

  Expected: `[2,3,4]`

- **Handles alternate/edge case**

  ```js
  const r = createRingBuffer(2);
  r.write('a');
  return r.items();
  ```

  Expected: `["a"]`

- **Handles minimal/empty case**

  ```js
  return createRingBuffer(2).items();
  ```

  Expected: `[]`

**Hinglish:** Capacity par shift oldest, new item push. items() snapshot copy deta hai; actual circular indices implementation nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
