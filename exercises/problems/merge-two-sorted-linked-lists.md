# Merge Two Sorted Linked Lists

**Level:** Beginner · **Topics:** Linked List

## Task

Merge two sorted singly linked lists `{ val, next }` into one sorted list. Implement `mergeTwoLists(l1, l2)` and export `{ mergeTwoLists }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/merge-two-sorted-linked-lists.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-two-sorted-linked-lists starter` from the repository root.
4. Review the [sample solution](../solution/merge-two-sorted-linked-lists.cjs) and compare approaches.

## Solution explained

**English:** Merge ordered linked-list nodes through a tail pointer, appending the remaining tail after one ends.

## Example

```js
let h = mergeTwoLists(
  { val: 1, next: { val: 3, next: null } },
  { val: 2, next: { val: 4, next: null } }
);
const out = [];
while (h) {
  out.push(h.val);
  h = h.next;
}
return out;
```

Expected output:

```text
[1,2,3,4]
```

## Full sample solution

```js
function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}

module.exports = { mergeTwoLists };
```

## Fixture contract

- **Standard example case**

  ```js
  let h = mergeTwoLists(
    { val: 1, next: { val: 3, next: null } },
    { val: 2, next: { val: 4, next: null } }
  );
  const out = [];
  while (h) {
    out.push(h.val);
    h = h.next;
  }
  return out;
  ```

  Expected: `[1,2,3,4]`

- **Alternate test case**

  ```js
  return mergeTwoLists(null, null);
  ```

  Expected: `null`

- **Edge/boundary case**

  ```js
  return mergeTwoLists({ val: 5, next: null }, null).val;
  ```

  Expected: `5`

**Hinglish:** Dono heads compare aur smaller node link karo. Ek list exhaust par doosri remainder attach.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
