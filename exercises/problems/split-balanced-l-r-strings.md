# Split Balanced L/R Strings

**Level:** Beginner · **Topics:** Greedy, Strings

## Task

Maximize balanced substrings containing equal `L` and `R` counts. Implement `balancedStringSplit(s)` and export `{ balancedStringSplit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/split-balanced-l-r-strings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs split-balanced-l-r-strings starter` from the repository root.
4. Review the [sample solution](../solution/split-balanced-l-r-strings.cjs) and compare approaches.

## Solution explained

**English:** Track L/R balance, increment split count whenever it resets to zero.

## Example

```js
[balancedStringSplit('RLRRLLRLRL'), balancedStringSplit('RLRRRLLRLL')];
```

Expected output:

```text
[4,2]
```

## Full sample solution

```js
function balancedStringSplit(s) {
  let bal = 0,
    cnt = 0;
  for (const c of s) {
    bal += c === 'L' ? 1 : -1;
    if (bal === 0) cnt++;
  }
  return cnt;
}

module.exports = { balancedStringSplit };
```

## Fixture contract

- **Standard example case**

  ```js
  return [balancedStringSplit('RLRRLLRLRL'), balancedStringSplit('RLRRRLLRLL')];
  ```

  Expected: `[4,2]`

- **Alternate test case**

  ```js
  return balancedStringSplit('LLLLRRRR');
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return balancedStringSplit('');
  ```

  Expected: `0`

**Hinglish:** L +1 R -1 (or opposite) balance. Zero par complete balanced substring, split immediately maximum count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
