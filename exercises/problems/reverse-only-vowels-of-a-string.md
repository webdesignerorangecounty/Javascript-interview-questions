# Reverse Only Vowels of a String

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Reverse only vowels `a,e,i,o,u` (upper or lower) in string. Implement `reverseVowels(s)` and export `{ reverseVowels }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reverse-only-vowels-of-a-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-only-vowels-of-a-string starter` from the repository root.
4. Review the [sample solution](../solution/reverse-only-vowels-of-a-string.cjs) and compare approaches.

## Solution explained

**English:** Swap vowels at left/right positions while skipping consonants and preserving their indices.

## Example

```js
[reverseVowels('hello'), reverseVowels('leetcode')];
```

Expected output:

```text
["holle","leotcede"]
```

## Full sample solution

```js
function reverseVowels(s) {
  const v = new Set('aeiouAEIOU'),
    a = s.split('');
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!v.has(a[l])) l++;
    else if (!v.has(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseVowels };
```

## Fixture contract

- **Standard example case**

  ```js
  return [reverseVowels('hello'), reverseVowels('leetcode')];
  ```

  Expected: `["holle","leotcede"]`

- **Alternate test case**

  ```js
  return reverseVowels('aA');
  ```

  Expected: `"Aa"`

- **Edge/boundary case**

  ```js
  return reverseVowels('bcdf');
  ```

  Expected: `"bcdf"`

**Hinglish:** Left/right vowel positions find karo aur swap. Non-vowels skip hote hain, so consonants apni positions par remain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
