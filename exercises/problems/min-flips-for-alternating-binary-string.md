# Min Flips for Alternating Binary String

**Level:** Beginner · **Topics:** Strings

## Task

Find min flips to make `0`/`1` string alternate (`0101...` or `1010...`). Implement `minOperationsAlt(s)` and export `{ minOperationsAlt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/min-flips-for-alternating-binary-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-flips-for-alternating-binary-string starter` from the repository root.
4. Review the [sample solution](../solution/min-flips-for-alternating-binary-string.cjs) and compare approaches.

## Solution explained

**English:** Compare with alternating 0101 and 1010 patterns and take smaller mismatch count.

## Example

```js
[minOperationsAlt('0100'), minOperationsAlt('10'), minOperationsAlt('1111')];
```

Expected output:

```text
[1,0,2]
```

## Full sample solution

```js
function minOperationsAlt(s) {
  let f0 = 0;
  for (let i = 0; i < s.length; i++) if (Number(s[i]) !== i % 2) f0++;
  return Math.min(f0, s.length - f0);
}

module.exports = { minOperationsAlt };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    minOperationsAlt('0100'),
    minOperationsAlt('10'),
    minOperationsAlt('1111'),
  ];
  ```

  Expected: `[1,0,2]`

- **Alternate test case**

  ```js
  return minOperationsAlt('0');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return minOperationsAlt('00');
  ```

  Expected: `1`

**Hinglish:** Binary string ko 0101 aur 1010 patterns se compare karo. Har mismatch ek flip; dono counts ka minimum answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
