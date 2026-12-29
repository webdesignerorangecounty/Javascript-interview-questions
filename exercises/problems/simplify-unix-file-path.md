# Simplify Unix File Path

**Level:** Intermediate · **Topics:** Stacks, Strings

## Task

Convert absolute Unix path into canonical simplified path. Implement `simplifyPath(path)` and export `{ simplifyPath }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/simplify-unix-file-path.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs simplify-unix-file-path starter` from the repository root.
4. Review the [sample solution](../solution/simplify-unix-file-path.cjs) and compare approaches.

## Solution explained

**English:** Use a stack of path components, ignoring dot/empty and popping for dot-dot.

## Example

```js
[simplifyPath('/home//foo/'), simplifyPath('/a/./b/../../c/')];
```

Expected output:

```text
["/home/foo","/c"]
```

## Full sample solution

```js
function simplifyPath(path) {
  const st = [];
  for (const p of path.split('/')) {
    if (p === '..') st.pop();
    else if (p && p !== '.') st.push(p);
  }
  return '/' + st.join('/');
}

module.exports = { simplifyPath };
```

## Fixture contract

- **Standard example case**

  ```js
  return [simplifyPath('/home//foo/'), simplifyPath('/a/./b/../../c/')];
  ```

  Expected: `["/home/foo","/c"]`

- **Alternate test case**

  ```js
  return simplifyPath('/../');
  ```

  Expected: `"/"`

- **Edge/boundary case**

  ```js
  return simplifyPath('/');
  ```

  Expected: `"/"`

**Hinglish:** Unix path split '/'; '.' ignore, '..' previous directory pop, others push. Root slash se rebuild normalized path.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
