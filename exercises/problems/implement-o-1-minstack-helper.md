# Implement O(1) MinStack Helper

**Level:** Intermediate · **Topics:** Stacks, Design

## Task

Implement `createMinStack()` and export `{ createMinStack }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
const s = createMinStack(); s.push(5); s.push(2); s.push(8); const a = s.min(); s.pop(); s.pop(); return [a, s.min()];
```
Expected output:

```text
[2,5]
```

## Start

1. Open [starter code](../starter/implement-o-1-minstack-helper.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-o-1-minstack-helper starter` from the repository root.
4. Review the [sample solution](../solution/implement-o-1-minstack-helper.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  const s = createMinStack(); s.push(5); s.push(2); s.push(8); const a = s.min(); s.pop(); s.pop(); return [a, s.min()];
  ```

  Expected: `[2,5]`

- **Handles alternate/edge case**

  ```js
  const s = createMinStack(); s.push(-1); return s.min();
  ```

  Expected: `-1`

- **Handles minimal/empty case**

  ```js
  const s = createMinStack(); s.push(3); s.push(1); return s.min();
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
