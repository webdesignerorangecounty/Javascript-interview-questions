# Format Milliseconds to `mm:ss`

**Level:** Beginner · **Topics:** Strings, Math

## Task

Implement `formatMs(ms)` and export `{ formatMs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/format-milliseconds-to-mm-ss.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs format-milliseconds-to-mm-ss starter` from the repository root.
4. Review the [sample solution](../solution/format-milliseconds-to-mm-ss.cjs) and compare approaches.

## Solution explained

**English:** Convert milliseconds to whole seconds, split minutes and seconds, and zero-pad both fields.

## Example

```js
[formatMs(65000), formatMs(5000), formatMs(0)];
```

Expected output:

```text
["01:05","00:05","00:00"]
```

## Full sample solution

```js
function formatMs(ms) {
  const tot = Math.floor(ms / 1000);
  const m = String(Math.floor(tot / 60)).padStart(2, '0');
  const s = String(tot % 60).padStart(2, '0');
  return m + ':' + s;
}

module.exports = { formatMs };
```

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

**Hinglish:** ms/1000 floor, totalSeconds/60 floor minutes aur %60 seconds. Dono 2-digit minimum padding.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
