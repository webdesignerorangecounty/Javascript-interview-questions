# Validate Stack Push/Pop Sequences

**Level:** Intermediate · **Topics:** Stacks, Arrays

## Task

Return true if `popped` sequence can result from pushing `pushed`. Implement `validateStackSequences(pushed, popped)` and export `{ validateStackSequences }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[validateStackSequences([1,2,3,4,5],[4,5,3,2,1]), validateStackSequences([1,2,3,4,5],[4,3,5,1,2])];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/validate-stack-push-pop-sequences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-stack-push-pop-sequences starter` from the repository root.
4. Review the [sample solution](../solution/validate-stack-push-pop-sequences.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [validateStackSequences([1,2,3,4,5],[4,5,3,2,1]), validateStackSequences([1,2,3,4,5],[4,3,5,1,2])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return validateStackSequences([],[]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return validateStackSequences([1],[1]);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
