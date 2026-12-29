# Parse Key-Value Config String

**Level:** Intermediate · **Topics:** Strings, Parsing

## Task

Parse lines like `PORT=3000` ignoring `#` comments and blank lines. Implement `parseEnvText(txt)` and export `{ parseEnvText }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/parse-key-value-config-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs parse-key-value-config-string starter` from the repository root.
4. Review the [sample solution](../solution/parse-key-value-config-string.cjs) and compare approaches.

## Solution explained

**English:** Split text into lines, ignore blank/comments, parse first equals into key and value.

## Example

```js
parseEnvText('# db\nHOST=localhost\nPORT=3100');
```

Expected output:

```text
{"HOST":"localhost","PORT":"3100"}
```

## Full sample solution

```js
function parseEnvText(txt) {
  const out = {};
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx !== -1) out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return out;
}

module.exports = { parseEnvText };
```

## Fixture contract

- **Handles standard input**

  ```js
  return parseEnvText('# db\nHOST=localhost\nPORT=3100');
  ```

  Expected: `{"HOST":"localhost","PORT":"3100"}`

- **Handles alternate/edge case**

  ```js
  return parseEnvText('');
  ```

  Expected: `{}`

- **Handles boundary case**

  ```js
  return parseEnvText('A=1=2');
  ```

  Expected: `{"A":"1=2"}`

**Hinglish:** Line trim; '#' comment skip. First '=' se key aur remaining value split, whitespace trim. Trusted simple config parser.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
