# Repeat Callback N Times

**Level:** Beginner · **Topics:** Higher Order Functions

## Task

Implement `times(n, fn)` and export `{ times }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/repeat-callback-n-times.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs repeat-callback-n-times starter` from the repository root.
4. Review the [sample solution](../solution/repeat-callback-n-times.cjs) and compare approaches.

## Solution explained

**English:** Invoke a callback n times with successive indices and collect its return values.

## Example

```js
times(4, (i) => i * 2);
```

Expected output:

```text
[0,2,4,6]
```

## Full sample solution

```js
function times(n, fn) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(fn(i));
  return out;
}

module.exports = { times };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return times(4, (i) => i * 2);
  ```

  Expected: `[0,2,4,6]`

- **Handles alternate/edge case**

  ```js
  return times(0, (i) => i);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return times(2, () => 'x');
  ```

  Expected: `["x","x"]`

**Hinglish:** Loop i=0..n-1 callback(i) call karke results collect. n repeats exactly.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
