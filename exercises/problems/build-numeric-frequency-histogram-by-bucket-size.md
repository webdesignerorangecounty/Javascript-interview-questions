# Build Numeric Frequency Histogram By Bucket Size

**Level:** Intermediate · **Topics:** Arrays, Math

## Task

Count items grouped into bucket floor intervals (`Math.floor(n/size)*size`). Implement `bucketHistogram(nums, size)` and export `{ bucketHistogram }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/build-numeric-frequency-histogram-by-bucket-size.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs build-numeric-frequency-histogram-by-bucket-size starter` from the repository root.
4. Review the [sample solution](../solution/build-numeric-frequency-histogram-by-bucket-size.cjs) and compare approaches.

## Solution explained

**English:** Map every value to bucket lower bound floor(value/size)*size and increment count.

## Example

```js
bucketHistogram([3, 7, 12, 18, 19, 21], 10);
```

Expected output:

```text
{"0":2,"10":3,"20":1}
```

## Full sample solution

```js
function bucketHistogram(nums, size) {
  const out = {};
  for (const n of nums) {
    const b = Math.floor(n / size) * size;
    out[b] = (out[b] || 0) + 1;
  }
  return out;
}

module.exports = { bucketHistogram };
```

## Fixture contract

- **Handles standard input**

  ```js
  return bucketHistogram([3, 7, 12, 18, 19, 21], 10);
  ```

  Expected: `{"0":2,"10":3,"20":1}`

- **Handles alternate/edge case**

  ```js
  return bucketHistogram([], 5);
  ```

  Expected: `{}`

- **Handles boundary case**

  ```js
  return bucketHistogram([5], 5);
  ```

  Expected: `{"5":1}`

**Hinglish:** Bucket boundaries fixed size; negative numbers floor correctly lower range. Every count bucket key mein.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
