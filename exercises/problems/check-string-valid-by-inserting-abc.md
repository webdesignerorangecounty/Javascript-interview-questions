# Check String Valid By Inserting 'abc'

**Level:** Intermediate · **Topics:** Stacks, Strings

## Task

Return true if string can be formed by repeatedly inserting `'abc'`. Implement `isValidAbc(s)` and export `{ isValidAbc }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-string-valid-by-inserting-abc.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-string-valid-by-inserting-abc starter` from the repository root.
4. Review the [sample solution](../solution/check-string-valid-by-inserting-abc.cjs) and compare approaches.

## Solution explained

**English:** Push characters and remove suffix abc whenever formed; accept empty residual stack.

## Example

```js
[isValidAbc('aabcbc'), isValidAbc('abccba')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isValidAbc(s) {
  const st = [];
  for (const c of s) {
    st.push(c);
    if (st.length >= 3 && st.slice(-3).join('') === 'abc') {
      st.pop();
      st.pop();
      st.pop();
    }
  }
  return st.length === 0;
}

module.exports = { isValidAbc };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isValidAbc('aabcbc'), isValidAbc('abccba')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isValidAbc('abcabcababcc');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isValidAbc('ab');
  ```

  Expected: `false`

**Hinglish:** Repeated 'abc' patterns nesting se bhi emerge ho sakte hain; stack last three abc detect karke pop. Empty means valid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
