# Format Bytes to Human Size

**Level:** Beginner · **Topics:** Math, Strings

## Task

Format byte counts into KB, MB, or GB with 1 decimal. Implement `formatBytes(bytes)` and export `{ formatBytes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Uses powers of 1024 with conventional KB labels; IEC-style units would instead be KiB, MiB, etc.

## Start

1. Open [starter code](../starter/format-bytes-to-human-size.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs format-bytes-to-human-size starter` from the repository root.
4. Review the [sample solution](../solution/format-bytes-to-human-size.cjs) and compare approaches.

## Solution explained

**English:** Scale a finite nonnegative byte count by powers of 1024 and format it with a bounded unit.

## Example

```js
[formatBytes(0), formatBytes(1536), formatBytes(1048576)];
```

Expected output:

```text
["0 B","1.5 KB","1.0 MB"]
```

## Full sample solution

```js
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0)
    throw new RangeError('Expected nonnegative finite bytes');
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  let n = bytes,
    i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return n.toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
}

module.exports = { formatBytes };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [formatBytes(0), formatBytes(1536), formatBytes(1048576)];
  ```

  Expected: `["0 B","1.5 KB","1.0 MB"]`

- **Handles alternate/edge case**

  ```js
  return formatBytes(500);
  ```

  Expected: `"500 B"`

- **Handles minimal/empty case**

  ```js
  return formatBytes(1073741824);
  ```

  Expected: `"1.0 GB"`

- **Additional boundary regression**

  ```js
  let invalid = false;
  try {
    formatBytes(-1);
  } catch (e) {
    invalid = e instanceof RangeError;
  }
  return [formatBytes(2 ** 50), invalid];
  ```

  Expected: `["1.0 PB",true]`

**Hinglish:** 1024 se repeatedly divide jab tak suitable unit na aaye; B integer aur larger unit decimal precision, invalid value error.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
