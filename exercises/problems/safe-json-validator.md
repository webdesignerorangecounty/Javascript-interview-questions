# Safe JSON Validator

**Level:** Beginner · **Topics:** Strings

## Task

Implement `isValidJson(str)` and export `{ isValidJson }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/safe-json-validator.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs safe-json-validator starter` from the repository root.
4. Review the [sample solution](../solution/safe-json-validator.cjs) and compare approaches.

## Solution explained

**English:** Try JSON.parse and return false if syntax parsing throws.

## Example

```js
[isValidJson('{"a":1}'), isValidJson('{bad}')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isValidJson(str) {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

module.exports = { isValidJson };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [isValidJson('{"a":1}'), isValidJson('{bad}')];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return isValidJson('123');
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return isValidJson('');
  ```

  Expected: `false`

**Hinglish:** Valid JSON syntax parse success true; invalid JSON catch false. Application data schema separately validate karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
