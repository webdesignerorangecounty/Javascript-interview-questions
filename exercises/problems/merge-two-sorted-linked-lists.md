# Merge Two Sorted Linked Lists

**Level:** Beginner · **Topics:** Linked List

## Task

Merge two sorted singly linked lists `{ val, next }` into one sorted list. Implement `mergeTwoLists(l1, l2)` and export `{ mergeTwoLists }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
let h=mergeTwoLists({val:1,next:{val:3,next:null}}, {val:2,next:{val:4,next:null}}); const out=[]; while(h){out.push(h.val);h=h.next;} return out;
```
Expected output:

```text
[1,2,3,4]
```

## Start

1. Open [starter code](../starter/merge-two-sorted-linked-lists.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-two-sorted-linked-lists starter` from the repository root.
4. Review the [sample solution](../solution/merge-two-sorted-linked-lists.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  let h=mergeTwoLists({val:1,next:{val:3,next:null}}, {val:2,next:{val:4,next:null}}); const out=[]; while(h){out.push(h.val);h=h.next;} return out;
  ```

  Expected: `[1,2,3,4]`

- **Alternate test case**

  ```js
  return mergeTwoLists(null, null);
  ```

  Expected: `null`

- **Edge/boundary case**

  ```js
  return mergeTwoLists({val:5,next:null}, null).val;
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
