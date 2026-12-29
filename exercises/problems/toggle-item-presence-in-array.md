# Toggle Item Presence in Array

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `toggleItem(arr, val)` and export `{ toggleItem }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/toggle-item-presence-in-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs toggle-item-presence-in-array starter` from the repository root.
4. Review the [sample solution](../solution/toggle-item-presence-in-array.cjs) and compare approaches.

## Solution explained

**English:** If present remove matching items; otherwise append value to a new array.

## Example

```js
[toggleItem([1, 2], 2), toggleItem([1], 2)];
```

Expected output:

```text
[[1],[1,2]]
```

## Full sample solution

```js
function toggleItem(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

module.exports = { toggleItem };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [toggleItem([1, 2], 2), toggleItem([1], 2)];
  ```

  Expected: `[[1],[1,2]]`

- **Handles alternate/edge case**

  ```js
  return toggleItem([], 'a');
  ```

  Expected: `["a"]`

- **Handles minimal/empty case**

  ```js
  return toggleItem(['x'], 'x');
  ```

  Expected: `[]`

**Hinglish:** Membership includes check; already present toh filter remove, absent toh spread se append without mutation.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
