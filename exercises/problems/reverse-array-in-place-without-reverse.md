# Reverse Array In-Place Without .reverse()

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Implement `reverseInPlace(arr)` and export `{ reverseInPlace }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/reverse-array-in-place-without-reverse.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-array-in-place-without-reverse starter` from the repository root.
4. Review the [sample solution](../solution/reverse-array-in-place-without-reverse.cjs) and compare approaches.

## Solution explained

**English:** Swap symmetric array positions with two pointers until they meet.

## Example

```js
reverseInPlace([1, 2, 3, 4]);
```

Expected output:

```text
[4,3,2,1]
```

## Full sample solution

```js
function reverseInPlace(arr) {
  let l = 0,
    r = arr.length - 1;
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++;
    r--;
  }
  return arr;
}

module.exports = { reverseInPlace };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return reverseInPlace([1, 2, 3, 4]);
  ```

  Expected: `[4,3,2,1]`

- **Handles alternate/edge case**

  ```js
  return reverseInPlace([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return reverseInPlace([9]);
  ```

  Expected: `[9]`

**Hinglish:** Left/right end elements swap karo aur pointers andar move karo. Same array reverse ho jayegi bina reverse method ke.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
