# Format Bytes to Human Size

**Level:** Beginner · **Topics:** Math, Strings

## Task

Format byte counts into KB, MB, or GB with 1 decimal. Implement `formatBytes(bytes)` and export `{ formatBytes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Uses powers of 1024 with conventional KB labels; IEC-style units would instead be KiB, MiB, etc.

## Example

```js
[formatBytes(0), formatBytes(1536), formatBytes(1048576)];
```
Expected output:

```text
["0 B","1.5 KB","1.0 MB"]
```

## Start

1. Open [starter code](../starter/format-bytes-to-human-size.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs format-bytes-to-human-size starter` from the repository root.
4. Review the [sample solution](../solution/format-bytes-to-human-size.cjs) and compare approaches.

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
  let invalid=false;try{formatBytes(-1)}catch(e){invalid=e instanceof RangeError}return [formatBytes(2**50),invalid];
  ```

  Expected: `["1.0 PB",true]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
