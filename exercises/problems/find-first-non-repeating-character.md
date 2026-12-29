# Find First Non-Repeating Character

**Level:** Beginner · **Topics:** Strings, Map

## Task

Implement `firstUniqueChar(str)` and export `{ firstUniqueChar }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/find-first-non-repeating-character.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-first-non-repeating-character starter` from the repository root.
4. Review the [sample solution](../solution/find-first-non-repeating-character.cjs) and compare approaches.

## Solution explained

**English:** Count character frequencies, then scan original order for first character with count one.

## Example

```js
firstUniqueChar('leetcode');
```

Expected output:

```text
"l"
```

## Full sample solution

```js
function firstUniqueChar(str) {
  const m = new Map();
  for (const c of str) m.set(c, (m.get(c) || 0) + 1);
  for (const c of str) if (m.get(c) === 1) return c;
  return null;
}

module.exports = { firstUniqueChar };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return firstUniqueChar('leetcode');
  ```

  Expected: `"l"`

- **Handles alternate/edge case**

  ```js
  return firstUniqueChar('aabb');
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return firstUniqueChar('stress');
  ```

  Expected: `"t"`

**Hinglish:** Pehle Map frequency banao, second scan original order mein count===1 first character return; none par null.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
