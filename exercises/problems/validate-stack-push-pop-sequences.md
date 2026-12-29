# Validate Stack Push/Pop Sequences

**Level:** Intermediate · **Topics:** Stacks, Arrays

## Task

Return true if `popped` sequence can result from pushing `pushed`. Implement `validateStackSequences(pushed, popped)` and export `{ validateStackSequences }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/validate-stack-push-pop-sequences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-stack-push-pop-sequences starter` from the repository root.
4. Review the [sample solution](../solution/validate-stack-push-pop-sequences.cjs) and compare approaches.

## Solution explained

**English:** Simulate pushes and pop matching desired sequence items as soon as stack top agrees.

## Example

```js
[
  validateStackSequences([1, 2, 3, 4, 5], [4, 5, 3, 2, 1]),
  validateStackSequences([1, 2, 3, 4, 5], [4, 3, 5, 1, 2]),
];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function validateStackSequences(pushed, popped) {
  const st = [];
  let j = 0;
  for (const x of pushed) {
    st.push(x);
    while (st.length && st[st.length - 1] === popped[j]) {
      st.pop();
      j++;
    }
  }
  return j === popped.length;
}

module.exports = { validateStackSequences };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    validateStackSequences([1, 2, 3, 4, 5], [4, 5, 3, 2, 1]),
    validateStackSequences([1, 2, 3, 4, 5], [4, 3, 5, 1, 2]),
  ];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return validateStackSequences([], []);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return validateStackSequences([1], [1]);
  ```

  Expected: `true`

**Hinglish:** Each pushed value stack par, while top equals next popped value pop. Entire sequence processed toh valid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
