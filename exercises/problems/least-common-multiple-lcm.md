# Least Common Multiple (LCM)

**Level:** Beginner · **Topics:** Math

## Task

Implement `lcm(a, b)` and export `{ lcm }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/least-common-multiple-lcm.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs least-common-multiple-lcm starter` from the repository root.
4. Review the [sample solution](../solution/least-common-multiple-lcm.cjs) and compare approaches.

## Solution explained

**English:** Use absolute product divided by greatest common divisor, respecting zero input.

## Example

```js
lcm(4, 6);
```

Expected output:

```text
12
```

## Full sample solution

```js
function lcm(a, b) {
  if (!a || !b) return 0;
  let x = Math.abs(a),
    y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return Math.abs(a * b) / x;
}

module.exports = { lcm };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return lcm(4, 6);
  ```

  Expected: `12`

- **Handles alternate/edge case**

  ```js
  return lcm(0, 5);
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return lcm(7, 3);
  ```

  Expected: `21`

**Hinglish:** LCM smallest shared multiple hai; gcd se divide product ya equivalent formula. A/B zero ho toh LCM zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
