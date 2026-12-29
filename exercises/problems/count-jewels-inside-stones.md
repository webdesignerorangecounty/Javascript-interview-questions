# Count Jewels Inside Stones

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Count how many characters in `stones` exist in `jewels`. Implement `numJewelsInStones(jewels, stones)` and export `{ numJewelsInStones }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-jewels-inside-stones.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-jewels-inside-stones starter` from the repository root.
4. Review the [sample solution](../solution/count-jewels-inside-stones.cjs) and compare approaches.

## Solution explained

**English:** Build Set of jewel symbols and count each matching stone occurrence.

## Example

```js
numJewelsInStones('aA', 'aAAbbbb');
```

Expected output:

```text
3
```

## Full sample solution

```js
function numJewelsInStones(jewels, stones) {
  const s = new Set(jewels);
  let c = 0;
  for (const ch of stones) if (s.has(ch)) c++;
  return c;
}

module.exports = { numJewelsInStones };
```

## Fixture contract

- **Standard example case**

  ```js
  return numJewelsInStones('aA', 'aAAbbbb');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return numJewelsInStones('z', 'ZZ');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return numJewelsInStones('', 'abc');
  ```

  Expected: `0`

**Hinglish:** Jewel types ko Set mein rakho, stones scan karo. Har matching stone par count increment, duplicate occurrences included hain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
