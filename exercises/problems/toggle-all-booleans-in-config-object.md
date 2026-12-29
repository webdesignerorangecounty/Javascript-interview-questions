# Toggle All Booleans in Config Object

**Level:** Beginner · **Topics:** Objects

## Task

Implement `invertFlags(obj)` and export `{ invertFlags }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/toggle-all-booleans-in-config-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs toggle-all-booleans-in-config-object starter` from the repository root.
4. Review the [sample solution](../solution/toggle-all-booleans-in-config-object.cjs) and compare approaches.

## Solution explained

**English:** Map each own top-level boolean property to its negation; copy other values unchanged.

## Example

```js
invertFlags({ dark: true, beta: false, name: 'md' });
```

Expected output:

```text
{"dark":false,"beta":true,"name":"md"}
```

## Full sample solution

```js
function invertFlags(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    out[k] = typeof v === 'boolean' ? !v : v;
  return out;
}

module.exports = { invertFlags };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return invertFlags({ dark: true, beta: false, name: 'md' });
  ```

  Expected: `{"dark":false,"beta":true,"name":"md"}`

- **Handles alternate/edge case**

  ```js
  return invertFlags({});
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return invertFlags({ a: true });
  ```

  Expected: `{"a":false}`

**Hinglish:** Config entries iterate; typeof boolean ho toh !v. Baaki values same, deep traversal is implementation mein nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
