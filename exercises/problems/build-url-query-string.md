# Build URL Query String

**Level:** Beginner · **Topics:** Strings, Objects

## Task

Serialize key-value object pairs into an encoded query string. Implement `buildQuery(obj)` and export `{ buildQuery }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
buildQuery({q:'react js', page:2});
```
Expected output:

```text
"q=react%20js&page=2"
```

## Start

1. Open [starter code](../starter/build-url-query-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs build-url-query-string starter` from the repository root.
4. Review the [sample solution](../solution/build-url-query-string.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return buildQuery({q:'react js', page:2});
  ```

  Expected: `"q=react%20js&page=2"`

- **Handles alternate/edge case**

  ```js
  return buildQuery({a:1, b:undefined});
  ```

  Expected: `"a=1"`

- **Handles minimal/empty case**

  ```js
  return buildQuery({});
  ```

  Expected: `""`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
