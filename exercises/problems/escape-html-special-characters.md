# Escape HTML Special Characters

**Level:** Beginner · **Topics:** Strings, Security

## Task

Escape `&`, `<`, `>`, `"`, and `'` to safe HTML entities. Implement `escapeHtml(str)` and export `{ escapeHtml }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/escape-html-special-characters.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs escape-html-special-characters starter` from the repository root.
4. Review the [sample solution](../solution/escape-html-special-characters.cjs) and compare approaches.

## Solution explained

**English:** Replace HTML-sensitive characters with their corresponding entity references for text-oriented escaping.

## Example

```js
escapeHtml('<script>"hi"</script>');
```

Expected output:

```text
"&lt;script&gt;&quot;hi&quot;&lt;/script&gt;"
```

## Full sample solution

```js
function escapeHtml(str) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return String(str).replace(/[&<>"']/g, (m) => map[m]);
}

module.exports = { escapeHtml };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return escapeHtml('<script>"hi"</script>');
  ```

  Expected: `"&lt;script&gt;&quot;hi&quot;&lt;/script&gt;"`

- **Handles alternate/edge case**

  ```js
  return escapeHtml('plain text');
  ```

  Expected: `"plain text"`

- **Handles minimal/empty case**

  ```js
  return escapeHtml("a & 'b'");
  ```

  Expected: `"a &amp; &#39;b&#39;"`

**Hinglish:** & < > quotes ko entities mein convert karo taaki text markup jaise interpret na ho; every sink ke liye generic security solution nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
