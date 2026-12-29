# Dynamic URL Path Param Matcher

**Level:** Intermediate · **Topics:** Strings, Regex

## Task

Implement `matchRoute(pattern, path)` and export `{ matchRoute }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/dynamic-url-path-param-matcher.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs dynamic-url-path-param-matcher starter` from the repository root.
4. Review the [sample solution](../solution/dynamic-url-path-param-matcher.cjs) and compare approaches.

## Solution explained

**English:** Split path and pattern into segments; static segments must match and colon segments capture params.

## Example

```js
matchRoute('/users/:id/posts/:pid', '/users/42/posts/9');
```

Expected output:

```text
{"id":"42","pid":"9"}
```

## Full sample solution

```js
function matchRoute(pattern, path) {
  const pParts = pattern.split('/').filter(Boolean),
    uParts = path.split('/').filter(Boolean);
  if (pParts.length !== uParts.length) return null;
  const params = {};
  for (let i = 0; i < pParts.length; i++) {
    if (pParts[i].startsWith(':')) params[pParts[i].slice(1)] = uParts[i];
    else if (pParts[i] !== uParts[i]) return null;
  }
  return params;
}

module.exports = { matchRoute };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return matchRoute('/users/:id/posts/:pid', '/users/42/posts/9');
  ```

  Expected: `{"id":"42","pid":"9"}`

- **Handles alternate/edge case**

  ```js
  return matchRoute('/users/:id', '/posts/1');
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return matchRoute('/', '/');
  ```

  Expected: `{}`

**Hinglish:** Segments ki count same chahiye; :id se parameter value capture karo. Static segment mismatch ho toh null, otherwise params object.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
