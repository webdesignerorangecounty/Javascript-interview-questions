# Run-Length String Encoding

**Level:** Intermediate · **Topics:** Strings

## Task

Implement `rleEncode(str)` and export `{ rleEncode }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/run-length-string-encoding.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs run-length-string-encoding starter` from the repository root.
4. Review the [sample solution](../solution/run-length-string-encoding.cjs) and compare approaches.

## Solution explained

**English:** Count consecutive runs of the same character and append character plus run length.

## Example

```js
rleEncode('aaabbc');
```

Expected output:

```text
"a3b2c1"
```

## Full sample solution

```js
function rleEncode(str) {
  if (!str) return '';
  let out = '',
    count = 1;
  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) count++;
    else {
      out += str[i - 1] + count;
      count = 1;
    }
  }
  return out;
}

module.exports = { rleEncode };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return rleEncode('aaabbc');
  ```

  Expected: `"a3b2c1"`

- **Handles alternate/edge case**

  ```js
  return rleEncode('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return rleEncode('x');
  ```

  Expected: `"x1"`

**Hinglish:** String scan mein same char streak increment; next different aaye toh previous char/count emit. Runs only, global frequency nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
