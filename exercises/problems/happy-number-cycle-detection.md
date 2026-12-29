# Happy Number Cycle Detection

**Level:** Beginner · **Topics:** Hashing, Math

## Task

Return true if repeatedly summing squared digits eventually reaches `1`. Implement `isHappy(n)` and export `{ isHappy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[isHappy(19), isHappy(2)];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/happy-number-cycle-detection.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs happy-number-cycle-detection starter` from the repository root.
4. Review the [sample solution](../solution/happy-number-cycle-detection.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [isHappy(19), isHappy(2)];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isHappy(1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isHappy(7);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
