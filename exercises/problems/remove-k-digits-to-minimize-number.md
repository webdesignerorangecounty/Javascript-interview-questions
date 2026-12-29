# Remove K Digits to Minimize Number

**Level:** Intermediate · **Topics:** Stacks, Greedy

## Task

Remove `k` digits from numeric string leaving smallest possible non-negative number string. Implement `removeKdigits(num, k)` and export `{ removeKdigits }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/remove-k-digits-to-minimize-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs remove-k-digits-to-minimize-number starter` from the repository root.
4. Review the [sample solution](../solution/remove-k-digits-to-minimize-number.cjs) and compare approaches.

## Solution explained

**English:** Maintain increasing digit stack, removing larger previous digits while deletion budget remains; trim leading zeros.

## Example

```js
[removeKdigits('1432219', 3), removeKdigits('10200', 1), removeKdigits('10', 2)];
```

Expected output:

```text
["1219","200","0"]
```

## Full sample solution

```js
function removeKdigits(num, k) {
  const st = [];
  for (const d of num) {
    while (k > 0 && st.length && st[st.length - 1] > d) {
      st.pop();
      k--;
    }
    st.push(d);
  }
  while (k-- > 0) st.pop();
  return st.join('').replace(/^0+/, '') || '0';
}

module.exports = { removeKdigits };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    removeKdigits('1432219', 3),
    removeKdigits('10200', 1),
    removeKdigits('10', 2),
  ];
  ```

  Expected: `["1219","200","0"]`

- **Alternate test case**

  ```js
  return removeKdigits('9', 1);
  ```

  Expected: `"0"`

- **Edge/boundary case**

  ```js
  return removeKdigits('112', 1);
  ```

  Expected: `"11"`

**Hinglish:** Small incoming digit ke liye larger top pop with k budget. Leftover k tail remove, leading zeros strip.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
