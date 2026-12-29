# PubSub With Unsubscribe Function

**Level:** Beginner · **Topics:** Design Patterns

## Task

Implement `createPubSub()` and export `{ createPubSub }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/pubsub-with-unsubscribe-function.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs pubsub-with-unsubscribe-function starter` from the repository root.
4. Review the [sample solution](../solution/pubsub-with-unsubscribe-function.cjs) and compare approaches.

## Solution explained

**English:** Maintain listener sets per event and return a closure removing the subscriber.

## Example

```js
const ps = createPubSub();
const out = [];
const unsub = ps.sub('a', (x) => out.push(x));
ps.pub('a', 1);
unsub();
ps.pub('a', 2);
return out;
```

Expected output:

```text
[1]
```

## Full sample solution

```js
function createPubSub() {
  const map = {};
  return {
    sub(ev, fn) {
      (map[ev] ||= new Set()).add(fn);
      return () => map[ev].delete(fn);
    },
    pub(ev, v) {
      (map[ev] || []).forEach((fn) => fn(v));
    },
  };
}

module.exports = { createPubSub };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const ps = createPubSub();
  const out = [];
  const unsub = ps.sub('a', (x) => out.push(x));
  ps.pub('a', 1);
  unsub();
  ps.pub('a', 2);
  return out;
  ```

  Expected: `[1]`

- **Handles alternate/edge case**

  ```js
  const ps = createPubSub();
  ps.pub('missing', 1);
  return true;
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  const ps = createPubSub();
  let sum = 0;
  ps.sub('n', (x) => (sum += x));
  ps.sub('n', (x) => (sum += x * 2));
  ps.pub('n', 3);
  return sum;
  ```

  Expected: `9`

**Hinglish:** Subscription Set mein callback add; returned unsubscribe callback delete karta hai. Publish registered listeners ko notification.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
