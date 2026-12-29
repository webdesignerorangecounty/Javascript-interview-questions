# Format Milliseconds to `mm:ss`

**Level:** Beginner · **Topics:** Strings, Math

## Task

Implement `formatMs(ms)` and export `{ formatMs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[formatMs(65000), formatMs(5000), formatMs(0)];
```
Expected output:

```text
["01:05","00:05","00:00"]
```

## Start

1. Open [starter code](../starter/format-milliseconds-to-mm-ss.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs format-milliseconds-to-mm-ss starter` from the repository root.
4. Review the [sample solution](../solution/format-milliseconds-to-mm-ss.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [formatMs(65000), formatMs(5000), formatMs(0)];
  ```

  Expected: `["01:05","00:05","00:00"]`

- **Handles alternate/edge case**

  ```js
  return formatMs(600000);
  ```

  Expected: `"10:00"`

- **Handles minimal/empty case**

  ```js
  return formatMs(999);
  ```

  Expected: `"00:00"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
