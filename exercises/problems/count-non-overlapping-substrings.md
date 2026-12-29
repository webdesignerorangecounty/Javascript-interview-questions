# Count Non-Overlapping Substrings

**Level:** Beginner · **Topics:** Strings

## Task

Implement `countSubstr(str, sub)` and export `{ countSubstr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/count-non-overlapping-substrings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-non-overlapping-substrings starter` from the repository root.
4. Review the [sample solution](../solution/count-non-overlapping-substrings.cjs) and compare approaches.

## Solution explained

**English:** Search substring from current cursor; after match advance by substring length to prevent overlap.

## Example

```js
countSubstr('ababab', 'ab');
```

Expected output:

```text
3
```

## Full sample solution

```js
function countSubstr(str, sub) {
  if (!sub) return 0;
  let c = 0,
    i = 0;
  while ((i = str.indexOf(sub, i)) !== -1) {
    c++;
    i += sub.length;
  }
  return c;
}

module.exports = { countSubstr };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return countSubstr('ababab', 'ab');
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return countSubstr('aaaa', 'aa');
  ```

  Expected: `2`

- **Handles minimal/empty case**

  ```js
  return countSubstr('abc', '');
  ```

  Expected: `0`

**Hinglish:** indexOf match position; count++ aur cursor match+sub.length. Empty substring explicitly zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
