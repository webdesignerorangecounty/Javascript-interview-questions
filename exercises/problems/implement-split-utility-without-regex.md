# Implement Split Utility Without Regex

**Level:** Beginner · **Topics:** Strings

## Task

Implement `splitBy(str, sep)` and export `{ splitBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-split-utility-without-regex.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-split-utility-without-regex starter` from the repository root.
4. Review the [sample solution](../solution/implement-split-utility-without-regex.cjs) and compare approaches.

## Solution explained

**English:** Find successive separator positions with indexOf and slice segments, handling empty separator separately.

## Example

```js
splitBy('a,b,c', ',');
```

Expected output:

```text
["a","b","c"]
```

## Full sample solution

```js
function splitBy(str, sep) {
  if (sep === '') return [...str];
  const out = [];
  let idx = 0;
  while (true) {
    const found = str.indexOf(sep, idx);
    if (found === -1) {
      out.push(str.slice(idx));
      break;
    }
    out.push(str.slice(idx, found));
    idx = found + sep.length;
  }
  return out;
}

module.exports = { splitBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return splitBy('a,b,c', ',');
  ```

  Expected: `["a","b","c"]`

- **Handles alternate/edge case**

  ```js
  return splitBy('abc', '');
  ```

  Expected: `["a","b","c"]`

- **Handles minimal/empty case**

  ```js
  return splitBy('hello', ',');
  ```

  Expected: `["hello"]`

**Hinglish:** Regex ke bina separator search, previous index se match tak substring push. Match missing par remainder; empty separator spread.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
