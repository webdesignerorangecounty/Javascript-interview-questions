# Reverse Linked List Nodes

**Level:** Beginner · **Topics:** Linked List

## Task

Reverse a singly linked list `{ val, next }` iteratively. Implement `reverseList(head)` and export `{ reverseList }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reverse-linked-list-nodes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-linked-list-nodes starter` from the repository root.
4. Review the [sample solution](../solution/reverse-linked-list-nodes.cjs) and compare approaches.

## Solution explained

**English:** Reverse each link while retaining the next node, then return the new head.

## Example

```js
const h = reverseList({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
return [h.val, h.next.val, h.next.next.val];
```

Expected output:

```text
[3,2,1]
```

## Full sample solution

```js
function reverseList(head) {
  let prev = null,
    cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}

module.exports = { reverseList };
```

## Fixture contract

- **Standard example case**

  ```js
  const h = reverseList({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
  return [h.val, h.next.val, h.next.next.val];
  ```

  Expected: `[3,2,1]`

- **Alternate test case**

  ```js
  return reverseList(null);
  ```

  Expected: `null`

- **Edge/boundary case**

  ```js
  return reverseList({ val: 9, next: null }).val;
  ```

  Expected: `9`

**Hinglish:** Current.next ko previous par set karne se pehle original next save. Pointer advance; final previous new head.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
