# Symmetric Difference Between Arrays

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Implement `symDiff(a, b)` and export `{ symDiff }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/symmetric-difference-between-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs symmetric-difference-between-arrays starter` from the repository root.
4. Review the [sample solution](../solution/symmetric-difference-between-arrays.cjs) and compare approaches.

## Solution explained

**English:** Return unique values that occur in one input but not the other.

## Example

```js
symDiff([1, 2, 3], [2, 3, 4]);
```

Expected output:

```text
[1,4]
```

## Full sample solution

```js
function symDiff(a, b) {
  const sa = new Set(a),
    sb = new Set(b);
  return [...a.filter((x) => !sb.has(x)), ...b.filter((x) => !sa.has(x))];
}

module.exports = { symDiff };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return symDiff([1, 2, 3], [2, 3, 4]);
  ```

  Expected: `[1,4]`

- **Handles alternate/edge case**

  ```js
  return symDiff([1, 2], [1, 2]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return symDiff([], [5]);
  ```

  Expected: `[5]`

**Hinglish:** A aur B ke Set differences concatenate; dono mein common items exclude, unique result order stable by implementation.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
