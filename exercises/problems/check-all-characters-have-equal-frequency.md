# Check All Characters Have Equal Frequency

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if every occurring character appears the exact same number of times. Implement `areOccurrencesEqual(s)` and export `{ areOccurrencesEqual }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[areOccurrencesEqual('abacbc'), areOccurrencesEqual('aaabb')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/check-all-characters-have-equal-frequency.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-all-characters-have-equal-frequency starter` from the repository root.
4. Review the [sample solution](../solution/check-all-characters-have-equal-frequency.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [areOccurrencesEqual('abacbc'), areOccurrencesEqual('aaabb')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return areOccurrencesEqual('a');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return areOccurrencesEqual('');
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
