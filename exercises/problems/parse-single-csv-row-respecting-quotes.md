# Parse Single CSV Row Respecting Quotes

**Level:** Advanced · **Topics:** Strings, Parsing

## Task

Split a CSV row by comma while keeping quoted commas intact. Implement `parseCsvLine(line)` and export `{ parseCsvLine }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly
- Single CSV record without external newline; doubled quotes escape quote characters; malformed quoting throws SyntaxError.

## Start

1. Open [starter code](../starter/parse-single-csv-row-respecting-quotes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs parse-single-csv-row-respecting-quotes starter` from the repository root.
4. Review the [sample solution](../solution/parse-single-csv-row-respecting-quotes.cjs) and compare approaches.

## Solution explained

**English:** Parse comma-separated fields with a quoted-state flag, treating doubled quotes as escapes.

## Example

```js
parseCsvLine('"Kumar, Mohit",30,"React, Next"');
```

Expected output:

```text
["Kumar, Mohit","30","React, Next"]
```

## Full sample solution

```js
function parseCsvLine(line) {
  const out = [];
  let cur = '',
    quoted = false,
    closed = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c !== '"') cur += c;
      else if (line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === ',') {
      out.push(cur);
      cur = '';
      closed = false;
    } else if (closed)
      throw new SyntaxError('Unexpected character after closing quote');
    else if (c === '"') {
      if (cur) throw new SyntaxError('Unexpected quote');
      quoted = true;
    } else cur += c;
  }
  if (quoted) throw new SyntaxError('Unclosed quote');
  out.push(cur);
  return out;
}

module.exports = { parseCsvLine };
```

## Fixture contract

- **Handles standard input**

  ```js
  return parseCsvLine('"Kumar, Mohit",30,"React, Next"');
  ```

  Expected: `["Kumar, Mohit","30","React, Next"]`

- **Handles alternate/edge case**

  ```js
  return parseCsvLine('a,b,c');
  ```

  Expected: `["a","b","c"]`

- **Handles boundary case**

  ```js
  return parseCsvLine('');
  ```

  Expected: `[""]`

- **Additional boundary regression**

  ```js
  let invalid = false;
  try {
    parseCsvLine('"abc');
  } catch (e) {
    invalid = e instanceof SyntaxError;
  }
  return [parseCsvLine('"say ""yes""",,last'), invalid];
  ```

  Expected: `[["say \"yes\"","","last"],true]`

**Hinglish:** Quoted segment mein comma literal; doubled quote single quote character. Closing quote/invalid syntax verify, trailing empty field retain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
