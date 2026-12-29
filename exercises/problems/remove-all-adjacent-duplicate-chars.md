# Remove All Adjacent Duplicate Chars

**Level:** Beginner · **Topics:** Strings, Stacks

## Task

Implement `removeAdjDups(s)` and export `{ removeAdjDups }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/remove-all-adjacent-duplicate-chars.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs remove-all-adjacent-duplicate-chars starter` from the repository root.
4. Review the [sample solution](../solution/remove-all-adjacent-duplicate-chars.cjs) and compare approaches.

## Solution explained

**English:** Use stack to cancel adjacent equal characters, including new adjacency formed after removals.

## Example

```js
removeAdjDups('abbaca');
```

Expected output:

```text
"ca"
```

## Full sample solution

```js
function removeAdjDups(s) {
  const st = [];
  for (const c of s) {
    if (st[st.length - 1] === c) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { removeAdjDups };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return removeAdjDups('abbaca');
  ```

  Expected: `"ca"`

- **Handles alternate/edge case**

  ```js
  return removeAdjDups('azxxzy');
  ```

  Expected: `"ay"`

- **Handles minimal/empty case**

  ```js
  return removeAdjDups('');
  ```

  Expected: `""`

**Hinglish:** Current char top equal ho toh pop pair; otherwise push. End stack join after all cascading removals.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
