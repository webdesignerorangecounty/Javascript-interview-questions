# Least Common Multiple (LCM)

**Level:** Beginner · **Topics:** Math

## Task

Implement `lcm(a, b)` and export `{ lcm }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
lcm(4, 6);
```
Expected output:

```text
12
```

## Start

1. Open [starter code](../starter/least-common-multiple-lcm.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs least-common-multiple-lcm starter` from the repository root.
4. Review the [sample solution](../solution/least-common-multiple-lcm.cjs) and compare approaches.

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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
