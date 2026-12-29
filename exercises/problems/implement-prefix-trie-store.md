# Implement Prefix Trie Store

**Level:** Advanced · **Topics:** Data Structures, Strings

## Task

Implement `createTrie()` and export `{ createTrie }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-prefix-trie-store.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-prefix-trie-store starter` from the repository root.
4. Review the [sample solution](../solution/implement-prefix-trie-store.cjs) and compare approaches.

## Solution explained

**English:** Insert characters along nested trie nodes and mark word ends; prefix queries stop after traversed prefix.

## Example

```js
const t = createTrie();
t.insert('react');
return [t.startsWith('re'), t.has('re'), t.has('react')];
```

Expected output:

```text
[true,false,true]
```

## Full sample solution

```js
function createTrie() {
  const root = {};
  return {
    insert(w) {
      let n = root;
      for (const c of w) {
        n[c] ||= {};
        n = n[c];
      }
      n.$ = true;
    },
    startsWith(p) {
      let n = root;
      for (const c of p) {
        if (!n[c]) return false;
        n = n[c];
      }
      return true;
    },
    has(w) {
      let n = root;
      for (const c of w) {
        if (!n[c]) return false;
        n = n[c];
      }
      return !!n.$;
    },
  };
}

module.exports = { createTrie };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const t = createTrie();
  t.insert('react');
  return [t.startsWith('re'), t.has('re'), t.has('react')];
  ```

  Expected: `[true,false,true]`

- **Handles alternate/edge case**

  ```js
  const t = createTrie();
  return t.startsWith('a');
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  const t = createTrie();
  t.insert('go');
  return t.has('go');
  ```

  Expected: `true`

**Hinglish:** Har char child node, complete word terminal marker. Prefix exists means traversal success, exact word ke liye marker.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
