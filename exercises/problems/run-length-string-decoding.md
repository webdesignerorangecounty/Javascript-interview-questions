# Run-Length String Decoding

**Level:** Intermediate · **Topics:** Strings

## Task

Implement `rleDecode(str)` and export `{ rleDecode }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/run-length-string-decoding.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs run-length-string-decoding starter` from the repository root.
4. Review the [sample solution](../solution/run-length-string-decoding.cjs) and compare approaches.

## Solution explained

**English:** Match letter-plus-decimal-count runs with a regex and repeat each matched letter by its count.

## Example

```js
rleDecode('a3b2c1');
```

Expected output:

```text
"aaabbc"
```

## Full sample solution

```js
function rleDecode(str) {
  return String(str).replace(/([a-zA-Z])(\d+)/g, (_, c, n) => c.repeat(Number(n)));
}

module.exports = { rleDecode };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return rleDecode('a3b2c1');
  ```

  Expected: `"aaabbc"`

- **Handles alternate/edge case**

  ```js
  return rleDecode('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return rleDecode('z4');
  ```

  Expected: `"zzzz"`

**Hinglish:** Regex letter aur following digits ko capture karti hai. Count Number mein convert, letter repeat se decoded run.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
