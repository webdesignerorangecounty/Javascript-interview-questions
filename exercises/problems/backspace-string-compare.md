# Backspace String Compare

**Level:** Beginner · **Topics:** Stacks, Strings

## Task

Compare two strings where `#` represents backspace deletion. Implement `backspaceCompare(s, t)` and export `{ backspaceCompare }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/backspace-string-compare.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs backspace-string-compare starter` from the repository root.
4. Review the [sample solution](../solution/backspace-string-compare.cjs) and compare approaches.

## Solution explained

**English:** Process each string using a stack where backspace removes previous surviving character, then compare results.

## Example

```js
[backspaceCompare('ab#c', 'ad#c'), backspaceCompare('a#c', 'b')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function backspaceCompare(s, t) {
  const build = (x) => {
    const st = [];
    for (const c of x)
      if (c === '#') st.pop();
      else st.push(c);
    return st.join('');
  };
  return build(s) === build(t);
}

module.exports = { backspaceCompare };
```

## Fixture contract

- **Standard example case**

  ```js
  return [backspaceCompare('ab#c', 'ad#c'), backspaceCompare('a#c', 'b')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return backspaceCompare('a##c', '#a#c');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return backspaceCompare('', '###');
  ```

  Expected: `true`

**Hinglish:** '#' aate hi stack pop; normal char push. End strings compare toh same edited text check.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
