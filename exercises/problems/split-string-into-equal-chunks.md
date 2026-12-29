# Split String Into Equal Chunks

**Level:** Beginner · **Topics:** Strings

## Task

Implement `chunkString(str, size)` and export `{ chunkString }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/split-string-into-equal-chunks.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs split-string-into-equal-chunks starter` from the repository root.
4. Review the [sample solution](../solution/split-string-into-equal-chunks.cjs) and compare approaches.

## Solution explained

**English:** Slice the string into consecutive size-length pieces, including a shorter final piece.

## Example

```js
chunkString('abcdefg', 3);
```

Expected output:

```text
["abc","def","g"]
```

## Full sample solution

```js
function chunkString(str, size) {
  const out = [];
  for (let i = 0; i < str.length; i += size) out.push(str.slice(i, i + size));
  return out;
}

module.exports = { chunkString };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return chunkString('abcdefg', 3);
  ```

  Expected: `["abc","def","g"]`

- **Handles alternate/edge case**

  ```js
  return chunkString('', 2);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return chunkString('ab', 5);
  ```

  Expected: `["ab"]`

**Hinglish:** Index size increment karke substring slice, last block chhota allowed. Positive size contract zaroori.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
