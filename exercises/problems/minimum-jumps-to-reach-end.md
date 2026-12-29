# Minimum Jumps to Reach End

**Level:** Intermediate · **Topics:** Greedy, Arrays

## Task

Return minimum number of jumps to reach last index. Implement `minJumps(nums)` and export `{ minJumps }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Nonnegative integer jump lengths; returns -1 when the final position is unreachable.

## Example

```js
minJumps([2,3,1,1,4]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/minimum-jumps-to-reach-end.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-jumps-to-reach-end starter` from the repository root.
4. Review the [sample solution](../solution/minimum-jumps-to-reach-end.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minJumps([2,3,1,1,4]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return minJumps([2,3,0,1,4]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return minJumps([0]);
  ```

  Expected: `0`

- **Additional boundary regression**

  ```js
  return [minJumps([3,2,1,0,4]),minJumps([0,1]),minJumps([2,0,1])];
  ```

  Expected: `[-1,-1,1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
