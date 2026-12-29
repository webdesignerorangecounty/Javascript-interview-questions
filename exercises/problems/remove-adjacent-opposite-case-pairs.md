# Remove Adjacent Opposite-Case Pairs

**Level:** Beginner · **Topics:** Stacks, Strings

## Task

Remove adjacent lowercase/uppercase pairs of same letter until none remain. Implement `makeGood(s)` and export `{ makeGood }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/remove-adjacent-opposite-case-pairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs remove-adjacent-opposite-case-pairs starter` from the repository root.
4. Review the [sample solution](../solution/remove-adjacent-opposite-case-pairs.cjs) and compare approaches.

## Solution explained

**English:** Use a stack to cancel adjacent same-letter pairs with opposite case, then join survivors.

## Example

```js
[makeGood('leEeetcode'), makeGood('abBAcC')];
```

Expected output:

```text
["leetcode",""]
```

## Full sample solution

```js
function makeGood(s) {
  const st = [];
  for (const c of s) {
    const top = st[st.length - 1];
    if (top && top !== c && top.toLowerCase() === c.toLowerCase()) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { makeGood };
```

## Fixture contract

- **Standard example case**

  ```js
  return [makeGood('leEeetcode'), makeGood('abBAcC')];
  ```

  Expected: `["leetcode",""]`

- **Alternate test case**

  ```js
  return makeGood('s');
  ```

  Expected: `"s"`

- **Edge/boundary case**

  ```js
  return makeGood('');
  ```

  Expected: `""`

**Hinglish:** Top aur current same lowercase but different original case ho toh pop; cascading pairs bhi remove.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
