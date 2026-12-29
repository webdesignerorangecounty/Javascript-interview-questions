# Reverse Only Alphabetical Letters

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Reverse English letters while keeping non-letters in original positions. Implement `reverseOnlyLetters(s)` and export `{ reverseOnlyLetters }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reverse-only-alphabetical-letters.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-only-alphabetical-letters starter` from the repository root.
4. Review the [sample solution](../solution/reverse-only-alphabetical-letters.cjs) and compare approaches.

## Solution explained

**English:** Use two pointers to swap only alphabetic characters while keeping other positions fixed.

## Example

```js
reverseOnlyLetters('ab-cd');
```

Expected output:

```text
"dc-ba"
```

## Full sample solution

```js
function reverseOnlyLetters(s) {
  const a = s.split('');
  const isL = (c) => /[a-zA-Z]/.test(c);
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!isL(a[l])) l++;
    else if (!isL(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseOnlyLetters };
```

## Fixture contract

- **Standard example case**

  ```js
  return reverseOnlyLetters('ab-cd');
  ```

  Expected: `"dc-ba"`

- **Alternate test case**

  ```js
  return reverseOnlyLetters('a-bC-dEf-ghIj');
  ```

  Expected: `"j-Ih-gfE-dCba"`

- **Edge/boundary case**

  ```js
  return reverseOnlyLetters('123');
  ```

  Expected: `"123"`

**Hinglish:** Left/right non-letter skip; letters swap. Digits/punctuation original indices par unchanged.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
