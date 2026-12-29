# Decode XORed Array

**Level:** Beginner · **Topics:** Bit Manipulation

## Task

Given `encoded[i] = arr[i] ^ arr[i+1]` and `first`, reconstruct `arr`. Implement `decodeXor(enc, first)` and export `{ decodeXor }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/decode-xored-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs decode-xored-array starter` from the repository root.
4. Review the [sample solution](../solution/decode-xored-array.cjs) and compare approaches.

## Solution explained

**English:** Recover original sequence by XORing previous recovered value with next encoded element.

## Example

```js
decodeXor([1, 2, 3], 1);
```

Expected output:

```text
[1,0,2,1]
```

## Full sample solution

```js
function decodeXor(enc, first) {
  const res = [first];
  for (const x of enc) res.push(res[res.length - 1] ^ x);
  return res;
}

module.exports = { decodeXor };
```

## Fixture contract

- **Standard example case**

  ```js
  return decodeXor([1, 2, 3], 1);
  ```

  Expected: `[1,0,2,1]`

- **Alternate test case**

  ```js
  return decodeXor([6, 2, 7, 3], 4);
  ```

  Expected: `[4,2,0,7,4]`

- **Edge/boundary case**

  ```js
  return decodeXor([], 5);
  ```

  Expected: `[5]`

**Hinglish:** Given first value se next=previous XOR encoded[i] nikaalo. XOR inverse property ke through full original array rebuild.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
