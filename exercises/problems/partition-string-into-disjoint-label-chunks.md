# Partition String Into Disjoint Label Chunks

**Level:** Intermediate · **Topics:** Greedy, Two Pointers

## Task

Partition string into max chunks so each letter appears in at most one chunk. Implement `partitionLabels(s)` and export `{ partitionLabels }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/partition-string-into-disjoint-label-chunks.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs partition-string-into-disjoint-label-chunks starter` from the repository root.
4. Review the [sample solution](../solution/partition-string-into-disjoint-label-chunks.cjs) and compare approaches.

## Solution explained

**English:** Record final occurrence of every character; expand current partition boundary to cover them all.

## Example

```js
partitionLabels('ababcbacadefegdehijhklij');
```

Expected output:

```text
[9,7,8]
```

## Full sample solution

```js
function partitionLabels(s) {
  const last = {};
  for (let i = 0; i < s.length; i++) last[s[i]] = i;
  const out = [];
  let start = 0,
    end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);
    if (i === end) {
      out.push(end - start + 1);
      start = i + 1;
    }
  }
  return out;
}

module.exports = { partitionLabels };
```

## Fixture contract

- **Standard example case**

  ```js
  return partitionLabels('ababcbacadefegdehijhklij');
  ```

  Expected: `[9,7,8]`

- **Alternate test case**

  ```js
  return partitionLabels('eccbbbbdec');
  ```

  Expected: `[10]`

- **Edge/boundary case**

  ```js
  return partitionLabels('a');
  ```

  Expected: `[1]`

**Hinglish:** Each character ka last index map. Current end=max(end,last[char]); i===end par partition finish.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
