# Detect Capital Usage Validity

**Level:** Beginner · **Topics:** Strings

## Task

Return true if word is all caps, all lowercase, or Titlecase. Implement `detectCapitalUse(w)` and export `{ detectCapitalUse }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/detect-capital-usage-validity.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs detect-capital-usage-validity starter` from the repository root.
4. Review the [sample solution](../solution/detect-capital-usage-validity.cjs) and compare approaches.

## Solution explained

**English:** Validate capitalization as all uppercase, all lowercase, or only first letter uppercase.

## Example

```js
[detectCapitalUse('USA'), detectCapitalUse('FlaG'), detectCapitalUse('Google')];
```

Expected output:

```text
[true,false,true]
```

## Full sample solution

```js
function detectCapitalUse(w) {
  return (
    w === w.toUpperCase() ||
    w === w.toLowerCase() ||
    (w[0] === w[0]?.toUpperCase() && w.slice(1) === w.slice(1).toLowerCase())
  );
}

module.exports = { detectCapitalUse };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    detectCapitalUse('USA'),
    detectCapitalUse('FlaG'),
    detectCapitalUse('Google'),
  ];
  ```

  Expected: `[true,false,true]`

- **Alternate test case**

  ```js
  return detectCapitalUse('m');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return detectCapitalUse('leetcode');
  ```

  Expected: `true`

**Hinglish:** Word ke teen valid patterns check; mixed uppercase in middle invalid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
