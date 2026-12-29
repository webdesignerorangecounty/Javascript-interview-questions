# Reverse Words in Sentence

**Level:** Beginner · **Topics:** Strings

## Task

Implement `reverseWords(str)` and export `{ reverseWords }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/reverse-words-in-sentence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-words-in-sentence starter` from the repository root.
4. Review the [sample solution](../solution/reverse-words-in-sentence.cjs) and compare approaches.

## Solution explained

**English:** Trim, split on whitespace, reverse word order, and join with a single space.

## Example

```js
reverseWords('  learn  mern stack  ');
```

Expected output:

```text
"stack mern learn"
```

## Full sample solution

```js
function reverseWords(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return reverseWords('  learn  mern stack  ');
  ```

  Expected: `"stack mern learn"`

- **Handles alternate/edge case**

  ```js
  return reverseWords('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return reverseWords('single');
  ```

  Expected: `"single"`

**Hinglish:** Words mein split aur array reverse; letters ka order same, extra spaces normalize hote hain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
