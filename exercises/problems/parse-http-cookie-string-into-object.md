# Parse HTTP Cookie String Into Object

**Level:** Beginner · **Topics:** Strings, Objects

## Task

Implement `parseCookies(header)` and export `{ parseCookies }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Practice only: assumes percent-encoded values when valid, retains invalid encodings, last duplicate wins; not an authentication or complete RFC cookie parser.

## Start

1. Open [starter code](../starter/parse-http-cookie-string-into-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs parse-http-cookie-string-into-object starter` from the repository root.
4. Review the [sample solution](../solution/parse-http-cookie-string-into-object.cjs) and compare approaches.

## Solution explained

**English:** Split cookie pairs on semicolons and first equals, decode valid encoded values and preserve malformed encoding.

## Example

```js
parseCookies('theme=dark; token=abc%3D1');
```

Expected output:

```text
{"theme":"dark","token":"abc=1"}
```

## Full sample solution

```js
function parseCookies(header) {
  const out = Object.create(null);
  if (!header) return out;
  for (const p of header.split(';')) {
    const idx = p.indexOf('=');
    if (idx === -1) continue;
    const key = p.slice(0, idx).trim(),
      raw = p.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(raw);
    } catch {
      out[key] = raw;
    }
  }
  return out;
}

module.exports = { parseCookies };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return parseCookies('theme=dark; token=abc%3D1');
  ```

  Expected: `{"theme":"dark","token":"abc=1"}`

- **Handles alternate/edge case**

  ```js
  return parseCookies('');
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return parseCookies('a=1');
  ```

  Expected: `{"a":"1"}`

- **Additional boundary regression**

  ```js
  const c = parseCookies('a=%GG; __proto__=safe; empty=');
  return [c.a, c.__proto__, c.empty, Object.getPrototypeOf(c) === null];
  ```

  Expected: `["%GG","safe","",true]`

**Hinglish:** Cookie key/value segments trim; decodeURIComponent try, invalid percent text retain. Null-prototype dictionary; auth parser nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
