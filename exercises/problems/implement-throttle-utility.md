# Implement Throttle Utility

**Level:** Intermediate · **Topics:** Closures, Timers, Performance

## Task

Implement `throttle(fn, limit)` so `fn` executes immediately on the first call and then ignores subsequent calls until `limit` ms have passed.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Execute leading call immediately
- Ignore intermediate calls inside cooldown window

## Start

1. Open [starter code](../starter/implement-throttle-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-throttle-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-throttle-utility.cjs) and compare approaches.

## Solution explained

**English:** Run the first call, set a throttle flag, and reopen the gate after the interval.

## Example

```js
const t = throttle(fn, 100);
t(1);
t(2);
t(3);
```

Expected output:

```text
fn runs immediately with (1)
```

## Full sample solution

```js
function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

module.exports = { throttle };
```

## Fixture contract

- **Executes leading call immediately and drops bursts**

  ```js
  const res = [];
  const t = throttle((v) => res.push(v), 40);
  t(1);
  t(2);
  t(3);
  await new Promise((r) => setTimeout(r, 20));
  return res;
  ```

  Expected: `[1]`

- **Runs again once limit elapses**

  ```js
  const res = [];
  const t = throttle((v) => res.push(v), 30);
  t('a');
  await new Promise((r) => setTimeout(r, 50));
  t('b');
  return res;
  ```

  Expected: `["a","b"]`

- **Preserves `this` context**

  ```js
  const o = {
    k: 7,
    out: 0,
    fn: throttle(function (m) {
      this.out = this.k * m;
    }, 30),
  };
  o.fn(3);
  return o.out;
  ```

  Expected: `21`

**Hinglish:** Pehli call immediately chalao, flag laga do. Timer khatam hone tak calls ignore karo; ye leading-only throttle hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
