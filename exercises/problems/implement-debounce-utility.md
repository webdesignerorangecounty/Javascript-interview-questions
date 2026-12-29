# Implement Debounce Utility

**Level:** Intermediate · **Topics:** Closures, Timers, Performance

## Task

Write a `debounce(fn, delay)` function that returns a wrapped version of `fn`. Calling it repeatedly resets the timer so `fn` executes only once after `delay` milliseconds of inactivity, preserving `this` context and latest arguments.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not invoke fn before delay elapses
- Preserve latest arguments and `this` binding

## Start

1. Open [starter code](../starter/implement-debounce-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-debounce-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-debounce-utility.cjs) and compare approaches.

## Solution explained

**English:** Reset the timer on every call; capture the last receiver and arguments and invoke after inactivity.

## Example

```js
const d = debounce(fn, 100);
d('a');
d('b');
```

Expected output:

```text
fn called once with ('b') after 100ms
```

## Full sample solution

```js
function debounce(fn, delay = 100) {
  let timerId = null;
  return function (...args) {
    const context = this;
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

module.exports = { debounce };
```

## Fixture contract

- **Collapses rapid calls and keeps latest args**

  ```js
  let calls = [];
  const d = debounce((x) => calls.push(x), 30);
  d(1);
  d(2);
  d(3);
  await new Promise((r) => setTimeout(r, 70));
  return calls;
  ```

  Expected: `[3]`

- **Preserves `this` context when called as a method**

  ```js
  const obj = {
    val: 42,
    hit: 0,
    run: debounce(function (n) {
      this.hit = this.val + n;
    }, 20),
  };
  obj.run(8);
  await new Promise((r) => setTimeout(r, 60));
  return obj.hit;
  ```

  Expected: `50`

- **Allows a second invocation after delay completes**

  ```js
  let count = 0;
  const d = debounce(() => {
    count++;
  }, 20);
  d();
  await new Promise((r) => setTimeout(r, 45));
  d();
  await new Promise((r) => setTimeout(r, 45));
  return count;
  ```

  Expected: `2`

**Hinglish:** Har call purana timer cancel karti hai. Latest args aur this save karke delay ke baad fn call karo, jaise search typing rukne par.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
