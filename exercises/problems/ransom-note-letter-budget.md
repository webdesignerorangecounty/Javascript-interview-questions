# Ransom Note Letter Budget

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if `note` can be constructed from characters of `magazine`. Implement `canConstruct(note, mag)` and export `{ canConstruct }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[canConstruct('aa','aab'), canConstruct('aa','ab')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/ransom-note-letter-budget.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs ransom-note-letter-budget starter` from the repository root.
4. Review the [sample solution](../solution/ransom-note-letter-budget.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [canConstruct('aa','aab'), canConstruct('aa','ab')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return canConstruct('','abc');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return canConstruct('a','');
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
