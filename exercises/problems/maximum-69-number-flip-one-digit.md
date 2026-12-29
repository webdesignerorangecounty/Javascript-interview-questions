# Maximum 69 Number Flip One Digit

**Level:** Beginner · **Topics:** Greedy, Math

## Task

Change at most one `6` to `9` to maximize integer. Implement `maximum69Number(n)` and export `{ maximum69Number }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-69-number-flip-one-digit.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-69-number-flip-one-digit starter` from the repository root.
4. Review the [sample solution](../solution/maximum-69-number-flip-one-digit.cjs) and compare approaches.

## Solution explained

**English:** Replace first occurrence of digit 6 with 9 to maximize the resulting number.

## Example

```js
[maximum69Number(9669), maximum69Number(9996), maximum69Number(9999)];
```

Expected output:

```text
[9969,9999,9999]
```

## Full sample solution

```js
function maximum69Number(n) {
  return Number(String(n).replace('6', '9'));
}

module.exports = { maximum69Number };
```

## Fixture contract

- **Standard example case**

  ```js
  return [maximum69Number(9669), maximum69Number(9996), maximum69Number(9999)];
  ```

  Expected: `[9969,9999,9999]`

- **Alternate test case**

  ```js
  return maximum69Number(6);
  ```

  Expected: `9`

- **Edge/boundary case**

  ```js
  return maximum69Number(9);
  ```

  Expected: `9`

**Hinglish:** Most significant 6 ko 9 karne se largest increase milta hai; none ho toh same number.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
