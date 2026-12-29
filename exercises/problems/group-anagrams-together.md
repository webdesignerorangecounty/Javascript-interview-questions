# Group Anagrams Together

**Level:** Intermediate · **Topics:** Hashing, Strings

## Task

Group strings that are anagrams of each other. Implement `groupAnagrams(strs)` and export `{ groupAnagrams }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
groupAnagrams(['eat','tea','tan','ate','nat','bat']).length;
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/group-anagrams-together.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs group-anagrams-together starter` from the repository root.
4. Review the [sample solution](../solution/group-anagrams-together.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return groupAnagrams(['eat','tea','tan','ate','nat','bat']).length;
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return groupAnagrams(['']).length;
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return groupAnagrams([]).length;
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
