# Find Single Unique Element (XOR)

**Level:** Beginner · **Topics:** Bit Manipulation, Arrays

## Task

Every element appears twice except one — find it in O(1) space. Implement `singleNumber(nums)` and export `{ singleNumber }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-single-unique-element-xor.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-single-unique-element-xor starter` from the repository root.
4. Review the [sample solution](../solution/find-single-unique-element-xor.cjs) and compare approaches.

## Solution explained

**English:** XOR all integers; equal pairs cancel and remaining value survives.

## Example

```js
singleNumber([2, 2, 1]);
```

Expected output:

```text
1
```

## Full sample solution

```js
function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}

module.exports = { singleNumber };
```

## Fixture contract

- **Standard example case**

  ```js
  return singleNumber([2, 2, 1]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return singleNumber([4, 1, 2, 1, 2]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return singleNumber([7]);
  ```

  Expected: `7`

**Hinglish:** a XOR a =0 aur a XOR 0=a, isliye pair values cancel hoke unique 32-bit number bachta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
