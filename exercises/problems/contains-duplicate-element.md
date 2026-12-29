# Contains Duplicate Element

**Level:** Beginner · **Topics:** Arrays, Hashing

## Task

Return true if any integer appears at least twice. Implement `containsDuplicate(nums)` and export `{ containsDuplicate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/contains-duplicate-element.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs contains-duplicate-element starter` from the repository root.
4. Review the [sample solution](../solution/contains-duplicate-element.cjs) and compare approaches.

## Solution explained

**English:** Compare unique Set size with original length.

## Example

```js
containsDuplicate([1, 2, 3, 1]);
```

Expected output:

```text
true
```

## Full sample solution

```js
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { containsDuplicate };
```

## Fixture contract

- **Standard example case**

  ```js
  return containsDuplicate([1, 2, 3, 1]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return containsDuplicate([1, 2, 3, 4]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return containsDuplicate([]);
  ```

  Expected: `false`

**Hinglish:** Set duplicates hata deta hai. Agar size length se kam hai toh repeated element mila.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
