# Check Prefix Match Against Array

**Level:** Beginner · **Topics:** Strings

## Task

Implement `startsWithAny(str, prefixes)` and export `{ startsWithAny }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/check-prefix-match-against-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-prefix-match-against-array starter` from the repository root.
4. Review the [sample solution](../solution/check-prefix-match-against-array.cjs) and compare approaches.

## Solution explained

**English:** Use some over prefixes with startsWith, testing whether any candidate matches the beginning.

## Example

```js
[
  startsWithAny('/api/users', ['/api', '/auth']),
  startsWithAny('/home', ['/api']),
];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function startsWithAny(str, prefixes) {
  return prefixes.some((p) => str.startsWith(p));
}

module.exports = { startsWithAny };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [
    startsWithAny('/api/users', ['/api', '/auth']),
    startsWithAny('/home', ['/api']),
  ];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return startsWithAny('', []);
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  return startsWithAny('abc', ['']);
  ```

  Expected: `true`

**Hinglish:** Prefixes list mein at least ek str.startsWith(prefix) true ho toh success; empty list false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
