# Decode Ways String Counter

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Count ways to decode numeric string where `'1'->A .. '26'->Z`. Implement `numDecodings(s)` and export `{ numDecodings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/decode-ways-string-counter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs decode-ways-string-counter starter` from the repository root.
4. Review the [sample solution](../solution/decode-ways-string-counter.cjs) and compare approaches.

## Solution explained

**English:** Count valid one-digit and two-digit decodings using two rolling DP states.

## Example

```js
numDecodings('226');
```

Expected output:

```text
3
```

## Full sample solution

```js
function numDecodings(s) {
  if (!s || s[0] === '0') return 0;
  let p2 = 1,
    p1 = 1;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== '0') cur += p1;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += p2;
    p2 = p1;
    p1 = cur;
  }
  return p1;
}

module.exports = { numDecodings };
```

## Fixture contract

- **Standard example case**

  ```js
  return numDecodings('226');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return numDecodings('06');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return numDecodings('12');
  ```

  Expected: `2`

**Hinglish:** Current nonzero digit previous ways add, 10..26 pair valid toh two-back ways add. Zero alone invalid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
