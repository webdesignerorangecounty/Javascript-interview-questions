# Implement Promise.all Practice implementation of

**Level:** Intermediate · **Topics:** Promises, Async/Await

## Task

Implement `myPromiseAll(promises)` that accepts an iterable of promises or plain values, resolves with an array in the **exact input order**, and rejects immediately if any promise rejects.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Preserve output index order regardless of resolution timing

## Start

1. Open [starter code](../starter/implement-promise-all-practice-implementation-of.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-promise-all-practice-implementation-of starter` from the repository root.
4. Review the [sample solution](../solution/implement-promise-all-practice-implementation-of.cjs) and compare approaches.

## Solution explained

**English:** Resolve each input, write its result at original index, count completions, and reject on failure.

## Example

```js
await myPromiseAll([Promise.resolve(1), 2, Promise.resolve(3)]);
```

Expected output:

```text
[1, 2, 3]
```

## Full sample solution

```js
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          results[index] = val;
          completed += 1;
          if (completed === items.length) resolve(results);
        })
        .catch(reject);
    });
  });
}

module.exports = { myPromiseAll };
```

## Fixture contract

- **Resolves in input order even when delayed**

  ```js
  const p1 = new Promise((r) => setTimeout(() => r('slow'), 25));
  const p2 = Promise.resolve('fast');
  return await myPromiseAll([p1, 42, p2]);
  ```

  Expected: `["slow",42,"fast"]`

- **Resolves empty array immediately**

  ```js
  return await myPromiseAll([]);
  ```

  Expected: `[]`

- **Rejects immediately on first failure**

  ```js
  try {
    await myPromiseAll([Promise.resolve(1), Promise.reject('boom')]);
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"boom"`

**Hinglish:** Completion order alag ho sakti hai; index ke hisab se result rakho. Sab resolve par array return, ek reject par overall reject.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
