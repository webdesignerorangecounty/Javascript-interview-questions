# Find Middle of Linked List

**Level:** Beginner · **Topics:** Linked List, Two Pointers

## Task

Return middle node value using slow/fast pointers (second middle if even). Implement `middleNodeVal(head)` and export `{ middleNodeVal }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-middle-of-linked-list.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-middle-of-linked-list starter` from the repository root.
4. Review the [sample solution](../solution/find-middle-of-linked-list.cjs) and compare approaches.

## Solution explained

**English:** Advance slow pointer once and fast pointer twice until fast reaches end.

## Example

```js
middleNodeVal({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
```

Expected output:

```text
2
```

## Full sample solution

```js
function middleNodeVal(head) {
  let s = head,
    f = head;
  while (f && f.next) {
    s = s.next;
    f = f.next.next;
  }
  return s ? s.val : null;
}

module.exports = { middleNodeVal };
```

## Fixture contract

- **Standard example case**

  ```js
  return middleNodeVal({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return middleNodeVal({
    val: 1,
    next: { val: 2, next: { val: 3, next: { val: 4, next: null } } },
  });
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return middleNodeVal(null);
  ```

  Expected: `null`

**Hinglish:** Fast 2 steps, slow 1 step se slow middle tak, even length mein later middle result.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
