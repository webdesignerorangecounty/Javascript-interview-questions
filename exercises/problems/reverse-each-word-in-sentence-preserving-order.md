# Reverse Each Word in Sentence Preserving Order

**Level:** Beginner · **Topics:** Strings, Two Pointers

## Task

Reverse characters inside every individual word keeping word order. Implement `reverseWordsChars(s)` and export `{ reverseWordsChars }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reverse-each-word-in-sentence-preserving-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-each-word-in-sentence-preserving-order starter` from the repository root.
4. Review the [sample solution](../solution/reverse-each-word-in-sentence-preserving-order.cjs) and compare approaches.

## Solution explained

**English:** Reverse characters within each word and keep the original word sequence.

## Example

```js
reverseWordsChars("Let's take MohitDecodes");
```

Expected output:

```text
"s'teL ekat sedoceDtihoM"
```

## Full sample solution

```js
function reverseWordsChars(s) {
  return s
    .split(' ')
    .map((w) => w.split('').reverse().join(''))
    .join(' ');
}

module.exports = { reverseWordsChars };
```

## Fixture contract

- **Standard example case**

  ```js
  return reverseWordsChars("Let's take MohitDecodes");
  ```

  Expected: `"s'teL ekat sedoceDtihoM"`

- **Alternate test case**

  ```js
  return reverseWordsChars('Mr Ding');
  ```

  Expected: `"rM gniD"`

- **Edge/boundary case**

  ```js
  return reverseWordsChars('a');
  ```

  Expected: `"a"`

**Hinglish:** Sentence words order unchanged; har word split/reverse/join, phir words join as specified.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
