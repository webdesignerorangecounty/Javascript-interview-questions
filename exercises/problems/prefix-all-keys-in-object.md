# Prefix All Keys in Object

**Level:** Beginner · **Topics:** Objects

## Task

Implement `prefixKeys(obj, prefix)` and export `{ prefixKeys }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/prefix-all-keys-in-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs prefix-all-keys-in-object starter` from the repository root.
4. Review the [sample solution](../solution/prefix-all-keys-in-object.cjs) and compare approaches.

## Solution explained

**English:** Build a new shallow object with the supplied prefix prepended to each own enumerable string key.

## Example

```js
prefixKeys({ id: 1, name: 'JS' }, 'user_');
```

Expected output:

```text
{"user_id":1,"user_name":"JS"}
```

## Full sample solution

```js
function prefixKeys(obj, prefix) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[prefix + k] = v;
  return out;
}

module.exports = { prefixKeys };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return prefixKeys({ id: 1, name: 'JS' }, 'user_');
  ```

  Expected: `{"user_id":1,"user_name":"JS"}`

- **Handles alternate/edge case**

  ```js
  return prefixKeys({}, 'p_');
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return prefixKeys({ a: 1 }, '');
  ```

  Expected: `{"a":1}`

**Hinglish:** Object.entries ke har top-level key ke aage prefix jodo. Value same reference rehti hai; nested keys change nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
