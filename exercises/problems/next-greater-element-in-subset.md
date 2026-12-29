# Next Greater Element in Subset

**Level:** Beginner · **Topics:** Stacks, Hashing

## Task

For each element in `sub`, find its next greater element in `nums`, else `-1`. Implement `nextGreaterElement(sub, nums)` and export `{ nextGreaterElement }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/next-greater-element-in-subset.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs next-greater-element-in-subset starter` from the repository root.
4. Review the [sample solution](../solution/next-greater-element-in-subset.cjs) and compare approaches.

## Solution explained

**English:** Map each relevant number to its next greater value using a monotonic stack over reference array.

## Example

```js
nextGreaterElement([4, 1, 2], [1, 3, 4, 2]);
```

Expected output:

```text
[-1,3,-1]
```

## Full sample solution

```js
function nextGreaterElement(sub, nums) {
  const map = new Map(),
    st = [];
  for (const n of nums) {
    while (st.length && st[st.length - 1] < n) map.set(st.pop(), n);
    st.push(n);
  }
  return sub.map((x) => map.get(x) ?? -1);
}

module.exports = { nextGreaterElement };
```

## Fixture contract

- **Standard example case**

  ```js
  return nextGreaterElement([4, 1, 2], [1, 3, 4, 2]);
  ```

  Expected: `[-1,3,-1]`

- **Alternate test case**

  ```js
  return nextGreaterElement([2, 4], [1, 2, 3, 4]);
  ```

  Expected: `[3,-1]`

- **Edge/boundary case**

  ```js
  return nextGreaterElement([], [1]);
  ```

  Expected: `[]`

**Hinglish:** Reference array scan mein bigger incoming value pending smaller top ka next greater banata hai; subset query Map lookup.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
