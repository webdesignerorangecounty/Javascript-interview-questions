# Implement Bounded Call History Ring

**Level:** Beginner · **Topics:** Arrays, Design

## Task

Keep at most latest `cap` entries via `log(item)` and `recent()`. Implement `createHistory(cap)` and export `{ createHistory }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/implement-bounded-call-history-ring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-bounded-call-history-ring starter` from the repository root.
4. Review the [sample solution](../solution/implement-bounded-call-history-ring.cjs) and compare approaches.

## Solution explained

**English:** Append call records and drop oldest when capacity exceeded; return a copy of recent history.

## Example

```js
const h = createHistory(2);
h.log('a');
h.log('b');
h.log('c');
return h.recent();
```

Expected output:

```text
["b","c"]
```

## Full sample solution

```js
function createHistory(cap) {
  const arr = [];
  return {
    log(x) {
      arr.push(x);
      if (arr.length > cap) arr.shift();
    },
    recent: () => [...arr],
  };
}

module.exports = { createHistory };
```

## Fixture contract

- **Handles standard input**

  ```js
  const h = createHistory(2);
  h.log('a');
  h.log('b');
  h.log('c');
  return h.recent();
  ```

  Expected: `["b","c"]`

- **Handles alternate/edge case**

  ```js
  return createHistory(3).recent();
  ```

  Expected: `[]`

- **Handles boundary case**

  ```js
  const h = createHistory(1);
  h.log(5);
  return h.recent();
  ```

  Expected: `[5]`

**Hinglish:** Bounded history array mein log add, length>cap toh shift. recent() copy, older records discarded.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
