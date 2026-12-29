# Replace Digits With Shifted Characters

**Level:** Beginner · **Topics:** Strings

## Task

Replace odd-indexed digit `d` with character shifted `d` ahead of previous letter. Implement `replaceDigits(s)` and export `{ replaceDigits }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/replace-digits-with-shifted-characters.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs replace-digits-with-shifted-characters starter` from the repository root.
4. Review the [sample solution](../solution/replace-digits-with-shifted-characters.cjs) and compare approaches.

## Solution explained

**English:** Copy even-position letters and replace each following digit with previous letter shifted by that digit.

## Example

```js
replaceDigits('a1c1e1');
```

Expected output:

```text
"abcdef"
```

## Full sample solution

```js
function replaceDigits(s) {
  let out = '';
  for (let i = 0; i < s.length; i++)
    out += i % 2 ? String.fromCharCode(s.charCodeAt(i - 1) + Number(s[i])) : s[i];
  return out;
}

module.exports = { replaceDigits };
```

## Fixture contract

- **Standard example case**

  ```js
  return replaceDigits('a1c1e1');
  ```

  Expected: `"abcdef"`

- **Alternate test case**

  ```js
  return replaceDigits('a1b2c3d4e');
  ```

  Expected: `"abbdcfdhe"`

- **Edge/boundary case**

  ```js
  return replaceDigits('z');
  ```

  Expected: `"z"`

**Hinglish:** 'a1' mein a retain, digit 1 ko a+1=b se replace. Character code arithmetic pair-based contract.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
